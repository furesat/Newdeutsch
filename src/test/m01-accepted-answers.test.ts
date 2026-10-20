// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { m01 } from '@/content/modules/m01';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...m01.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m01.test.items,
];
const translate = (prompt: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found;
};
const accepts = (prompt: string, typed: string) => translate(prompt).every((e) => checkAnswer(typed, e.answer, e.alts));

describe('m01 accepts natural correct answers', () => {
  it('two sentences or "und wohne" for "Türkiye’denim, Viyana’da oturuyorum."', () => {
    const p = '"Türkiye’denim, Viyana’da oturuyorum."';
    expect(accepts(p, 'Ich komme aus der Türkei. Ich wohne in Wien.')).toBe(true);
    expect(accepts(p, 'Ich komme aus der Türkei und wohne in Wien.')).toBe(true);
    expect(accepts(p, 'Ich komme aus der Türkei und ich wohne in Wien.')).toBe(true);
  });
  it('"etwas Deutsch" for "Biraz Almanca konuşuyorum."', () => {
    expect(accepts('"Biraz Almanca konuşuyorum."', 'Ich spreche etwas Deutsch.')).toBe(true);
  });
  it('formal question for "Ich wohne in Graz."', () => {
    expect(accepts('Soru kur (cevap: "Ich wohne in Graz.")', 'Wo wohnen Sie?')).toBe(true);
  });
  it('still rejects a wrong answer', () => {
    expect(accepts('"Türkiye’denim, Viyana’da oturuyorum."', 'Ich komme aus Türkei. Ich wohne in Wien.')).toBe(false);
  });
});
