// Sprechtrainer yardımcıları: kalıp → sesli üretim SRS kartı, günlük yeni kart
// dozu ve Blitz turu seçimi. Mevcut SRS (srs.ts) ve Dexie `cards` tablosunu kullanır.
import type { SpeakingChunk } from '@/content/speaking';
import { LOCALES, getLang } from '@/i18n';
import type { SrsCard } from '@/types/progress';
import { isDue, newCard } from './srs';

export const SPEAK_MODULE_ID = 'speak';
/** Bir oturumda en fazla bu kadar kart vadesi gelmiş olacak şekilde yeni kalıp eklenir. */
export const SPEAK_SESSION_TARGET = 8;
export const BLITZ_ROUND_SIZE = 10;
export const BLITZ_SECONDS = 5;

export function speakCardId(chunkId: string): string {
  return `s:${chunkId}`;
}

/** Profil öneki olsun ya da olmasın kart id'sinden kalıp id'sini çıkarır. */
export function chunkIdFromCardId(cardId: string): string | null {
  const raw = cardId.includes('::') ? cardId.slice(cardId.indexOf('::') + 2) : cardId;
  return raw.startsWith('s:') ? raw.slice(2) : null;
}

/** Ön yüz = Türkçe durum ipucu, arka yüz = Almanca kalıp. Eksik alanlı kalıp kart olmaz. */
export function cardFromChunk(chunk: SpeakingChunk, now = Date.now()): SrsCard {
  if (!chunk.de?.trim() || !chunk.tr?.trim() || !chunk.situation?.trim()) {
    throw new Error('Eksik alanlı kalıp tekrar kartına eklenemez.');
  }
  return newCard({ id: speakCardId(chunk.id), front: chunk.situation, back: chunk.de, moduleId: SPEAK_MODULE_ID }, now);
}

export const FIX_MODULE_ID = 'speak-fix';

/** AI'nin bulduğu ana hatadan düzeltme kartı: ön = hatalı parça, arka = doğru biçim. */
export function fixCard(excerpt: string, correction: string, now = Date.now()): SrsCard {
  if (!excerpt.trim() || !correction.trim()) throw new Error('Eksik düzeltme kartı.');
  const slug = correction.toLowerCase().replace(/[^a-z0-9äöüß]+/gi, '-').replace(/^-|-$/g, '').slice(0, 60);
  return newCard({ id: `fx:${slug}`, front: `Düzelt: „${excerpt.trim()}"`, back: correction.trim(), moduleId: FIX_MODULE_ID }, now);
}

export const REPLAY_MODULE_ID = 'speak-replay';
const HOUR_MS = 3_600_000;

/** Work Replay: kullanıcının onayladığı kalıp → yarın vadesi gelen konuşma kartı. */
export function replayCard(situation: string, de: string, now = Date.now()): SrsCard {
  if (!situation.trim() || !de.trim()) throw new Error('Eksik replay kartı.');
  const slug = de.toLowerCase().replace(/[^a-z0-9äöüß]+/gi, '-').replace(/^-|-$/g, '').slice(0, 60);
  return { ...newCard({ id: `rp:${slug}`, front: situation.trim(), back: de.trim(), moduleId: REPLAY_MODULE_ID }, now), dueAt: now + 12 * HOUR_MS };
}

/** Kalıp tekrarında çalışılan kart modülleri: banka + AI düzeltmeleri + iş günü kalıpları. */
export const PRACTICE_MODULES = [SPEAK_MODULE_ID, 'speak-fix', 'speak-replay'] as const;

/** İçerik güncellendiyse (ör. Sie → du/ihr) eski kartın ön/arka yüzünü yeniler; SRS durumu korunur. */
export function refreshChunkCard(card: SrsCard, chunk: SpeakingChunk): SrsCard | null {
  if (card.front === chunk.situation && card.back === chunk.de) return null;
  return { ...card, front: chunk.situation, back: chunk.de };
}

/** AI hata etiketi → kalıbın "Dikkat" notunda aranan ipucu (kişisel hatalara göre kalıp seçimi). */
export const TAG_FOCUS_PATTERNS: Record<string, RegExp> = {
  'verb-final-subclause': /sonda|sona gider/i,
  'verb-second': /ikinci sırada|fiil ikinci|fiille başlar/i,
  'separable-verb': /ayrılabilir|ayrılır/i,
  'case-dative': /Dativ/,
  'case-accusative': /Akkusativ/,
  'preposition-case': /\+ (Dativ|Akkusativ)/,
  'adjective-ending': /sıfat|-en\b|eki/i,
  'tense-perfect-aux': /Perfekt|Partizip/,
  'konjunktiv-politeness': /Konjunktiv|kibar/i,
  'plural': /çoğul|Plural/i,
  'article-gender': /\b(der|die|das)\b.*→/,
};

