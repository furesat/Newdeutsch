// Kalıcı müzik çalar: tek <audio> uygulama genelinde yaşar → sayfa değişse de şarkı çalmaya devam eder.
// Şarkı sayfası useSongPlayer ile bağlanır; başka sayfalarda MiniPlayer görünür.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { SONGS, type Song } from '@/content/songs';
import { useAudioPlayer, type AudioControls, type AudioState } from '@/features/music/useAudioPlayer';

interface MusicPlayerCtx {
  song: Song | null;
  state: AudioState;
  controls: AudioControls;
  /** Şarkıyı çalara yükler; autoplay dokunma anında çağrılmalı (iOS/Safari otomatik çalma kuralı). */
  load: (song: Song, opts?: { autoplay?: boolean; seek?: number }) => void;
  close: () => void;
  /** Önceki şarkı (3 sn'den fazla çaldıysa baştan başlatır). */
  prev: () => void;
  /** Sıradaki şarkı (liste sonunda başa döner). */
  next: () => void;
  /** Ses öğesinin o anki saniyesi (görselleştirici için, render gerektirmez). */
  getTime: () => number;
}

const Ctx = createContext<MusicPlayerCtx | null>(null);

export function MusicPlayerProvider({ children }: { children: ReactNode }) {
  const [song, setSong] = useState<Song | null>(null);
  const idx = song ? SONGS.findIndex((x) => x.id === song.id) : -1;
  const prevSong = idx > 0 ? SONGS[idx - 1] : undefined;
  const nextSong = idx >= 0 ? SONGS[(idx + 1) % SONGS.length] : undefined;
  const loadRef = useRef<(s: Song, o?: { autoplay?: boolean }) => void>(() => {});
  const { ref, state, controls } = useAudioPlayer(
    song
      ? {
          title: song.title,
          artist: song.artist,
          onPrev: prevSong ? () => loadRef.current(prevSong, { autoplay: true }) : undefined,
          onNext: nextSong ? () => loadRef.current(nextSong, { autoplay: true }) : undefined,
        }
      : undefined,
  );

  const load = useCallback(
    (s: Song, opts?: { autoplay?: boolean; seek?: number }) => {
      const el = ref.current;
      if (!el) return;
      if (el.dataset.song !== s.id) {
        el.dataset.song = s.id;
        el.src = s.audio;
        if (opts?.seek) {
          const at = opts.seek;
          el.addEventListener('loadedmetadata', () => (el.currentTime = at), { once: true });
        }
      } else if (opts?.seek !== undefined) {
        el.currentTime = opts.seek;
      }
      setSong(s);
      if (opts?.autoplay) void el.play().catch(() => {});
    },
    [ref],
  );

  loadRef.current = load;

  // Şarkı bitince sıradakine geç (liste sonunda başa döner). Satır tekrarı açıkken 'ended' gelmez.
  const nextRef = useRef(nextSong);
  nextRef.current = nextSong;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onEnded = () => {
      const n = nextRef.current;
      if (n) loadRef.current(n, { autoplay: true });
    };
    el.addEventListener('ended', onEnded);
    return () => el.removeEventListener('ended', onEnded);
  }, [ref]);

  const close = useCallback(() => {
    const el = ref.current;
    if (el) {
      el.pause();
      delete el.dataset.song;
      el.removeAttribute('src');
      el.load();
    }
    setSong(null);
  }, [ref]);

  const prev = useCallback(() => {
    const el = ref.current;
    if (el && (el.currentTime > 3 || !prevSong)) {
      el.currentTime = 0;
      return;
    }
    if (prevSong) load(prevSong, { autoplay: true });
  }, [ref, prevSong, load]);
  const next = useCallback(() => {
    if (nextSong) load(nextSong, { autoplay: true });
  }, [nextSong, load]);

  const getTime = useCallback(() => ref.current?.currentTime ?? 0, [ref]);

  const value = useMemo(() => ({ song, state, controls, load, close, prev, next, getTime }), [song, state, controls, load, close, prev, next, getTime]);
  return (
    <Ctx.Provider value={value}>
      {children}
      <audio ref={ref} preload="metadata" />
    </Ctx.Provider>
  );
}

export function useMusicPlayer(): MusicPlayerCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useMusicPlayer: MusicPlayerProvider eksik');
  return ctx;
}

const IDLE: AudioState = { playing: false, currentTime: 0, duration: 0, rate: 1, ready: false, error: false };

/**
 * Şarkı sayfası için çalar: bu şarkı çalardaysa gerçek durum; başka şarkı çalıyorsa onu kesmez,
 * sayfa "boşta" görünür ve ilk oynat/sar dokunuşunda bu şarkıya geçer. Çalar boşsa şarkı hazır yüklenir.
 */
export function useSongPlayer(song: Song): { state: AudioState; controls: AudioControls; active: boolean } {
  const player = useMusicPlayer();
  const active = player.song?.id === song.id;
  const { load } = player;
  const empty = player.song === null;

  useEffect(() => {
    if (empty) load(song);
  }, [empty, load, song]);

  const controls = useMemo<AudioControls>(
    () =>
      active
        ? player.controls
        : {
            play: () => load(song, { autoplay: true }),
            pause: () => {},
            toggle: () => load(song, { autoplay: true }),
            seek: (sec: number) => load(song, { autoplay: true, seek: sec }),
            setRate: player.controls.setRate,
          },
    [active, player.controls, load, song],
  );

  return { state: active ? player.state : { ...IDLE, rate: player.state.rate }, controls, active };
}
