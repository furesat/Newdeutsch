// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { m03 } from '@/content/modules/m03';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...m03.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m03.test.items,
];
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('m03 accepts natural correct answers', () => {
  it('"Çocuğum yok." (singular in Turkish) accepts "kein Kind"', () => {
    expect(accepts('"Çocuğum yok."', 'Ich habe kein Kind.')).toBe(true);
    expect(accepts('"Çocuğum yok."', 'Ich habe keine Kinder.')).toBe(true);
  });
  it('gender-neutral "kardeşim" accepts brother and sister, with or without "Jahre alt"', () => {
    const p = '"Bu kardeşim. O 29 yaşında ve çok kibar."';
    expect(accepts(p, 'Das ist meine Schwester. Sie ist 29 und sehr nett.')).toBe(true);
    expect(accepts(p, 'Das ist mein Bruder. Er ist 29 Jahre alt und sehr nett.')).toBe(true);
    expect(accepts(p, 'Das ist mein Bruder. Er ist 29 Jahre alt und sehr freundlich.')).toBe(true);
  });
  it('still rejects a wrong pronoun', () => {
    expect(accepts('"Bu kardeşim. O 29 yaşında ve çok kibar."', 'Das ist meine Schwester. Er ist 29 und sehr nett.')).toBe(false);
  });
});
