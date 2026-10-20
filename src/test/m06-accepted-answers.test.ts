// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { m06 } from '@/content/modules/m06';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...m06.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m06.test.items,
];
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('m06 accepts natural correct answers', () => {
  it('"çok pahalı" literally = sehr teuer', () => {
    expect(accepts('"Bu çok pahalı."', 'Das ist sehr teuer.')).toBe(true);
    expect(accepts('"Bu çok pahalı."', 'Das ist zu teuer.')).toBe(true);
  });
  it('the module test accepts what the lesson accepts', () => {
    expect(accepts('"Bu kaça?"', 'Wie viel kostet das?')).toBe(true);
    expect(accepts('"Toplam ne kadar?"', 'Wie viel macht das zusammen?')).toBe(true);
  });
  it('shopping phrases', () => {
    expect(accepts('"Bir kilo elma istiyorum."', 'Ich hätte gern ein Kilo Äpfel.')).toBe(true);
    expect(accepts('"İki şişe su istiyorum."', 'Ich hätte gern zwei Flaschen Wasser.')).toBe(true);
    expect(accepts('"Bunu deneyebilir miyim?"', 'Darf ich das anprobieren?')).toBe(true);
    expect(accepts('"İyi oldu/uydu."', 'Das passt.')).toBe(true);
  });
  it('spoken prices', () => {
    expect(accepts('Fiyat oku: 2,50 €', 'zwei fünfzig')).toBe(true);
    expect(accepts('Fiyat oku: 12,99 €', 'zwölf neunundneunzig')).toBe(true);
  });
  it('still rejects classic mistakes', () => {
    expect(accepts('Düzelt → zwei Kilos Tomaten', 'zwei Kilos Tomaten')).toBe(false);
    expect(accepts('Fiyat oku: 2,50 €', 'zwei Euro fünf')).toBe(false);
  });
});
