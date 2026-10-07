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
export interface MediaMeta {
  title: string;
  artist?: string;
  /** Kilit ekranı / Denetim Merkezi / kulaklık: önceki-sonraki parça. */
  onPrev?: () => void;
  onNext?: () => void;
}

export function useAudioPlayer(meta?: MediaMeta): {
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
    // Kaynak değişince (kalıcı çalarda yeni şarkı) süre/konum sıfırlanır; hız korunur.
    const onLoadStart = () => {
      el.playbackRate = el.defaultPlaybackRate;
      setState((s) => ({ ...s, currentTime: 0, duration: 0, ready: false, error: false, playing: !el.paused }));
    };
    el.addEventListener('timeupdate', onTime);
    el.addEventListener('loadedmetadata', onMeta);
    el.addEventListener('play', onPlay);
    el.addEventListener('pause', onPause);
    el.addEventListener('ended', onEnd);
    el.addEventListener('error', onErr);
    el.addEventListener('loadstart', onLoadStart);
    // İlk bağlanmada hazır olabilir (cache'ten gelmiş).
    if (el.readyState >= 1) onMeta();
    return () => {
      el.removeEventListener('timeupdate', onTime);
      el.removeEventListener('loadedmetadata', onMeta);
      el.removeEventListener('play', onPlay);
      el.removeEventListener('pause', onPause);
      el.removeEventListener('ended', onEnd);
      el.removeEventListener('error', onErr);
      el.removeEventListener('loadstart', onLoadStart);
    };
  }, []);

  // Kilit ekranı / Denetim Merkezi / kulaklık tuşları (Media Session; iOS uygulaması + tarayıcılar).
  const metaTitle = meta?.title;
  const metaArtist = meta?.artist;
  const trackRef = useRef<{ prev?: () => void; next?: () => void }>({});
  trackRef.current = { prev: meta?.onPrev, next: meta?.onNext };
  const tracks = !!(meta?.onPrev || meta?.onNext);
  useEffect(() => {
    const ms = typeof navigator !== 'undefined' ? navigator.mediaSession : undefined;
    const el = ref.current;
    if (!ms || !el || !metaTitle || typeof MediaMetadata === 'undefined') return;
    ms.metadata = new MediaMetadata({
      title: metaTitle,
      artist: metaArtist ?? 'Deutsch da!',
      album: 'Deutsch da!',
      artwork: [{ src: '/pwa-512.png', sizes: '512x512', type: 'image/png' }],
    });
    const set = (action: MediaSessionAction, fn: MediaSessionActionHandler | null) => {
      try {
        ms.setActionHandler(action, fn);
      } catch {
        /* desteklenmeyen eylem */
      }
    };
    set('play', () => void el.play().catch(() => {}));
    set('pause', () => el.pause());
    // iOS, ±10 sn sarma eylemleri kayıtlıysa kilit ekranında şarkı değiştirme yerine onları gösterir.
    // Parça listesi varsa (müzik çalar) sarma kaydedilmez → ⏮ ⏭ görünür; konum çubuktan sürüklenir (seekto).
    const hasTracks = !!(trackRef.current.prev || trackRef.current.next);
    set('seekbackward', hasTracks ? null : (d) => {
      el.currentTime = Math.max(0, el.currentTime - (d.seekOffset ?? 5));
    });
    set('seekforward', hasTracks ? null : (d) => {
      el.currentTime = Math.min(el.duration || el.currentTime, el.currentTime + (d.seekOffset ?? 5));
    });
    set('seekto', (d) => {
      if (typeof d.seekTime === 'number') el.currentTime = d.seekTime;
    });
    set('previoustrack', () => {
      if (el.currentTime > 3 || !trackRef.current.prev) el.currentTime = 0;
      else trackRef.current.prev();
    });
    set('nexttrack', () => trackRef.current.next?.());
    // Kilit ekranındaki ilerleme çubuğu.
    const syncPos = () => {
      if (!el.duration || !Number.isFinite(el.duration) || !ms.setPositionState) return;
      try {
        ms.setPositionState({ duration: el.duration, position: Math.min(el.currentTime, el.duration), playbackRate: el.playbackRate || 1 });
      } catch {
        /* eski tarayıcı */
      }
    };
    el.addEventListener('loadedmetadata', syncPos);
    el.addEventListener('seeked', syncPos);
    el.addEventListener('ratechange', syncPos);
    el.addEventListener('play', syncPos);
    syncPos();
    return () => {
      el.removeEventListener('loadedmetadata', syncPos);
      el.removeEventListener('seeked', syncPos);
      el.removeEventListener('ratechange', syncPos);
      el.removeEventListener('play', syncPos);
      (['play', 'pause', 'seekbackward', 'seekforward', 'seekto', 'previoustrack', 'nexttrack'] as MediaSessionAction[]).forEach((a) => set(a, null));
      ms.metadata = null;
    };
  }, [metaTitle, metaArtist, tracks]);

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
    if (el) {
      el.playbackRate = rate;
      el.defaultPlaybackRate = rate;
    }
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
