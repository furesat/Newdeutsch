// Sound library preview on the games hub: every game's sounds, tap to listen.
import { useEffect, useRef, useState } from 'react';
import { Play, Square, Volume2, VolumeX } from 'lucide-react';
import { GAMES } from './catalog';
import { useGamesText } from './copy';
import { useGameSound } from './sound';
import { SOUND_LIBRARY, type SoundEntry, type SoundGroupId } from './sounds';

export function SoundBoard() {
  const { gt, lang } = useGamesText();
  const [on, setOn] = useGameSound();
  const [playing, setPlaying] = useState<string | null>(null);
  const stopRef = useRef<(() => void) | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stop = () => {
    stopRef.current?.();
    stopRef.current = null;
    if (timer.current) clearTimeout(timer.current);
    setPlaying(null);
  };
  useEffect(() => stop, []); // eslint-disable-line react-hooks/exhaustive-deps

  const play = (key: string, e: SoundEntry) => {
    if (playing === key && stopRef.current) return stop();
    stop();
    const res = e.play();
    if (typeof res === 'function') {
      stopRef.current = res;
      setPlaying(key);
      // Loops stop on their own after a short preview.
      timer.current = setTimeout(stop, 8000);
    }
  };

  const groups = Object.keys(SOUND_LIBRARY) as SoundGroupId[];
  const title = (g: SoundGroupId) => (g === 'common' ? gt('soundsCommon') : GAMES.find((x) => x.id === g)?.title[lang] ?? g);

  return (
    <details className="group rounded-3xl border border-border bg-surface p-4">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold">
        <span className="inline-flex items-center gap-2"><Volume2 size={18} aria-hidden /> {gt('soundLibrary')}</span>
        <span className="text-sm font-normal text-muted group-open:hidden">{gt('soundLibraryOpen')}</span>
      </summary>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        <p>{gt('soundLibraryHint')}</p>
        <button type="button" onClick={() => setOn(!on)} aria-pressed={on} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border px-3 font-semibold text-text">
          {on ? <Volume2 size={16} aria-hidden /> : <VolumeX size={16} aria-hidden />} {on ? gt('soundOff') : gt('soundOn')}
        </button>
      </div>
      <div className="mt-4 space-y-4">
        {groups.map((g) => (
          <section key={g} aria-label={title(g)}>
            <h3 className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-muted">{title(g)}</h3>
            <ul className="flex flex-wrap gap-2">
              {SOUND_LIBRARY[g].map((e) => {
                const key = `${g}:${e.id}`;
                const active = playing === key;
                return (
                  <li key={key}>
                    <button
                      type="button"
                      disabled={!on}
                      onClick={() => play(key, e)}
                      aria-pressed={active || undefined}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-primary/10 px-3 text-sm font-medium text-text transition hover:bg-primary/20 disabled:opacity-40"
                    >
                      {active ? <Square size={14} aria-hidden /> : <Play size={14} aria-hidden />} {e.label[lang]}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </details>
  );
}
