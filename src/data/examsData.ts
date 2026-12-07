import { AdmissionExam } from '../types';

export interface BigBangClassItem {
  key: string;       // 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'
  canonical: string; // 'Class V', 'Class VI', ...
  label: string;     // '05th. Going to 06th.', '06th. Going to 07th.', ...
  code: string;      // '6052', '7052', ...
  fromGrade: string; // '05th'
  toGrade: string;   // '06th'
}

export const BIG_BANG_CLASSES: BigBangClassItem[] = [
  { key: 'V',    canonical: 'Class V',           label: '05th. Going to 06th.', code: '6052', fromGrade: '05th', toGrade: '06th' },
  { key: 'VI',   canonical: 'Class VI',          label: '06th. Going to 07th.', code: '7052', fromGrade: '06th', toGrade: '07th' },
  { key: 'VII',  canonical: 'Class VII',         label: '07th. Going to 08th.', code: '8052', fromGrade: '07th', toGrade: '08th' },
  { key: 'VIII', canonical: 'Class VIII',        label: '08th. Going to 09th.', code: '9052', fromGrade: '08th', toGrade: '09th' },
  { key: 'IX',   canonical: 'Class IX',          label: '09th. Going to 10th.', code: '1052', fromGrade: '09th', toGrade: '10th' },
  { key: 'X',    canonical: 'Class X',           label: '10th. Going to 11th.', code: '1152', fromGrade: '10th', toGrade: '11th' },
  { key: 'XI',   canonical: 'Class XI',          label: '11th. Going to 12th.', code: '1252', fromGrade: '11th', toGrade: '12th' },
  { key: 'XII',  canonical: 'Class XII Passout', label: '12th Passout',         code: '1352', fromGrade: '12th', toGrade: 'Passout' },
];

export const FTRE_CLASSES = BIG_BANG_CLASSES;

export function getClassOption(className?: any): BigBangClassItem {
  if (!className || typeof className !== 'string') return BIG_BANG_CLASSES[5]; // Default to 10th
  const c = className.trim().toUpperCase();

  // 1. Direct match on key, code, canonical, or label
  for (const item of BIG_BANG_CLASSES) {
    if (
      c === item.key ||
      c === item.code ||
      c === item.canonical.toUpperCase() ||
      c === item.label.toUpperCase()
    ) {
      return item;
    }
  }

  // 2. Specific class checks
  if (c.includes('6052') || c.includes('05TH') || c.includes('5TH') || c === '5' || c.includes('CLASS 5') || (c.includes('CLASS V') && !c.includes('VI') && !c.includes('VII') && !c.includes('VIII'))) {
    return BIG_BANG_CLASSES[0];
  }
  if (c.includes('7052') || c.includes('06TH') || c.includes('6TH') || c === '6' || c.includes('CLASS 6') || (c.includes('CLASS VI') && !c.includes('VII') && !c.includes('VIII'))) {
    return BIG_BANG_CLASSES[1];
  }
  if (c.includes('8052') || c.includes('07TH') || c.includes('7TH') || c === '7' || c.includes('CLASS 7') || (c.includes('CLASS VII') && !c.includes('VIII'))) {
    return BIG_BANG_CLASSES[2];
  }
  if (c.includes('9052') || c.includes('08TH') || c.includes('8TH') || c === '8' || c.includes('CLASS 8') || c.includes('CLASS VIII')) {
    return BIG_BANG_CLASSES[3];
  }
  if (c.includes('1052') || c.includes('09TH') || c.includes('9TH') || c === '9' || c.includes('CLASS 9') || c.includes('CLASS IX')) {
    return BIG_BANG_CLASSES[4];
  }
  if (c.includes('1152') || c.includes('10TH') || c === '10' || c.includes('CLASS 10') || (c.includes('CLASS X') && !c.includes('XI') && !c.includes('XII'))) {
    return BIG_BANG_CLASSES[5];
  }
  // 12th Passout / Dropper / 1352
  if (
    c.includes('1352') ||
    c.includes('PASSWOUT') ||
    c.includes('PASSOUT') ||
    c.includes('PASS') ||
    c.includes('DROPPER') ||
    (c.includes('12TH') && !c.includes('11TH')) ||
    c === '12' ||
    c.includes('CLASS 12') ||
    c.includes('XII')
  ) {
    return BIG_BANG_CLASSES[7];
  }
  // 11th Going to 12th / 1252
  if (
    c.includes('1252') ||
    c.includes('11TH') ||
    c === '11' ||
    c.includes('CLASS 11') ||
    (c.includes('CLASS XI') && !c.includes('XII')) ||
    (c.includes('XI') && !c.includes('XII') && !c.includes('IX'))
  ) {
    return BIG_BANG_CLASSES[6];
  }

  return BIG_BANG_CLASSES[5];
}

