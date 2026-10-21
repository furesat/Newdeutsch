// Teacher review: fill-in blanks accept every correct spelling / literal translation.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { COURSE } from '@/content/course';
import type { Exercise } from '@/types/content';

const fills = COURSE.modules.flatMap((m) => [
  ...m.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m.test.items,
]).filter((e): e is Extract<Exercise, { kind: 'fill' }> => e.kind === 'fill');
const blankAccepts = (promptPart: string, index: number, typed: string) => {
  const found = fills.filter((f) => f.promptMd.includes(promptPart));
  expect(found.length).toBeGreaterThan(0);
  return found.every((f) => checkAnswer(typed, f.blanks[index].answer, f.blanks[index].alts));
};

describe('A1 fill-in keys', () => {
  it('accept both spellings of selbstständig / selbständig', () => {
    expect(blankAccepts('Ich arbeite in der IT. Ich bin ___', 0, 'selbständig')).toBe(true);
  });
  it('accept reserviert for „rezerve ettik“', () => {
    expect(blankAccepts('Wir ___ ein Hotel ___', 1, 'reserviert')).toBe(true);
    expect(blankAccepts('Wir ___ ein Hotel ___', 0, 'sind')).toBe(false);
  });
});
