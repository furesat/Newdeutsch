import { ArrowLeft, Music, Music2 } from 'lucide-react';
import { BackLink } from '@/components/ui/BackLink';
import { cn } from '@/lib/utils';
import { useGamesText } from './copy';
import { useGameMusic, type Track } from './music';

export function GameBackLink({ light }: { light?: boolean }) {
  const { gt } = useGamesText();
  return (
    <BackLink to="/spiele" className={cn('inline-flex items-center gap-1 text-sm font-semibold', light ? 'text-white/85 hover:text-white' : 'text-primary')}>
      <ArrowLeft size={16} aria-hidden /> {gt('back')}
    </BackLink>
  );
}

/** Background music for a game screen + its on/off button (music pref is shared by all games). */
export function useGameMusicButton(track: Track | null, soundOn: boolean, className: string) {
  const { gt } = useGamesText();
  const [on, setOn] = useGameMusic(track, soundOn);
  const button = (
    <button
      type="button"
      onClick={() => setOn(!on)}
      aria-pressed={on}
      disabled={!soundOn}
      aria-label={on ? gt('musicOff') : gt('musicOn')}
      title={on ? gt('musicOff') : gt('musicOn')}
      className={cn('grid h-9 w-9 place-items-center rounded-full transition disabled:opacity-40', className)}
    >
      {on ? <Music size={17} aria-hidden /> : <Music2 size={17} className="opacity-50" aria-hidden />}
    </button>
  );
  return button;
}
