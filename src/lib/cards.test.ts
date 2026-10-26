import { describe, expect, it } from 'vitest';
import type { Lesson } from '@/types/content';
import { cardFromVocabItem, cardsFromLesson, reviewFaces } from './cards';
import { meaningVerdict } from './recall';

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
  it('shows German first for both existing and new vocabulary cards without changing scheduling', () => {
    const card = cardFromVocabItem({ de: 'das Haus', tr: 'ev' }, 'm01', NOW);
    expect(reviewFaces(card)).toMatchObject({ prompt: 'das Haus', answer: 'ev', german: 'das Haus', meaningRecall: true });
    expect(reviewFaces({ ...card, id: 'p_default::v:m01:das-haus', reps: 8 })).toEqual(reviewFaces(card));
    expect(card).toMatchObject({ front: 'ev', back: 'das Haus', createdAt: NOW });
    for (const moduleId of ['speak', 'speak-fix', 'speak-replay']) {
      expect(reviewFaces({ ...card, moduleId })).toMatchObject({ prompt: 'ev', answer: 'das Haus', meaningRecall: false });
    }
  });

  it('accepts listed meanings and ignores German article rules for Turkish answers', () => {
    expect(meaningVerdict('konut', 'ev / konut')).toEqual({ kind: 'correct' });
    expect(meaningVerdict('TATİL', 'tatil')).toEqual({ kind: 'correct' });
    expect(meaningVerdict('der Urlaub', 'tatil')).toEqual({ kind: 'wrong' });
  });
  it('still rejects direct SRS card creation without Turkish meaning', () => {
    expect(() => cardFromVocabItem({ de: 'der Fehler', tr: '' }, 'm-test', NOW)).toThrow('Eksik Türkçe anlamı olan kelime tekrar kartına eklenemez.');
  });

  it('rejects Turkish-only text as a German SRS card back', () => {
    expect(() => cardFromVocabItem({ de: 'yağmur', tr: 'Regen' }, 'm-test', NOW)).toThrow('Eksik Türkçe anlamı olan kelime tekrar kartına eklenemez.');
  });
});
