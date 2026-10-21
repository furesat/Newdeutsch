// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { m11 } from '@/content/modules/m11';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...m11.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m11.test.items,
];
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('m11 accepts natural correct answers', () => {
  it('body and pain', () => {
    expect(accepts('"Gözlerle görürüz."', 'Wir sehen mit den Augen.')).toBe(true);
    expect(accepts('"Başım ağrıyor."', 'Der Kopf tut mir weh.')).toBe(true);
    expect(accepts('"Başım ağrıyor."', 'Mir tut der Kopf weh.')).toBe(true);
    expect(accepts('"Ayaklarım ağrıyor."', 'Mir tun die Füße weh.')).toBe(true);
    expect(accepts('"Boğaz ağrım var."', 'Mein Hals tut weh.')).toBe(true);
    expect(accepts('"Boğaz ağrım var."', 'Ich habe Halsweh.')).toBe(true);
  });
  it('doctor', () => {
    expect(accepts('"Bir randevuya ihtiyacım var."', 'Ich brauche einen Arzttermin.')).toBe(true);
    expect(accepts('"İki gündür ateşim var." (seit)', 'Seit zwei Tagen habe ich Fieber.')).toBe(true);
    expect(accepts('"Bugün 15’te gelebilir misiniz?"', 'Könnten Sie heute um 15 Uhr kommen?')).toBe(true);
    expect(accepts('"İlacı eczaneden alıyorum."', 'Ich kaufe das Medikament in der Apotheke.')).toBe(true);
    expect(accepts('"İlacı eczaneden alıyorum."', 'Ich hole das Medikament aus der Apotheke.')).toBe(true);
  });
  it('still rejects real mistakes', () => {
    expect(accepts('"Başım ağrıyor."', 'Mein Kopf tun weh.')).toBe(false);
    expect(accepts('"Ayaklarım ağrıyor."', 'Meine Füße tut weh.')).toBe(false);
    expect(accepts('"İki gündür ateşim var." (seit)', 'Seit zwei Tagen ich habe Fieber.')).toBe(false);
  });
});
