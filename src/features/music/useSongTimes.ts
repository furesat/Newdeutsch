// Şarkı sözü zamanlaması — öncelik sırası:
//   1) Bu cihazda elle "Senkronize et" ile kaydedilen (songSync)
//   2) Repodaki ortak dosya: public/songs/sync/<slug>.lrc (bir kez hazırlanır, herkese gelir)
//   3) lrclib.net açık veritabanı (/api/lyrics-sync üzerinden), bizim satırlara hizalanır, cihazda önbelleklenir
//   4) Yoksa tahmini (süre / satır sayısı)
// Her şarkı için ±0,5 sn ince ayar (offset) cihazda saklanır.
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Song } from '@/content/songs';
import { alignLrc, parseLrc } from '@/features/music/lrc';
import { clearSync, loadSync, saveSync } from '@/features/music/songSync';

export type TimesSource = 'manual' | 'shared' | 'auto' | 'estimate';

const AUTO_KEY = (id: string) => `songLrcAuto:${id}`;
const OFFSET_KEY = (id: string) => `songSyncOffset:${id}`;

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, v: string | null) {
  try {
    if (v === null) localStorage.removeItem(key);
    else localStorage.setItem(key, v);
  } catch {
    /* özel mod */
  }
}

async function fetchShared(slug: string): Promise<string | null> {
  try {
    const r = await fetch(`/songs/sync/${slug}.lrc`);
    if (!r.ok) return null;
    const t = await r.text();
    return parseLrc(t).length ? t : null;
  } catch {
    return null;
  }
}

async function fetchAuto(song: Song): Promise<{ duration: number | null; synced: string }[]> {
  try {
    const r = await fetch(`/api/lyrics-sync?artist=${encodeURIComponent(song.artist)}&track=${encodeURIComponent(song.title)}`);
    if (!r.ok) return [];
    const j: unknown = await r.json();
    return Array.isArray(j) ? (j as { duration: number | null; synced: string }[]).filter((x) => typeof x?.synced === 'string') : [];
  } catch {
    return [];
  }
}

export function useSongTimes(song: Song, lines: string[], duration: number) {
  const [manual, setManualState] = useState<number[] | null>(() => loadSync(song.id));
  const [shared, setShared] = useState<string | null>(null);
  const [auto, setAuto] = useState<string | null>(() => read(AUTO_KEY(song.id)));
  const [offset, setOffsetState] = useState<number>(() => Number(read(OFFSET_KEY(song.id))) || 0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let alive = true;
    void fetchShared(song.slug).then((t) => alive && setShared(t));
    return () => {
      alive = false;
    };
  }, [song.slug]);

  // Ortak dosya da elle senkron da yoksa lrclib'den bir kez dene.
  const needAuto = !manual && shared === null && !auto && lines.length > 0;
  useEffect(() => {
    if (!needAuto) return;
    let alive = true;
    setLoading(true);
    void fetchAuto(song).then((cands) => {
      if (!alive) return;
      setLoading(false);
      // Süresi mp3'e en yakın ve satırlarımıza hizalanabilen aday.
      const ranked = [...cands].sort((a, b) => Math.abs((a.duration ?? 0) - duration) - Math.abs((b.duration ?? 0) - duration));
      const hit = ranked.find((c) => alignLrc(parseLrc(c.synced), lines));
      if (hit) {
        write(AUTO_KEY(song.id), hit.synced);
        setAuto(hit.synced);
      }
    });
    return () => {
      alive = false;
    };
    // duration yalnız sıralama için; değişince yeniden aramaya gerek yok.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [needAuto, song, lines.length]);

  const base = useMemo<{ times: number[] | null; source: TimesSource }>(() => {
    if (manual) return { times: manual, source: 'manual' };
    for (const [src, text] of [
      ['shared', shared],
      ['auto', auto],
    ] as const) {
      if (!text) continue;
      const t = alignLrc(parseLrc(text), lines);
      if (t) return { times: t, source: src };
    }
    return { times: null, source: 'estimate' };
  }, [manual, shared, auto, lines]);

  const times = useMemo(() => (base.times && offset ? base.times.map((t) => Math.max(0, t + offset)) : base.times), [base.times, offset]);

  const setManual = useCallback(
    (t: number[] | null) => {
      if (t) saveSync(song.id, t);
      else clearSync(song.id);
      setManualState(t);
      // Elle dokunulan zamanlar zaten gerçek; önceki ince ayar sıfırlanır.
      write(OFFSET_KEY(song.id), null);
      setOffsetState(0);
    },
    [song.id],
  );

  const nudge = useCallback(
    (delta: number) => {
      setOffsetState((o) => {
        const next = Math.round((o + delta) * 10) / 10;
        write(OFFSET_KEY(song.id), next ? String(next) : null);
        return next;
      });
    },
    [song.id],
  );

  return { times, rawTimes: base.times, source: base.source, offset, nudge, setManual, loading };
}
