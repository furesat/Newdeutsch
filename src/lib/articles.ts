// Artikel-Trainer: ders kelimelerindeki artikelli isimler (der/die/das) Leitner kutularıyla çalışılır.
// Saf fonksiyonlar; depolama kv `articles:<profileId>` (db.ts). İpucu kuralları yalnızca doğru artikelle
// tutarlıysa gösterilir (istisnada kural hiç gösterilmez → yanlış öğretmez).
import type { Article, Course } from '@/types/content';
import { dayStartPlus } from './mistakes';

export interface ArticleNoun {
  /** Artikelsiz isim (kimlik olarak da kullanılır). */
  noun: string;
  article: Article;
  tr: string;
  plural?: string;
  moduleId: string;
}

/** Yalnız çoğul kullanılan / burada çoğul verilen isimler: "die" burada dişil değil çoğul artikelidir. */
const PLURAL_ONLY = new Set(['Eltern', 'Geschwister', 'Eier', 'Schuhe', 'Schmerzen', 'Handschuhe', 'Stiefel', 'Nebenkosten', 'Leute', 'Ferien', 'Großeltern', 'Nudeln', 'Kopfschmerzen', 'Bauchschmerzen', 'Halsschmerzen']);

/** "die Eltern", "die Schuhe" gibi yalnız çoğul verilen isimler (artikel sorusu sorulmaz). */
export function isPluralOnlyNoun(noun: string): boolean {
  return PLURAL_ONLY.has(noun.split(' ')[0]);
}

function cleanNoun(de: string, article: Article): string | null {
  // "das Bad / das Badezimmer" → ilk isim; "die PLZ (Postleitzahl)" olduğu gibi kalır.
  const first = de.split(' / ')[0].trim();
  if (!first.startsWith(`${article} `)) return null;
  const noun = first.slice(article.length + 1).trim();
  return noun || null;
}

/** Kurs içeriğinden tekil, artikelli isim listesi (modül sırasıyla, ilk görülen kazanır). */
export function collectArticleNouns(course: Course): ArticleNoun[] {
  const out = new Map<string, ArticleNoun>();
  for (const m of course.modules)
    for (const l of m.lessons)
      for (const b of l.blocks) {
        if (b.type !== 'vocab') continue;
        for (const v of b.items) {
          if (!v.article || !v.tr?.trim()) continue;
          const noun = cleanNoun(v.de, v.article);
          if (!noun || PLURAL_ONLY.has(noun.split(' ')[0]) || out.has(noun)) continue;
          out.set(noun, { noun, article: v.article, tr: v.tr, plural: v.plural, moduleId: m.id });
        }
      }
  return [...out.values()];
}

// ── İpucu kuralları ───────────────────────────────────────────────────
export type ArticleHint =
  | { kind: 'suffix'; suffix: string; article: Article }
  | { kind: 'compound'; base: string; article: Article }
  | { kind: 'season'; article: 'der' }
  | { kind: 'weather'; article: 'der' };

const SUFFIXES: { suffix: string; article: Article }[] = [
  { suffix: 'ung', article: 'die' },
  { suffix: 'heit', article: 'die' },
  { suffix: 'keit', article: 'die' },
  { suffix: 'schaft', article: 'die' },
  { suffix: 'tion', article: 'die' },
  { suffix: 'tät', article: 'die' },
  { suffix: 'ei', article: 'die' },
  { suffix: 'ik', article: 'die' },
  { suffix: 'e', article: 'die' },
  { suffix: 'chen', article: 'das' },
  { suffix: 'lein', article: 'das' },
  { suffix: 'ment', article: 'das' },
  { suffix: 'um', article: 'das' },
  { suffix: 'ling', article: 'der' },
  { suffix: 'ismus', article: 'der' },
];
const SEASONS = new Set(['Frühling', 'Sommer', 'Herbst', 'Winter']);
const WEATHER = new Set(['Regen', 'Schnee', 'Wind', 'Nebel', 'Sturm', 'Hagel']);

