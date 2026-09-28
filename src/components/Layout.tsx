import { NavLink, useLocation, useNavigate, Link } from 'react-router-dom';
import { MiniPlayer } from '@/features/music/MiniPlayer';
import { useMusicPlayer } from '@/features/music/MusicPlayer';
import { BrandMark } from '@/components/ui/BrandMark';
import { useEffect, useRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { CompactTitleBar } from '@/features/native/CompactTitleBar';
import {
  Home, Map, Music, RefreshCw, GraduationCap, BookOpenCheck, User,
  Flame, Zap, Settings, BookOpen, Mic, Ellipsis,
} from 'lucide-react';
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
  { to: '/', label: 'Ana Sayfa', icon: Home, end: true },
  { to: '/curriculum', label: 'Müfredat', icon: Map, end: false },
  { to: '/music', label: 'Müzik', icon: Music, end: false },
  { to: '/review', label: 'Tekrar', icon: RefreshCw, end: false },
  { to: '/exam', label: 'Sınav', icon: GraduationCap, end: false },
  { to: '/vocabulary', label: 'Hazne', icon: BookOpenCheck, end: false },
  { to: '/profile', label: 'Profil', icon: User, end: false },
];

// Cam (iOS uygulaması + mobil web): 5 sekmeli yüzen cam çubuk; masaüstü web yan menü kullanır.
const NATIVE_TABS = [
  { to: '/', label: 'Bugün', icon: Home, match: (p: string) => p === '/' },
  { to: '/curriculum', label: 'Öğren', icon: BookOpen, match: (p: string) => /^\/(curriculum|module|lesson|c1)(\/|$)/.test(p) },
  { to: '/sprechen', label: 'Sprechen', icon: Mic, match: (p: string) => p.startsWith('/sprechen') },
  { to: '/review', label: 'Tekrar', icon: RefreshCw, match: (p: string) => p.startsWith('/review') },
  { to: '/more', label: 'Daha', icon: Ellipsis, match: (p: string) => /^\/(more|music|exam|vocabulary|dictionary|grammar|profile|settings)(\/|$)/.test(p) },
];

