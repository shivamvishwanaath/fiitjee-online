import { ref, get, set, update, remove } from 'firebase/database';
import { db } from '../../firebase';
import { getClassOption } from '../../data/examsData';

export interface CentreExamVenue {
  name: string;
  address: string;
  phone: string;
}

export interface DateSlotProvisioning {
  slot1Date: string;
  slot2Date: string;
  slot1Active: boolean;
  slot2Active: boolean;
}

export interface CentreExamConfig {
  id: string; // e.g. 'ftre-2026'
  centreId: string; // e.g. 'bhubaneswar'
  name: string;
  fullBrandedName: string;
  tagline: string;
  description: string;
  year: string;
  registrationOpen: boolean;
  targetClasses: string[];
  testDates: string[];
  dateProvisioning?: DateSlotProvisioning;
  examDuration?: string;
  examTiming?: string;
  reportingTime?: string;
  modes: ('Offline' | 'Proctored Online')[];
  venues: CentreExamVenue[];
  classFees: Record<string, number>;
  defaultFee: number;
  paymentModes: string[];
  lastUpdatedAt?: string;
  lastUpdatedBy?: string;
}

export const ACTIVE_FLAGSHIP_EXAM_ID = 'ftre-2026';

/**
 * Official FTRE 2026 Date Slots:
 * - Slot 1: 13th December 2026 (Sunday) — Active by default
 * - Slot 2: 27th December 2026 (Sunday) — Active by default
 * Centres can add or manage any custom backup dates directly when engaging with students.
 */
export const FTRE_2026_DATE_SLOTS = {
  SLOT_1: '13th December 2026 (Sunday)',
  SLOT_2: '27th December 2026 (Sunday)',
  MAIN: '27th December 2026 (Sunday)'
} as const;

export const DEFAULT_FTRE_DATE_PROVISIONING: DateSlotProvisioning = {
  slot1Date: FTRE_2026_DATE_SLOTS.SLOT_1,
  slot2Date: FTRE_2026_DATE_SLOTS.SLOT_2,
  slot1Active: true,
  slot2Active: true
};

export function buildTestDatesFromProvisioning(
  prov: DateSlotProvisioning,
  extraCustomDates: string[] = []
): string[] {
  const result: string[] = [];
  if (prov.slot1Active) result.push(prov.slot1Date);
  if (prov.slot2Active) result.push(prov.slot2Date);

  const knownSlots = new Set([prov.slot1Date, prov.slot2Date]);
  for (const d of extraCustomDates) {
    if (d && !knownSlots.has(d) && !result.includes(d)) {
      result.push(d);
    }
  }
  return result.length > 0 ? result : [prov.slot1Date, prov.slot2Date];
}

export function deriveProvisioningFromDates(
  testDates: string[] = [],
  existing?: Partial<DateSlotProvisioning>
): DateSlotProvisioning {
  const slot1Date = existing?.slot1Date || FTRE_2026_DATE_SLOTS.SLOT_1;
  const slot2Date = existing?.slot2Date || FTRE_2026_DATE_SLOTS.SLOT_2;

  return {
    slot1Date,
    slot2Date,
    slot1Active: testDates.includes(slot1Date),
    slot2Active: testDates.includes(slot2Date)
  };
}

/**
 * Standard default classes for FIITJEE admission tests
 */
export const DEFAULT_EXAM_CLASSES = [
  'Class V',
  'Class VI',
  'Class VII',
  'Class VIII',
  'Class IX',
  'Class X',
  'Class XI',
  'Class XII Passout'
];

const FTRE_DEFAULT_FEES: Record<string, number> = {
  'Class V': 200,
  'Class VI': 200,
  'Class VII': 200,
  'Class VIII': 300,
  'Class IX': 300,
  'Class X': 300,
  'Class XI': 300,
  'Class XII Passout': 300
};

/**
 * Default FTRE 2026 blueprints for each of the 4 centres.
 * Official FTRE 2026 Dates: 13th December 2026 (Sunday) & 27th December 2026 (Sunday) active by default.
 * Centres can also add custom backup dates directly from Admin -> Exams when engaging with students.
 */
