import { Link, NavLink } from 'react-router-dom';
import { ChevronRight, Server } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAcademyAccess } from './useAcademyAccess';
import { useAcademyText } from './copy';

/** Menu entry, rendered only after the server confirmed membership (nothing for anyone else). */
export function AcademyNavItem({ variant }: { variant: 'sidebar' | 'more' }) {
  const access = useAcademyAccess();
  const tx = useAcademyText();
  if (!access?.member) return null;
  if (variant === 'more')
    return (
      <ul className="card divide-y divide-border overflow-hidden p-0">
        <li>
          <Link to="/akademie" className="flex items-center gap-3 px-4 py-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg text-white" style={{ background: '#1D3557' }}>
              <Server size={17} aria-hidden />
            </span>
            <span className="flex-1 text-[16px] font-medium">{tx('title')}</span>
            <ChevronRight size={18} className="text-muted" aria-hidden />
          </Link>
        </li>
      </ul>
    );
  return (
    <NavLink
      to="/akademie"
      className={({ isActive }) =>
        cn('flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors', isActive ? 'bg-primary-soft text-primary' : 'text-muted hover:bg-surface-2 hover:text-text')
      }
    >
      <Server size={19} aria-hidden />
      <span className="flex-1">{tx('title')}</span>
    </NavLink>
  );
}
