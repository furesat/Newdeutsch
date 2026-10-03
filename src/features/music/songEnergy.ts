// Önceden çıkarılmış şarkı enerji zarfları (public/songs/energy/<slug>.json, scripts/song-energy.mjs).
// Çalma sesi analiz edilmez → iOS kilit ekranı/arka plan çalma bozulmaz; görseller o anki saniyeye göre bu veriyi okur.
import { useEffect, useRef } from 'react';

export interface Energy {
  fps: number;
  low: Uint8Array;
  mid: Uint8Array;
  high: Uint8Array;
}
export interface EnergyFrame {
  low: number;
  mid: number;
  high: number;
}

const cache = new Map<string, Promise<Energy | null>>();

function decode(b64: unknown): Uint8Array {
  if (typeof b64 !== 'string') return new Uint8Array();
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function loadEnergy(slug: string): Promise<Energy | null> {
  let p = cache.get(slug);
  if (!p) {
    p = fetch(`/songs/energy/${slug}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { fps?: unknown; low?: unknown; mid?: unknown; high?: unknown } | null) =>
        j && typeof j.fps === 'number' ? { fps: j.fps, low: decode(j.low), mid: decode(j.mid), high: decode(j.high) } : null,
      )
      .catch(() => null);
    cache.set(slug, p);
  }
  return p;
}

/** t saniyedeki enerji (0–1, kareler arası doğrusal). */
export function sampleEnergy(e: Energy, t: number): EnergyFrame {
  const x = Math.max(0, t * e.fps);
  const i = Math.floor(x);
  const f = x - i;
  const at = (a: Uint8Array) => {
    if (!a.length) return 0;
    const v0 = a[Math.min(i, a.length - 1)];
    const v1 = a[Math.min(i + 1, a.length - 1)];
    return (v0 + (v1 - v0) * f) / 255;
  };
  return { low: at(e.low), mid: at(e.mid), high: at(e.high) };
}

function reducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('reduce-motion');
}

/**
 * Çalarken her karede onFrame(enerji) çağırır (React render'ı yok; DOM'u doğrudan güncelle).
 * Çalmıyorsa/enerji yoksa yumuşakça 0'a iner. getTime: o anki ses saniyesi.
 */
export function useEnergyFrames(
  slug: string | undefined,
  playing: boolean,
  getTime: () => number,
  onFrame: (e: EnergyFrame, t: number) => void,
): void {
  const cb = useRef(onFrame);
  cb.current = onFrame;
  const timeRef = useRef(getTime);
  timeRef.current = getTime;
  useEffect(() => {
    let alive = true;
    let raf = 0;
    let energy: Energy | null = null;
    const cur: EnergyFrame = { low: 0, mid: 0, high: 0 };
    if (slug) void loadEnergy(slug).then((e) => alive && (energy = e));
    const still = reducedMotion();
    const step = (now: number) => {
      const target = energy && playing && !still ? sampleEnergy(energy, timeRef.current()) : { low: 0, mid: 0, high: 0 };
      // Yükselişte hızlı, düşüşte yumuşak (VU metre hissi).
      for (const k of ['low', 'mid', 'high'] as const) {
        const a = target[k] > cur[k] ? 0.55 : 0.12;
        cur[k] += (target[k] - cur[k]) * a;
      }
      cb.current(cur, now / 1000);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
    };
  }, [slug, playing]);
}