export const FTRE_2026_BROCHURE_URL = '/brochures/FTRE-2026-Exam-Brochure.pdf';

/**
 * Active Flagship National Scholarship Exam — FTRE 2026
 * Official Test Dates: 13th December 2026 (Sunday) & 27th December 2026 (Sunday)
 */
export const FTRE_2026_EXAM: AdmissionExam = {
  id: 'ftre-2026',
  name: 'FTRE 2026',
  fullBrandedName: 'FIITJEE Talent Reward Exam (FTRE 2026)',
  tagline: 'The Only, The Most Accurate & The Most Comprehensive Diagnostic Tool!',
  description: 'India’s flagship national diagnostic & admission cum scholarship exam for Students presently in Class V, VI, VII, VIII, IX, X & XI aiming for JEE Main, JEE Advanced, NEET, CUET, Olympiads & NTSE. Qualify for FIITJEE Classroom / Integrated School / Live Interactive Online Programs with Cash Scholarships & up to 100% Tuition Fee Waivers.',
  targetClasses: ['V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'],
  targetClassesDisplay: 'Class V · VI · VII · VIII · IX · X · XI',
  testDates: [
    '13th December 2026 (Sunday)',
    '27th December 2026 (Sunday)'
  ],
  modes: ['Offline', 'Proctored Online'],
  offlineCenters: [
    { city: 'Bhubaneswar', phone: '7682041257', address: 'MBS PUBLIC SCHOOL, PLOT NO 4 ,UNIT -9, BUDHA MANDIR COMPLEX ,BHUBANESWAR-751022' },
    { city: 'Ranchi', phone: '9835155509', address: '7th Floor, Hariom Tower, Circular Road, Ranchi - 834001 & Samraddhi Complex, Doranda' },
    { city: 'Dwarka', phone: '8527208022', address: 'Plot No. 6, Sector 12, Dwarka, New Delhi - 110075' },
    { city: 'Hyderabad (Madhapur)', phone: '9247551761', address: "H No: 1-98/7/17, Plot No: 17, Sy No: 74 & 75, Jai Hind Road, Beside Season's Swimming Pool, Madhapur, Hyderabad, Telangana- 500081" }
  ],
  year: '2026',
  registrationOpen: true,
  // Retain unified registrations ledger so all Admin CRM, Hall Tickets & Analytics work seamlessly
  registrationDbPath: 'registrations/big_bang_2026',
  registrationFee: 200,
  isFree: false
};

// Backward-compatible alias so all existing components/imports resolve directly to FTRE 2026
export const BIG_BANG_EXAM: AdmissionExam = FTRE_2026_EXAM;

export const FTRE_2026_IMPORTANT_DETAILS = {
  slot1Date: '13th December 2026 (Sunday)',
  slot2Date: '27th December 2026 (Sunday)',
  mainDate: '13th & 27th December 2026 (Sundays)',
  lastDateToRegister: '25th December 2026',
  resultDeclarationDate: '10th January 2027 (Sunday)',
  enrolmentSchedule: [
    { stage: 'Pre-Enrolment Counselling', window: '11th – 13th January 2027', fee: 'Complimentary' },
    { stage: 'Regular Enrolment Window (Lowest Fee)', window: '14th – 17th January 2027', fee: 'No Facilitation Fee' },
    { stage: 'Extended Enrolment Window I', window: '23rd – 24th January 2027', fee: '₹500 Facilitation Fee' },
    { stage: 'Extended Enrolment Window II', window: '30th – 31st January 2027', fee: '₹1,000 Facilitation Fee' },
    { stage: 'Final Enrolment Window III', window: '6th – 7th February 2027', fee: '₹1,500 Facilitation Fee' }
  ],
  feeSummary: [
    { group: 'Class V, VI & VII', fee: '₹200/- (incl. GST)', note: 'Going to Class VI, VII & VIII in 2027' },
    { group: 'Class VIII, IX, X & XI', fee: '₹300/- (incl. GST)', note: 'Going to Class IX, X, XI & XII in 2027' },
    { group: 'Existing FIITJEE Students (V–XI)', fee: 'NIL till 18th Dec 2026', note: '₹100/- thereafter (incl. GST)' }
  ]
};

export interface FtreScheduleGroup {
  classes: string;
  papers: { paper: string; subject: string; time: string; duration: string }[];
  optionalOlympiads: string;
}

