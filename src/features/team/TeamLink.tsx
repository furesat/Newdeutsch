// Personel bağlantısı açılmış cihazlarda /eder'e giriş (ana sayfa, yan menü, Diğer). Başkasına görünmez.
import { Link, NavLink } from 'react-router-dom';
import { ChevronRight, Mountain } from 'lucide-react';
import { useLang } from '@/i18n';
import { TEAM_HOME, useTeamAccess } from '@/lib/teamAccess';
import { cn } from '@/lib/utils';
import { TEAM_COPY } from './copy';

export function TeamLink({ variant }: { variant: 'home' | 'sidebar' | 'more' }) {
  const access = useTeamAccess();
  const c = TEAM_COPY[useLang()];
  if (!access) return null;
  if (variant === 'sidebar')
    return (
      <NavLink to={TEAM_HOME} className={({ isActive }) => cn('flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors', isActive ? 'bg-primary-soft text-primary' : 'text-muted hover:bg-surface-2 hover:text-text')}>
        <Mountain size={19} aria-hidden />
        <span className="flex-1">{c.name}</span>
      </NavLink>
    );
  return (
    <div className={variant === 'home' ? 'px-4 pt-4' : undefined}>
      <Link to={TEAM_HOME} className="card flex items-center gap-3 px-4 py-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#23405e] text-white"><Mountain size={20} aria-hidden /></span>
        <span className="min-w-0 flex-1"><span className="block font-semibold">{c.homeCard}</span><span className="block text-sm text-muted">{c.name}</span></span>
        <ChevronRight size={18} className="text-muted" aria-hidden />
      </Link>
    </div>
  );
}
