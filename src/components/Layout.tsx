import { NavLink, useLocation, useNavigate, Link } from 'react-router-dom';
import { AcademyNavItem } from '@/features/academy/AcademyNavItem';
import { TeamLink } from '@/features/team/TeamLink';
import { useT, type MessageKey } from '@/i18n';
import { songsEnabled } from '@/lib/contentRights';
import { useHiddenEntry } from '@/lib/turkishOnly';
import { planDay } from '@/features/gulben/schedule';
import { UpdateButton } from '@/components/UpdateButton';
import { AskSingra } from '@/features/lesson/AskSingra';
import { MiniPlayer } from '@/features/music/MiniPlayer';
import { useMusicPlayer } from '@/features/music/MusicPlayer';
import { BrandMark, BrandWordmark } from '@/components/ui/BrandMark';
import { SectionLandmarks } from '@/components/ui/SectionLandmarks';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CompactTitleBar } from '@/features/native/CompactTitleBar';
import { CamRightPanel } from '@/features/native/CamRightPanel';
import {
  Ear,
  Home, Map, Music, RefreshCw, GraduationCap, BookOpenCheck, User,
  Flame, Zap, Settings, BookOpen, Mic, Ellipsis, Gamepad2, Rocket } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useStore } from '@/store/useStore';
import { countDue } from '@/lib/db';
import { levelInfo } from '@/lib/gamification';
import { Avatar } from '@/components/ui/Avatar';
import { cn } from '@/lib/utils';
import { Celebration } from './Celebration';
import { PwaPrompts } from './PwaPrompts';
import { isNativeApp } from '@/lib/pwa';
import { useCamUI } from '@/lib/camUI';
import { syncReminders, onReminderTap } from '@/lib/nativeReminders';
import { haptic } from '@/lib/haptics';

const TABS = [
  { to: '/app', label: 'nav.home' as MessageKey, icon: Home, end: true },
  { to: '/curriculum', label: 'nav.curriculum' as MessageKey, icon: Map, end: false },
  { to: '/music', label: 'nav.music' as MessageKey, icon: Music, end: false },
  { to: '/review', label: 'nav.review' as MessageKey, icon: RefreshCw, end: false },
  { to: '/exam', label: 'nav.exam' as MessageKey, icon: GraduationCap, end: false },
  { to: '/vocabulary', label: 'nav.vocabulary' as MessageKey, icon: BookOpenCheck, end: false },
  { to: '/profile', label: 'nav.profile' as MessageKey, icon: User, end: false },
];

// Cam (iOS uygulaması + mobil web): 5 sekmeli yüzen cam çubuk; masaüstü web yan menü kullanır.
const NATIVE_TABS = [
  { to: '/app', label: 'nav.today' as MessageKey, icon: Home, match: (p: string) => p === '/app' || p === '/eder' },
  { to: '/curriculum', label: 'nav.learn' as MessageKey, icon: BookOpen, match: (p: string) => /^\/(curriculum|module|lesson|c1)(\/|$)/.test(p) },
  { to: '/sprechen', label: 'nav.speak' as MessageKey, icon: Mic, match: (p: string) => p.startsWith('/sprechen') },
  { to: '/review', label: 'nav.review' as MessageKey, icon: RefreshCw, match: (p: string) => p.startsWith('/review') },
  { to: '/more', label: 'nav.more' as MessageKey, icon: Ellipsis, match: (p: string) => /^\/(more|music|exam|vocabulary|dictionary|grammar|profile|settings|spiele)(\/|$)/.test(p) },
];

/** Konuşma laboratuvarının cümleleri Türkçe açıklamalıdır: başka dilde öğrenen personelde ortadaki düğme dinleme turunu açar. */
function useNativeTabs() {
  const hidden = useHiddenEntry();
  return hidden('/sprechen')
    ? NATIVE_TABS.map((x) => (x.to === '/sprechen' ? { ...x, to: '/eder/hoeren', label: 'ex.listen' as MessageKey, icon: Ear, match: (p: string) => p === '/eder/hoeren' } : x))
    : NATIVE_TABS;
}

