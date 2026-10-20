import type { Article, VocabItem } from '@/types/content';
import type { SavedWord } from '@/types/progress';

export type VocabularyLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type VocabularyWordType = 'noun' | 'verb' | 'adjective' | 'adverb' | 'conjunction' | 'phrase' | 'other';

export interface VocabularyItem {
  id: string;
  german: string;
  turkish: string;
  level: VocabularyLevel;
  lessonId?: string;
  type?: VocabularyWordType;
  article?: Article;
  plural?: string;
  pron?: string;
  source?: string;
  exampleDe?: string;
  exampleTr?: string;
}

const LEVELS = new Set<VocabularyLevel>(['A1', 'A2', 'B1', 'B2', 'C1']);
const TURKISH_CHARS = /[çğıİşŞ]/;
const WORD_RE = /\p{L}/u;

export function vocabularyKey(item: Pick<VocabularyItem, 'id' | 'level' | 'lessonId' | 'german'>): string {
  const fallback = [item.level, item.lessonId, item.german]
    .filter(Boolean)
    .join(':')
    .toLowerCase()
    .replace(/[^a-z0-9äöüß]+/gi, '-');
  return item.id?.trim() || fallback;
}

export function isValidVocabularyItem(item: Partial<VocabularyItem> | null | undefined): item is VocabularyItem {
  if (!item) return false;
  const german = item.german?.trim() ?? '';
  const turkish = item.turkish?.trim() ?? '';
  if (!item.id?.trim() || !german || !turkish || !item.level || !LEVELS.has(item.level)) return false;
  if (!WORD_RE.test(german) || !WORD_RE.test(turkish)) return false;
  if (german.toLowerCase() === turkish.toLowerCase()) return false;
  // A conservative guard: obviously Turkish-only explanatory text must never be saved as German.
  if (TURKISH_CHARS.test(german)) return false;
  return true;
}

export function isValidSavedWord(word: Partial<SavedWord> | null | undefined): word is SavedWord {
  if (!word) return false;
  const item = savedWordToVocabularyItem(word);
  return isValidVocabularyItem(item);
}

export function savedWordToVocabularyItem(word: Partial<SavedWord>): Partial<VocabularyItem> {
  return {
    id: word.id || safeVocabularyId(word.level || 'A1', word.source, word.de || ''),
    german: word.de,
    turkish: word.tr,
    level: normalizeLevel(word.level || 'A1'),
    type: normalizeWordType(word.wordType),
    article: word.article,
    plural: word.plural,
    pron: word.pron,
    source: word.source,
    exampleDe: word.example?.de,
    exampleTr: word.example?.tr,
  };
}

export function savedWordFromVocabularyItem(item: VocabularyItem, addedAt = Date.now()): SavedWord {
  return {
    id: vocabularyKey(item),
    de: item.german.trim(),
    tr: item.turkish.trim(),
    pron: item.pron,
    article: item.article,
    plural: item.plural,
    source: item.source ?? item.lessonId,
    addedAt,
    level: item.level,
    wordType: item.type,
    example: item.exampleDe ? { de: item.exampleDe, tr: item.exampleTr ?? '' } : undefined,
    status: 'complete',
  };
}

export function vocabItemToVocabularyItem(
  item: VocabItem,
  options: { id?: string; level: VocabularyLevel; lessonId?: string; source?: string; type?: VocabularyWordType } = { level: 'A1' },
): VocabularyItem {
  const german = item.de.trim();
  const vocabularyItem: VocabularyItem = {
    id: options.id ?? safeVocabularyId(options.level, options.lessonId ?? options.source, german),
    german,
    turkish: item.tr.trim(),
    level: options.level,
    lessonId: options.lessonId,
    type: options.type,
    article: item.article,
    plural: item.plural,
    pron: item.pron,
    source: options.source,
    exampleDe: item.example?.de,
    exampleTr: item.example?.tr,
  };
  return vocabularyItem;
}

export function safeVocabularyId(level: string | undefined, source: string | undefined, german: string): string {
  return ['vocab', level || 'A1', source, german]
    .filter(Boolean)
    .join('_')
    .toLowerCase()
    .replace(/[^a-z0-9äöüß]+/gi, '_')
    .replace(/^_+|_+$/g, '');
}

/** Course level from a typed module id (m01 → A1, a2-m03 → A2, b1-m05 → B1, c1-m2 → C1). */
export function levelOfModuleId(moduleId: string): VocabularyLevel {
  const m = /^(a2|b1|b2|c1)-/i.exec(moduleId);
  return m ? (m[1].toUpperCase() as VocabularyLevel) : 'A1';
}

/** Saved lesson words of A2/B1 were stored with level A1 (ids keep the legacy "vocab_a1_" prefix). */
export function fixSavedWordLevel<T extends { id?: string; level?: string }>(word: T): T {
  const m = /^vocab_a1_(a2|b1)_m\d+/.exec(word.id ?? '');
  if (!m || (word.level && word.level !== 'A1')) return word;
  return { ...word, level: m[1].toUpperCase() };
}

function normalizeLevel(level: string | undefined): VocabularyLevel | undefined {
  return LEVELS.has(level as VocabularyLevel) ? (level as VocabularyLevel) : undefined;
}

function normalizeWordType(type: string | undefined): VocabularyWordType | undefined {
  const allowed: VocabularyWordType[] = ['noun', 'verb', 'adjective', 'adverb', 'conjunction', 'phrase', 'other'];
  return allowed.includes(type as VocabularyWordType) ? (type as VocabularyWordType) : undefined;
}
