import { useEffect, useRef, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { useMusicPlayer } from '@/features/music/MusicPlayer';
import { stopSpeaking } from '@/lib/tts';
import { playGoethe } from './audio';
import { fill, type GoetheA2Copy } from './copyA2';

export function PlayButton({
  c,
  text,
  left = Infinity,
  onPlayed,
  countOnStart = false,
}: {
  c: Pick<GoetheA2Copy, 'stop' | 'play' | 'playsLeft'> & {
    audioError?: string;
  };
  text: string;
  left?: number;
  onPlayed?: () => void;
  countOnStart?: boolean;
}) {
  const useAzure = useStore((s) => s.settings.useAzureVoice);
  const music = useMusicPlayer();
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const ctrl = useRef<AbortController | null>(null);
  useEffect(
    () => () => {
      ctrl.current?.abort();
      ctrl.current = null;
    },
    [],
  );
  return (
    <>
      <Button
        size="sm"
        variant="secondary"
        aria-pressed={playing}
        disabled={!playing && left <= 0}
        onClick={async () => {
          if (playing) {
            ctrl.current?.abort();
            stopSpeaking();
            setPlaying(false);
            return;
          }
          music.controls.pause();
          ctrl.current?.abort();
          const next = new AbortController();
          ctrl.current = next;
          setPlaying(true);
          setError(false);
          if (!countOnStart) onPlayed?.();
          let counted = false;
          const onStarted = () => {
            if (!counted && !next.signal.aborted && ctrl.current === next) {
              counted = true;
              onPlayed?.();
            }
          };
          try {
            await playGoethe(
              text,
              useAzure,
              next.signal,
              countOnStart ? onStarted : undefined,
            );
          } catch {
            if (!next.signal.aborted) setError(true);
          } finally {
            if (ctrl.current === next) setPlaying(false);
          }
        }}
      >
        {playing ? (
          <Square size={16} aria-hidden />
        ) : (
          <Volume2 size={16} aria-hidden />
        )}{' '}
        {playing ? c.stop : c.play}
        {Number.isFinite(left) && !playing && (
          <span className="text-xs font-normal">
            ({fill(c.playsLeft, { n: left })})
          </span>
        )}
      </Button>
      {error && c.audioError && (
        <p role="alert" className="text-sm text-danger">
          {c.audioError}
        </p>
      )}
    </>
  );
}
