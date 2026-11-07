import type { Lesson, VocabItem } from '@/types/content';
import type { SrsCard } from '@/types/progress';
import { isValidVocabularyItem, levelOfModuleId, safeVocabularyId, vocabItemToVocabularyItem } from './vocabulary';
import { newCard } from './srs';

function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9äöüß]+/gi, '-').replace(/^-|-$/g, '');
}

/** Ders kelimesinin kararlı içerik kimliği (SRS kartı, Wortschatz oyunu ve beyin aynı kimliği kullanır). */
export const vocabCardId = (moduleId: string, de: string) => `v:${moduleId}:${slug(de)}`;


export function cardFromVocabItem(item: VocabItem, moduleId: string, now = Date.now()): SrsCard {
  const vocabularyItem = vocabItemToVocabularyItem(item, {
    id: safeVocabularyId('A1', moduleId, item.de ?? ''),
    level: levelOfModuleId(moduleId),
    lessonId: moduleId,
  });
  if (!isValidVocabularyItem(vocabularyItem)) throw new Error('Eksik Türkçe anlamı olan kelime tekrar kartına eklenemez.');
  return newCard(
    {
      id: vocabCardId(moduleId, item.de),
      front: item.tr,
      back: item.de,
      pron: item.pron,
      moduleId,
    },
    now,
  );
}

/**
 * Build SRS cards from a lesson's vocab + flashcard blocks.
 * Cards are front = Türkçe, back = Almanca (with pron) so review tests recall.
 */
export function cardsFromLesson(lesson: Lesson, moduleId: string, now = Date.now()): SrsCard[] {
  const cards: SrsCard[] = [];
  for (const block of lesson.blocks) {
    if (block.type === 'vocab') {
      for (const item of block.items) {
        if (item.de?.trim() && item.tr?.trim()) {
          try {
            cards.push(cardFromVocabItem(item, moduleId, now));
          } catch {
            // Güvenlik: Türkçe açıklama veya eksik anlam gibi geçersiz girdiler SRS kartı olmaz.
          }
        }
      }
    } else if (block.type === 'flashcards') {
      for (const c of block.cards) {
        cards.push(
          newCard(
            {
              id: `f:${moduleId}:${slug(c.front)}`,
              front: c.front,
              back: c.back,
              moduleId,
            },
            now,
          ),
        );
      }
    }
  }
  return cards;
}

export function vocabCountOfLesson(lesson: Lesson): number {
  return lesson.blocks.reduce((n, b) => (b.type === 'vocab' ? n + b.items.length : n), 0);
}