export const DEFAULT_CENTRE_EXAMS: Record<string, CentreExamConfig> = {
  bhubaneswar: {
    id: ACTIVE_FLAGSHIP_EXAM_ID,
    centreId: 'bhubaneswar',
    name: 'FTRE 2026 (FIITJEE Talent Reward Exam)',
    fullBrandedName: 'FIITJEE Talent Reward Exam (FTRE 2026)',
    tagline: 'The Only, The Most Accurate & The Most Comprehensive Diagnostic Tool!',
    description: 'National diagnostic & admission cum scholarship exam for Students presently in Class V, VI, VII, VIII, IX, X & XI aiming for JEE Main, JEE Advanced, NEET, CUET, Olympiads & NTSE. Earn Cash Scholarships & up to 100% Fee Waivers.',
    year: '2026',
    registrationOpen: true,
    targetClasses: [...DEFAULT_EXAM_CLASSES],
    testDates: [FTRE_2026_DATE_SLOTS.SLOT_1, FTRE_2026_DATE_SLOTS.SLOT_2],
    dateProvisioning: { ...DEFAULT_FTRE_DATE_PROVISIONING },
    examDuration: '3 Hours',
    examTiming: '10:00 AM to 01:00 PM',
    reportingTime: '09:15 AM (45 Minutes Before Examination)',
    modes: ['Offline', 'Proctored Online'],
    venues: [
      {
        name: 'FIITJEE Bhubaneswar Centre',
        address: 'MBS PUBLIC SCHOOL, PLOT NO 4 ,UNIT -9, BUDHA MANDIR COMPLEX ,BHUBANESWAR-751022',
        phone: '7682041257'
      }
    ],
    classFees: { ...FTRE_DEFAULT_FEES },
    defaultFee: 300,
    paymentModes: ['Online (Cashfree / UPI / Cards)', 'Centre Cash Desk / Offline DD'],
    lastUpdatedAt: new Date().toISOString(),
    lastUpdatedBy: 'system@fiitjee.online'
  },
  dwarka: {
    id: ACTIVE_FLAGSHIP_EXAM_ID,
    centreId: 'dwarka',
    name: 'FTRE 2026 (FIITJEE Talent Reward Exam)',
    fullBrandedName: 'FIITJEE Talent Reward Exam (FTRE 2026)',
    tagline: 'The Only, The Most Accurate & The Most Comprehensive Diagnostic Tool!',
    description: 'National diagnostic & admission cum scholarship exam for Students presently in Class V, VI, VII, VIII, IX, X & XI in Delhi-NCR aiming for JEE Main, JEE Advanced, NEET, CUET, Olympiads & NTSE.',
    year: '2026',
    registrationOpen: true,
    targetClasses: [...DEFAULT_EXAM_CLASSES],
    testDates: [FTRE_2026_DATE_SLOTS.SLOT_1, FTRE_2026_DATE_SLOTS.SLOT_2],
    dateProvisioning: { ...DEFAULT_FTRE_DATE_PROVISIONING },
    examDuration: '3 Hours',
    examTiming: '10:00 AM to 01:00 PM',
    reportingTime: '09:15 AM (45 Minutes Before Examination)',
    modes: ['Offline', 'Proctored Online'],
    venues: [
      {
        name: 'FIITJEE Dwarka Centre',
        address: 'Plot No. 6, Sector 12, Dwarka, New Delhi 110075',
        phone: '8527208022'
      }
    ],
    classFees: { ...FTRE_DEFAULT_FEES },
    defaultFee: 300,
    paymentModes: ['Online (Cashfree / UPI / Cards)', 'Centre Cash Desk / Offline DD'],
    lastUpdatedAt: new Date().toISOString(),
    lastUpdatedBy: 'system@fiitjee.online'
  },
  ranchi: {
    id: ACTIVE_FLAGSHIP_EXAM_ID,
    centreId: 'ranchi',
    name: 'FTRE 2026 (FIITJEE Talent Reward Exam)',
    fullBrandedName: 'FIITJEE Talent Reward Exam (FTRE 2026)',
    tagline: 'The Only, The Most Accurate & The Most Comprehensive Diagnostic Tool!',
    description: 'National diagnostic & admission cum scholarship exam for Students presently in Class V, VI, VII, VIII, IX, X & XI at FIITJEE Ranchi aiming for JEE Main, JEE Advanced, NEET, CUET & Olympiads.',
    year: '2026',
    registrationOpen: true,
    targetClasses: [...DEFAULT_EXAM_CLASSES],
    testDates: [FTRE_2026_DATE_SLOTS.SLOT_1, FTRE_2026_DATE_SLOTS.SLOT_2],
    dateProvisioning: { ...DEFAULT_FTRE_DATE_PROVISIONING },
    examDuration: '3 Hours',
    examTiming: '10:00 AM to 01:00 PM',
    reportingTime: '09:15 AM (45 Minutes Before Examination)',
    modes: ['Offline', 'Proctored Online'],
    venues: [
      {
        name: 'FIITJEE Ranchi Centre (Hariom Tower)',
        address: '7th Floor, Hariom Tower, Circular Road, Ranchi, Jharkhand 834001',
        phone: '9835155509'
      },
      {
        name: 'FIITJEE Ranchi Centre (Doranda)',
        address: 'Samraddhi Complex, Ground Floor, South Office Para, Doranda, Ranchi 834002',
        phone: '9835155509'
      }
    ],
    classFees: { ...FTRE_DEFAULT_FEES },
    defaultFee: 300,
    paymentModes: ['Online (Cashfree / UPI / Cards)', 'Centre Cash Desk / Offline DD'],
    lastUpdatedAt: new Date().toISOString(),
    lastUpdatedBy: 'system@fiitjee.online'
  },
  hyderabad: {
    id: ACTIVE_FLAGSHIP_EXAM_ID,
    centreId: 'hyderabad',
    name: 'FTRE 2026 (FIITJEE Talent Reward Exam)',
    fullBrandedName: 'FIITJEE Talent Reward Exam (FTRE 2026)',
    tagline: 'The Only, The Most Accurate & The Most Comprehensive Diagnostic Tool!',
    description: 'National diagnostic & admission cum scholarship exam for Students presently in Class V, VI, VII, VIII, IX, X & XI at FIITJEE Hyderabad (Madhapur) aiming for JEE Main, JEE Advanced, NEET, CUET & Olympiads.',
    year: '2026',
    registrationOpen: true,
    targetClasses: [...DEFAULT_EXAM_CLASSES],
    testDates: [FTRE_2026_DATE_SLOTS.SLOT_1, FTRE_2026_DATE_SLOTS.SLOT_2],
    dateProvisioning: { ...DEFAULT_FTRE_DATE_PROVISIONING },
    examDuration: '3 Hours',
    examTiming: '10:00 AM to 01:00 PM',
    reportingTime: '09:15 AM (45 Minutes Before Examination)',
    modes: ['Offline', 'Proctored Online'],
    venues: [
      {
        name: 'FIITJEE Hyderabad (Madhapur)',
        address: "H No: 1-98/7/17, Plot No: 17, Sy No: 74 & 75, Jai Hind Road, Beside Season's Swimming Pool, Madhapur, Hyderabad, Telangana- 500081",
        phone: '9247551761'
      }
    ],
    classFees: { ...FTRE_DEFAULT_FEES },
    defaultFee: 300,
    paymentModes: ['Online (Cashfree / UPI / Cards)', 'Centre Cash Desk / Offline DD'],
    lastUpdatedAt: new Date().toISOString(),
    lastUpdatedBy: 'system@fiitjee.online'
  }
};

