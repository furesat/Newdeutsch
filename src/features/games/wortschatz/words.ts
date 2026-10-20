// Wortschatz words: every vocab item of the typed courses (A1/A2/B1), one per module + German form.
// Card ids follow cardFromVocabItem (v:<moduleId>:<slug>) so the game shares the app's SRS pool.
import { COURSE, COURSE_A2_REF, COURSE_B1_REF } from './courseRefs';
import type { Article, Module, VocabItem } from '@/types/content';
import { cardFromVocabItem } from '@/lib/cards';
import { vocabImage } from '@/content/vocabImages';

export type MapLevel = 'A1' | 'A2' | 'B1';
export const MAP_LEVELS: MapLevel[] = ['A1', 'A2', 'B1'];

export interface WordRef {
  /** Raw SRS card id (without the profile prefix). */
  id: string;
  moduleId: string;
  level: MapLevel;
  de: string;
  tr: string;
  article?: Article;
  plural?: string;
  example?: { de: string; tr: string };
  image?: string;
  item: VocabItem;
}

const TURKISH_RE = /[çğıİşŞ]/;

/** A clean single learnable entry: German text, Turkish meaning, not a whole sentence. */
function usable(item: VocabItem): boolean {
  const de = item.de?.trim() ?? '';
  const tr = item.tr?.trim() ?? '';
  if (!de || !tr || TURKISH_RE.test(de)) return false;
  if (de.length > 32 || /[.!?]$/.test(de) || de.split(' ').length > 4) return false;
  return /\p{L}/u.test(de);
}

export const cleanTr = (tr: string) => tr.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();

export function moduleWords(module: Module, level: MapLevel): WordRef[] {
  const seen = new Set<string>();
  const out: WordRef[] = [];
  for (const lesson of module.lessons)
    for (const block of lesson.blocks) {
      if (block.type !== 'vocab') continue;
      for (const item of block.items) {
        if (!usable(item)) continue;
        let id: string;
        try {
          id = cardFromVocabItem(item, module.id).id;
        } catch {
          continue;
        }
        if (seen.has(id)) continue;
        seen.add(id);
        let de = item.de.replace(/\s*\[[^\]]+\]\s*/g, ' ').trim();
        let article = item.article;
        // Some entries carry the article inside the text ("die Anrede"): keep it separate so the
        // article swipe never shows the answer.
        const m = /^(der|die|das)\s+(\p{Lu}.*)$/u.exec(de);
        if (m) {
          article = article ?? (m[1] as Article);
          de = m[2];
        }
        out.push({
          id,
          moduleId: module.id,
          level,
          de,
          tr: cleanTr(item.tr),
          article,
          plural: item.plural,
          example: item.example?.de && item.example.tr ? item.example : undefined,
          image: vocabImage(de),
          item,
        });
      }
    }
  return out;
}

const COURSES: Record<MapLevel, { modules: Module[] }> = { A1: COURSE, A2: COURSE_A2_REF, B1: COURSE_B1_REF };

let cache: Map<MapLevel, { module: Module; words: WordRef[] }[]> | null = null;
let byId: Map<string, WordRef> | null = null;

export function levelDistricts(level: MapLevel): { module: Module; words: WordRef[] }[] {
  if (!cache) {
    cache = new Map();
    byId = new Map();
    for (const lv of MAP_LEVELS) {
      const list = COURSES[lv].modules.map((m) => ({ module: m, words: moduleWords(m, lv) })).filter((d) => d.words.length > 0);
      cache.set(lv, list);
      for (const d of list) for (const w of d.words) if (!byId.has(w.id)) byId.set(w.id, w);
    }
  }
  return cache.get(level) ?? [];
}

export function allWords(): WordRef[] {
  levelDistricts('A1');
  return [...byId!.values()];
}

export function wordById(id: string): WordRef | undefined {
  levelDistricts('A1');
  return byId!.get(id);
}

/** Word with article for speaking/showing ("der Hund"). */
export const withArticle = (w: Pick<WordRef, 'de' | 'article'>) => (w.article ? `${w.article} ${w.de}` : w.de);