export const FTRE_2026_SCHEDULE: FtreScheduleGroup[] = [
  {
    classes: 'Class V, VI & VII',
    papers: [
      { paper: 'Paper 1a', subject: 'IQ (NTSE)', time: '09:00 AM – 10:00 AM', duration: '60 mins' },
      { paper: 'Paper 1b', subject: 'IQ (HOTS)', time: '10:15 AM – 11:15 AM', duration: '60 mins' },
      { paper: 'Paper 2', subject: 'Science (PCB – NTSE)', time: '12:30 PM – 02:00 PM', duration: '90 mins' },
      { paper: 'Paper 3', subject: 'Mathematics (NTSE)', time: '02:15 PM – 03:45 PM', duration: '90 mins' }
    ],
    optionalOlympiads: 'Optional Online Olympiads (₹200 each): NSEJS & RMO'
  },
  {
    classes: 'Class VIII & IX',
    papers: [
      { paper: 'Paper 1a', subject: 'IQ (NTSE)', time: '09:00 AM – 10:00 AM', duration: '60 mins' },
      { paper: 'Paper 1b', subject: 'IQ (HOTS)', time: '10:00 AM – 11:00 AM', duration: '60 mins' },
      { paper: 'Paper 2', subject: 'Maths (Basic School, NTSE & NEET)', time: '11:45 AM – 12:45 PM', duration: '60 mins' },
      { paper: 'Paper 3', subject: 'Science-PCB (Basic School & NTSE)', time: '12:45 PM – 01:45 PM', duration: '60 mins' },
      { paper: 'Paper 4a', subject: 'JEE Main (PCM)', time: '02:45 PM – 03:30 PM', duration: '45 mins' },
      { paper: 'Paper 4b', subject: 'JEE Advanced (PCM)', time: '03:45 PM – 05:15 PM', duration: '90 mins' }
    ],
    optionalOlympiads: 'Optional Online Olympiads (₹200 each): NSEJS, RMO, Physics & Chemistry Olympiads (Class IX)'
  },
  {
    classes: 'Class X',
    papers: [
      { paper: 'Paper 1a', subject: 'IQ (JEE Main)', time: '09:00 AM – 10:00 AM', duration: '60 mins' },
      { paper: 'Paper 1b', subject: 'IQ (JEE Advanced)', time: '10:00 AM – 11:00 AM', duration: '60 mins' },
      { paper: 'Paper 2', subject: 'Science-PCB (Basic School, CUET & NEET)', time: '11:45 AM – 12:45 PM', duration: '60 mins' },
      { paper: 'Paper 3', subject: 'PCM (JEE Main)', time: '01:30 PM – 02:30 PM', duration: '60 mins' },
      { paper: 'Paper 4', subject: 'PCM (JEE Advanced)', time: '02:45 PM – 04:15 PM', duration: '90 mins' }
    ],
    optionalOlympiads: 'Optional Online Olympiads (₹200 each): NSEJS, Math, Astronomy, Physics & Chemistry'
  },
  {
    classes: 'Class XI',
    papers: [
      { paper: 'Paper 1a', subject: 'IQ (JEE Main)', time: '09:00 AM – 10:00 AM', duration: '60 mins' },
      { paper: 'Paper 1b', subject: 'IQ (JEE Advanced)', time: '10:00 AM – 11:00 AM', duration: '60 mins' },
      { paper: 'Paper 2', subject: 'Science-PCM (Basic School & CUET)', time: '11:45 AM – 12:45 PM', duration: '60 mins' },
      { paper: 'Paper 3', subject: 'PCM (JEE Main)', time: '01:30 PM – 02:30 PM', duration: '60 mins' },
      { paper: 'Paper 4', subject: 'PCM (JEE Advanced)', time: '02:45 PM – 04:15 PM', duration: '90 mins' }
    ],
    optionalOlympiads: 'Optional Online Olympiads (₹200 each): Math, Astronomy, Physics & Chemistry'
  }
];