/**
 * Seeds FTRE 2026 into RTDB for all 4 centres if not already present
 */
export async function seedDefaultExamsIfEmpty(specificCentreId?: string): Promise<void> {
  const centresToSeed = specificCentreId
    ? [specificCentreId.toLowerCase()]
    : ['bhubaneswar', 'dwarka', 'ranchi', 'hyderabad'];

  for (const cid of centresToSeed) {
    try {
      const ftreRef = ref(db, `centre_exams/${cid}/${ACTIVE_FLAGSHIP_EXAM_ID}`);
      const snap = await get(ftreRef);
      if (!snap.exists()) {
        const defaultBlueprint = DEFAULT_CENTRE_EXAMS[cid] || DEFAULT_CENTRE_EXAMS.bhubaneswar;
        await set(ftreRef, defaultBlueprint);
        console.log(`Seeded default FTRE 2026 for ${cid}`);
      }
    } catch (err) {
      console.warn(`Could not seed FTRE 2026 exam for ${cid}:`, err);
    }
  }
}

/**
 * Fetches all exams configured for a given centre from RTDB (ensuring FTRE 2026 is always available and listed first)
 */
export async function getCentreExams(centreId: string): Promise<CentreExamConfig[]> {
  const cleanId = (centreId || 'bhubaneswar').toLowerCase();
  try {
    const examsRef = ref(db, `centre_exams/${cleanId}`);
    const snap = await get(examsRef);

    if (snap.exists()) {
      const data = snap.val();
      const list: CentreExamConfig[] = Object.entries(data).map(([key, val]: [string, any]) => ({
        id: key,
        centreId: cleanId,
        ...val
      }));

      // Ensure FTRE 2026 exists for this centre
      if (!list.some(e => e.id === ACTIVE_FLAGSHIP_EXAM_ID)) {
        const defaultBlueprint = DEFAULT_CENTRE_EXAMS[cleanId] || DEFAULT_CENTRE_EXAMS.bhubaneswar;
        try {
          await set(ref(db, `centre_exams/${cleanId}/${ACTIVE_FLAGSHIP_EXAM_ID}`), defaultBlueprint);
        } catch {
          // Non-fatal if read-only
        }
        list.unshift(defaultBlueprint);
      }

      // Sort FTRE 2026 first
      list.sort((a, b) => {
        if (a.id === ACTIVE_FLAGSHIP_EXAM_ID) return -1;
        if (b.id === ACTIVE_FLAGSHIP_EXAM_ID) return 1;
        return (b.lastUpdatedAt || '').localeCompare(a.lastUpdatedAt || '');
      });
      return list;
    } else {
      // Seed fallback default
      const defaultBlueprint = DEFAULT_CENTRE_EXAMS[cleanId] || DEFAULT_CENTRE_EXAMS.bhubaneswar;
      try {
        await set(ref(db, `centre_exams/${cleanId}/${defaultBlueprint.id}`), defaultBlueprint);
      } catch {
        // Non-fatal if read-only
      }
      return [defaultBlueprint];
    }
  } catch (err) {
    console.error('Error fetching centre exams:', err);
    return [DEFAULT_CENTRE_EXAMS[cleanId] || DEFAULT_CENTRE_EXAMS.bhubaneswar];
  }
}

