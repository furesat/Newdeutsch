import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { Layout } from '@/components/Layout';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Skeleton } from '@/components/ui/primitives';

const Onboarding = lazy(() => import('@/pages/Onboarding'));
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const Curriculum = lazy(() => import('@/pages/Curriculum'));
const ModuleDetail = lazy(() => import('@/pages/ModuleDetail'));
const LessonPage = lazy(() => import('@/pages/LessonPage'));
const Review = lazy(() => import('@/pages/Review'));
const Exam = lazy(() => import('@/pages/Exam'));
const Dictionary = lazy(() => import('@/pages/Dictionary'));
const Grammar = lazy(() => import('@/pages/Grammar'));
const Profile = lazy(() => import('@/pages/Profile'));
const Settings = lazy(() => import('@/pages/Settings'));

function useTheme() {
  const settings = useStore((s) => s.settings);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', settings.theme === 'dark');
    root.style.setProperty('--font-scale', String(settings.fontScale));
    root.classList.toggle('reduce-motion', settings.reduceMotion);
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', settings.theme === 'dark' ? '#15151F' : '#E63946');
  }, [settings.theme, settings.fontScale, settings.reduceMotion]);
}

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div className="space-y-4 p-4 pt-8">
      <Skeleton className="h-8 w-1/2" />
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-24 w-full" />
    </div>
  );
}

export default function App() {
  const hydrate = useStore((s) => s.hydrate);
  const hydrated = useStore((s) => s.hydrated);
  const onboarded = useStore((s) => s.settings.onboarded);

  useTheme();

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  if (!hydrated) {
    return (
      <div className="grid min-h-[100dvh] place-items-center bg-bg">
        <div className="flex flex-col items-center gap-3">
          <div className="grid h-16 w-16 animate-pulse place-items-center rounded-2xl bg-primary text-2xl font-black text-white">
            DW
          </div>
          <p className="text-sm text-muted">DeutschWeg yükleniyor…</p>
        </div>
      </div>
    );
  }

  const reduceMotion = useStore((s) => s.settings.reduceMotion);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>
        <ScrollTop />
        <Layout>
          <Suspense fallback={<PageFallback />}>
            <Routes>
            <Route path="/onboarding" element={<Onboarding />} />
            <Route
              path="/"
              element={onboarded ? <Dashboard /> : <Navigate to="/onboarding" replace />}
            />
            <Route path="/curriculum" element={<Curriculum />} />
            <Route path="/module/:id" element={<ModuleDetail />} />
            <Route path="/lesson/:id" element={<LessonPage />} />
            <Route path="/review" element={<Review />} />
            <Route path="/exam" element={<Exam />} />
            <Route path="/dictionary" element={<Dictionary />} />
            <Route path="/grammar" element={<Grammar />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Layout>
      </MotionConfig>
    </ErrorBoundary>
  );
}
