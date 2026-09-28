// LRC (zamanlı şarkı sözü) ayrıştırma + bizim söz satırlarımıza hizalama.
// Kaynak farklı satır bölümlemesi/nakarat tekrarı içerebilir → sıra korunarak (DP) benzerlikle eşleştirilir,
// eşleşmeyen satırlar komşu zamanlar arasında doğrusal doldurulur.

export interface LrcLine {
  t: number; // saniye
  text: string;
}

export function parseLrc(src: string): LrcLine[] {
  let offset = 0;
  const out: LrcLine[] = [];
  for (const raw of src.split(/\r?\n/)) {
    const off = raw.match(/^\[offset:\s*([+-]?\d+)\s*\]/i);
    if (off) {
      offset = Number(off[1]) / 1000;
      continue;
    }
    const stamps = [...raw.matchAll(/\[(\d{1,3}):(\d{1,2}(?:[.:]\d{1,3})?)\]/g)];
    if (!stamps.length) continue;
    const text = raw.replace(/\[[^\]]*\]/g, '').trim();
    if (!text) continue;
    for (const m of stamps) out.push({ t: Number(m[1]) * 60 + Number(m[2].replace(':', '.')), text });
  }
  return out
    .map((l) => ({ ...l, t: Math.max(0, l.t + offset) }))
    .sort((a, b) => a.t - b.t);
}

export function normLine(s: string): string {
  return s
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function bigrams(s: string): Map<string, number> {
  const m = new Map<string, number>();
  const x = s.replace(/ /g, '');
  for (let i = 0; i < x.length - 1; i++) {
    const g = x.slice(i, i + 2);
    m.set(g, (m.get(g) ?? 0) + 1);
  }
  return m;
}

/** Dice benzerliği (0–1), harf ikilileri üzerinden. */
export function lineSimilarity(a: string, b: string): number {
  const na = normLine(a);
  const nb = normLine(b);
  if (!na || !nb) return 0;
  if (na === nb) return 1;
  const A = bigrams(na);
  const B = bigrams(nb);
  let inter = 0;
  let total = 0;
  for (const v of A.values()) total += v;
  for (const v of B.values()) total += v;
  for (const [g, v] of A) inter += Math.min(v, B.get(g) ?? 0);
  return total ? (2 * inter) / total : 0;
}

const MIN_SIM = 0.5;

/**
 * Satırlarımızın başlangıç saniyeleri. Yeterli eşleşme yoksa (satırların yarısından azı) null.
 */
export function alignLrc(lrc: LrcLine[], lines: string[]): number[] | null {
  const n = lines.length;
  const m = lrc.length;
  if (!n || !m) return null;
  const sim: number[][] = lines.map((l) => lrc.map((r) => lineSimilarity(l, r.text)));
  const S: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const s = sim[i - 1][j - 1];
      const match = s >= MIN_SIM ? S[i - 1][j - 1] + s : -Infinity;
      S[i][j] = Math.max(S[i - 1][j], S[i][j - 1], match);
    }
  }
  const matched: (number | null)[] = new Array(n).fill(null);
  let i = n;
  let j = m;
  while (i > 0 && j > 0) {
    const s = sim[i - 1][j - 1];
    if (s >= MIN_SIM && S[i][j] === S[i - 1][j - 1] + s) {
      matched[i - 1] = lrc[j - 1].t;
      i--;
      j--;
    } else if (S[i][j] === S[i - 1][j]) i--;
    else j--;
  }
  const hits = matched.filter((x) => x !== null).length;
  if (hits < Math.ceil(n / 2)) return null;

  // Boşlukları doldur: iki eşleşme arası doğrusal, uçlarda 3 sn adım.
  const out = [...matched];
  let prev = -1;
  for (let k = 0; k <= n; k++) {
    if (k < n && out[k] === null) continue;
    const a = prev >= 0 ? (out[prev] as number) : null;
    const b = k < n ? (out[k] as number) : null;
    const gap = k - prev - 1;
    for (let g = 1; g <= gap; g++) {
      const idx = prev + g;
      if (a !== null && b !== null) out[idx] = a + ((b - a) * g) / (gap + 1);
      else if (a !== null) out[idx] = a + 3 * g;
      else if (b !== null) out[idx] = Math.max(0, b - 3 * (gap + 1 - g));
    }
    prev = k;
  }
  const times = out as number[];
  for (let k = 1; k < n; k++) if (times[k] < times[k - 1]) times[k] = times[k - 1];
  return times.map((t) => Math.round(t * 100) / 100);
}

function stamp(t: number): string {
  const m = Math.floor(t / 60);
  const s = t - m * 60;
  return `[${String(m).padStart(2, '0')}:${s.toFixed(2).padStart(5, '0')}]`;
}

/** Zamanları paylaşılabilir LRC metnine çevirir (public/songs/sync/<slug>.lrc için). */
export function toLrc(times: number[], lines: string[], meta?: { title?: string; artist?: string }): string {
  const head = [meta?.artist && `[ar:${meta.artist}]`, meta?.title && `[ti:${meta.title}]`].filter(Boolean) as string[];
  return [...head, ...lines.map((l, i) => (times[i] !== undefined ? `${stamp(times[i])}${l}` : '')).filter(Boolean)].join('\n') + '\n';
}