/** Doğru artikelle tutarlı tek ipucu (en açıklayıcısı önce) ya da null. */
export function articleHint(item: ArticleNoun, all: ArticleNoun[]): ArticleHint | null {
  const word = item.noun.split(' ')[0];
  if (SEASONS.has(word)) return { kind: 'season', article: 'der' };
  if (WEATHER.has(word)) return { kind: 'weather', article: 'der' };
  const lower = word.toLocaleLowerCase('de-DE');
  // Bileşik isim: son parça listede başka bir isimse ve artikeli aynıysa (Krankenhaus ← Haus).
  let base: ArticleNoun | undefined;
  for (const other of all) {
    const o = other.noun.toLocaleLowerCase('de-DE');
    if (o.length >= 3 && o !== lower && lower.endsWith(o) && (!base || o.length > base.noun.length)) base = other;
  }
  if (base) return base.article === item.article ? { kind: 'compound', base: base.noun, article: item.article } : null;
  const rule = SUFFIXES.find((r) => lower.endsWith(r.suffix) && lower.length > r.suffix.length + 1);
  return rule && rule.article === item.article ? { kind: 'suffix', suffix: `-${rule.suffix}`, article: rule.article } : null;
}

// ── Leitner kutuları ──────────────────────────────────────────────────
export interface ArticleCardState {
  box: number; // 1..MAX_BOX
  dueAt: number;
  right: number;
  wrong: number;
}
export interface ArticleStore {
  items: Record<string, ArticleCardState>;
}
export const MAX_BOX = 5;
/** Doğru cevaptan sonra kutu → gün. */
const BOX_DAYS = [0, 1, 2, 4, 8, 16];
export const SESSION_SIZE = 12;
export const NEW_PER_SESSION = 6;

export const emptyArticleStore = (): ArticleStore => ({ items: {} });

export function answerArticle(store: ArticleStore, noun: string, correct: boolean, now = Date.now()): ArticleStore {
  const prev = store.items[noun];
  const next: ArticleCardState = correct
    ? (() => {
        const box = Math.min(MAX_BOX, (prev?.box ?? 0) + 1);
        return { box, dueAt: dayStartPlus(now, BOX_DAYS[box]), right: (prev?.right ?? 0) + 1, wrong: prev?.wrong ?? 0 };
      })()
    : { box: 1, dueAt: dayStartPlus(now, 1), right: prev?.right ?? 0, wrong: (prev?.wrong ?? 0) + 1 };
  return { items: { ...store.items, [noun]: next } };
}

/** Bugünkü tur: önce vadesi gelenler (en düşük kutu önce), sonra açılmış modüllerden yeni isimler. */
export function buildArticleSession(
  nouns: ArticleNoun[],
  store: ArticleStore,
  unlockedModules: string[],
  now = Date.now(),
  size = SESSION_SIZE,
): ArticleNoun[] {
  const due = nouns
    .filter((n) => store.items[n.noun] && store.items[n.noun].dueAt <= now)
    .sort((a, b) => store.items[a.noun].box - store.items[b.noun].box || store.items[a.noun].dueAt - store.items[b.noun].dueAt);
  const unlocked = new Set(unlockedModules);
  const fresh = nouns.filter((n) => !store.items[n.noun] && unlocked.has(n.moduleId));
  const newCount = Math.min(NEW_PER_SESSION, size - Math.min(due.length, size), fresh.length);
  return [...due.slice(0, size - newCount), ...fresh.slice(0, newCount)];
}

export function articleStats(nouns: ArticleNoun[], store: ArticleStore, unlockedModules: string[], now = Date.now()) {
  const boxes = Array(MAX_BOX).fill(0) as number[];
  let due = 0;
  for (const n of nouns) {
    const s = store.items[n.noun];
    if (!s) continue;
    boxes[s.box - 1]++;
    if (s.dueAt <= now) due++;
  }
  const unlocked = new Set(unlockedModules);
  const fresh = nouns.filter((n) => !store.items[n.noun] && unlocked.has(n.moduleId)).length;
  return { boxes, due, fresh, seen: boxes.reduce((a, b) => a + b, 0), mastered: boxes[MAX_BOX - 1], total: nouns.length };
}

export function normalizeArticleStore(value: unknown): ArticleStore {
  const v = (value && typeof value === 'object' ? value : {}) as Partial<ArticleStore>;
  if (!v.items || typeof v.items !== 'object') return emptyArticleStore();
  const items: Record<string, ArticleCardState> = {};
  for (const [k, s] of Object.entries(v.items)) {
    if (
      s &&
      Number.isInteger(s.box) &&
      s.box >= 1 &&
      s.box <= MAX_BOX &&
      Number.isFinite(s.dueAt) &&
      Number.isFinite(s.right) &&
      Number.isFinite(s.wrong)
    )
      items[k] = { box: s.box, dueAt: s.dueAt, right: s.right, wrong: s.wrong };
  }
  return { items };
}
