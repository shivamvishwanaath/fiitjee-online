import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAdminAuth } from '../hooks/useAdminAuth';
import { establishBhubaneswarSsoSession } from '../utils/bhubaneswarSso';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

function resolveBhubaneswarTargetPath(pathname: string): string {
  if (
    pathname.startsWith('/admin/exams') ||
    pathname.startsWith('/admin/registrations') ||
    pathname.startsWith('/admin/coupons')
  ) {
    return '/bhubaneswar/lms/scholarships';
  }
  if (pathname.startsWith('/admin/crm')) {
    return '/bhubaneswar/crm/leads';
  }
  if (pathname.startsWith('/admin/tickets')) {
    return '/bhubaneswar/communication/announcements';
  }
  return '/bhubaneswar/bi/executive';
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { loading, isAuthenticated, centre, user, canSwitchCentres } = useAdminAuth();
  const location = useLocation();
  const isLegacyOverride = new URLSearchParams(location.search).get('legacy') === 'true';

  // Route Bhubaneswar Centre Admins automatically to the new 12-Suite Bhubaneswar OS (/bhubaneswar/core/dashboard)
  const shouldRedirectBhubaneswar =
    !loading &&
    isAuthenticated &&
    centre?.id === 'bhubaneswar' &&
    !canSwitchCentres &&
    !isLegacyOverride;

  useEffect(() => {
    if (shouldRedirectBhubaneswar && user) {
      let cancelled = false;
      (async () => {
        await establishBhubaneswarSsoSession(user, {
          role: 'owner',
          email: user.email || 'fiitjee.bhubaneswar@fiitjee.online',
          name: user.displayName || 'FIITJEE Bhubaneswar Centre Admin [73]',
        });
        if (!cancelled) {
          window.location.replace(resolveBhubaneswarTargetPath(location.pathname));
        }
      })();
      return () => {
        cancelled = true;
      };
    }
  }, [shouldRedirectBhubaneswar, user, location.pathname]);

  if (loading || shouldRedirectBhubaneswar) {
    return (
      <div className="min-h-screen bg-[#001429] flex flex-col items-center justify-center text-white">
        <div className="w-12 h-12 border-4 border-amber-400 border-t-[#ED1C24] rounded-full animate-spin mb-4"></div>
        <div className="text-sm font-bold tracking-wider uppercase">
          {shouldRedirectBhubaneswar
            ? 'Launching FIITJEE Bhubaneswar 12-Suite Campus OS...'
            : 'Authenticating Centre Portal...'}
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
};
