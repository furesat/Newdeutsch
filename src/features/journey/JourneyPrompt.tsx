import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, X } from 'lucide-react';
import { useT } from '@/i18n';
import { cn } from '@/lib/utils';
import { useCamUI } from '@/lib/camUI';
import { useStore } from '@/store/useStore';
import { useJourney } from './useJourney';

const laterKey = (id: string) => `deutschweg:journey-later:${id}`;

function readLater(id: string): boolean {
  try {
    return localStorage.getItem(laterKey(id)) === '1';
  } catch {
    return false;
  }
}

/** Eski profillere bir kez sorulur (zorunlu değil): yolculuk kurulmamışsa ana sayfada kart. */
export function JourneyPrompt({ className }: { className?: string }) {
  const { t } = useT();
  const cam = useCamUI();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const journey = useJourney();
  const [later, setLater] = useState(() => readLater(profileId));
  if (!journey?.needsSetup || later || readLater(profileId)) return null;
  return (
    <div className={cn('relative flex items-center gap-3 p-3', cam ? 'glass rounded-[26px]' : 'card', className)}>
      <Link to="/path" className="flex min-w-0 flex-1 items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
          <Compass size={20} aria-hidden />
        </span>
        <span className="min-w-0">
          <span className="block font-bold">{t('jr.prompt.title')}</span>
          <span className="block text-xs text-muted">{t('jr.prompt.body')}</span>
        </span>
      </Link>
      <button
        type="button"
        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-muted hover:bg-border/40"
        aria-label={t('jr.prompt.later')}
        onClick={() => {
          try {
            localStorage.setItem(laterKey(profileId), '1');
          } catch {
            /* depolama kapalıysa yalnız bu oturumda gizle */
          }
          setLater(true);
        }}
      >
        <X size={18} aria-hidden />
      </button>
    </div>
  );
}
