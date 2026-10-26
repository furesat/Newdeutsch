import type { Lesson, VocabItem } from '@/types/content';
import type { SrsCard } from '@/types/progress';
import { isValidVocabularyItem, levelOfModuleId, safeVocabularyId, vocabItemToVocabularyItem } from './vocabulary';
import { newCard } from './srs';

function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9äöüß]+/gi, '-').replace(/^-|-$/g, '');
}

/** Stored cards keep their original sides so existing progress, IDs and backups stay valid. */
export function reviewFaces(card: SrsCard) {
  const meaningRecall = !['speak', 'speak-fix', 'speak-replay'].includes(card.moduleId);
  return {
    prompt: meaningRecall ? card.back : card.front,
    answer: meaningRecall ? card.front : card.back,
    german: card.back,
    meaningRecall,
  };
}


export function cardFromVocabItem(item: VocabItem, moduleId: string, now = Date.now()): SrsCard {
  const vocabularyItem = vocabItemToVocabularyItem(item, {
    id: safeVocabularyId('A1', moduleId, item.de ?? ''),
    level: levelOfModuleId(moduleId),
    lessonId: moduleId,
  });
  if (!isValidVocabularyItem(vocabularyItem)) throw new Error('Eksik Türkçe anlamı olan kelime tekrar kartına eklenemez.');
  return newCard(
    {
      id: `v:${moduleId}:${slug(item.de)}`,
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
 * Stored sides stay front = meaning, back = German. Review displays German first via reviewFaces.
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