/**
 * Fetches a single exam configuration for a centre
 */
export async function getCentreExamById(centreId: string, examId: string): Promise<CentreExamConfig | null> {
  const cleanCentreId = (centreId || 'bhubaneswar').toLowerCase();
  const cleanExamId = (examId || ACTIVE_FLAGSHIP_EXAM_ID).trim();

  try {
    const examRef = ref(db, `centre_exams/${cleanCentreId}/${cleanExamId}`);
    const snap = await get(examRef);

    if (snap.exists()) {
      const raw = snap.val();
      return {
        id: cleanExamId,
        centreId: cleanCentreId,
        ...raw,
        dateProvisioning: raw.dateProvisioning || (
          cleanExamId === ACTIVE_FLAGSHIP_EXAM_ID
            ? deriveProvisioningFromDates(raw.testDates || [FTRE_2026_DATE_SLOTS.MAIN])
            : undefined
        )
      };
    }

    // Seed flagship FTRE 2026 automatically if not yet in RTDB
    if (cleanExamId === ACTIVE_FLAGSHIP_EXAM_ID || cleanExamId === 'ftre_2026') {
      const blueprint = DEFAULT_CENTRE_EXAMS[cleanCentreId] || DEFAULT_CENTRE_EXAMS.bhubaneswar;
      try {
        await set(examRef, blueprint);
      } catch {
        // Non-fatal
      }
      return blueprint;
    }

    // Backward-compatibility fallback for legacy big-bang-edge-test callers
    if (cleanExamId === 'big-bang-edge-test' || cleanExamId === 'big_bang_2026') {
      return DEFAULT_CENTRE_EXAMS[cleanCentreId] || DEFAULT_CENTRE_EXAMS.bhubaneswar;
    }

    return null;
  } catch (err) {
    console.error(`Error fetching exam ${cleanExamId} for ${cleanCentreId}:`, err);
    return DEFAULT_CENTRE_EXAMS[cleanCentreId] || null;
  }
}

/**
 * Saves or updates an exam configuration for a centre
 */
export async function saveCentreExam(exam: CentreExamConfig): Promise<void> {
  const cleanCentreId = (exam.centreId || 'bhubaneswar').toLowerCase();
  const cleanExamId = (exam.id || ACTIVE_FLAGSHIP_EXAM_ID).trim().toLowerCase().replace(/[^a-z0-9_-]/g, '-');

  const examRef = ref(db, `centre_exams/${cleanCentreId}/${cleanExamId}`);
  const payload = {
    ...exam,
    id: cleanExamId,
    centreId: cleanCentreId,
    lastUpdatedAt: new Date().toISOString()
  };

  await set(examRef, payload);
}

