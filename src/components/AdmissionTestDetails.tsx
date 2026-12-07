import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Calendar,
  PhoneCall,
  ShieldCheck,
  ArrowRight,
  Info,
  Building2,
  CreditCard,
  Clock,
  Award,
  BookOpen,
  FileDown,
  CheckCircle2,
  Percent
} from 'lucide-react';
import {
  FTRE_2026_BROCHURE_URL,
  FTRE_2026_IMPORTANT_DETAILS,
  FTRE_2026_SCHEDULE,
  FTRE_2026_SYLLABUS,
  FTRE_2026_CONCESSIONS
} from '../data/examsData';
import { CENTRES_CONFIG } from '../admin/utils/centreUtils';
import {
  getCentreExamById,
  CentreExamConfig,
  DEFAULT_CENTRE_EXAMS,
  ACTIVE_FLAGSHIP_EXAM_ID
} from '../admin/utils/examUtils';

interface AdmissionTestDetailsProps {
  onOpenBigBangModal: (centerName?: string) => void;
  onOpenFtreModal: () => void;
}

export const AdmissionTestDetails: React.FC<AdmissionTestDetailsProps> = ({
  onOpenBigBangModal
}) => {
  const [selectedCentreId, setSelectedCentreId] = useState<string>('bhubaneswar');
  const [examConfig, setExamConfig] = useState<CentreExamConfig>(
    DEFAULT_CENTRE_EXAMS.bhubaneswar
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [activeScheduleIdx, setActiveScheduleIdx] = useState<number>(2); // Default Class X
  const [activeSyllabusIdx, setActiveSyllabusIdx] = useState<number>(5); // Default Class X

  const selectedCentre = CENTRES_CONFIG[selectedCentreId] || CENTRES_CONFIG['bhubaneswar'];

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    getCentreExamById(selectedCentreId, ACTIVE_FLAGSHIP_EXAM_ID)
      .then((cfg) => {
        if (isMounted && cfg) {
          setExamConfig(cfg);
        }
      })
      .catch((err) => {
        console.error('Error loading centre exam in AdmissionTestDetails:', err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false; };
  }, [selectedCentreId]);

  return (
    <div className="space-y-12">
      {/* 1. Flagship Hero Banner — FTRE 2026 with Centre-Specific Blueprints & Date Provisioning */}
      <div className="bg-[#002147] text-white rounded-3xl border-2 border-[#ED1C24] p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-2xl -z-10 pointer-events-none" />

        {/* Centre Switcher Tabs */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-amber-300 shrink-0" />
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
              Select Examination Centre for Active Dates, Rates & Venues:
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-white/10 p-1 rounded-xl border border-white/10">
            {Object.entries(CENTRES_CONFIG).map(([cid, cProfile]) => (
              <button
                key={cid}
                type="button"
                onClick={() => setSelectedCentreId(cid)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedCentreId === cid
                    ? 'bg-[#ED1C24] text-white shadow-sm'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                {cProfile.name}
              </button>
            ))}
          </div>
        </div>

        {/* Banner Top Strip */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 border-b border-white/10 pb-6 mb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>National Diagnostic & Scholarship Exam</span>
              </div>
              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                examConfig.registrationOpen
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                  : 'bg-red-500/20 text-red-300 border border-red-400/30'
              }`}>
                {loading ? '● Syncing...' : examConfig.registrationOpen ? '● Registrations Open' : '● Registrations Paused by Centre'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white uppercase font-display leading-tight">
              {examConfig.fullBrandedName || 'FIITJEE Talent Reward Exam (FTRE 2026)'}
            </h1>
            <p className="text-xs sm:text-sm font-black text-amber-300 italic tracking-wide">
              "{examConfig.tagline || 'The Only, The Most Accurate & The Most Comprehensive Diagnostic Tool!'}" — FIITJEE {selectedCentre.name} Centre
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={() => onOpenBigBangModal(selectedCentre.name)}
              disabled={examConfig.registrationOpen === false}
              className="px-7 py-3.5 bg-[#ED1C24] hover:bg-[#d6171e] text-white font-extrabold text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{examConfig.registrationOpen ? `Register for ${selectedCentre.name}` : 'Registrations Paused'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={FTRE_2026_BROCHURE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <FileDown className="w-4 h-4 text-amber-300" />
              <span>Brochure PDF</span>
            </a>
          </div>
        </div>

        {/* Detailed Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 text-xs">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-2">
            <h3 className="font-black uppercase tracking-wider text-amber-300 text-[10px]">Test Objective & Benefits</h3>
            <p className="text-slate-300 leading-relaxed font-semibold">
              {examConfig.description}
            </p>
            <div className="pt-2 flex flex-wrap gap-1.5 text-[10px]">
              <span className="bg-emerald-500/15 text-emerald-300 border border-emerald-400/20 px-2 py-0.5 rounded font-bold">Cash Scholarships (Offline)</span>
              <span className="bg-amber-500/15 text-amber-300 border border-amber-400/20 px-2 py-0.5 rounded font-bold">Up to 100% Fee Waiver</span>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-2.5">
            <h3 className="font-black uppercase tracking-wider text-amber-300 text-[10px]">
              Active Dates at {selectedCentre.name} & Modes
            </h3>
            <div className="space-y-1.5 font-bold text-slate-200">
              {(examConfig.testDates && examConfig.testDates.length > 0 ? examConfig.testDates : [FTRE_2026_IMPORTANT_DETAILS.mainDate]).map((dt) => (
                <div key={dt} className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#ED1C24] shrink-0" />
                  <span>{dt}</span>
                </div>
              ))}
              <div className="flex items-center gap-1.5 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{examConfig.modes?.join(' & ') || 'Offline Center & Proctored Online'}</span>
              </div>
              <div className="text-[10px] text-slate-400 font-normal pt-1 space-y-0.5">
                <div>Last Date to Register: <strong className="text-white">{FTRE_2026_IMPORTANT_DETAILS.lastDateToRegister}</strong></div>
                <div>Result Declaration: <strong className="text-amber-300">{FTRE_2026_IMPORTANT_DETAILS.resultDeclarationDate}</strong></div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-2">
            <h3 className="font-black uppercase tracking-wider text-amber-300 text-[10px]">
              Designated Test Venue ({selectedCentre.name})
            </h3>
            {examConfig.venues && examConfig.venues.length > 0 ? (
              <div className="space-y-1.5">
                {examConfig.venues.map((v, i) => (
                  <div key={i} className="text-slate-200 font-semibold">
                    <div className="font-bold text-white">{v.name}</div>
                    {v.address && <div className="text-[11px] text-slate-400">{v.address}</div>}
                    {v.phone && <div className="text-[11px] text-amber-300 font-mono">Ph: {v.phone}</div>}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-slate-300 text-xs font-semibold">
                <div>FIITJEE {selectedCentre.name} Centre</div>
                <div className="text-slate-400 text-[10px]">{selectedCentre.address}</div>
                <div className="text-amber-300 text-[10px] font-mono mt-1">Ph: {selectedCentre.phoneNumbers[0]}</div>
              </div>
            )}
          </div>
        </div>

        {/* Class-wise Fee Schedule as configured for this centre */}
        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl mb-8 space-y-2.5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-amber-300" />
              <h3 className="text-xs font-black uppercase tracking-wider text-amber-300">
                Official Class-Wise Registration Fee ({selectedCentre.name} Centre)
              </h3>
            </div>
            <span className="text-[10px] text-slate-300">Inclusive of GST · Existing FIITJEE Students: NIL till 18th Dec 2026 (₹100 thereafter)</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {Object.entries(examConfig.classFees || {
              'Class V': 200,
              'Class VI': 200,
              'Class VII': 200,
              'Class VIII': 300,
              'Class IX': 300,
              'Class X': 300,
              'Class XI': 300,
              'Class XII Passout': 300
            }).map(([cls, fee]) => (
              <div key={cls} className="bg-white/10 border border-white/10 rounded-xl p-2.5 text-center">
                <div className="text-[10px] text-slate-300 font-bold uppercase">{cls}</div>
                <div className="text-base font-black text-white font-mono mt-0.5">₹{fee}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Participating Centres Contact Grid */}
        <div>
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3.5">
            Participating Centres & Direct Helplines (Click to Switch Particulars)
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(CENTRES_CONFIG).map(([cid, center]) => (
              <button
                key={cid}
                type="button"
                onClick={() => setSelectedCentreId(cid)}
                className={`border rounded-xl p-4 flex flex-col justify-between text-left transition-all cursor-pointer group ${
                  selectedCentreId === cid
                    ? 'bg-white/15 border-amber-400 ring-1 ring-amber-400 shadow-md'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="block text-[11px] font-black uppercase text-white group-hover:text-amber-300 transition-colors">
                      {center.name} Centre
                    </span>
                    {selectedCentreId === cid && (
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    )}
                  </div>
                  <span className="block text-[10px] text-slate-400 line-clamp-1">{center.address}</span>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-mono font-black text-[#ED1C24] group-hover:text-red-400">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{center.phoneNumbers[0]}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. FTRE 2026 Exam Schedule & Paper Pattern (From Official Brochure Pages 10–13) */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <Clock className="w-5 h-5 text-[#ED1C24]" />
            <div>
              <h2 className="text-xl font-black text-[#002147] tracking-tight uppercase">
                FTRE 2026 Test Schedule & Paper Pattern
              </h2>
              <p className="text-xs text-slate-500">Official paper-wise diagnostic timetable from the FTRE Brochure</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FTRE_2026_SCHEDULE.map((grp, idx) => (
              <button
                key={grp.classes}
                type="button"
                onClick={() => setActiveScheduleIdx(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeScheduleIdx === idx
                    ? 'bg-[#002147] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {grp.classes}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-y border-slate-200 text-slate-600 uppercase text-[10px]">
                <th className="py-3 px-4 text-left font-black">Paper</th>
                <th className="py-3 px-4 text-left font-black">Diagnostic Focus / Subjects</th>
                <th className="py-3 px-4 text-left font-black">Timings</th>
                <th className="py-3 px-4 text-right font-black">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FTRE_2026_SCHEDULE[activeScheduleIdx].papers.map((p) => (
                <tr key={p.paper} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-black text-[#ED1C24]">{p.paper}</td>
                  <td className="py-3 px-4 font-bold text-[#002147]">{p.subject}</td>
                  <td className="py-3 px-4 font-mono text-slate-700">{p.time}</td>
                  <td className="py-3 px-4 text-right font-semibold text-slate-600">{p.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 font-semibold flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-600 shrink-0" />
          <span>{FTRE_2026_SCHEDULE[activeScheduleIdx].optionalOlympiads}</span>
        </div>
      </div>

      {/* 3. FTRE 2026 Syllabus Explorer (Class V to XI — Brochure Pages 14–15) */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#002147]" />
            <div>
              <h2 className="text-xl font-black text-[#002147] tracking-tight uppercase">
                FTRE 2026 Class-Wise Syllabus
              </h2>
              <p className="text-xs text-slate-500">NCERT-aligned Physics, Chemistry, Biology & Mathematics diagnostic topics</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FTRE_2026_SYLLABUS.map((item, idx) => (
              <button
                key={item.classLabel}
                type="button"
                onClick={() => setActiveSyllabusIdx(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeSyllabusIdx === idx
                    ? 'bg-[#ED1C24] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {item.classLabel}
              </button>
            ))}
          </div>
        </div>

        {(() => {
          const syl = FTRE_2026_SYLLABUS[activeSyllabusIdx];
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-black uppercase text-[10px] tracking-wider text-[#ED1C24]">Physics</div>
                <p className="text-slate-700 font-medium leading-relaxed">{syl.physics}</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-black uppercase text-[10px] tracking-wider text-emerald-700">Chemistry</div>
                <p className="text-slate-700 font-medium leading-relaxed">{syl.chemistry}</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-black uppercase text-[10px] tracking-wider text-[#002147]">Mathematics</div>
                <p className="text-slate-700 font-medium leading-relaxed">{syl.maths}</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-black uppercase text-[10px] tracking-wider text-purple-700">Biology / Stream Note</div>
                <p className="text-slate-700 font-medium leading-relaxed">{syl.biology}</p>
              </div>
            </div>
          );
        })()}
      </div>

      {/* 4. Enrolment Windows & Special Fee Concessions (Brochure Pages 9 & 22) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Calendar className="w-5 h-5 text-[#ED1C24]" />
            <h3 className="text-base font-black text-[#002147] uppercase tracking-tight">
              Post-FTRE Enrolment Schedule (2027 Session)
            </h3>
          </div>
          <div className="space-y-2.5 text-xs">
            {FTRE_2026_IMPORTANT_DETAILS.enrolmentSchedule.map((row) => (
              <div key={row.stage} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/80 gap-2">
                <div>
                  <div className="font-bold text-[#002147]">{row.stage}</div>
                  <div className="text-[11px] text-slate-500">{row.window}</div>
                </div>
                <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 shrink-0">
                  {row.fee}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Percent className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-black text-[#002147] uppercase tracking-tight">
              Special Fee Concessions & Early Joining Benefits
            </h3>
          </div>
          <div className="space-y-3 text-xs">
            {FTRE_2026_CONCESSIONS.map((item) => (
              <div key={item.waiver} className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="font-black text-emerald-800 uppercase tracking-wider">{item.waiver}</div>
                <p className="text-slate-700 font-medium leading-relaxed">{item.eligibility}</p>
              </div>
            ))}
            <div className="p-3.5 rounded-xl bg-[#002147] text-white space-y-1.5">
              <div className="font-black text-amber-300 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Why Appear in FTRE 2026?</span>
              </div>
              <p className="text-[11px] text-slate-200 leading-relaxed">
                Exclusive <strong>Cash Scholarships</strong> (available only through FTRE Offline/CBT), lowest program fee for the 2027 academic session, top starting batch peer group, and early syllabus completion.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Other Scheduled Admission Tests Section */}
      <div className="space-y-6">
        <div className="border-b border-slate-200 pb-3 flex items-center gap-2">
          <Info className="w-5 h-5 text-[#002147]" />
          <h2 className="text-xl font-black text-[#002147] tracking-tight uppercase">
            Other Diagnostic & Admission Test Schedules
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Archived BBET 2026 */}
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[9px] font-black bg-slate-200 text-slate-700 px-2 py-0.5 rounded uppercase tracking-wider">
                Concluded Cycle
              </span>
              <h3 className="text-base font-extrabold text-[#002147]">Big Bang Edge Test 2026</h3>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                October 2026 cycle has concluded. Students seeking admission & scholarships for 2027 should register for FTRE 2026.
              </p>
              <div className="text-[11px] font-bold text-slate-600">
                Held on: <span className="text-slate-800">11th & 18th October 2026</span>
              </div>
            </div>
            <button
              onClick={() => onOpenBigBangModal(selectedCentre.name)}
              className="mt-5 w-full py-2 bg-[#ED1C24] hover:bg-[#d6171e] text-white font-bold text-xs uppercase tracking-wide rounded-lg transition-colors cursor-pointer"
            >
              Register for FTRE 2026 Instead
            </button>
          </div>

          {/* Dronacharya - 1 */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between hover:shadow-md transition-all">
            <div className="space-y-3">
              <span className="text-[9px] font-black bg-slate-100 border border-slate-300 text-slate-700 px-2 py-0.5 rounded uppercase tracking-wider">
                Session Commencement
              </span>
              <h3 className="text-base font-extrabold text-[#002147]">Dronacharya - 1 (2027)</h3>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Early-commencement diagnostic evaluation designed to select mentoring streams and concepts.
              </p>
              <div className="text-[11px] font-bold text-slate-700">
                Tentative: <span className="text-slate-900">February 2027</span>
              </div>
            </div>
            <button
              onClick={() => onOpenBigBangModal(selectedCentre.name)}
              className="mt-5 w-full py-2 bg-slate-100 hover:bg-slate-200 text-[#002147] font-bold text-xs uppercase tracking-wide rounded-lg transition-colors cursor-pointer"
            >
              Appear in FTRE 2026 Early
            </button>
          </div>

          {/* EVT */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between hover:shadow-md transition-all">
            <div className="space-y-3">
              <span className="text-[9px] font-black bg-slate-100 border border-slate-300 text-slate-700 px-2 py-0.5 rounded uppercase tracking-wider">
                Bridge Program Selector
              </span>
              <h3 className="text-base font-extrabold text-[#002147]">Escape Velocity Test (EVT)</h3>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Seamless selection test bridging regular school curricula with specialized competitive mechanics.
              </p>
              <div className="text-[11px] font-bold text-slate-700">
                Tentative: <span className="text-slate-900">March – April 2027</span>
              </div>
            </div>
            <button
              onClick={() => onOpenBigBangModal(selectedCentre.name)}
              className="mt-5 w-full py-2 bg-slate-100 hover:bg-slate-200 text-[#002147] font-bold text-xs uppercase tracking-wide rounded-lg transition-colors cursor-pointer"
            >
              Appear in FTRE 2026 Early
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
