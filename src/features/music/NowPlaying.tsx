// "Şimdi Çalıyor": Spotify tarzı tam ekran oynatıcı (Cam efektleriyle).
// Aynı <audio> kontrollerini kullanır; aşağı kaydırınca ya da ⌄ ile kapanır.
// Görselleştirici sesi analiz ETMEZ: çalarken ritmik animasyon (iOS arka plan sesini bozmamak için Web Audio yok).
import { useEffect, useRef } from 'react';
import { useT } from '@/i18n';
import { useDragControls } from 'framer-motion';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Pause, Play, Repeat, Repeat1, SkipBack, SkipForward } from 'lucide-react';
import type { Song } from '@/content/songs';
import type { AudioControls, AudioState } from '@/features/music/useAudioPlayer';
import { fmtTime } from '@/features/music/useAudioPlayer';
import { toneFor } from '@/components/ui/SongCover';
import { useMusicPlayer } from '@/features/music/MusicPlayer';
import { useEnergyFrames } from '@/features/music/songEnergy';
import { haptic } from '@/lib/haptics';
import { cn } from '@/lib/utils';

const RATES = [0.5, 0.75, 1, 1.25];
const BARS = 32;

function reducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('reduce-motion');
}

/** Çubuklar şarkının enerjisiyle dans eder: ortada bas, kenarlarda tiz (DOM'a doğrudan yazar, render yok). */
function Visualizer({ slug, playing }: { slug: string; playing: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const { getTime } = useMusicPlayer();
  const phase = useRef(Array.from({ length: BARS }, (_, i) => i * 0.7 + Math.sin(i * 3.1) * 2));
  useEnergyFrames(slug, playing, getTime, (e, s) => {
    const el = wrap.current;
    if (!el) return;
    const bars = el.children;
    const has = e.low + e.mid + e.high > 0.02;
    for (let i = 0; i < bars.length; i++) {
      const p = Math.abs(i - (BARS - 1) / 2) / ((BARS - 1) / 2); // 0 merkez → 1 kenar
      const wobble = 0.5 + 0.5 * Math.sin(s * 6 + phase.current[i]);
      const band = p < 0.35 ? e.low : p < 0.7 ? e.mid : e.high;
      const v = has
        ? 0.1 + band * (0.75 + 0.25 * wobble) * (1 - p * 0.25)
        : playing && !reducedMotion()
          ? 0.18 + 0.35 * (1 - p) * wobble
          : 0.12 + 0.06 * Math.sin(i);
      (bars[i] as HTMLElement).style.transform = `scaleY(${Math.min(1, v).toFixed(3)})`;
    }
  });
  return (
    <div ref={wrap} className="np-viz flex h-10 items-center justify-center gap-[3px]" aria-hidden>
      {Array.from({ length: BARS }, (_, i) => (
        <span key={i} className="h-full w-[3px] origin-center rounded-full" />
      ))}
    </div>
  );
}

/** Albüm kılıfı + çalarken dışarı kayıp dönen plak. Kılıfta gerçek kapak varsa o, yoksa tipografik kapak. */
function RecordStage({ song, playing }: { song: Song; playing: boolean }) {
  return (
    <div className={cn('np-stage relative', playing && 'np-stage-live')}>
      <div className="np-vinyl" aria-hidden>
        <div className="np-disc">
          <div className="np-label">
            <span className="np-label-title" lang="de">{song.title}</span>
          </div>
        </div>
        <div className="np-sheen" />
      </div>
      <div className="np-sleeve" aria-hidden>
        {song.coverImage ? (
          <img src={song.coverImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <>
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full opacity-40" preserveAspectRatio="none">
              <path d="M-5 78 L20 52 L32 62 L52 30 L68 50 L80 40 L105 70" fill="none" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M-5 90 C 25 82, 60 92, 105 80" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="0.8" strokeDasharray="0.1 3" strokeLinecap="round" />
            </svg>
            <span className="np-sleeve-meta" lang="de">
              <span className="np-sleeve-title">{song.title}</span>
              <span className="np-sleeve-artist">{song.artist}</span>
            </span>
          </>
        )}
      </div>
    </div>
  );
}

export interface NowPlayingProps {
  song: Song;
  state: AudioState;
  controls: AudioControls;
  line: { index: number; de: string; tr?: string; next?: string } | null;
  repeating?: number | null;
  /** Yoksa satır tekrarı düğmesi gizlenir (mini çalardan açılınca). */
  onToggleRepeat?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
  /** Varsa başlığa dokununca şarkı sayfası (sözler, kelimeler, alıştırmalar) açılır. */
  onOpenSong?: () => void;
}

export function NowPlaying({ song, state, controls, line, repeating, onToggleRepeat, onPrev, onNext, onClose, onOpenSong }: NowPlayingProps) {
  const [a, b] = toneFor(song.id);
  const { t } = useT();
  const drag = useDragControls();

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const pct = state.duration ? (state.currentTime / state.duration) * 100 : 0;
  const nextRate = RATES[(RATES.indexOf(state.rate) + 1) % RATES.length] ?? 1;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={t('player.nowPlayingAria', { t: song.title })}
      className="now-playing fixed inset-x-0 top-0 z-[60] flex h-[100dvh] flex-col overflow-hidden text-white"
      style={{ ['--np-a' as string]: a, ['--np-b' as string]: b }}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 32, stiffness: 280 }}
      drag="y"
      dragControls={drag}
      dragListener={false}
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 0.6 }}
      onDragEnd={(_, info) => {
        if (info.offset.y > 120 || info.velocity.y > 600) onClose();
      }}
    >
      <div className="np-backdrop pointer-events-none absolute inset-0" aria-hidden />
      <div className="np-scroll relative mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col overflow-y-auto overscroll-contain px-6 pb-[calc(env(safe-area-inset-bottom,0px)+16px)] pt-[calc(env(safe-area-inset-top,0px)+8px)]">
        <div className="flex touch-none items-center justify-between pb-1" onPointerDown={(e) => drag.start(e)}>
          <button type="button" onClick={onClose} aria-label={t('player.close')} className="grid h-10 w-10 place-items-center rounded-full bg-white/10">
            <ChevronDown size={24} aria-hidden />
          </button>
          <span className="flex flex-col items-center gap-1">
            <span className="h-1 w-9 rounded-full bg-white/30" aria-hidden />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">{t('player.nowPlaying')}</span>
          </span>
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold">{song.level}</span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-3 py-3">
          <RecordStage song={song} playing={state.playing} />
          <Visualizer slug={song.slug} playing={state.playing} />
        </div>

        <div className="min-h-[84px]" aria-live="polite">
          <AnimatePresence mode="wait">
            {line && (
              <motion.div
                key={line.index}
                initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                transition={{ duration: 0.35 }}
              >
                <p lang="de" className="text-[20px] font-bold leading-snug">{line.de}</p>
                {line.tr && <p className="mt-0.5 text-[15px] text-white/75">{line.tr}</p>}
                {line.next && <p lang="de" className="mt-2 truncate text-[14px] text-white/40">{line.next}</p>}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-3">
          {onOpenSong ? (
            <button type="button" onClick={onOpenSong} className="block max-w-full text-left" aria-label={t('player.openSong', { t: song.title })}>
              <span className="block truncate text-[22px] font-extrabold leading-tight">{song.title}</span>
              <span className="block truncate text-[15px] text-white/70">{song.artist} · {t('player.lyricsLink')}</span>
            </button>
          ) : (
            <>
              <p className="truncate text-[22px] font-extrabold leading-tight">{song.title}</p>
              <p className="truncate text-[15px] text-white/70">{song.artist}</p>
            </>
          )}
        </div>

        <div className="mt-4">
          <div className="np-track relative h-1.5 rounded-full bg-white/20">
            <div className="np-fill absolute inset-y-0 left-0 rounded-full" style={{ width: `${pct}%` }} />
            <input
              type="range"
              min={0}
              max={state.duration || 0}
              step={0.1}
              value={Math.min(state.currentTime, state.duration || 0)}
              onChange={(e) => controls.seek(Number(e.target.value))}
              onPointerDown={(e) => e.stopPropagation()}
              aria-label={t('player.seek')}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[12px] tabular-nums text-white/60">
            <span>{fmtTime(state.currentTime)}</span>
            <span>-{fmtTime(Math.max(0, state.duration - state.currentTime))}</span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => controls.setRate(nextRate)}
            aria-label={t('player.rate', { r: state.rate })}
            className="h-10 min-w-[52px] rounded-full bg-white/10 px-3 text-[14px] font-bold"
          >
            {state.rate}×
          </button>
          <button
            type="button"
            onClick={() => {
              haptic('light');
              if (state.currentTime > 3 || !onPrev) controls.seek(0);
              else onPrev();
            }}
            aria-label={t('player.prev')}
            className="grid h-12 w-12 place-items-center"
          >
            <SkipBack size={30} fill="currentColor" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => {
              haptic('medium');
              controls.toggle();
            }}
            aria-label={state.playing ? t('player.pause') : t('player.play')}
            className="np-play grid h-[72px] w-[72px] place-items-center rounded-full"
          >
            {state.playing ? <Pause size={32} fill="currentColor" aria-hidden /> : <Play size={32} fill="currentColor" className="ml-1" aria-hidden />}
          </button>
          <button
            type="button"
            onClick={() => {
              haptic('light');
              onNext?.();
            }}
            disabled={!onNext}
            aria-label={t('player.next')}
            className="grid h-12 w-12 place-items-center disabled:opacity-40"
          >
            <SkipForward size={30} fill="currentColor" aria-hidden />
          </button>
          {onToggleRepeat ? (
          <button
            type="button"
            onClick={onToggleRepeat}
            aria-pressed={(repeating ?? null) !== null}
            aria-label={t('player.repeat')}
            className={cn('grid h-10 min-w-[52px] place-items-center rounded-full px-3', (repeating ?? null) !== null ? 'bg-white text-[#1b1535]' : 'bg-white/10')}
          >
            {(repeating ?? null) !== null ? <Repeat1 size={18} aria-hidden /> : <Repeat size={18} aria-hidden />}
          </button>
          ) : (
            <span className="w-[52px]" aria-hidden />
          )}
        </div>
      </div>
    </motion.div>
  );
}