export const FTRE_2026_SYLLABUS = [
  {
    classLabel: 'Class V',
    physics: 'Work, Force and Energy; Simple Machines; Our Universe',
    chemistry: 'States of Matter; Rocks and Minerals; Air and Water',
    biology: 'Plant Reproduction; Animals Everywhere; Food and Health; Safety and First Aid; Skeletal & Nervous System',
    maths: 'Large Numbers; Simplification; Factors & Multiples; Fractions & Decimals; Geometry & Mensuration; Percentage; Average'
  },
  {
    classLabel: 'Class VI',
    physics: 'Motion and Measurement of Distances; Light, Shadows and Reflections; Electricity and Circuits; Fun with Magnets',
    chemistry: 'Sorting Materials into Groups; Separation of Substances; Changes Around Us; Water; Air Around Us',
    biology: 'Food & Components; Getting to Know Plants; Body Movements; Living Organisms & Surroundings',
    maths: 'Knowing Our Numbers; Whole Numbers; Playing with Numbers; Basic Geometrical Ideas; Integers; Fractions & Decimals; Mensuration; Algebra; Ratio & Proportion'
  },
  {
    classLabel: 'Class VII',
    physics: 'Heat; Winds, Storms & Cyclones; Motion and Time; Electric Current & Its Effects; Light',
    chemistry: 'Acids, Bases and Salts; Physical and Chemical Changes; Water & Wastewater Story',
    biology: 'Nutrition in Plants & Animals; Respiration in Organisms; Transportation in Animals & Plants; Reproduction in Plants',
    maths: 'Integers; Fractions & Decimals; Simple Equations; Lines & Angles; Triangles & Congruence; Comparing Quantities; Rational Numbers; Perimeter & Area; Algebraic Expressions; Exponents & Powers'
  },
  {
    classLabel: 'Class VIII',
    physics: 'Force and Pressure; Friction; Sound; Chemical Effects of Electric Current; Light; Stars and the Solar System',
    chemistry: 'Synthetic Fibres & Plastics; Metals and Non-Metals; Coal and Petroleum; Combustion and Flame',
    biology: 'Crop Production; Microorganisms; Conservation of Plants & Animals; Cell Structure; Reproduction & Adolescence',
    maths: 'Rational Numbers; Linear Equations; Understanding Quadrilaterals; Squares & Cubes; Comparing Quantities; Algebraic Expressions & Identities; Mensuration; Exponents & Powers; Factorisation'
  },
  {
    classLabel: 'Class IX',
    physics: 'Motion; Force and Laws of Motion; Gravitation; Work and Energy; Sound',
    chemistry: 'Matter in Our Surroundings; Is Matter Around Us Pure; Atoms and Molecules; Structure of the Atom',
    biology: 'The Fundamental Unit of Life; Tissues; Diversity in Living Organisms; Why Do We Fall Ill; Natural Resources',
    maths: 'Number Systems; Polynomials; Coordinate Geometry; Linear Equations in Two Variables; Lines, Angles & Triangles; Quadrilaterals; Circles; Heron’s Formula; Surface Areas & Volumes; Statistics'
  },
  {
    classLabel: 'Class X',
    physics: 'Light – Reflection & Refraction; Human Eye & Colourful World; Electricity; Magnetic Effects of Electric Current',
    chemistry: 'Chemical Reactions & Equations; Acids, Bases & Salts; Metals & Non-Metals; Carbon & Its Compounds; Periodic Classification',
    biology: 'Life Processes; Control and Coordination; How Do Organisms Reproduce; Heredity and Evolution; Our Environment',
    maths: 'Real Numbers; Polynomials; Pair of Linear Equations; Quadratic Equations; Arithmetic Progressions; Triangles; Coordinate Geometry; Trigonometry & Applications; Circles; Areas & Volumes; Probability'
  },
  {
    classLabel: 'Class XI',
    physics: 'Units & Dimensions; Kinematics; Laws of Motion & Friction; Work, Energy & Power; Centre of Mass & Rotational Motion; Gravitation; Properties of Matter & Thermodynamics',
    chemistry: 'Mole Concept & Atomic Structure; Periodic Properties; Chemical Bonding; States of Matter; Thermodynamics; Chemical & Ionic Equilibrium; GOC & Hydrocarbons',
    biology: 'Not applicable (PCM Diagnostic Stream for JEE Main & Advanced)',
    maths: 'Sets, Relations & Functions; Quadratic Equations; Sequences & Series; Complex Numbers; Permutations & Combinations; Binomial Theorem; Straight Lines, Circles & Conic Sections; Trigonometry & Limits'
  }
];

export const FTRE_2026_CONCESSIONS = [
  { waiver: '50% Fee Waiver', eligibility: 'Children of Martyred Heroes (Defence / Police / Paramilitary) & Children of High Court / Supreme Court Judges' },
  { waiver: '25% Fee Waiver', eligibility: 'Students with Physical Disability (≥40%), Children of War-Disabled Defence Personnel, Girl Students (Putri Empowerment), SC / ST / OBC / GEN-EWS, School Teachers’ Children, IAS / IPS / IRS & Other Judges’ Children, FIITJEE Alumni & Siblings' }
];

import { calculateExamFeeForClass, DEFAULT_CENTRE_EXAMS, CentreExamConfig } from '../admin/utils/examUtils';

export function getRegistrationFeeForClass(
  className?: string,
  centreId?: string,
  examConfig?: CentreExamConfig | null
): number {
  if (examConfig) {
    return calculateExamFeeForClass(examConfig, className);
  }
  if (centreId && typeof centreId === 'string') {
    const cleanId = centreId.toLowerCase();
    const blueprint = DEFAULT_CENTRE_EXAMS[cleanId] || DEFAULT_CENTRE_EXAMS.bhubaneswar;
    return calculateExamFeeForClass(blueprint, className);
  }
  return calculateExamFeeForClass(null, className);
}

export const ADMISSION_EXAMS: AdmissionExam[] = [FTRE_2026_EXAM];
