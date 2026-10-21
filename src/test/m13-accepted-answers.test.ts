// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { m13 } from '@/content/modules/m13';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...m13.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m13.test.items,
];
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('m13 accepts natural correct answers', () => {
  it('Perfekt', () => {
    expect(accepts('"Kahve içtim."', 'Ich habe einen Kaffee getrunken.')).toBe(true);
    expect(accepts('"Pazar günü döndüm." (zurückkommen)', 'Am Sonntag bin ich zurückgekommen.')).toBe(true);
    expect(accepts('Perfekt: "Çok fotoğraf çektim."', 'Ich habe viel fotografiert.')).toBe(true);
    expect(accepts('Perfekt: "Viyana’ya gittim."', 'Ich bin nach Wien gereist.')).toBe(true);
    expect(accepts('Perfekt: "Evde kaldım."', 'Ich bin daheim geblieben.')).toBe(true);
  });
  it('appointments', () => {
    expect(accepts('"Bir randevu ayarlamak istiyorum."', 'Ich möchte einen Termin ausmachen.')).toBe(true);
    expect(accepts('"Randevuyu ertelemem gerek."', 'Ich muss den Termin verlegen.')).toBe(true);
    expect(accepts('"Cuma 14’te bana uyar."', 'Am Freitag um 14 Uhr passt es mir.')).toBe(true);
    expect(accepts('"Cuma 14’te bana uyar."', 'Freitag um 14 Uhr passt es mir.')).toBe(true);
    expect(accepts('"Cuma 14’te bana uyar."', 'Am Freitag um vierzehn Uhr passt es mir.')).toBe(true);
    expect(accepts('"Cuma 14’te bana uyar."', 'Mir passt Freitag um 14 Uhr.')).toBe(true);
    expect(accepts('"Cuma 14’te bana uyar."', 'Mir passt es am Freitag um 14 Uhr.')).toBe(true);
  });
  it('still rejects real mistakes', () => {
    expect(accepts('Perfekt: "Evde kaldım."', 'Ich habe zu Hause geblieben.')).toBe(false);
    expect(accepts('"Pazar günü döndüm." (zurückkommen)', 'Am Sonntag ich bin zurückgekommen.')).toBe(false);
    expect(accepts('Tarih: "3 Mayıs’ta"', 'am drei Mai')).toBe(false);
    // passen needs a subject: Freitag (nominative) or es
    expect(accepts('"Cuma 14’te bana uyar."', 'Am Freitag um 14 Uhr passt mir.')).toBe(false);
    expect(accepts('"Cuma 14’te bana uyar."', 'Mir passt am Freitag um 14 Uhr.')).toBe(false);
  });
});