function NativeTabBar({ pathname }: { pathname: string }) {
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const due = useLiveQuery(() => countDue(), [activeProfileId], 0) ?? 0;
  return (
    <nav
      className="glass fixed inset-x-4 z-40 rounded-[32px] lg:hidden bottom-[calc(env(safe-area-inset-bottom,0px)+8px)]"
      aria-label="Alt menü"
    >
      <ul className="grid h-16 grid-cols-5 items-center px-1.5">
        {NATIVE_TABS.map((t) => {
          const active = t.match(pathname);
          if (t.to === '/sprechen')
            return (
              <li key={t.to} className="relative flex justify-center">
                <Link
                  to={t.to}
                  onClick={() => haptic('medium')}
                  aria-current={active ? 'page' : undefined}
                  aria-label={t.label}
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
                onClick={() => haptic('selection')}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'mx-auto flex h-[52px] flex-col items-center justify-center gap-0.5 rounded-[26px] text-[10px] font-semibold transition-colors',
                  active ? 'tab-active text-text' : 'text-muted',
                )}
              >
                <t.icon size={22} strokeWidth={active ? 2.3 : 2} aria-hidden />
                {t.label}
              </Link>
              {t.to === '/review' && due > 0 && (
                <span className="pointer-events-none absolute left-1/2 top-0.5 ml-2 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#F2789A] px-1 text-[11px] font-bold text-white">
                  {due > 99 ? '99+' : due}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

const HIDE_NAV = [/^\/lesson\//, /^\/onboarding/, /^\/music\/.+/];

function SidebarNav() {
  const progress = useStore((s) => s.progress);
  const level = useStore((s) => s.settings.level);
  const profiles = useStore((s) => s.settings.profiles);
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const active = profiles.find((p) => p.id === activeProfileId) ?? profiles[0];
  const lvl = levelInfo(progress.xp);
  const dueCount = useLiveQuery(() => countDue(), [activeProfileId], 0) ?? 0;

  const tabs = TABS.map((t) =>
    t.to === '/exam' && level === 'C1'
      ? { ...t, to: '/c1', label: 'C1 Müfredat', icon: GraduationCap }
      : t,
  );

  return (
    <aside className="side-panel hidden lg:flex w-[280px] shrink-0 flex-col sticky top-0 h-screen overflow-y-auto border-r border-border bg-surface z-30">
      {/* Logo */}
      <Link
        to="/"
        className="flex items-center gap-3 px-5 py-4 border-b border-border hover:bg-surface-2 transition-colors"
      >
        <BrandMark size={40} className="shrink-0" />
        <div>
          <p className="font-extrabold text-sm leading-tight">DeutschWeg</p>
          <p className="text-[11px] text-muted leading-tight">
            {level === 'C1' ? 'C1 İleri Almanca' : 'A1 Sıfırdan Almanca'}
          </p>
        </div>
      </Link>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-3 space-y-0.5" aria-label="Ana menü">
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
                <span className="flex-1">{t.label}</span>
                {t.to === '/review' && dueCount > 0 && (
                  <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-white">
                    {dueCount}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom: stats + profile */}
      <div className="border-t border-border p-3 space-y-2">
        <div className="flex flex-wrap gap-1.5 px-1">
          <span className="chip bg-warn/15 text-warn">
            <Flame size={13} /> {progress.streakDays} gün
          </span>
          <span className="chip bg-primary-soft text-primary">
            <Zap size={13} /> {progress.xp} XP
          </span>
          <span className="chip bg-surface-2 text-muted">Lv.{lvl.level}</span>
        </div>
        <NavLink
          to="/profile"
          className="flex items-center gap-2.5 rounded-xl p-2.5 hover:bg-surface-2 transition-colors"
        >
          {active && <Avatar profile={active} size={36} />}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">{active?.name ?? '…'}</p>
            <p className="truncate text-xs text-muted">Profil & Rozetler</p>
          </div>
          <Settings size={16} className="text-muted shrink-0" />
        </NavLink>
      </div>
    </aside>
  );
}

function RightPanel() {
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
        <p className="text-[11px] font-bold uppercase tracking-wide text-muted mb-1">Bugün Tekrar</p>
        <p className="text-3xl font-extrabold text-primary leading-none">{dueCount}</p>
        <p className="text-xs text-muted mt-1.5">
          {dueCount === 0 ? 'Harika! Bugün kart yok' : `kart seni bekliyor →`}
        </p>
      </NavLink>

      {/* XP & streak */}
      <div className="rounded-2xl border border-border bg-surface-2 p-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Seviye {lvl.level}</p>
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
            <Flame size={13} /> {progress.streakDays} günlük seri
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
              <BookOpen size={13} /> Kelime Haznem
            </p>
            <NavLink to="/vocabulary" className="text-xs font-semibold text-primary">
              {favorites.length} kelime →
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
    </aside>
  );
}

export function Layout({ children }: { children: ReactNode }) {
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
  const miniShown = !!music.song && (music.state.playing || music.state.currentTime > 0) && pathname !== `/music/${music.song.slug}`;
  const miniLift = miniShown && !HIDE_NAV.some((re) => re.test(pathname));

  return (
    <div className="app-root min-h-[calc(100dvh-env(safe-area-inset-top,0px))] bg-bg">
      {/* Durum çubuğu şeridi: kaydırılan içerik saat/pil yazılarının altına girmesin (tarayıcıda yükseklik 0). */}
      <div aria-hidden className="status-strip pointer-events-none fixed inset-x-0 top-0 z-50 h-[env(safe-area-inset-top,0px)] bg-bg" />
      <Celebration />
      <PwaPrompts />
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
              miniShown && !miniLift && 'pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))]',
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
          </main>
        </div>

        {/* Right panel — wide desktop only */}
        <RightPanel />
      </div>

      {!hideNav && cam && <NativeTabBar pathname={pathname} />}
      <MiniPlayer
        className={cn(
          'border border-border bg-surface/95 backdrop-blur',
          hideNav
            ? 'bottom-[calc(env(safe-area-inset-bottom,0px)+12px)]'
            : cam
              ? 'bottom-[calc(env(safe-area-inset-bottom,0px)+84px)] lg:bottom-6'
              : 'bottom-[calc(env(safe-area-inset-bottom,0px)+64px)] lg:bottom-6',
        )}
      />

      {/* Mobile bottom nav — hidden on lg+ */}
      {!hideNav && !cam && (
        <nav
          className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur safe-bottom"
          aria-label="Alt menü"
        >
          <ul className="flex items-stretch justify-around">
            {TABS.map((t) => (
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
                      <span className="whitespace-nowrap">{t.label}</span>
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
  return (
    <header className="flex items-end justify-between gap-3 px-4 pb-3 pt-6">
      {cam && <CompactTitleBar title={title} targetRef={titleRef} />}
      <div>
        <h1 ref={titleRef} className="page-title text-2xl font-extrabold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
      </div>
      {right}
    </header>
  );
}
