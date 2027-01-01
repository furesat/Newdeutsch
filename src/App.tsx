import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { Layout } from '@/components/Layout';
import { MusicPlayerProvider } from '@/features/music/MusicPlayer';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Skeleton } from '@/components/ui/primitives';
import { applyAppearance } from '@/lib/theme';
import { setAzureVoice } from '@/lib/tts';
import { usePageMeta } from '@/lib/pageMeta';
import { useTrackNavHistory } from '@/lib/navHistory';
import { startAuth, useAuth } from '@/lib/auth';
import { LoginScreen } from '@/features/auth/LoginScreen';
import { GuestGuard } from '@/features/auth/GuestGuard';
import { AccountProfileGate } from '@/features/auth/AccountProfileGate';
import { BrandMark } from '@/components/ui/BrandMark';
import { isNativeApp } from '@/lib/pwa';
import { hasLinkKey, isTeacherPath, isTeamPath, pendingJoin, pendingTeacher, TEACHER_PATH, TEAM_HOME, useMembership, useTeamAccess } from '@/lib/teamAccess';
import { syncNow } from '@/lib/sync';
import { TeamLink } from '@/features/team/TeamLink';
import { useTeamContent } from '@/features/team/useTeamContent';
import { showEderPresentation } from '@/features/team/presentationRoute';

const Landing = lazy(() => import('@/pages/Landing'));
const EderPresentation = lazy(() => import('@/pages/EderPresentation'));
const Impressum = lazy(() => import('@/pages/Impressum'));
const Privacy = lazy(() => import('@/pages/Privacy'));
const Onboarding = lazy(() => import('@/pages/Onboarding'));
const Dashboard = lazy(() => import('@/pages/Dashboard'));
const GulbenPlan = lazy(() => import('@/pages/GulbenPlan'));
const Curriculum = lazy(() => import('@/pages/Curriculum'));
const ModuleDetail = lazy(() => import('@/pages/ModuleDetail'));
const LessonPage = lazy(() => import('@/pages/LessonPage'));
const Review = lazy(() => import('@/pages/Review'));
const Mistakes = lazy(() => import('@/pages/Mistakes'));
const Articles = lazy(() => import('@/pages/Articles'));
const Path = lazy(() => import('@/pages/Path'));
const Listen = lazy(() => import('@/pages/Listen'));
const Exam = lazy(() => import('@/pages/Exam'));
const Dictionary = lazy(() => import('@/pages/Dictionary'));
const Vocabulary = lazy(() => import('@/pages/Vocabulary'));
const Grammar = lazy(() => import('@/pages/Grammar'));
const MusicLibrary = lazy(() => import('@/pages/Music'));
const SongStudy = lazy(() => import('@/pages/SongStudy'));
const C1Curriculum = lazy(() => import('@/pages/C1Curriculum'));
const C1ModulePage = lazy(() => import('@/pages/C1ModulePage'));
const C1LessonPage = lazy(() => import('@/pages/C1LessonPage'));
const C1TestPage = lazy(() => import('@/pages/C1TestPage'));
const C1Reference = lazy(() => import('@/pages/C1Reference'));
const Speaking = lazy(() => import('@/pages/Speaking'));
const Profile = lazy(() => import('@/pages/Profile'));
const More = lazy(() => import('@/pages/More'));
const Settings = lazy(() => import('@/pages/Settings'));
const Academy = lazy(() => import('@/features/academy/AcademyApp'));
// Personel bölümü (özel bağlantı, docs/EDER_TEAM.md).
const TeamHome = lazy(() => import('@/features/team/TeamHome'));
const EarRound = lazy(() => import('@/features/team/EarRound'));
const PlaceGuide = lazy(() => import('@/features/team/PlaceGuide'));
const Pictures = lazy(() => import('@/features/team/PicturesPage'));
const TeacherLogin = lazy(() => import('@/features/team/TeacherLogin'));
const TeacherPanel = lazy(() => import('@/features/team/TeacherPanel'));
const TeamJoin = lazy(() => import('@/features/team/TeamJoin'));
const Games = lazy(() => import('@/pages/Games'));
const GamePlay = lazy(() => import('@/pages/GamePlay'));
// Private standalone game (own look, no Deutsch da! chrome or account); see docs/estate-wars.
const EstateWars = lazy(() => import('@/features/estate-wars/EstateWarsApp'));