export function chunkMatchesTags(chunk: SpeakingChunk, tags: string[]): boolean {
  if (!chunk.focus) return false;
  return tags.some((t) => TAG_FOCUS_PATTERNS[t]?.test(chunk.focus!));
}

/**
 * Henüz kartı olmayan kalıplardan, vadesi gelen kart sayısını hedefe tamamlayacak
 * kadarını seçer (her açılışta tüm bankayı yığmamak için). Kişisel sık hatalarla
 * eşleşen kalıplar öne alınır; gerisi banka sırasıyla.
 */
export function pickNewChunks(
  chunks: SpeakingChunk[],
  existing: SrsCard[],
  now = Date.now(),
  priorityTags: string[] = [],
): SpeakingChunk[] {
  const have = new Set(existing.map((c) => chunkIdFromCardId(c.id)).filter(Boolean));
  const due = existing.filter((c) => isDue(c, now)).length;
  const room = Math.max(0, SPEAK_SESSION_TARGET - due);
  const fresh = chunks.filter((c) => !have.has(c.id));
  const ordered = priorityTags.length
    ? [...fresh.filter((c) => chunkMatchesTags(c, priorityTags)), ...fresh.filter((c) => !chunkMatchesTags(c, priorityTags))]
    : fresh;
  return ordered.slice(0, room);
}

/** Blitz yalnızca tam cümlelerle yapılır ("…" içeren anlatım çerçeveleri hariç). */
export function blitzPool(chunks: SpeakingChunk[]): SpeakingChunk[] {
  return chunks.filter((c) => !c.de.includes('…'));
}

export function pickBlitzRound(
  chunks: SpeakingChunk[],
  size = BLITZ_ROUND_SIZE,
  random: () => number = Math.random,
): SpeakingChunk[] {
  const pool = blitzPool(chunks).slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, size);
}

export const REGISTER_LABELS: Record<SpeakingChunk['register'], string> = {
  singular: 'du',
  plural: 'ihr',
  neutral: 'du / ihr',
};

// ── Reflex (SPEAKING_LAB_SPEC §5.1) ────────────────────────────────────
export const REFLEX_ROUND_SIZE = 8;
/** Bu süre içinde konuşmaya başlamak hedeflenir. */
export const REFLEX_WINDOW_MS = 3000;
/** Bu sürede konuşma algılanmazsa deneme "zaman aşımı" sayılır. */
export const REFLEX_TIMEOUT_MS = 8000;
export const REFLEX_MAX_SPEAK_MS = 20000;
export const REFLEX_CALIBRATION_MS = 600;

export function pickReflexRound(
  chunks: SpeakingChunk[],
  size = REFLEX_ROUND_SIZE,
  random: () => number = Math.random,
): SpeakingChunk[] {
  const pool = chunks.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, size);
}

const DAY_MS = 86_400_000;

/** Son 7 gün ve önceki 7 günün Reflex (durum + işlev) tepki süresi medyanı (zaman aşımları hariç). */
export function latencyTrend(
  attempts: { startedAt: number; exerciseType: string; metrics: { latencyMs?: number }; timedOut?: boolean }[],
  now = Date.now(),
): { current: number | null; previous: number | null; count: number } {
  const pick = (from: number, to: number) =>
    attempts
      .filter((a) => a.exerciseType.startsWith('reflex-') && !a.timedOut && a.startedAt >= from && a.startedAt < to)
      .map((a) => a.metrics.latencyMs)
      .filter((v): v is number => typeof v === 'number' && Number.isFinite(v));
  const cur = pick(now - 7 * DAY_MS, now + 1);
  const prev = pick(now - 14 * DAY_MS, now - 7 * DAY_MS);
  return { current: median(cur), previous: median(prev), count: cur.length };
}

function median(values: number[]): number | null {
  if (!values.length) return null;
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
}

/** Saniye biçimi (TR ondalık virgül): 1840 → "1,8 sn". */
export function formatSeconds(ms: number): string {
  const lang = getLang();
  return `${(ms / 1000).toLocaleString(LOCALES[lang], { minimumFractionDigits: 1, maximumFractionDigits: 1 })} ${lang === 'tr' ? 'sn' : 's'}`;
}
