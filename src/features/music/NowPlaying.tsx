// "Şimdi Çalıyor": Spotify tarzı tam ekran oynatıcı (Cam efektleriyle).
// Aynı <audio> kontrollerini kullanır; aşağı kaydırınca ya da ⌄ ile kapanır.
// Görselleştirici sesi analiz ETMEZ: çalarken ritmik animasyon (iOS arka plan sesini bozmamak için Web Audio yok).
import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Pause, Play, Repeat, Repeat1, SkipBack, SkipForward } from 'lucide-react';
import type { Song } from '@/content/songs';
import type { AudioControls, AudioState } from '@/features/music/useAudioPlayer';
import { fmtTime } from '@/features/music/useAudioPlayer';
import { SongCover, toneFor } from '@/components/ui/SongCover';
import { haptic } from '@/lib/haptics';
import { cn } from '@/lib/utils';

const RATES = [0.5, 0.75, 1, 1.25];
const BARS = 32;

function reducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('reduce-motion');
}

/** Çalarken dalgalanan çubuklar (DOM'a doğrudan yazar, yeniden render yok). */
function Visualizer({ playing }: { playing: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const bars = Array.from(el.children) as HTMLElement[];
    const rest = () => bars.forEach((b, i) => (b.style.transform = `scaleY(${0.12 + 0.06 * Math.sin(i)})`));
    if (!playing || reducedMotion()) {
      rest();
      return;
    }
    let raf = 0;
    const phase = bars.map((_, i) => i * 0.7 + Math.sin(i * 3.1) * 2);
    const step = (t: number) => {
      const s = t / 1000;
      bars.forEach((b, i) => {
        const center = 1 - Math.abs(i - BARS / 2) / (BARS / 2);
        const v =
          0.18 +
          0.42 * center * (0.5 + 0.5 * Math.sin(s * 3.2 + phase[i])) +
          0.3 * (0.5 + 0.5 * Math.sin(s * 7.1 + phase[i] * 1.7)) * (0.4 + center * 0.6);
        b.style.transform = `scaleY(${Math.min(1, v)})`;
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      rest();
    };
  }, [playing]);
  return (
    <div ref={wrap} className="np-viz flex h-16 items-end justify-center gap-[3px]" aria-hidden>
      {Array.from({ length: BARS }, (_, i) => (
        <span key={i} className="h-full w-[5px] origin-bottom rounded-full transition-transform duration-100" />
      ))}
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
      aria-label={`Şimdi çalıyor: ${song.title}`}
      className="now-playing fixed inset-0 z-[60] flex flex-col overflow-hidden text-white"
      style={{ ['--np-a' as string]: a, ['--np-b' as string]: b }}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 32, stiffness: 280 }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 0.6 }}
      onDragEnd={(_, info) => {
        if (info.offset.y > 120 || info.velocity.y > 600) onClose();
      }}
    >
      <div className="np-backdrop pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto flex w-full max-w-md flex-1 flex-col px-6 pb-[calc(env(safe-area-inset-bottom,0px)+20px)] pt-[calc(env(safe-area-inset-top,0px)+10px)]">
        <div className="flex items-center justify-between">
          <button type="button" onClick={onClose} aria-label="Kapat" className="grid h-10 w-10 place-items-center rounded-full bg-white/10">
            <ChevronDown size={24} aria-hidden />
          </button>
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/70">Şimdi çalıyor</p>
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold">{song.level}</span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-5 py-4">
          <div className={cn('np-cover-glow relative rounded-[36px]', state.playing && 'np-cover-live')}>
            <SongCover songKey={song.id} title={song.title} coverImage={song.coverImage} spinning={state.playing} className="h-[min(68vw,300px)] w-[min(68vw,300px)] rounded-[36px]" />
          </div>
          <Visualizer playing={state.playing} />
        </div>

        <div className="min-h-[92px]" aria-live="polite">
          <AnimatePresence mode="wait">
            {line && (
              <motion.div
                key={line.index}
                initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                transition={{ duration: 0.35 }}
              >
                <p lang="de" className="text-[22px] font-bold leading-snug">{line.de}</p>
                {line.tr && <p className="mt-0.5 text-[15px] text-white/75">{line.tr}</p>}
                {line.next && <p lang="de" className="mt-2 truncate text-[14px] text-white/40">{line.next}</p>}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-3">
          {onOpenSong ? (
            <button type="button" onClick={onOpenSong} className="block max-w-full text-left" aria-label={`${song.title} sayfasını aç: sözler, kelimeler, alıştırmalar`}>
              <span className="block truncate text-[22px] font-extrabold leading-tight">{song.title}</span>
              <span className="block truncate text-[15px] text-white/70">{song.artist} · sözler ve kelimeler →</span>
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
              aria-label="Şarkıda ilerle"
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
            aria-label={`Çalma hızı ${state.rate}×, değiştir`}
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
            aria-label="Önceki"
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
            aria-label={state.playing ? 'Duraklat' : 'Oynat'}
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
            aria-label="Sonraki şarkı"
            className="grid h-12 w-12 place-items-center disabled:opacity-40"
          >
            <SkipForward size={30} fill="currentColor" aria-hidden />
          </button>
          {onToggleRepeat ? (
          <button
            type="button"
            onClick={onToggleRepeat}
            aria-pressed={(repeating ?? null) !== null}
            aria-label="Satır tekrarı"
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
