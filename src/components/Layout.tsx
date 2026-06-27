import { NavLink, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { Home, Map, Music, RefreshCw, GraduationCap, BookOpenCheck, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Celebration } from './Celebration';

const TABS = [
  { to: '/', label: 'Ana Sayfa', icon: Home, end: true },
  { to: '/curriculum', label: 'Müfredat', icon: Map, end: false },
  { to: '/music', label: 'Müzik', icon: Music, end: false },
  { to: '/review', label: 'Tekrar', icon: RefreshCw, end: false },
  { to: '/exam', label: 'Sınav', icon: GraduationCap, end: false },
  { to: '/vocabulary', label: 'Hazne', icon: BookOpenCheck, end: false },
  { to: '/profile', label: 'Profil', icon: User, end: false },
];

// Routes where the bottom nav is hidden (immersive flows).
// `/music/<id>` (şarkı çalışma ekranı) kendi alt oynatıcısına sahip → gizle;
// `/music` (liste) navigasyonu gösterir.
const HIDE_NAV = [/^\/lesson\//, /^\/onboarding/, /^\/music\/.+/];

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const hideNav = HIDE_NAV.some((re) => re.test(pathname));

  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-md flex-col bg-bg sm:max-w-lg">
      <Celebration />
      <main className={cn('flex-1', !hideNav && 'pb-20')}>{children}</main>
      {!hideNav && (
        <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md border-t border-border bg-surface/95 backdrop-blur safe-bottom sm:max-w-lg">
          <ul className="flex items-stretch justify-around">
            {TABS.map((t) => (
              <li key={t.to} className="flex-1">
                <NavLink
                  to={t.to}
                  end={t.end}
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
  return (
    <header className="flex items-end justify-between gap-3 px-4 pb-3 pt-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
      </div>
      {right}
    </header>
  );
}
