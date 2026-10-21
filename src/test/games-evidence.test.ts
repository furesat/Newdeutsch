// P2-03 / §5.7: game answers are recorded with what they show (recognition / article / recall)
// but never count as mastery; fast recognition in a game is not an "easy" SRS signal.
import { describe, expect, it } from 'vitest';
import { gameEvidenceFor } from '@/features/games/learningEvents';
import { rateAnswer } from '@/features/games/wortschatz/engine';
import { addEvidence, emptyEvidenceStore } from '@/lib/evidence';

const word = { id: 'v:a2-m01:urlaub', moduleId: 'a2-m01', level: 'A2' as const, de: 'Urlaub', tr: 'tatil', article: 'der' as const };

describe('game → evidence mapping', () => {
  it('maps each Wortschatz question kind', () => {
    expect(gameEvidenceFor('intro', word)).toBeNull();
    expect(gameEvidenceFor('pick', word)).toMatchObject({ skill: 'vocabulary-recognition', strength: 'recognition', activityId: 'game:pick:v:a2-m01:urlaub', ref: 'a2-m01', level: 'A2' });
    expect(gameEvidenceFor('swipe', word)).toMatchObject({ skill: 'grammar-in-context', activityId: 'game:article:v:a2-m01:urlaub' });
    expect(gameEvidenceFor('type', word)).toMatchObject({ skill: 'vocabulary-recall', strength: 'recall' });
    expect(gameEvidenceFor('build', word)).toMatchObject({ strength: 'recall', assistance: ['hint'] });
    expect(gameEvidenceFor('listen', word)).toMatchObject({ skill: 'listening' });
  });

  it('a solved Glücksrad word is recognition with letter cues, never recall', () => {
    expect(gameEvidenceFor('wheel', { de: 'Urlaub', level: 'A2' })).toMatchObject({
      activityId: 'game:wheel:urlaub',
      skill: 'vocabulary-recognition',
      strength: 'recognition',
      assistance: ['hint'],
    });
  });

  it('game evidence is stored but never valid for mastery', () => {
    const e = gameEvidenceFor('type', word)!;
    const s = addEvidence(emptyEvidenceStore(), { ...e, source: 'game', firstAttempt: true, evaluation: 'objective', correct: true });
    expect(s.items[0]).toMatchObject({ source: 'game', correct: true, validForMastery: false });
  });

  it('fast recognition gives at most "good"; production may be "easy"', () => {
    expect(rateAnswer(true, 1000, false)).toBe('good');
    expect(rateAnswer(true, 1000, true)).toBe('easy');
    expect(rateAnswer(false, 1000, true)).toBe('again');
  });
});
