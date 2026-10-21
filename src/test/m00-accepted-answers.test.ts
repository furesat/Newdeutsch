// Teacher review: correct answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { foundations } from '@/content/foundations';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...foundations.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...foundations.test.items,
];
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('m00 accepts natural correct answers', () => {
  it('classroom phrases', () => {
    expect(accepts('Affedersiniz!', 'Entschuldigen Sie!')).toBe(true);
    expect(accepts('Ich verstehe nicht.', 'Anlamadım.')).toBe(true);
    expect(accepts('Ich verstehe nicht.', 'anlamadim')).toBe(true);
  });
  it('still rejects real mistakes', () => {
    expect(accepts('24 (yazıyla)', 'zwanzigvier')).toBe(false);
    expect(accepts('Ich verstehe nicht.', 'Anlıyorum')).toBe(false);
  });
});
