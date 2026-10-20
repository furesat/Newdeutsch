// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { m04 } from '@/content/modules/m04';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...m04.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m04.test.items,
];
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('m04 accepts natural correct answers', () => {
  it('times with "Es ist …"', () => {
    expect(accepts('4:30 (günlük)', 'Es ist halb fünf.')).toBe(true);
    expect(accepts('3:30 (günlük)', 'Es ist halb vier.')).toBe(true);
    expect(accepts('18:20 (resmî)', 'Es ist achtzehn Uhr zwanzig.')).toBe(true);
  });
  it('taught Austrian quarter forms', () => {
    expect(accepts('8:15 (günlük)', 'viertel neun')).toBe(true);
    expect(accepts('9:45 (günlük)', 'dreiviertel zehn')).toBe(true);
    expect(accepts('6:45 (günlük)', 'drei viertel sieben')).toBe(true);
  });
  it('official time must be written in words (the item practises number words)', () => {
    expect(accepts('18:20 (resmî)', '18 Uhr 20')).toBe(false);
    expect(accepts('14:20 (resmî)', 'Es ist vierzehn Uhr zwanzig.')).toBe(true);
  });
  it('other natural translations', () => {
    expect(accepts('Modal ile: "Erken kalkmak istiyorum."', 'Ich will früh aufstehen.')).toBe(true);
    expect(accepts('"Sık sık spor yaparım."', 'Ich treibe oft Sport.')).toBe(true);
    expect(accepts('"Asla kahvaltı yapmam."', 'Ich frühstücke niemals.')).toBe(true);
    expect(accepts('"Öğleden sonra bazen video çekerim."', 'Nachmittags mache ich manchmal Videos.')).toBe(true);
    expect(accepts('"Öğleden sonra bazen video çekerim."', 'Am Nachmittag drehe ich manchmal Videos.')).toBe(true);
  });
  it('still rejects wrong word order / wrong time', () => {
    expect(accepts('4:30 (günlük)', 'halb vier')).toBe(false);
    expect(accepts('"Asla kahvaltı yapmam."', 'Ich nie frühstücke.')).toBe(false);
  });
});
