import type { Lesson, Module, VocabItem } from '@/types/content';
import { levelOfModuleId, safeVocabularyId, type VocabularyItem, type VocabularyLevel, vocabItemToVocabularyItem, isValidVocabularyItem } from '@/lib/vocabulary';

const WORD_RE = /\p{L}+/gu;

function wordCount(text: string): number {
  return text.match(WORD_RE)?.length ?? 0;
}

function hasSentencePunctuation(text: string): boolean {
  return /[.!?]|[–—:;]/.test(text);
}

export function isShortLearnablePair(de: string): boolean {
  const count = wordCount(de);
  if (count === 0 || count > 5) return false;
  if (count > 3 && hasSentencePunctuation(de)) return false;
  return true;
}

function normalizeKey(text: string): string {
  return text
    .toLowerCase()
    .replace(/^(der|die|das)\s+/i, '')
    .replace(/[^a-z0-9äöüß]+/gi, ' ')
    .trim();
}

function pushUnique(out: VocabularyItem[], seen: Set<string>, item: VocabularyItem) {
  if (!isValidVocabularyItem(item)) return;
  const key = normalizeKey(item.german);
  if (!key || seen.has(key)) return;
  seen.add(key);
  out.push(item);
}

function moduleLevel(module: Module): VocabularyLevel {
  return levelOfModuleId(module.id);
}

// Ids keep the historic "A1" segment for every course: saved words are deduplicated by id,
// so changing it would duplicate words learners already saved.
const legacyId = (lesson: Lesson, de: string) => safeVocabularyId('A1', lesson.id, de);

function fromVocabItem(item: VocabItem, module: Module, lesson: Lesson): VocabularyItem {
  const level = moduleLevel(module);
  return vocabItemToVocabularyItem(item, {
    id: legacyId(lesson, item.de),
    level,
    lessonId: lesson.id,
    source: `${module.title} · ${lesson.title}`,
  });
}

export function getLessonVocabularyItems(module: Module, lesson: Lesson): VocabularyItem[] {
  const items: VocabularyItem[] = [];
  const seen = new Set<string>();

  for (const block of lesson.blocks) {
    if (block.type === 'vocab') {
      for (const item of block.items) pushUnique(items, seen, fromVocabItem(item, module, lesson));
      continue;
    }

    if (block.type === 'grammar') {
      for (const table of block.tables ?? []) {
        const trIndex = table.headers.findIndex((h) => /türkçe/i.test(h));
        const deIndex = trIndex === 0 ? 1 : 0;
        if (trIndex < 0) continue;
        for (const row of table.rows) {
          const de = row[deIndex]?.trim();
          const tr = row[trIndex]?.trim();
          if (!de || !tr || !isShortLearnablePair(de)) continue;
          pushUnique(items, seen, {
            id: legacyId(lesson, de),
            german: de,
            turkish: tr,
            level: moduleLevel(module),
            lessonId: lesson.id,
            source: `${module.title} · ${lesson.title}`,
            type: wordCount(de) > 1 ? 'phrase' : 'other',
          });
        }
      }
    }
  }

  return items;
}
