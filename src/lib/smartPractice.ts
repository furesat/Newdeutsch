// Akıllı pratik: bir modülün (gözden geçirilmiş) kelime listesinden her seferinde yeni bir alıştırma turu üretir.
// Yanlış yapılan kelimeler daha sık, yeni kelimeler araya karışarak, önceki modüllerin kelimeleri de
// serpiştirilerek (aralıklı karışık tekrar) gelir. İçerik uydurulmaz: yalnız ders vocab blokları kullanılır.
// İstatistik kv `practice:<profileId>` (yalnız bu cihazda).
import type { Article, Course, Exercise, Module, VocabItem } from '@/types/content';
import { isPluralOnlyNoun } from './articles';

export interface PracticeWord {
  key: string; // moduleId:de
  moduleId: string;
  de: string;
  tr: string;
  article?: Article;
}

export interface WordStat {
  seen: number;
  wrong: number;
  /** Son görülme (ms). */
  at: number;
}
export type PracticeStore = Record<string, WordStat>;

export interface PracticeRound {
  items: Exercise[];
  /** items[i] hangi kelime(ler)i sınıyor. */
  keys: string[][];
}

const ROUND_WORDS = 10;
const MATCH_PAIRS = 5;
const EARLIER_SHARE = 0.3;
const SORT_PER_ARTICLE = 2;
const ARTICLES: Article[] = ['der', 'die', 'das'];

export function normalizePracticeStore(v: unknown): PracticeStore {
  if (!v || typeof v !== 'object') return {};
  const out: PracticeStore = {};
  for (const [k, raw] of Object.entries(v as Record<string, unknown>)) {
    const r = raw as Partial<WordStat> | null;
    if (!r || typeof r.seen !== 'number' || typeof r.wrong !== 'number') continue;
    out[k] = { seen: Math.max(0, r.seen), wrong: Math.max(0, Math.min(r.wrong, r.seen)), at: typeof r.at === 'number' ? r.at : 0 };
  }
  return out;
}

function cleanTr(tr: string): string {
  return tr.trim();
}

export function moduleWords(module: Module): PracticeWord[] {
  const out = new Map<string, PracticeWord>();
  for (const l of module.lessons)
    for (const b of l.blocks) {
      if (b.type !== 'vocab') continue;
      for (const v of b.items as VocabItem[]) {
        const de = v.de?.trim();
        const tr = v.tr?.trim();
        // Tek harf (ä, ö, ß…) kelime değil; pratiğe alınmaz.
        if (!de || !tr || out.has(de) || de.replace(/[^A-Za-zÄÖÜäöüß]/g, '').length < 2) continue;
        out.set(de, { key: `${module.id}:${de}`, moduleId: module.id, de, tr: cleanTr(tr), article: v.article });
      }
    }
  return [...out.values()];
}

/** Bu modül + kurs sırasında ondan önceki modüller. */
export function earlierWords(course: Course, moduleId: string): PracticeWord[] {
  const idx = course.modules.findIndex((m) => m.id === moduleId);
  return course.modules.slice(0, Math.max(0, idx)).flatMap(moduleWords);
}

/** Öncelik: hiç görülmemiş 2, yanlış oranı yüksek olan daha yüksek, yakın zamanda görülen biraz düşük. */
export function wordPriority(stat: WordStat | undefined, now: number): number {
  if (!stat || stat.seen === 0) return 2;
  const missRate = stat.wrong / stat.seen;
  const hours = (now - stat.at) / 3_600_000;
  const recency = hours < 1 ? 0.4 : hours < 24 ? 0.8 : 1;
  return (0.6 + 4 * missRate) * recency;
}

function weightedPick<T>(pool: T[], weight: (t: T) => number, n: number, rnd: () => number): T[] {
  const rest = [...pool];
  const out: T[] = [];
  while (out.length < n && rest.length) {
    const total = rest.reduce((a, t) => a + weight(t), 0);
    let r = rnd() * total;
    let i = 0;
    for (; i < rest.length - 1; i++) {
      r -= weight(rest[i]);
      if (r <= 0) break;
    }
    out.push(rest.splice(i, 1)[0]);
  }
  return out;
}

