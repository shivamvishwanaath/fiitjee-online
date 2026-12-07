import type { User } from 'firebase/auth';

const WEBEYESOFT_VPS_BACKEND_ORIGIN = 'https://node.thesci.co/client-api/fiitjee';
const SERVERBYT_RELAY_ORIGIN = 'https://api.fiitjee.online';
const BHUBANESWAR_TENANT_ID = '018f0000-0000-7000-8000-000000000073';

export interface BhubaneswarSsoOptions {
  role?: 'owner' | 'student';
  name?: string;
  email?: string;
  rollNo?: string;
  batchName?: string;
}

/**
 * Exchanges the active Firebase Auth user's signed ID token for a genuine
 * Go 1.24 backend JWT (backed by Supabase PostgreSQL 16 on Webeyesoft VPS :8098),
 * falling back to a local bridge token only if the backend is unreachable.
 */
export async function establishBhubaneswarSsoSession(
  firebaseUser: User | null | undefined,
  options: BhubaneswarSsoOptions = {}
): Promise<void> {
  const defaultRole = options.role || 'owner';
  const email = (firebaseUser?.email || options.email || 'fiitjee.bhubaneswar@fiitjee.online').trim().toLowerCase();
  const displayName =
    options.name ||
    firebaseUser?.displayName ||
    (email === 'shivam.strive@gmail.com'
      ? 'Shivam (Developer & Superadmin)'
      : defaultRole === 'owner'
      ? 'FIITJEE Bhubaneswar Centre Admin [73]'
      : 'FIITJEE Bhubaneswar Scholar');

  let accessToken = '';
  let refreshToken = '';
  let resolvedRole: string = defaultRole;
  let resolvedUserId = firebaseUser?.uid || (defaultRole === 'owner' ? 'bbsr_admin_73' : `bbsr_std_${Date.now()}`);

  if (firebaseUser) {
    try {
      const idToken = await firebaseUser.getIdToken();
      const payload = JSON.stringify({
        email,
        firebase_uid: firebaseUser.uid,
        id_token: idToken,
        name: displayName,
        role: defaultRole,
      });

      const endpoints = [
        `${WEBEYESOFT_VPS_BACKEND_ORIGIN}/api/v1/auth/firebase-login`,
        `${SERVERBYT_RELAY_ORIGIN}/api/v1/auth/firebase-login`,
      ];

      for (const url of endpoints) {
        try {
          const controller = new AbortController();
          const timer = window.setTimeout(() => controller.abort(), 5000);
          const res = await fetch(url, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: payload,
            mode: 'cors',
            signal: controller.signal,
          });
          window.clearTimeout(timer);

          const ct = res.headers.get('content-type') || '';
          if (res.ok && ct.includes('application/json')) {
            const data = await res.json();
            const tok = data?.tokens?.access_token || data?.access_token;
            if (tok && typeof tok === 'string') {
              accessToken = tok;
              refreshToken = data?.tokens?.refresh_token || data?.refresh_token || '';
              resolvedRole = data?.user?.role || data?.tokens?.role || defaultRole;
              resolvedUserId = data?.user?.id || resolvedUserId;
              break;
            }
          }
        } catch {
          // Try next endpoint
        }
      }
    } catch {
      // Fall back to local bridge token below
    }
  }

  try {
    const userObj = {
      id: resolvedUserId,
      email,
      name: displayName,
      role: resolvedRole,
      rollNo: options.rollNo || '',
      batch_name: options.batchName || 'PINNACLE / CRP Batch — Bhubaneswar [73]',
      tenant_id: BHUBANESWAR_TENANT_ID,
    };
    localStorage.setItem('hc_bbsr_user', JSON.stringify(userObj));
    localStorage.setItem('hc_token', accessToken || `bbsr_sso_${resolvedUserId}`);
    if (refreshToken) {
      localStorage.setItem('hc_refresh_token', refreshToken);
    } else {
      localStorage.removeItem('hc_refresh_token');
    }
    localStorage.setItem('hc_role', resolvedRole);
    localStorage.removeItem('hc_role_preview');
  } catch {}
}