/**
 * 1-Click Centre Date Slot Provisioning toggle for FTRE 2026
 * Lets each centre activate/deactivate Backup Ahead (20 Dec 2026), Main (27 Dec 2026), or Backup After (3 Jan 2027)
 */
export async function toggleCentreDateSlot(
  centreId: string,
  exam: CentreExamConfig,
  slotKey: 'slot1Active' | 'slot2Active',
  actorEmail?: string
): Promise<CentreExamConfig> {
  const currentProv = deriveProvisioningFromDates(exam.testDates || [], exam.dateProvisioning);
  const nextProv: DateSlotProvisioning = {
    ...currentProv,
    [slotKey]: !currentProv[slotKey]
  };

  // Safety guard: at least one date slot must remain active
  if (!nextProv.slot1Active && !nextProv.slot2Active) {
    throw new Error('At least one FTRE 2026 examination date must remain active for this centre.');
  }

  const nextTestDates = buildTestDatesFromProvisioning(nextProv, exam.testDates || []);
  const updatedExam: CentreExamConfig = {
    ...exam,
    testDates: nextTestDates,
    dateProvisioning: nextProv,
    lastUpdatedAt: new Date().toISOString(),
    lastUpdatedBy: actorEmail || exam.lastUpdatedBy || 'centre-admin@fiitjee.online'
  };

  const cleanCentreId = centreId.toLowerCase();
  await update(ref(db, `centre_exams/${cleanCentreId}/${exam.id}`), {
    testDates: nextTestDates,
    dateProvisioning: nextProv,
    lastUpdatedAt: updatedExam.lastUpdatedAt,
    lastUpdatedBy: updatedExam.lastUpdatedBy
  });

  return updatedExam;
}

/**
 * Toggles registration open/closed status for an exam
 */
export async function toggleExamRegistration(
  centreId: string,
  examId: string,
  isOpen: boolean
): Promise<void> {
  const cleanCentreId = centreId.toLowerCase();
  const examRef = ref(db, `centre_exams/${cleanCentreId}/${examId}`);
  await update(examRef, {
    registrationOpen: isOpen,
    lastUpdatedAt: new Date().toISOString()
  });
}

/**
 * Deletes an exam configuration from a centre
 */
export async function deleteCentreExam(centreId: string, examId: string): Promise<void> {
  const cleanCentreId = centreId.toLowerCase();
  const examRef = ref(db, `centre_exams/${cleanCentreId}/${examId}`);
  await remove(examRef);
}

/**
 * Calculates fee for an exam based on candidate's class
 */
export function calculateExamFeeForClass(
  examConfig: CentreExamConfig | null,
  className?: string
): number {
  if (!examConfig) return 250;
  if (!className) return examConfig.defaultFee || 250;

  // 1. Map via getClassOption canonical (e.g. '05th. Going to 06th.' -> 'Class V', '12th Passout' -> 'Class XII Passout')
  const opt = getClassOption(className);
  const canonical = opt.canonical;
  if (examConfig.classFees) {
    if (examConfig.classFees[canonical] !== undefined) {
      return examConfig.classFees[canonical];
    }
    if (canonical === 'Class XII Passout') {
      if (examConfig.classFees['Class XII'] !== undefined) return examConfig.classFees['Class XII'];
      if (examConfig.classFees['12th Passout'] !== undefined) return examConfig.classFees['12th Passout'];
    }
    if (examConfig.classFees[opt.label] !== undefined) {
      return examConfig.classFees[opt.label];
    }
  }

  const normalizedClass = className.startsWith('Class ') ? className : `Class ${className.toUpperCase()}`;
  if (examConfig.classFees && examConfig.classFees[normalizedClass] !== undefined) {
    return examConfig.classFees[normalizedClass];
  }

  // Check bare roman numerals (V, VI, etc.)
  const bare = className.toUpperCase().replace(/^CLASS\s*/, '').trim();
  const matchedKey = Object.keys(examConfig.classFees || {}).find(k => k.toUpperCase().includes(bare));
  if (matchedKey && examConfig.classFees[matchedKey] !== undefined) {
    return examConfig.classFees[matchedKey];
  }

  return examConfig.defaultFee || 250;
}
