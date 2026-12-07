import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useStudentAuth } from '../hooks/useStudentAuth';
import { FiitjeeLogo } from '../../components/FiitjeeLogo';
import { establishBhubaneswarSsoSession } from '../../admin/utils/bhubaneswarSso';

interface StudentProtectedRouteProps {
  children: React.ReactNode;
}

export const StudentProtectedRoute: React.FC<StudentProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, loading, student, firebaseUser, isDeveloper } = useStudentAuth();
  const location = useLocation();
  const isLegacyOverride = new URLSearchParams(location.search).get('legacy') === 'true';

  const isBhubaneswarStudent = React.useMemo(() => {
    if (!student) return false;
    if (student.preferredCentreId === 'bhubaneswar') return true;
    if (student.city && student.city.toLowerCase().includes('bhubaneswar')) return true;
    const exams = student.registeredExams ? (Object.values(student.registeredExams) as any[]) : [];
    for (const ex of exams) {
      if (
        ex?.centreId === 'bhubaneswar' ||
        ex?.selectedCenter?.toLowerCase().includes('bhubaneswar') ||
        ex?.rollNo?.includes('73733')
      ) {
        return true;
      }
    }
    return false;
  }, [student]);

  const shouldRedirectToBhubaneswarOS =
    !loading &&
    isAuthenticated &&
    isBhubaneswarStudent &&
    !isDeveloper &&
    !isLegacyOverride;

  useEffect(() => {
    if (shouldRedirectToBhubaneswarOS && student) {
      let cancelled = false;
      (async () => {
        const exams = student.registeredExams ? (Object.values(student.registeredExams) as any[]) : [];
        const primaryExam = exams[0];
        await establishBhubaneswarSsoSession(firebaseUser, {
          role: 'student',
          email: student.email || firebaseUser?.email || 'scholar@fiitjee.online',
          name: student.fullName || 'FIITJEE Bhubaneswar Scholar',
          rollNo: primaryExam?.rollNo || '',
          batchName: `${student.currentClass || 'Classroom Program'} — Bhubaneswar [73]`,
        });
        if (!cancelled) {
          window.location.replace('/bhubaneswar/sis/dashboard');
        }
      })();
      return () => {
        cancelled = true;
      };
    }
  }, [shouldRedirectToBhubaneswarOS, student, firebaseUser]);

  if (loading || shouldRedirectToBhubaneswarOS) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center p-4">
        <FiitjeeLogo variant="dark" size="md" />
        <div className="mt-6 flex items-center gap-2 text-xs font-bold text-slate-500">
          <div className="w-4 h-4 border-2 border-[#ED1C24] border-t-transparent rounded-full animate-spin" />
          <span>
            {shouldRedirectToBhubaneswarOS
              ? 'Opening FIITJEE Bhubaneswar Student Campus OS...'
              : 'Verifying student session...'}
          </span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={`/student/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }

  return <>{children}</>;
};
