// Wortschatz engine (pure): word stages, questions, SRS grading, queue mix, combo/Fieber scoring, chest.
import type { Article } from '@/types/content';
import type { SrsCard } from '@/types/progress';
import type { SrsRating } from '@/lib/srs';
import { DUELS, LEGENDS, type Duel, type LegendCard, type Rarity } from './content';
import { levelDistricts, type WordRef } from './words';
import type { WordMeta, WortschatzStore } from './store';

export const ROUND_SECONDS = 90;
export const DAILY_NEW = 15;
export const FIEBER_AT = 10;
export const PERMANENT_DAYS = 21;
export const DAILY_CHALLENGE = 10;
export const BOSS_WORDS = 20;
export const BOSS_PASS = 0.8;
export const ARTICLES: Article[] = ['der', 'die', 'das'];
const DAY = 86_400_000;

export type Difficulty = 'gentle' | 'normal' | 'sharp';

/** Keep success near 85 %: below 80 % gentler questions, above 90 % sharper ones. */
export function difficultyFor(accuracy: number): Difficulty {
  return accuracy < 0.8 ? 'gentle' : accuracy > 0.9 ? 'sharp' : 'normal';
}

export const updateAccuracy = (acc: number, correct: boolean) => acc * 0.9 + (correct ? 1 : 0) * 0.1;

/** Existing learners: derive a stage from the card's SRS history. */
export function stageFromCard(card: SrsCard | undefined): number {
  if (!card || card.reps === 0) return 1;
  if (card.intervalDays >= PERMANENT_DAYS) return 5;
  if (card.intervalDays >= 7) return 4;
  if (card.intervalDays >= 3) return 3;
  return 2;
}

export function stageOf(word: WordRef, store: WortschatzStore, card?: SrsCard): number {
  return store.words[word.id]?.stage ?? stageFromCard(card);
}

/** Correct answer → next stage, but at most one stage per day; wrong → counted, stage kept. */
export function advance(meta: WordMeta | undefined, stage: number, correct: boolean, today: string): WordMeta {
  const m: WordMeta = meta ? { ...meta } : { stage, wrong: 0 };
  m.stage = Math.max(m.stage, stage);
  if (!correct) {
    m.wrong += 1;
    return m;
  }
  if (m.stepDay !== today && m.stage < 5) {
    m.stage += 1;
    m.stepDay = today;
  }
  return m;
}

/** Eselsbrücke: ask for an own memory bridge the second time a word is forgotten. */
export const needsMnemonic = (m: WordMeta) => m.wrong === 2 && !m.mnemonic;

/** Automatic SRS rating from correctness and answer time (production questions get more time). */
export function rateAnswer(correct: boolean, ms: number, production: boolean): SrsRating {
  if (!correct) return 'again';
  const f = production ? 2.5 : 1;
  // Hızlı tanıma (seçmek) güçlü hatırlama değildir: en fazla "good" (audit §5.6).
  if (ms < 2500 * f) return production ? 'easy' : 'good';
  if (ms > 7000 * f) return 'hard';
  return 'good';
}

export const becamePermanent = (before: SrsCard, after: Pick<SrsCard, 'intervalDays'>) => before.intervalDays < PERMANENT_DAYS && after.intervalDays >= PERMANENT_DAYS;

// ── Questions ────────────────────────────────────────────────────
export type Question =
  | { kind: 'intro'; word: WordRef; choices: string[]; answer: string }
  | { kind: 'pick'; word: WordRef; choices: string[]; answer: string }
  | { kind: 'swipe'; word: WordRef; answer: Article }
  | { kind: 'build'; word: WordRef; tiles: string[]; answer: string[]; first: boolean }
  | { kind: 'type'; word: WordRef; first: boolean }
  | { kind: 'listen'; word: WordRef }
  | { kind: 'cloze'; word: WordRef; sentence: string; tr: string; choices: string[] }
  | { kind: 'duel'; duel: Duel; choices: string[] };

export const isProduction = (q: Question) => q.kind === 'build' || q.kind === 'type' || q.kind === 'listen';

