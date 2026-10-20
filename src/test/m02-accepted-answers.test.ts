// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { m02 } from '@/content/modules/m02';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...m02.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m02.test.items,
];
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('m02 accepts natural correct answers', () => {
  it('"vierundzwanzig Jahre alt" everywhere "24 yaşındayım." is asked', () => {
    expect(accepts('"24 yaşındayım."', 'Ich bin vierundzwanzig Jahre alt.')).toBe(true);
  });
  it('the gender-neutral prompt "İçerik üreticisiyim." accepts both forms', () => {
    expect(accepts('"İçerik üreticisiyim."', 'Ich bin Content Creator.')).toBe(true);
    expect(accepts('"İçerik üreticisiyim."', 'Ich bin Content Creatorin.')).toBe(true);
  });
  it('"in einer Firma" for "Bir şirkette çalışıyorum."', () => {
    expect(accepts('"Bir şirkette çalışıyorum."', 'Ich arbeite in einer Firma.')).toBe(true);
  });
  it('still rejects a wrong answer', () => {
    expect(accepts('"Bir şirkette çalışıyorum."', 'Ich arbeite bei eine Firma.')).toBe(false);
  });
});
