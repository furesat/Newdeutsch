// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { m09 } from '@/content/modules/m09';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...m09.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m09.test.items,
];
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('m09 accepts natural correct answers', () => {
  it('"gerne" wherever "gern" is the key', () => {
    expect(accepts('"Müzik dinlemeyi severim."', 'Ich höre gerne Musik.')).toBe(true);
    expect(accepts('"Yemek yapmayı sevmem."', 'Ich koche nicht gerne.')).toBe(true);
    expect(accepts('"Ne yapmayı seversin?"', 'Was machst du gerne?')).toBe(true);
    expect(accepts('Olumlu davet cevabı yaz', 'Ja, gerne!')).toBe(true);
  });
  it('time adverb first (verb second)', () => {
    expect(accepts('"Bazen sinemaya giderim."', 'Manchmal gehe ich ins Kino.')).toBe(true);
    expect(accepts('"Her gün Almanca öğreniyorum."', 'Jeden Tag lerne ich Deutsch.')).toBe(true);
    expect(accepts('"Hafta sonu sık sık yemek yaparım."', 'Ich koche am Wochenende oft.')).toBe(true);
  });
  it('frequency and invitations', () => {
    expect(accepts('"Haftada üç kez spor yaparım."', 'Ich mache dreimal in der Woche Sport.')).toBe(true);
    expect(accepts('"Haftada iki kez yüzerim."', 'Ich gehe zweimal pro Woche schwimmen.')).toBe(true);
    expect(accepts('"Kahve içmeye ne dersin?" (Lust haben)', 'Hast du Lust auf einen Kaffee?')).toBe(true);
    expect(accepts('"Sinemaya gitmek ister misin?"', 'Willst du ins Kino gehen?')).toBe(true);
    expect(accepts('"Ne zaman buluşalım?"', 'Wann sollen wir uns treffen?')).toBe(true);
    expect(accepts('Kibar ret: "Maalesef olmaz, vaktim yok."', 'Leider nicht, ich habe keine Zeit.')).toBe(true);
  });
  it('still rejects verb-position mistakes', () => {
    expect(accepts('"Bazen sinemaya giderim."', 'Manchmal ich gehe ins Kino.')).toBe(false);
    expect(accepts('"Müzik dinlemeyi severim."', 'Ich gern höre Musik.')).toBe(false);
  });
});
