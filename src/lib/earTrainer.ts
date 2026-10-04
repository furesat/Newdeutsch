// Konuşmacı kulağı v2: cümle havuzu, aksana göre uyarlanan konuşmacı seçimi ve zorluk (saf fonksiyonlar).
import { EAR_LINES, GUEST_LINES, type EarLine } from '@/content/speaking';
import type { LabAttempt } from '@/types/lab';
import { SPEAKER_POOL, type Speaker, type SpeakerAccent } from './speakerPool';

export type EarTask = 'meaning' | 'detail' | 'accent';
export const ACCENTS: SpeakerAccent[] = ['de-AT', 'de-DE', 'de-CH'];

/** Eski misafir cümleleri (standart Almanca, otel) + yeni Avusturya/telefon/gündelik cümleler. */
export const ALL_EAR_LINES: EarLine[] = [
  ...GUEST_LINES.map((g): EarLine => ({ id: g.id, de: g.de, context: 'hotel', tr: g.tr, en: g.en, distractors: g.distractors })),
  ...EAR_LINES,
];

export interface EarOptions {
  task: EarTask;
  /** Lehçeye yakın satırları da kat (yalnızca anlam/ana bilgi). */
  dialect: boolean;
  /** Her cümleyi telefon hattından çal (telefon cümleleri zaten öyle). */
  phone: boolean;
  /** Deneysel: bir dinlemeyi Gemini ile bölge tarzında seslendir (sunucuda GEMINI_TTS_MODEL gerekir). */
  gemini?: 'salzburg' | 'wien' | 'tirol' | null;
}

export function earPool(opts: Pick<EarOptions, 'task' | 'dialect'>, lines: EarLine[] = ALL_EAR_LINES): EarLine[] {
  if (opts.task === 'detail') return lines.filter((l) => l.key && (opts.dialect || !l.dialect));
  // Aksan tahmini: lehçe yazımı yalnız Avusturya sesiyle okunur → ipucu olurdu; standart cümleler.
  if (opts.task === 'accent') return lines.filter((l) => !l.dialect);
  return opts.dialect ? lines : lines.filter((l) => !l.dialect);
}

export interface AccentStat {
  n: number;
  correct: number;
}
export type AccentStats = Record<SpeakerAccent, AccentStat>;

/** Son denemelerden aksan başına başarı (ilk dinleme). */
export function accentStats(attempts: LabAttempt[]): AccentStats {
  const s: AccentStats = { 'de-AT': { n: 0, correct: 0 }, 'de-DE': { n: 0, correct: 0 }, 'de-CH': { n: 0, correct: 0 } };
  for (const a of attempts) {
    if (a.exerciseType !== 'speaker-ear' || !a.accent || typeof a.correct !== 'boolean') continue;
    s[a.accent].n++;
    if (a.correct) s[a.accent].correct++;
  }
  return s;
}

/** Laplace düzeltmeli başarı oranı (az veriyle aşırı tepki vermesin). */
export function accentAccuracy(st: AccentStat): number {
  return (st.correct + 1) / (st.n + 2);
}

/** Zayıf aksan daha sık: ağırlık = 1,5 − başarı (0,5…1,5 arası). */
export function accentWeights(stats: AccentStats): Record<SpeakerAccent, number> {
  return Object.fromEntries(ACCENTS.map((a) => [a, 1.5 - accentAccuracy(stats[a])])) as Record<SpeakerAccent, number>;
}

function weightedPick<T>(items: T[], weight: (t: T) => number, random: () => number): T {
  const total = items.reduce((s, t) => s + weight(t), 0);
  let r = random() * total;
  for (const t of items) {
    r -= weight(t);
    if (r <= 0) return t;
  }
  return items[items.length - 1];
}

/**
 * Bir cümle için 3 konuşmacı. Lehçe satırları yalnızca Avusturya sesleri (2 ses; üçüncü dinleme ilk sesin
 * farklı hızıyla). Diğerlerinde ilki Avusturyalı (hedef: Salzburg), kalanlar zayıf aksana ağırlıklı.
 */
export function pickEarSpeakers(line: EarLine, stats: AccentStats, random: () => number = Math.random): Speaker[] {
  const at = SPEAKER_POOL.filter((s) => s.accent === 'de-AT');
  const first = at[Math.floor(random() * at.length)];
  if (line.dialect) return [first, ...at.filter((s) => s !== first), first];
  const w = accentWeights(stats);
  const rest = SPEAKER_POOL.filter((s) => s !== first);
  const out: Speaker[] = [first];
  while (out.length < 3 && rest.length) {
    const p = weightedPick(rest, (s) => w[s.accent], random);
    out.push(p);
    rest.splice(rest.indexOf(p), 1);
  }
  return out;
}

/** Aksan tahmini için tek konuşmacı: zayıf aksan daha olası. */
export function pickAccentSpeaker(stats: AccentStats, random: () => number = Math.random): Speaker {
  const w = accentWeights(stats);
  const accent = weightedPick(ACCENTS, (a) => w[a], random);
  const voices = SPEAKER_POOL.filter((s) => s.accent === accent);
  return voices[Math.floor(random() * voices.length)];
}

/** Genel başarıya göre hız aralığı: zorlandıkça yavaş, iyi gittikçe hızlı. */
export function rateBand(stats: AccentStats): [number, number] {
  const n = ACCENTS.reduce((s, a) => s + stats[a].n, 0);
  const c = ACCENTS.reduce((s, a) => s + stats[a].correct, 0);
  const acc = (c + 1) / (n + 2);
  if (n < 6) return [0.9, 1.1];
  if (acc < 0.55) return [0.85, 1.0];
  if (acc > 0.8) return [1.0, 1.25];
  return [0.9, 1.15];
}

export function pickRateIn([lo, hi]: [number, number], random: () => number = Math.random): number {
  return Math.round((lo + random() * (hi - lo)) * 20) / 20;
}

/** Telefon cümleleri her zaman, diğerleri ayar açıksa telefon hattından çalınır. */
export function isPhoneLine(line: EarLine, opts: Pick<EarOptions, 'phone'>): boolean {
  return line.channel === 'phone' || opts.phone;
}