function useTheme() {
  const theme = useStore((s) => s.settings.theme);
  const fontScale = useStore((s) => s.settings.fontScale);
  const reduceMotion = useStore((s) => s.settings.reduceMotion);
  const profiles = useStore((s) => s.settings.profiles);
  const activeId = useStore((s) => s.settings.activeProfileId);
  const accent = (profiles.find((p) => p.id === activeId) ?? profiles[0])?.accent ?? 'red';

  useEffect(() => {
    applyAppearance(theme, accent, fontScale, reduceMotion);
    if (theme !== 'system' || typeof window === 'undefined' || !window.matchMedia) return;
    // Sistem temasında işletim sistemi açık/koyu değişimini canlı yansıt.
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyAppearance(theme, accent, fontScale, reduceMotion);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [theme, accent, fontScale, reduceMotion]);
}

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    try {
      window.scrollTo({ top: 0 });
    } catch {
      // jsdom / eski Safari: sessizce yoksay.
    }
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

function Splash() {
  return (
    <div className="grid min-h-[100dvh] place-items-center bg-bg">
      <div className="flex flex-col items-center gap-3">
        <BrandMark size={64} className="animate-pulse" />
        <p className="text-sm text-muted">Deutsch da! yükleniyor…</p>
      </div>
    </div>
  );
}

// Read once at load: Supabase OAuth / e-mail confirmation returns with these params.
const AUTH_RETURN = typeof window !== 'undefined' && /[?&#](code|access_token|error_description|type=signup)=?/.test(window.location.search + window.location.hash);

export default function App() {
  const hydrate = useStore((s) => s.hydrate);
  const hydrated = useStore((s) => s.hydrated);
  const onboarded = useStore((s) => s.settings.onboarded);
  const reduceMotion = useStore((s) => s.settings.reduceMotion);

  const useAzure = useStore((s) => s.settings.useAzureVoice);

  const auth = useAuth();
  const { pathname, search, hash } = useLocation();
  const teamAccess = useTeamAccess();
  const membership = useMembership();
  // Genel ana sayfa Türkçe örnekler gösterir; başka dilde öğrenen personelin ana sayfası /eder.
  const courseLang = useStore((s) => s.settings.courseLang ?? 'tr');
  const isEderPresentation = !isNativeApp() && showEderPresentation({ pathname, search, hasInvite: hasLinkKey(hash), hasAccess: teamAccess, hasMembership: !!membership, pendingJoin: pendingJoin.has(), signedIn: auth.status === 'signedIn' });
  const teamContent = useTeamContent(!isEderPresentation && (teamAccess || !!membership || pathname.startsWith('/eder') || isTeamPath(pathname) || courseLang === 'es' || courseLang === 'de'));

  useTheme();
  usePageMeta(isEderPresentation);
  useTrackNavHistory();

  useEffect(() => {
    startAuth();
  }, []);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  // Bağlantı kopukken yapılan dersler internet gelince hesaba yazılır.
  useEffect(() => {
    const push = () => void syncNow();
    window.addEventListener('online', push);
    return () => window.removeEventListener('online', push);
  }, []);

  useEffect(() => {
    setAzureVoice(useAzure !== false);
  }, [useAzure]);

  // Estate Wars is isolated from the learning app: no login gate, profile, layout or loading brand.
  if (pathname === '/private/estate-wars' || pathname.startsWith('/private/estate-wars/')) {
    return (
      <ErrorBoundary>
        <Suspense fallback={<div className="fixed inset-0 bg-[#072822]" />}>
          <EstateWars />
        </Suspense>
      </ErrorBoundary>
    );
  }

  if (!hydrated || auth.status === 'loading') return <Splash />;

  // Eder team presentation (four languages), outside authentication/layout. Invitations and members still take the original route.
  if (isEderPresentation) return (
    <ErrorBoundary><Suspense fallback={<PageFallback />}><EderPresentation /></Suspense></ErrorBoundary>
  );

  // Tanıtım sayfası (docs/LANDING_PLAN.md): /welcome ve / (web), uygulama düzeninin dışında.
  // Since 2026-10-20 the app lives at /app; / is always the landing on the web (iOS shell → /app).
  // Coming back from an OAuth / e-mail link at the root opens the app instead of the landing.
  const showLanding = pathname === '/welcome' || (pathname === '/' && !isNativeApp() && !(AUTH_RETURN && auth.status === 'signedIn'));
  if (showLanding || pathname === '/impressum' || pathname === '/datenschutz') {
    return (
      <ErrorBoundary>
        <Suspense fallback={<PageFallback />}>
          {showLanding ? <Landing /> : pathname === '/datenschutz' ? <Privacy /> : <Impressum />}
        </Suspense>
      </ErrorBoundary>
    );
  }

  if (auth.status === 'signedIn' && (pathname === '/app' || pathname === '/onboarding') && pendingTeacher.has()) return <Navigate to={TEACHER_PATH} replace />;

  // Personel girişten (Google, e-posta onayı) /app'e döner: kurulumu bitmediyse /eder'de sürsün.
  if (auth.status === 'signedIn' && (pathname === '/app' || pathname === '/onboarding') && (pendingJoin.has() || (teamAccess && !membership && !onboarded)))
    return <Navigate to={TEAM_HOME} replace />;

  // Personel bölümü: bağlantı anahtarı, hesap (misafir olmaz), sonra kısa kurulum. Hazır olunca normal düzende açılır.
  const teamLogin = auth.status === 'signedOut' || auth.status === 'guest';
  if (isTeamPath(pathname) && (!teamAccess || teamLogin || !membership)) {
    return (
      <ErrorBoundary>
        <Suspense fallback={<PageFallback />}>
          {teamLogin ? <TeamJoin /> : <AccountProfileGate><TeamJoin /></AccountProfileGate>}
        </Suspense>
      </ErrorBoundary>
    );
  }

  if (isTeacherPath(pathname) && teamLogin)
    return (
      <ErrorBoundary>
        <Suspense fallback={<PageFallback />}>
          <TeacherLogin />
        </Suspense>
      </ErrorBoundary>
    );

  if (!teamContent) return <Splash />;

  // Supabase yapılandırılmışsa: oturum yoksa ve misafir seçilmediyse giriş ekranı.
  if (auth.status === 'signedOut') {
    return (
      <ErrorBoundary>
        <LoginScreen />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <AccountProfileGate>
      <MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>
        <ScrollTop />
        <MusicPlayerProvider>
        <Layout>
          <Suspense fallback={<PageFallback />}>
            <GuestGuard>
            <Routes>
            {/* Normally rendered above, outside the Layout; kept here so the route list stays complete. */}
            <Route path="/welcome" element={<Landing />} />
            <Route path="/impressum" element={<Impressum />} />
            <Route path="/datenschutz" element={<Privacy />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/" element={<Navigate to="/app" replace />} />
            <Route
              path="/app"
              element={membership && courseLang !== 'tr' ? <Navigate to={TEAM_HOME} replace /> : onboarded ? <><TeamLink variant="home" /><Dashboard /></> : <Navigate to="/onboarding" replace />}
            />
            <Route path="/curriculum" element={<Curriculum />} />
            <Route path="/gulben" element={<GulbenPlan />} />
            {/* Personel bağlantısı gerekir (yukarıdaki kapı); noindex, sitemap'te yok. */}
            <Route path="/eder" element={<TeamHome />} />
            <Route path="/eder-collection" element={<Navigate to={TEAM_HOME} replace />} />
            <Route path="/eder/ort" element={<PlaceGuide />} />
            <Route path="/eder/bilder" element={<Pictures />} />
            <Route path="/eder/hoeren" element={<EarRound />} />
            {/* Öğretmen: yetki veritabanında (team_role()); personel bağlantısı istemez. */}
            <Route path="/eder/lehrer" element={<TeacherPanel />} />
            <Route path="/module/:id" element={<ModuleDetail />} />
            <Route path="/lesson/:id" element={<LessonPage />} />
            <Route path="/review" element={<Review />} />
            <Route path="/mistakes" element={<Mistakes />} />
            <Route path="/artikel" element={<Articles />} />
            <Route path="/path" element={<Path />} />
            <Route path="/unterwegs" element={<Listen />} />
            <Route path="/exam" element={<Exam />} />
            <Route path="/dictionary" element={<Dictionary />} />
            <Route path="/vocabulary" element={<Vocabulary />} />
            <Route path="/grammar" element={<Grammar />} />
            <Route path="/music" element={<MusicLibrary />} />
            <Route path="/music/:id" element={<SongStudy />} />
            <Route path="/c1" element={<C1Curriculum />} />
            <Route path="/c1/reference" element={<C1Reference />} />
            <Route path="/c1/module/:moduleId" element={<C1ModulePage />} />
            <Route path="/c1/lesson/:lessonId" element={<C1LessonPage />} />
            <Route path="/c1/test/:moduleId" element={<C1TestPage />} />
            <Route path="/sprechen" element={<Speaking />} />
            <Route path="/spiele" element={<Games />} />
            <Route path="/spiele/:id" element={<GamePlay />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/more" element={<More />} />
            <Route path="/settings" element={<Settings />} />
            {/* Private: server-checked membership (api/academy.ts); not in sitemap, noindex. */}
            <Route path="/akademie/*" element={<Academy />} />
            <Route path="*" element={<Navigate to="/app" replace />} />
            </Routes>
            </GuestGuard>
          </Suspense>
        </Layout>
        </MusicPlayerProvider>
      </MotionConfig>
      </AccountProfileGate>
    </ErrorBoundary>
  );
}