function NativeTabBar({ pathname, collapsed, onExpand, onCollapse }: { pathname: string; collapsed: boolean; onExpand: () => void; onCollapse: () => void }) {
  const T = useT().t;
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const due = useLiveQuery(() => countDue(), [activeProfileId], 0) ?? 0;
  const tabs = useNativeTabs();
  const current = tabs.find((x) => x.match(pathname)) ?? tabs[0];
  return (
    <>
      {/* Açıkken dışarı dokununca geri kapanır (ana sayfa hariç). */}
      {!collapsed && pathname !== '/app' && <div className="fixed inset-0 z-30 lg:hidden" aria-hidden onClick={onCollapse} />}
      <motion.nav
        layout
        transition={{ type: 'spring', damping: 30, stiffness: 320 }}
        className={cn(
          'glass fixed z-40 overflow-visible lg:hidden bottom-[calc(env(safe-area-inset-bottom,0px)+8px)]',
          collapsed ? 'right-4 h-16 w-16 rounded-full' : 'inset-x-4 rounded-[32px]',
        )}
        style={{ borderRadius: collapsed ? 32 : 32 }}
        aria-label={T('nav.bottom')}
      >
        <AnimatePresence initial={false} mode="popLayout">
        {collapsed ? (
          <motion.button
            key="dock"
            type="button"
            onClick={() => {
              haptic('light');
              onExpand();
            }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            aria-expanded={false}
            aria-label={`${T('nav.bottom')}: ${T(current.label)}`}
            className="relative grid h-16 w-16 place-items-center rounded-full"
          >
            <current.icon size={24} strokeWidth={2.2} aria-hidden />
            {current.to !== '/more' && <span className="absolute bottom-2.5 flex gap-[3px]" aria-hidden>
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-[3px] w-[3px] rounded-full bg-current opacity-60" />
              ))}
            </span>}
            {due > 0 && <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[#F2789A]" aria-hidden />}
          </motion.button>
        ) : (
      <motion.ul
        key="tabs"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 40 }}
        transition={{ duration: 0.22 }}
        className="grid h-16 grid-cols-5 items-center px-1.5"
      >
        {tabs.map((t) => {
          const active = t.match(pathname);
          if (t.to === '/sprechen' || t.to === '/eder/hoeren')
            return (
              <li key={t.to} className="relative flex justify-center">
                <Link
                  to={t.to}
                  onClick={() => {
                    haptic('medium');
                    onCollapse();
                  }}
                  aria-current={active ? 'page' : undefined}
                  aria-label={T(t.label)}
                  className="tab-mic dusk-cta -mt-7 grid h-[60px] w-[60px] place-items-center rounded-full text-white"
                >
                  <t.icon size={26} strokeWidth={2.2} aria-hidden />
                </Link>
              </li>
            );
          return (
            <li key={t.to} className="relative">
              <Link
                to={t.to}
                onClick={() => {
                  haptic('selection');
                  onCollapse();
                }}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'mx-auto flex h-[52px] flex-col items-center justify-center gap-0.5 rounded-[26px] text-[10px] font-semibold transition-colors',
                  active ? 'tab-active text-text' : 'text-text/80',
                )}
              >
                <t.icon size={22} strokeWidth={active ? 2.3 : 2} aria-hidden />
                {T(t.label)}
              </Link>
              {t.to === '/review' && due > 0 && (
                <span className="pointer-events-none absolute left-1/2 top-0.5 ml-2 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#F2789A] px-1 text-[11px] font-bold text-white">
                  {due > 99 ? '99+' : due}
                </span>
              )}
            </li>
          );
        })}
      </motion.ul>
        )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}

