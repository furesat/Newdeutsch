// Shared word source for the games: only structured vocabulary from the course dictionary
// (German + non-empty Turkish meaning), never auto-split prose.
import { getDictionary, type DictionaryEntry } from '@/content/course';
import type { Article } from '@/types/content';

export type GameLevel = 'A1' | 'A2' | 'B1' | 'C1';
export const GAME_LEVELS: GameLevel[] = ['A1', 'A2', 'B1', 'C1'];

export interface GameWord {
  /** German text exactly as shown/solved (without article). */
  de: string;
  article?: Article;
  /** Turkish meaning without notes in brackets/emojis. */
  tr: string;
  level: GameLevel;
  /** Short category from the source module ("Familie", "Einkaufen" …). */
  category: string;
  phrase: boolean;
  plural?: string;
  /** German example sentence from the course (+ Turkish), when the entry has one. */
  example?: { de: string; tr: string };
}

/** Letters a player can guess (German alphabet incl. umlauts and ß). */
export const LETTER_RE = /[A-Za-zÄÖÜäöüß]/;
const ALLOWED_RE = /^[A-Za-zÄÖÜäöüß' ,.!?’-]+$/;

export function cleanTr(tr: string): string {
  return tr
    .replace(/\([^)]*\)/g, '')
    .replace(/[\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1FAFF}☀-➿]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanCategory(title: string): string {
  // "A2 · Von früher erzählen" / "m03 · Familie · Eğitim ifadeleri" → first meaningful part
  const parts = title.split('·').map((p) => p.trim()).filter((p) => p && !/^(A1|A2|B1|C1)$/.test(p) && !/Eğitim ifadeleri/i.test(p));
  return (parts[0] ?? title).slice(0, 40);
}

export function letterCount(s: string): number {
  return [...s].filter((c) => LETTER_RE.test(c)).length;
}

export function toGameWord(e: DictionaryEntry): GameWord | null {
  const de = e.de.replace(/\s*\[[^\]]+\]\s*/g, ' ').replace(/\s+/g, ' ').trim();
  const tr = cleanTr(e.tr ?? '');
  if (!de || !tr || !ALLOWED_RE.test(de)) return null;
  const n = letterCount(de);
  if (n < 4 || de.length > 28) return null;
  const example = e.example?.de && e.example.tr ? { de: e.example.de.trim(), tr: e.example.tr.trim() } : undefined;
  return { de, article: e.article, tr, level: e.level ?? 'A1', category: cleanCategory(e.moduleTitle), phrase: de.includes(' '), plural: e.plural?.trim() || undefined, example };
}

let cache: GameWord[] | null = null;
export function gameWords(): GameWord[] {
  if (cache) return cache;
  const seen = new Set<string>();
  cache = [];
  for (const e of getDictionary()) {
    const w = toGameWord(e);
    if (!w) continue;
    const key = w.de.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    cache.push(w);
  }
  return cache;
}

export function wordsFor(level: GameLevel, filter: (w: GameWord) => boolean = () => true): GameWord[] {
  return gameWords().filter((w) => w.level === level && filter(w));
}

export function pickRandom<T>(items: T[], avoid: ReadonlySet<T> = new Set(), rnd = Math.random): T | undefined {
  const pool = items.filter((x) => !avoid.has(x));
  const from = pool.length ? pool : items;
  return from[Math.floor(rnd() * from.length)];
}

// ── Scores (device-local, per profile) ──────────────────────────────
const scoreKey = (profileId: string) => `deutschweg:games:${profileId}`;

export function loadBest(profileId: string, game: string): number {
  try {
    const raw = JSON.parse(localStorage.getItem(scoreKey(profileId)) ?? '{}');
    const n = raw?.[game]?.best;
    return typeof n === 'number' && Number.isFinite(n) ? n : 0;
  } catch {
    return 0;
  }
}

export function saveBest(profileId: string, game: string, score: number): number {
  const best = Math.max(loadBest(profileId, game), score);
  try {
    const raw = JSON.parse(localStorage.getItem(scoreKey(profileId)) ?? '{}');
    localStorage.setItem(scoreKey(profileId), JSON.stringify({ ...(raw && typeof raw === 'object' ? raw : {}), [game]: { best } }));
  } catch {
    /* private mode: score only for this session */
  }
  return best;
}
