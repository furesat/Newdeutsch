// Uygulama genelinde küçük çalar: şarkı sayfası dışındayken görünür; dokununca "Şimdi Çalıyor" açılır.
import { useEffect, useMemo, useState } from 'react';
import { useT } from '@/i18n';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';
import type { Song } from '@/content/songs';
import { SongCover } from '@/components/ui/SongCover';
import { useMusicPlayer } from '@/features/music/MusicPlayer';
import { NowPlaying } from '@/features/music/NowPlaying';
import { useLyrics, useLyricTranslations } from '@/features/music/lyrics';
import { useSongTimes } from '@/features/music/useSongTimes';
import { activeLyricIdx } from '@/features/music/lyricTiming';
import { haptic } from '@/lib/haptics';
import { cn } from '@/lib/utils';

function GlobalNowPlaying({ song, onClose }: { song: Song; onClose: () => void }) {
  const player = useMusicPlayer();
  const navigate = useNavigate();
  const { items } = useLyrics(song.lyricsTitle);
  const { translations } = useLyricTranslations(song.slug);
  const lines = useMemo(() => items.filter((i) => !i.section), [items]);
  const lineTexts = useMemo(() => lines.map((l) => l.text), [lines]);
  const { state } = player;
  const { times } = useSongTimes(song, lineTexts, state.duration);
  const idx = state.currentTime > 0 || state.playing ? activeLyricIdx(state.currentTime, lines.length, state.duration, times) : 0;
  const line = lines[Math.max(0, idx)]
    ? { index: Math.max(0, idx), de: lines[Math.max(0, idx)].text, tr: translations[Math.max(0, idx)], next: lines[Math.max(0, idx) + 1]?.text }
    : null;
  return (
    <NowPlaying
      song={song}
      state={state}
      controls={player.controls}
      line={line}
      onPrev={player.prev}
      onNext={player.next}
      onClose={onClose}
      onOpenSong={() => {
        onClose();
        navigate(`/music/${song.slug}`);
      }}
    />
  );
}

export function MiniPlayer({ className, compact = false, bubbleClassName, bubbleHidden = false }: { className?: string; compact?: boolean; bubbleClassName?: string; bubbleHidden?: boolean }) {
  const { song, state, controls, close, prev, next } = useMusicPlayer();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => setExpanded(false), [pathname]);
  const { t } = useT();
  // Şarkının kendi sayfasında (kendi çubuğu var) ve hiç çalınmamışken gizli.
  const onOwnPage = song ? pathname === `/music/${song.slug}` : false;
  const started = state.playing || state.currentTime > 0;
  const visible = !!song && started && !onOwnPage;
  const pct = state.duration ? (state.currentTime / state.duration) * 100 : 0;

  return (
    <>
      <AnimatePresence>
        {visible && song && compact && !expanded && !bubbleHidden && (
          <motion.button
            key="bubble"
            type="button"
            onClick={() => {
              haptic('light');
              setExpanded(true);
            }}
            initial={{ x: -40, opacity: 0, scale: 0.7 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: -40, opacity: 0, scale: 0.7 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            aria-label={t('player.openFull', { t: song.title })}
            className={cn('mini-bubble glass fixed left-4 z-40 grid h-16 w-16 place-items-center rounded-full lg:hidden', bubbleClassName)}
          >
            <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="3" />
              <circle cx="32" cy="32" r="30" fill="none" stroke="url(#mbg)" strokeWidth="3" strokeLinecap="round" strokeDasharray={188.5} strokeDashoffset={188.5 * (1 - pct / 100)} />
              <defs>
                <linearGradient id="mbg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#E9719A" />
                  <stop offset="1" stopColor="#7C9CF2" />
                </linearGradient>
              </defs>
            </svg>
            <SongCover songKey={song.id} title={song.title} coverImage={song.coverImage} spinning={state.playing} className="h-12 w-12 rounded-full" />
          </motion.button>
        )}
        {visible && song && (
          <motion.div
            key="mini"
            initial={compact ? { x: -30, opacity: 0 } : { y: 24, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            exit={compact ? { x: -30, opacity: 0 } : { y: 24, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className={cn('mini-player glass fixed inset-x-3 z-40 overflow-hidden rounded-[22px] lg:left-auto lg:right-6 lg:w-[380px]', className, compact && !expanded && 'max-lg:hidden')}
          >
            <div className="flex items-center gap-3 p-2 pr-2.5">
              <button type="button" onClick={() => setOpen(true)} className="flex min-w-0 flex-1 items-center gap-3 text-left" aria-label={t('player.openFull', { t: song.title })}>
                <SongCover songKey={song.id} title={song.title} coverImage={song.coverImage} spinning={state.playing} className="h-11 w-11 rounded-xl" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-semibold leading-tight">{song.title}</span>
                  <span className="block truncate text-[12px] text-muted">{song.artist}</span>
                </span>
              </button>
              <button type="button" onClick={() => { haptic('light'); prev(); }} aria-label={t('player.prev')} className="grid h-10 w-9 place-items-center">
                <SkipBack size={19} fill="currentColor" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => {
                  haptic('light');
                  controls.toggle();
                }}
                aria-label={state.playing ? t('player.pause') : t('player.play')}
                className="grid h-10 w-10 place-items-center rounded-full"
              >
                {state.playing ? <Pause size={22} fill="currentColor" aria-hidden /> : <Play size={22} fill="currentColor" className="ml-0.5" aria-hidden />}
              </button>
              <button type="button" onClick={() => { haptic('light'); next(); }} aria-label={t('player.next')} className="grid h-10 w-9 place-items-center">
                <SkipForward size={19} fill="currentColor" aria-hidden />
              </button>
              {compact && (
                <button type="button" onClick={() => setExpanded(false)} aria-label={t('player.minimize')} className="grid h-9 w-8 place-items-center rounded-full text-muted lg:hidden">
                  <ChevronLeft size={18} aria-hidden />
                </button>
              )}
              <button type="button" onClick={close} aria-label={t('player.closePlayer')} className="grid h-9 w-9 place-items-center rounded-full text-muted">
                <X size={18} aria-hidden />
              </button>
            </div>
            <div className="mini-progress absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-text/10" aria-hidden>
              <div className="h-full rounded-full" style={{ width: `${pct}%` }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>{open && song && <GlobalNowPlaying key="np" song={song} onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}
