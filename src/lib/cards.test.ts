import { describe, expect, it } from 'vitest';
import type { Lesson } from '@/types/content';
import { cardFromVocabItem, cardsFromLesson } from './cards';

const NOW = 1_700_000_000_000;

describe('cardsFromLesson', () => {
  it('skips incomplete lesson vocab items instead of throwing during lesson completion', () => {
    const lesson = {
      id: 'test-lesson',
      order: 1,
      title: 'Test',
      canDo: 'Test',
      estMinutes: 1,
      blocks: [
        {
          type: 'vocab',
          items: [
            { de: 'das Haus', tr: 'ev' },
            { de: 'der Fehler', tr: '' },
          ],
        },
      ],
    } as Lesson;

    const cards = cardsFromLesson(lesson, 'm-test', NOW);

    expect(cards).toHaveLength(1);
    expect(cards[0]).toMatchObject({ front: 'ev', back: 'das Haus', moduleId: 'm-test' });
  });
});

describe('cardFromVocabItem', () => {
  it('still rejects direct SRS card creation without Turkish meaning', () => {
    expect(() => cardFromVocabItem({ de: 'der Fehler', tr: '' }, 'm-test', NOW)).toThrow('Eksik Türkçe anlamı olan kelime tekrar kartına eklenemez.');
  });

  it('rejects Turkish-only text as a German SRS card back', () => {
    expect(() => cardFromVocabItem({ de: 'yağmur', tr: 'Regen' }, 'm-test', NOW)).toThrow('Eksik Türkçe anlamı olan kelime tekrar kartına eklenemez.');
  });
});
