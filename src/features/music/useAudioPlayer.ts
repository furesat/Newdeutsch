import { useCallback, useEffect, useRef, useState } from 'react';

export interface AudioState {
  playing: boolean;
  currentTime: number;
  duration: number;
  rate: number;
  ready: boolean;
  error: boolean;
}

export interface AudioControls {
  play: () => void;
  pause: () => void;
  toggle: () => void;
  seek: (sec: number) => void;
  setRate: (rate: number) => void;
}

/**
 * Bir <audio> elemanını yönetir. Dönen `ref`'i sayfadaki <audio> elemanına
 * bağla. Karaoke (zaman takibi), oynat/duraklat, ileri-geri sarma ve
 * **çalma hızı** (dil öğrenirken yavaşlatmak için) tek yerden kontrol edilir.
 */
export function useAudioPlayer(): {
  ref: React.RefObject<HTMLAudioElement>;
  state: AudioState;
  controls: AudioControls;
} {
  const ref = useRef<HTMLAudioElement>(null);
  const [state, setState] = useState<AudioState>({
    playing: false,
    currentTime: 0,
    duration: 0,
    rate: 1,
    ready: false,
    error: false,
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onTime = () => setState((s) => ({ ...s, currentTime: el.currentTime }));
    const onMeta = () => setState((s) => ({ ...s, duration: el.duration || 0, ready: true }));
    const onPlay = () => setState((s) => ({ ...s, playing: true }));
    const onPause = () => setState((s) => ({ ...s, playing: false }));
    const onEnd = () => setState((s) => ({ ...s, playing: false, currentTime: 0 }));
    const onErr = () => setState((s) => ({ ...s, error: true, ready: false }));
    el.addEventListener('timeupdate', onTime);
    el.addEventListener('loadedmetadata', onMeta);
    el.addEventListener('play', onPlay);
    el.addEventListener('pause', onPause);
    el.addEventListener('ended', onEnd);
    el.addEventListener('error', onErr);
    // İlk bağlanmada hazır olabilir (cache'ten gelmiş).
    if (el.readyState >= 1) onMeta();
    return () => {
      el.removeEventListener('timeupdate', onTime);
      el.removeEventListener('loadedmetadata', onMeta);
      el.removeEventListener('play', onPlay);
      el.removeEventListener('pause', onPause);
      el.removeEventListener('ended', onEnd);
      el.removeEventListener('error', onErr);
    };
  }, []);

  const play = useCallback(() => {
    void ref.current?.play().catch(() => setState((s) => ({ ...s, error: true })));
  }, []);
  const pause = useCallback(() => ref.current?.pause(), []);
  const toggle = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) void el.play().catch(() => setState((s) => ({ ...s, error: true })));
    else el.pause();
  }, []);
  const seek = useCallback((sec: number) => {
    const el = ref.current;
    if (!el) return;
    el.currentTime = Math.max(0, Math.min(sec, el.duration || sec));
    setState((s) => ({ ...s, currentTime: el.currentTime }));
  }, []);
  const setRate = useCallback((rate: number) => {
    const el = ref.current;
    if (el) el.playbackRate = rate;
    setState((s) => ({ ...s, rate }));
  }, []);

  return { ref, state, controls: { play, pause, toggle, seek, setRate } };
}

export function fmtTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}