function shuffle<T>(xs: T[], rnd: () => number): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Turkish distractors, same module first (harder), never equal to the answer. */
export function distractors(word: WordRef, pool: WordRef[], n: number, rnd: () => number): string[] {
  const near = shuffle(pool.filter((w) => w.moduleId === word.moduleId && w.tr !== word.tr), rnd);
  const far = shuffle(pool.filter((w) => w.moduleId !== word.moduleId && w.tr !== word.tr), rnd);
  const out: string[] = [];
  for (const w of [...near, ...far]) {
    if (out.length >= n) break;
    if (!out.includes(w.tr)) out.push(w.tr);
  }
  return out;
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Lesson example with the word blanked — only when the sentence really contains it. */
export function clozeOf(word: WordRef): { sentence: string; tr: string } | null {
  if (!word.example) return null;
  const re = new RegExp(`(^|[^\\p{L}])${escapeRe(word.de)}(?=$|[^\\p{L}])`, 'iu');
  if (!re.test(word.example.de)) return null;
  return { sentence: word.example.de.replace(re, (_m, pre: string) => `${pre}___`), tr: word.example.tr };
}

const LETTERS = 'eennrrssttaaddhhiiuullggmmoobbkkwwzzffäöü';
export const tileLetters = (de: string) => [...de.replace(/\s+/g, ' ')].map((c) => (c === ' ' ? ' ' : c));

export function questionFor(word: WordRef, stage: number, card: SrsCard | undefined, diff: Difficulty, pool: WordRef[], rnd = Math.random): Question {
  const nOpts = diff === 'gentle' ? 2 : diff === 'sharp' ? 4 : 3;
  if (stage <= 1) return { kind: 'intro', word, answer: word.tr, choices: shuffle([word.tr, ...distractors(word, pool, 1, rnd)], rnd) };
  // Tanı: four Turkish options (three when the learner struggles).
  if (stage === 2) return { kind: 'pick', word, answer: word.tr, choices: shuffle([word.tr, ...distractors(word, pool, diff === 'gentle' ? 2 : 3, rnd)], rnd) };
  if (stage === 3 && word.article) return { kind: 'swipe', word, answer: word.article };
  if (stage <= 4) {
    if ((card?.intervalDays ?? 0) >= 7 && diff !== 'gentle') return { kind: 'type', word, first: diff === 'normal' && word.de.length > 6 };
    const answer = tileLetters(word.de);
    const decoyCount = diff === 'gentle' ? 0 : diff === 'sharp' ? 3 : 2;
    const decoys = Array.from({ length: decoyCount }, () => LETTERS[Math.floor(rnd() * LETTERS.length)]);
    return { kind: 'build', word, answer, tiles: shuffle([...answer.filter((c) => c !== ' '), ...decoys], rnd), first: diff === 'gentle' };
  }
  const cz = clozeOf(word);
  if (cz && rnd() < 0.5) {
    const others = pool.filter((w) => w.id !== word.id && !w.de.includes(' ') && w.de !== word.de);
    const wrong = shuffle(others, rnd).slice(0, nOpts - 1).map((w) => w.de);
    return { kind: 'cloze', word, sentence: cz.sentence, tr: cz.tr, choices: shuffle([word.de, ...wrong], rnd) };
  }
  return { kind: 'listen', word };
}

export function duelQuestion(rnd = Math.random): Question {
  const duel = DUELS[Math.floor(rnd() * DUELS.length)];
  return { kind: 'duel', duel, choices: shuffle(duel.pair, rnd) };
}

/** Typed answer check: case and punctuation-insensitive, ß = ss, optional article. */
export function normalizeAnswer(s: string): string {
  return s
    .toLocaleLowerCase('de-DE')
    .replace(/ß/g, 'ss')
    .replace(/^(der|die|das)\s+/, '')
    .replace(/[^a-zäöü ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
export const typedMatches = (typed: string, word: Pick<WordRef, 'de'>) => !!typed.trim() && normalizeAnswer(typed) === normalizeAnswer(word.de);

// ── Queue ────────────────────────────────────────────────────────
export interface QueueInput {
  words: WordRef[];
  cards: Map<string, SrsCard>;
  store: WortschatzStore;
  now: number;
  size?: number;
  rnd?: () => number;
}

/** ~70 % due cards, ~20 % new words (daily cap), ~10 % older surprises. */
export function buildQueue({ words, cards, store, now, size = 40, rnd = Math.random }: QueueInput): { queue: WordRef[]; fresh: WordRef[] } {
  const due = words.filter((w) => cards.get(w.id) && cards.get(w.id)!.dueAt <= now).sort((a, b) => cards.get(a.id)!.dueAt - cards.get(b.id)!.dueAt);
  const learned = shuffle(words.filter((w) => cards.get(w.id) && cards.get(w.id)!.dueAt > now && cards.get(w.id)!.reps > 0), rnd);
  const room = Math.max(0, DAILY_NEW - store.day.newWords);
  const unseen = words.filter((w) => !cards.get(w.id));
  const fresh = unseen.slice(0, Math.min(room, Math.ceil(size * 0.2)));
  const nDue = Math.ceil(size * 0.7);
  const dueList = due.slice(0, nDue);
  const freshList = [...fresh];
  const surprise = learned.slice(0, Math.max(Math.ceil(size * 0.1), size - dueList.length - freshList.length));
  const queue: WordRef[] = [];
  // Interleave: a new word every 5th card, a surprise every 10th, due cards in between.
  for (let i = 0; queue.length < size && (dueList.length || freshList.length || surprise.length); i++) {
    const next = (i % 5 === 2 && freshList.shift()) || (i % 10 === 7 && surprise.shift()) || dueList.shift() || freshList.shift() || surprise.shift();
    if (next) queue.push(next);
  }
  return { queue, fresh };
}

/** Same 10 words for everybody on a given day (A1 words, date-seeded). */
export function dailyWords(date: string, n = DAILY_CHALLENGE): WordRef[] {
  const all = levelDistricts('A1').flatMap((d) => d.words).filter((w) => !w.de.includes(' '));
  let seed = 0;
  for (const c of date) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  return shuffle(all, rnd).slice(0, n);
}

/** Weakest learned words: most lapses, then lowest ease. */
export function weakestWords(words: WordRef[], cards: Map<string, SrsCard>, n = BOSS_WORDS): WordRef[] {
  return words
    .filter((w) => (cards.get(w.id)?.reps ?? 0) > 0 || (cards.get(w.id)?.lapses ?? 0) > 0)
    .sort((a, b) => {
      const ca = cards.get(a.id)!;
      const cb = cards.get(b.id)!;
      return cb.lapses - ca.lapses || ca.ease - cb.ease || ca.intervalDays - cb.intervalDays;
    })
    .slice(0, n);
}

// ── Scoring ──────────────────────────────────────────────────────
/** Major scale steps for the combo notes (do-re-mi …), semitones above the root. */
const SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24];
export const comboSemitone = (combo: number) => SCALE[Math.min(Math.max(combo - 1, 0), SCALE.length - 1)];

export function points(stage: number, combo: number, fieber: boolean): number {
  const base = 10 + stage * 4;
  const comboBonus = Math.min(combo, 20) * 2;
  return (base + comboBonus) * (fieber ? 2 : 1);
}

/** Card goes back 3–4 positions later after a mistake. */
export const retryOffset = (rnd = Math.random) => 3 + Math.floor(rnd() * 2);

// ── Treasure chest ───────────────────────────────────────────────
export type ChestReward = { kind: 'points'; amount: number } | { kind: 'card'; card: LegendCard; duplicate: boolean };

const RARITY_WEIGHT: Record<Rarity, number> = { rare: 0.24, epic: 0.1, legendary: 0.04 };

/** Better rounds give better odds; duplicates turn into points. */
export function rollChest(album: string[], correct: number, rnd = Math.random): ChestReward {
  const boost = Math.min(1.6, 0.6 + correct / 25);
  let r = rnd();
  for (const rarity of ['legendary', 'epic', 'rare'] as Rarity[]) {
    const w = RARITY_WEIGHT[rarity] * boost;
    if (r < w) {
      const list = LEGENDS.filter((c) => c.rarity === rarity);
      const fresh = list.filter((c) => !album.includes(c.id));
      const card = (fresh.length ? fresh : list)[Math.floor(rnd() * (fresh.length || list.length))];
      return { kind: 'card', card, duplicate: album.includes(card.id) };
    }
    r -= w;
  }
  return { kind: 'points', amount: 50 + Math.round(rnd() * 15) * 10 };
}

/** Memory "brightness" of a word's gem: 0 (dark) … 1 (shining). */
export function gemGlow(card: SrsCard | undefined, now: number): number {
  if (!card || card.reps === 0) return 0.15;
  const overdue = Math.max(0, now - card.dueAt) / DAY;
  const strength = Math.min(1, Math.log2(1 + card.intervalDays) / Math.log2(1 + PERMANENT_DAYS * 2));
  return Math.max(0.12, Math.min(1, 0.35 + strength * 0.65 - overdue * 0.08));
}

export const windowLit = (card: SrsCard | undefined, now: number) => !!card && card.reps > 0 && card.dueAt > now;
