// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { m07 } from '@/content/modules/m07';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...m07.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m07.test.items,
];
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('m07 accepts natural correct answers', () => {
  it('rent and size questions', () => {
    expect(accepts('"Kira ne kadar?"', 'Wie viel kostet die Miete?')).toBe(true);
    expect(accepts('"Daire kaç m²?"', 'Wie viele Quadratmeter hat die Wohnung?')).toBe(true);
    expect(accepts('"Kaç odası var?"', 'Wie viele Zimmer gibt es?')).toBe(true);
    expect(accepts('"Kira aylık 700 euro."', 'Die Miete beträgt 700 Euro im Monat.')).toBe(true);
    expect(accepts('"Kira aylık 700 euro."', 'Die Miete ist 700 Euro monatlich.')).toBe(true);
  });
  it('position verb stehen for furniture', () => {
    expect(accepts('"Televizyon oturma odasında."', 'Der Fernseher steht im Wohnzimmer.')).toBe(true);
    expect(accepts('"Buzdolabı mutfakta."', 'Der Kühlschrank steht in der Küche.')).toBe(true);
  });
  it('other natural answers', () => {
    expect(accepts('"Bahçe yok."', 'Die Wohnung hat keinen Garten.')).toBe(true);
    expect(accepts('"Daireyi ne zaman görebilirim?"', 'Wann kann ich die Wohnung besichtigen?')).toBe(true);
  });
  it('still rejects classic mistakes', () => {
    expect(accepts('"Bahçe yok."', 'Es gibt kein Garten.')).toBe(false);
    expect(accepts('"Buzdolabı mutfakta."', 'Der Kühlschrank ist in die Küche.')).toBe(false);
  });
});