function shuffle<T>(arr: T[], rnd: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function options(correct: string, others: string[], rnd: () => number): { options: string[]; correctIndex: number } {
  const distractors = shuffle([...new Set(others.filter((o) => o !== correct))], rnd).slice(0, 3);
  const opts = shuffle([correct, ...distractors], rnd);
  return { options: opts, correctIndex: opts.indexOf(correct) };
}

function nounOf(w: PracticeWord): string | null {
  if (!w.article) return null;
  const first = w.de.split(' / ')[0].trim();
  if (!first.startsWith(`${w.article} `)) return null;
  const noun = first.slice(w.article.length + 1).trim();
  if (!noun || noun.includes('→') || isPluralOnlyNoun(noun)) return null;
  return noun;
}

type Kind = 'de-tr' | 'tr-de' | 'listen' | 'article';

// Soru yönergeleri kursun anlatım dilinde (İngilizce anlatımlı kursta İngilizce).
const PROMPTS = {
  tr: {
    article: (noun: string, tr: string) => `Artikel hangisi? **${noun}** (${tr})`,
    toDe: (tr: string) => `Almancası hangisi? **${tr}**`,
    listen: '🎧 Dinle: Ne duydun?',
    meaning: (de: string) => `Anlamı hangisi? **${de}**`,
    match: 'Kelimeyi anlamıyla eşleştir.',
    sort: 'Artikel grupla: her ismi doğru kutuya koy.',
  },
  en: {
    article: (noun: string, tr: string) => `Which article? **${noun}** (${tr})`,
    toDe: (tr: string) => `What is the German for **${tr}**?`,
    listen: '🎧 Listen: what did you hear?',
    meaning: (de: string) => `What does **${de}** mean?`,
    match: 'Match each word with its meaning.',
    sort: 'Sort by article: put each noun in the right box.',
  },
  es: {
    article: (noun: string, tr: string) => `¿Qué artículo? **${noun}** (${tr})`,
    toDe: (tr: string) => `¿Cómo se dice en alemán **${tr}**?`,
    listen: '🎧 Escucha: ¿qué has oído?',
    meaning: (de: string) => `¿Qué significa **${de}**?`,
    match: 'Une cada palabra con su significado.',
    sort: 'Ordena por artículo: pon cada sustantivo en su caja.',
  },
  de: {
    article: (noun: string, tr: string) => `Welcher Artikel? **${noun}** (${tr})`,
    toDe: (tr: string) => `Welches Wort passt? **${tr}**`,
    listen: '🎧 Hör zu: Was passt?',
    meaning: (de: string) => `Was bedeutet **${de}**?`,
    match: 'Was passt zusammen?',
    sort: 'Sortier nach dem Artikel: Leg jedes Nomen in die richtige Box.',
  },
};
type Prompts = (typeof PROMPTS)['tr'];

function exerciseFor(w: PracticeWord, kind: Kind, pool: PracticeWord[], rnd: () => number, P: Prompts = PROMPTS.tr): Exercise {
  const trs = pool.filter((p) => p.tr !== w.tr).map((p) => p.tr);
  const des = pool.filter((p) => p.de !== w.de).map((p) => p.de);
  if (kind === 'article') {
    const noun = nounOf(w)!;
    const opts: Article[] = ['der', 'die', 'das'];
    return { kind: 'mc', promptMd: P.article(noun, w.tr), options: opts, correctIndex: opts.indexOf(w.article!) };
  }
  if (kind === 'tr-de') {
    const o = options(w.de, des, rnd);
    return { kind: 'mc', promptMd: P.toDe(w.tr), ...o };
  }
  if (kind === 'listen') {
    const o = options(w.tr, trs, rnd);
    return { kind: 'mc', promptMd: P.listen, audioText: w.de, ...o };
  }
  const o = options(w.tr, trs, rnd);
  return { kind: 'mc', promptMd: P.meaning(w.de), ...o };
}

/**
 * Bir tur: ~10 kelime sorusu (yaklaşık %30'u önceki modüllerden) + bir eşleştirme + sonda artikel gruplama.
 * Soru tipleri art arda tekrar etmez; artikel sorusu yalnız tekil, artikelli isimlerde.
 */
export function buildPracticeRound(
  course: Course,
  moduleId: string,
  store: PracticeStore,
  now = Date.now(),
  rnd: () => number = Math.random,
): PracticeRound {
  const module = course.modules.find((m) => m.id === moduleId);
  if (!module) return { items: [], keys: [] };
  const own = moduleWords(module);
  const earlier = earlierWords(course, moduleId);
  if (own.length < 4) return { items: [], keys: [] };

  const weight = (w: PracticeWord) => wordPriority(store[w.key], now);
  const P = PROMPTS[course.lang ?? 'tr'];

  // Artikel gruplama için isimler önce ayrılır (her artikelden ≤ 2; üç artikel de yoksa gruplama yok),
  // böylece diğer sorular onları tüketmez.
  const sortWords: PracticeWord[] = [];
  const seenNoun = new Set<string>();
  for (const w of weightedPick([...own, ...earlier].filter((x) => nounOf(x)), weight, own.length + earlier.length, rnd)) {
    const noun = nounOf(w)!;
    if (seenNoun.has(noun) || sortWords.filter((x) => x.article === w.article).length >= SORT_PER_ARTICLE) continue;
    seenNoun.add(noun);
    sortWords.push(w);
  }
  if (!ARTICLES.every((a) => sortWords.some((w) => w.article === a))) sortWords.length = 0;
  const reserved = new Set(sortWords.map((w) => w.key));
  const ownLeft = own.filter((w) => !reserved.has(w.key));
  const earlierLeft = earlier.filter((w) => !reserved.has(w.key));

  const earlierN = earlierLeft.length >= 4 ? Math.round(ROUND_WORDS * EARLIER_SHARE) : 0;
  const picked = shuffle(
    [...weightedPick(ownLeft, weight, ROUND_WORDS - earlierN, rnd), ...weightedPick(earlierLeft, weight, earlierN, rnd)],
    rnd,
  );

  const items: Exercise[] = [];
  const keys: string[][] = [];
  const kinds: Kind[] = ['de-tr', 'listen', 'tr-de', 'article'];
  let last: Kind | null = null;
  picked.forEach((w, i) => {
    const pool = w.moduleId === moduleId ? own : earlier;
    const candidates = kinds.filter((k) => k !== last && (k !== 'article' || nounOf(w)));
    const kind = candidates[(i + Math.floor(rnd() * candidates.length)) % candidates.length];
    last = kind;
    items.push(exerciseFor(w, kind, pool, rnd, P));
    keys.push([w.key]);
  });

  // Eşleştirme: turda olmayan, önceliği yüksek beş kelime (anlamları birbirinden farklı).
  const used = new Set(picked.map((w) => w.key));
  const seenTr = new Set<string>();
  const matchWords = weightedPick(ownLeft.filter((w) => !used.has(w.key)), weight, own.length, rnd)
    .filter((w) => (seenTr.has(w.tr) ? false : (seenTr.add(w.tr), true)))
    .slice(0, MATCH_PAIRS);
  if (matchWords.length >= 3) {
    items.splice(Math.min(5, items.length), 0, {
      kind: 'match',
      promptMd: P.match,
      pairs: matchWords.map((w) => ({ left: w.de, right: w.tr })),
    });
    keys.splice(Math.min(5, keys.length), 0, matchWords.map((w) => w.key));
  }

  if (sortWords.length) {
    const order = shuffle(sortWords, rnd);
    items.push({
      kind: 'sort',
      promptMd: P.sort,
      buckets: ARTICLES,
      items: order.map((w) => ({ text: `${nounOf(w)} (${w.tr})`, bucket: ARTICLES.indexOf(w.article!) })),
    });
    keys.push(order.map((w) => w.key));
  }
  return { items, keys };
}

export function recordPractice(store: PracticeStore, keys: string[], correct: boolean, now = Date.now()): PracticeStore {
  const next = { ...store };
  for (const k of keys) {
    const s = next[k] ?? { seen: 0, wrong: 0, at: 0 };
    next[k] = { seen: s.seen + 1, wrong: s.wrong + (correct ? 0 : 1), at: now };
  }
  return next;
}

/** Modül özeti: kaç kelime çalışıldı, kaçı hâlâ zayıf (yanlış oranı ≥ %34). */
export function practiceSummary(course: Course, moduleId: string, store: PracticeStore) {
  const module = course.modules.find((m) => m.id === moduleId);
  const words = module ? moduleWords(module) : [];
  let practiced = 0;
  let weak = 0;
  for (const w of words) {
    const s = store[w.key];
    if (!s?.seen) continue;
    practiced++;
    if (s.wrong / s.seen >= 0.34) weak++;
  }
  return { total: words.length, practiced, weak };
}

const DAILY_GOAL = 10;

/** Bugün (yerel gün) kaç kelime cevaplandı; günlük hedef 10. */
export function practicedToday(store: PracticeStore, now = Date.now()): number {
  const d = new Date(now);
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  return Object.values(store).filter((s) => s.at >= start).length;
}

export function practiceDoneToday(store: PracticeStore, now = Date.now()): boolean {
  return practicedToday(store, now) >= DAILY_GOAL;
}

/**
 * Bugünün pratik modülü: çalışılan modüller içinde en çok zayıf kelimesi olan;
 * zayıf yoksa en az pratik yapılmış olanı. Çalışılmış modül yoksa ilk kelimeli modül.
 */
export function pickPracticeModule(
  course: Course,
  studiedIds: string[],
  store: PracticeStore,
): { moduleId: string; weak: number } | null {
  const withWords = (ids: string[]) =>
    ids.filter((id) => {
      const m = course.modules.find((x) => x.id === id);
      return m && moduleWords(m).length >= 4;
    });
  const studied = withWords(studiedIds);
  const pool = studied.length ? studied : withWords(course.modules.map((m) => m.id)).slice(0, 1);
  if (!pool.length) return null;
  let best: { moduleId: string; weak: number; ratio: number } | null = null;
  for (const id of pool) {
    const s = practiceSummary(course, id, store);
    const ratio = s.total ? s.practiced / s.total : 1;
    if (!best || s.weak > best.weak || (s.weak === best.weak && ratio < best.ratio)) best = { moduleId: id, weak: s.weak, ratio };
  }
  return best && { moduleId: best.moduleId, weak: best.weak };
}