const HIDE_NAV = [/^\/lesson\//, /^\/c1\/lesson\//, /^\/onboarding/, /^\/music\/.+/];

function hasFooterLandmarks(pathname: string) {
  return /^\/module\/[^/]+$/.test(pathname) || /^\/c1\/module\/[^/]+$/.test(pathname) || /^\/music\/[^/]+$/.test(pathname);
}


function SidebarNav() {
  const T = useT().t;
  const hidden = useHiddenEntry();
  const progress = useStore((s) => s.progress);
  const level = useStore((s) => s.settings.level);
  const profiles = useStore((s) => s.settings.profiles);
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const active = profiles.find((p) => p.id === activeProfileId) ?? profiles[0];
  const lvl = levelInfo(progress.xp);
  const dueCount = useLiveQuery(() => countDue(), [activeProfileId], 0) ?? 0;
  const plan = planDay();
  const fastTrackWeek = plan.phase === 'before' ? T('side.fastTrackSoon') : plan.phase === 'after' ? T('side.fastTrackDone') : T('side.fastTrackWeek', { n: plan.week + 1 });

  const tabs = TABS.filter((t) => !hidden(t.to)).map((t) =>
    t.to === '/exam' && level === 'C1'
      ? { ...t, to: '/c1', label: 'nav.c1' as MessageKey, icon: GraduationCap }
      : t,
  );

  return (
    <aside className="side-panel hidden lg:flex w-[280px] shrink-0 flex-col sticky top-0 h-screen overflow-y-auto border-r border-border bg-surface z-30">
      {/* Logo */}
      <Link
        to="/app"
        className="flex items-center gap-3 px-5 py-4 border-b border-border hover:bg-surface-2 transition-colors"
      >
        <BrandMark size={40} className="shrink-0" />
        <div>
          <p className="text-base leading-tight"><BrandWordmark /></p>
          <p className="text-[11px] text-muted leading-tight">
            {level === 'C1' ? T('side.tagC1') : T('side.tagA1')}
          </p>
        </div>
      </Link>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-3 space-y-0.5" aria-label={T('side.menu')}>
        {tabs.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors',
                isActive
                  ? 'bg-primary-soft text-primary'
                  : 'text-muted hover:bg-surface-2 hover:text-text',
              )
            }
          >
            {({ isActive }) => (
              <>
                <t.icon size={19} strokeWidth={isActive ? 2.4 : 2} />
                <span className="flex-1">{T(t.label)}</span>
                {t.to === '/review' && dueCount > 0 && (
                  <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-white">
                    {dueCount}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
        {!hidden('/spiele') && (
        <NavLink
          to="/spiele"
          className={({ isActive }) =>
            cn('flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors', isActive ? 'bg-primary-soft text-primary' : 'text-muted hover:bg-surface-2 hover:text-text')
          }
        >
          <Gamepad2 size={19} aria-hidden />
          <span className="flex-1">{T('more.games')}</span>
        </NavLink>
        )}
        <TeamLink variant="sidebar" />
        <AcademyNavItem variant="sidebar" />
        {!hidden('/gulben') && (
        <NavLink
          to="/gulben"
          className={({ isActive }) =>
            cn('mt-2 flex items-center gap-3 rounded-xl border border-primary/30 px-3 py-2.5 text-sm font-semibold transition-colors', isActive ? 'bg-primary-soft text-primary' : 'text-text hover:bg-surface-2')
          }
        >
          <Rocket size={19} aria-hidden className="text-primary" />
          <span className="flex-1">
            {T('side.fastTrack')}
            <span className="block text-[11px] font-normal text-muted">{fastTrackWeek}</span>
          </span>
        </NavLink>
        )}
      </nav>

      {/* Bottom: stats + profile */}
      <div className="border-t border-border p-3 space-y-2">
        <div className="flex flex-wrap gap-1.5 px-1">
          <span className="chip bg-warn/15 text-warn">
            <Flame size={13} /> {T('side.days', { n: progress.streakDays })}
          </span>
          <span className="chip bg-primary-soft text-primary">
            <Zap size={13} /> {progress.xp} XP
          </span>
          <span className="chip bg-surface-2 text-muted">Lv.{lvl.level}</span>
        </div>
        <UpdateButton />
        <NavLink
          to="/profile"
          className="flex items-center gap-2.5 rounded-xl p-2.5 hover:bg-surface-2 transition-colors"
        >
          {active && <Avatar profile={active} size={36} />}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">{active?.name ?? '…'}</p>
            <p className="truncate text-xs text-muted">{T('side.profile')}</p>
          </div>
          <Settings size={16} className="text-muted shrink-0" />
        </NavLink>
      </div>
    </aside>
  );
}

function RightPanel() {
  const T = useT().t;
  const progress = useStore((s) => s.progress);
  const favorites = useStore((s) => s.settings.favorites);
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const dueCount = useLiveQuery(() => countDue(), [activeProfileId], 0) ?? 0;
  const lvl = levelInfo(progress.xp);

  return (
    <aside className="side-panel hidden xl:flex w-[340px] shrink-0 flex-col sticky top-0 h-screen overflow-y-auto border-l border-border bg-surface z-30 px-4 py-5 gap-4">
      {/* SRS due card */}
      <NavLink
        to="/review"
        className="block rounded-2xl border border-border bg-surface-2 p-4 hover:border-primary/40 transition-colors"
      >
        <p className="text-[11px] font-bold uppercase tracking-wide text-muted mb-1">{T('side.dueTitle')}</p>
        <p className="text-3xl font-extrabold text-primary leading-none">{dueCount}</p>
        <p className="text-xs text-muted mt-1.5">
          {dueCount === 0 ? T('side.dueNone') : T('side.dueSome')}
        </p>
      </NavLink>

      {/* XP & streak */}
      <div className="rounded-2xl border border-border bg-surface-2 p-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">{T('side.level', { n: lvl.level })}</p>
          <span className="text-xs text-muted">{lvl.intoLevel}/{lvl.needed} XP</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500"
            style={{ width: `${lvl.pct}%` }}
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="chip bg-warn/15 text-warn">
            <Flame size={13} /> {T('side.streak', { n: progress.streakDays })}
          </span>
          <span className="chip bg-primary-soft text-primary">
            <Zap size={13} /> {progress.xp} XP
          </span>
        </div>
      </div>

      {/* Saved words preview */}
      {favorites.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-[11px] font-bold uppercase tracking-wide text-muted flex items-center gap-1.5">
              <BookOpen size={13} /> {T('side.words')}
            </p>
            <NavLink to="/vocabulary" className="text-xs font-semibold text-primary">
              {T('side.wordsCount', { n: favorites.length })}
            </NavLink>
          </div>
          <div className="space-y-1.5">
            {[...favorites].reverse().slice(0, 6).map((de) => (
              <div key={de} className="flex items-center gap-2 rounded-xl bg-surface-2 px-3 py-2">
                <span className="font-bold text-sm truncate">{de}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      <UpdateButton className="mt-auto" />
    </aside>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const T = useT().t;
  const { pathname } = useLocation();
  const hideNav = HIDE_NAV.some((re) => re.test(pathname));

  // iOS kabuğu: arka plana geçerken hatırlatmaları güncel kart sayısıyla yeniden planla.
  useEffect(() => {
    if (!isNativeApp()) return;
    const onVis = () => {
      if (document.visibilityState === 'hidden') void syncReminders();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Hatırlatmaya dokunulunca doğrudan tekrar ekranı.
  const navigate = useNavigate();
  useEffect(() => onReminderTap((route) => navigate(route)), [navigate]);

  const cam = useCamUI();
  const music = useMusicPlayer();
  // Ana sayfa dışında alt menü sağa kayıp yuvarlak düğmeye dönüşür; dokununca açılır, sayfa değişince kapanır.
  const [dockOpen, setDockOpen] = useState(false);
  useEffect(() => setDockOpen(false), [pathname]);
  const dockCollapsed = pathname !== '/app' && !dockOpen;
  // Aynı mantık mini çalar için: ana sayfa dışında dönen plak baloncuğu (dokununca açılır).
  const miniCompact = cam && pathname !== '/app';
  const miniShown = !!music.song && (music.state.playing || music.state.currentTime > 0) && pathname !== `/music/${music.song.slug}`;
  const miniLift = miniShown && !HIDE_NAV.some((re) => re.test(pathname)) && !(cam && pathname !== '/app');

  return (
    <div className="app-root min-h-[calc(100dvh-env(safe-area-inset-top,0px))] bg-bg">
      {/* Durum çubuğu şeridi: kaydırılan içerik saat/pil yazılarının altına girmesin (tarayıcıda yükseklik 0). */}
      <div aria-hidden className="status-strip pointer-events-none fixed inset-x-0 top-0 z-50 h-[env(safe-area-inset-top,0px)] bg-bg" />
      <Celebration />
      <PwaPrompts />
      <AskSingra lifted={miniShown} />
      <div className="flex">
        {/* Left sidebar — desktop only */}
        <SidebarNav />

        {/* Main content */}
        <div className="flex min-h-[calc(100dvh-env(safe-area-inset-top,0px))] flex-1 flex-col min-w-0">
          <main
            className={cn(
              'flex-1',
              !hideNav && (cam ? 'pb-[calc(6rem+env(safe-area-inset-bottom,0px))]' : 'pb-20 lg:pb-6'),
              miniLift && (cam ? 'pb-[calc(10rem+env(safe-area-inset-bottom,0px))]' : 'pb-36 lg:pb-24'),
              miniShown && hideNav && 'pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))]',
            )}
          >
            {cam ? (
              // Cam (uygulama + mobil web): sayfa değişince hafif yukarı kayarak belirme (azaltılmış harekette kapalı).
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {children}
              </motion.div>
            ) : (
              children
            )}
            {hasFooterLandmarks(pathname) && (
              <footer className="section-landmark-footer-wrap" aria-label="Deutsch da!">
                <SectionLandmarks pathname={pathname} variant="footer" className="h-[58px] opacity-65" />
              </footer>
            )}
          </main>
        </div>

        {/* Right panel — wide desktop only */}
        {cam ? <CamRightPanel /> : <RightPanel />}
      </div>

      {!hideNav && cam && (
        <NativeTabBar pathname={pathname} collapsed={dockCollapsed} onExpand={() => setDockOpen(true)} onCollapse={() => setDockOpen(false)} />
      )}
      <MiniPlayer
        compact={miniCompact}
        bubbleHidden={dockOpen}
        className={cn(
          'border border-border bg-surface/95 backdrop-blur',
          hideNav
            ? 'bottom-[calc(env(safe-area-inset-bottom,0px)+12px)]'
            : miniCompact
              ? 'bottom-[calc(env(safe-area-inset-bottom,0px)+8px)] right-[88px] lg:right-6 lg:bottom-6'
              : cam
                ? 'bottom-[calc(env(safe-area-inset-bottom,0px)+98px)] lg:bottom-6'
                : 'bottom-[calc(env(safe-area-inset-bottom,0px)+64px)] lg:bottom-6',
        )}
        bubbleClassName={hideNav ? 'bottom-[calc(env(safe-area-inset-bottom,0px)+12px)]' : 'bottom-[calc(env(safe-area-inset-bottom,0px)+8px)]'}
      />

      {/* Mobile bottom nav — hidden on lg+ */}
      {!hideNav && !cam && (
        <nav
          className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur safe-bottom"
          aria-label={T('nav.bottom')}
        >
          <ul className="flex items-stretch justify-around">
            {TABS.filter((t) => t.to !== '/music' || songsEnabled()).map((t) => (
              <li key={t.to} className="flex-1">
                <NavLink
                  to={t.to}
                  end={t.end}
                  onClick={() => haptic('selection')}
                  className={({ isActive }) =>
                    cn(
                      'flex flex-col items-center gap-0.5 py-2 text-[10px] font-semibold transition-colors',
                      isActive ? 'text-primary' : 'text-muted hover:text-text',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <t.icon size={21} strokeWidth={isActive ? 2.4 : 2} />
                      <span className="whitespace-nowrap">{T(t.label)}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
}) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cam = useCamUI();
  const { pathname } = useLocation();
  return (
    <header className="px-4 pb-3 pt-6">
      {cam && <CompactTitleBar title={title} targetRef={titleRef} />}
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 ref={titleRef} className="page-title text-2xl font-extrabold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
        </div>
        {right}
      </div>
      <div className="mt-2 flex justify-center" aria-hidden={false}>
        <SectionLandmarks pathname={pathname} className="h-[54px] opacity-70" />
      </div>
    </header>
  );
}
