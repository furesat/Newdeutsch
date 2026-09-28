// ── Zamanlama yardımcıları (kayıtlı damga varsa onu, yoksa tahmini) ────
export function activeLyricIdx(currentTime: number, count: number, duration: number, times: number[] | null): number {
  if (times && times.length) {
    let idx = 0;
    for (let i = 0; i < times.length; i++) if (times[i] <= currentTime + 0.05) idx = i;
    return Math.min(idx, count - 1);
  }
  if (!duration || count === 0) return -1;
  return Math.min(count - 1, Math.floor((currentTime / duration) * count));
}

export function lyricBounds(i: number, count: number, duration: number, times: number[] | null): [number, number] {
  if (times && times.length) {
    const start = times[i] ?? 0;
    const end = times[i + 1] ?? (duration || start + 4);
    return [start, end];
  }
  if (!duration || count === 0) return [0, 0];
  const seg = duration / count;
  return [i * seg, (i + 1) * seg];
}
