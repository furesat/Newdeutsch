// Misafir modunda izin verilmeyen sayfalar yerine "hesapla açılır" kartı gösterir.
import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Button, Card } from '@/components/ui/primitives';
import { leaveGuest, useAuth } from '@/lib/auth';
import { GUEST_LESSON_COUNT, guestCanOpen } from '@/lib/guestAccess';
import { teamGuestCanOpen, useTeamAccess } from '@/lib/teamAccess';
import { useT } from '@/i18n';

export function GuestGuard({ children }: { children: ReactNode }) {
  const { status } = useAuth();
  const { pathname, search } = useLocation();
  const team = useTeamAccess();
  if (status !== 'guest' || guestCanOpen(pathname, search) || (team && teamGuestCanOpen(pathname))) return <>{children}</>;
  return <GuestLocked />;
}

function GuestLocked() {
  const { t } = useT();
  return (
    <div className="grid min-h-[60dvh] place-items-center px-4 py-8">
      <Card className="w-full max-w-sm space-y-4 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
          <Lock size={26} aria-hidden />
        </span>
        <h1 className="text-xl font-bold">{t('auth.lockedTitle')}</h1>
        <p className="text-sm text-muted">{t('auth.lockedText', { n: GUEST_LESSON_COUNT })}</p>
        <Button full onClick={leaveGuest}>
          {t('auth.guestUpgrade')}
        </Button>
        <Link to="/app" className="btn-ghost btn-md w-full">
          {t('auth.lockedHome')}
        </Link>
      </Card>
    </div>
  );
}
