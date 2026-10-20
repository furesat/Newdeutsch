// /akademie/* — private IT-Techniker Akademie. Access is decided by the server (/api/academy → Supabase
// academy_members under RLS); non-members are redirected home and never receive the content.
import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Button, Skeleton } from '@/components/ui/primitives';
import { useAuth } from '@/lib/auth';
import { loadCatalog, type AcademyError } from '@/academy/client';
import type { AcademyCatalog } from '@/academy/types';
import { AcademyProvider } from './AcademyContext';
import { useAcademyAccess } from './useAcademyAccess';
import { useAcademyText } from './copy';
import AcademyHome from './Home';
import LessonView from './LessonView';
import { ExamPage, LabList, LabPage, ReviewPage, ScenarioList, ScenarioPage } from './Pages';

function Loading() {
  const tx = useAcademyText();
  return (
    <div className="space-y-4 p-4 pt-8" aria-busy="true">
      <p className="sr-only">{tx('loading')}</p>
      <Skeleton className="h-8 w-1/2" />
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-24 w-full" />
    </div>
  );
}

export default function AcademyApp() {
  const tx = useAcademyText();
  const auth = useAuth();
  const access = useAcademyAccess();
  const [catalog, setCatalog] = useState<AcademyCatalog | AcademyError | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!access?.member) return;
    let alive = true;
    void loadCatalog().then((c) => alive && setCatalog(c));
    return () => {
      alive = false;
    };
  }, [access?.member, attempt]);

  if (!access) return <Loading />;
  if (!access.member || auth.status !== 'signedIn' || !auth.userId) return <Navigate to="/app" replace />;
  if (!catalog) return <Loading />;
  if (typeof catalog === 'string')
    return (
      <div className="space-y-3 p-4 pt-8 text-center">
        <p>{tx('loadError')}</p>
        <Button
          onClick={() => {
            setCatalog(null);
            setAttempt((n) => n + 1);
          }}
        >
          {tx('retry')}
        </Button>
      </div>
    );

  return (
    <AcademyProvider userId={auth.userId} catalog={catalog} aiConfigured={access.aiConfigured} fallback={<Loading />}>
      <Routes>
        <Route index element={<AcademyHome />} />
        <Route path="lektion/:id" element={<LessonView />} />
        <Route path="gespraeche" element={<ScenarioList />} />
        <Route path="gespraeche/:id" element={<ScenarioPage />} />
        <Route path="wortschatz" element={<ReviewPage />} />
        <Route path="labor" element={<LabList />} />
        <Route path="labor/:id" element={<LabPage />} />
        <Route path="pruefung" element={<ExamPage />} />
        <Route path="*" element={<Navigate to="/akademie" replace />} />
      </Routes>
    </AcademyProvider>
  );
}
