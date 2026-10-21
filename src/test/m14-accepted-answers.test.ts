// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { m14 } from '@/content/modules/m14';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...m14.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m14.test.items,
];
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('m14 accepts answers already accepted in earlier modules', () => {
  it('review lesson', () => {
    expect(accepts('(modal) "Bugün çalışmam gerek."', 'Heute muss ich arbeiten.')).toBe(true);
    expect(accepts('(Perfekt-sein) "Viyana’ya gittim."', 'Ich bin nach Wien gereist.')).toBe(true);
  });
  it('final test', () => {
    expect(accepts('"Adım Gülben, Türkiye’denim ve Viyana’da yaşıyorum."', 'Mein Name ist Gülben, ich komme aus der Türkei und wohne in Wien.')).toBe(true);
    expect(accepts('"Adım Gülben, Türkiye’denim ve Viyana’da yaşıyorum."', 'Ich heiße Gülben, ich komme aus der Türkei und lebe in Wien.')).toBe(true);
    expect(accepts('(Akkusativ) "Bir kahve ve bir su istiyorum."', 'Ich hätte gern einen Kaffee und ein Wasser.')).toBe(true);
    expect(accepts('(modal) "Avusturya’da okumak istiyorum."', 'Ich will in Österreich studieren.')).toBe(true);
    expect(accepts('(ayrılabilen) "7’de kalkarım."', 'Um sieben Uhr stehe ich auf.')).toBe(true);
    expect(accepts('(Perfekt) "Hafta sonu Salzburg’a gittim ve fotoğraf çektim."', 'Ich bin am Wochenende nach Salzburg gefahren und habe Fotos gemacht.')).toBe(true);
    expect(accepts('(saat) "Kurs 8:30’da başlıyor."', 'Der Kurs fängt um halb neun an.')).toBe(true);
    expect(accepts('(yön) "Düz gidin, sonra sağa dönün."', 'Gehen Sie immer geradeaus, dann biegen Sie nach rechts ab.')).toBe(true);
    expect(accepts('(sağlık) "Hastayım, ateşim var."', 'Ich bin krank und habe Fieber.')).toBe(true);
    expect(accepts('(randevu) "Bir randevu ayarlamak istiyorum."', 'Ich möchte einen Termin ausmachen.')).toBe(true);
    expect(accepts('"Adım Gülben, Türkiye’denim ve Viyana’da yaşıyorum."', 'Ich heiße Gülben. Ich komme aus der Türkei. Ich wohne in Wien.')).toBe(true);
    expect(accepts('(ayrılabilen) "7’de kalkarım."', 'Ich stehe um sieben auf.')).toBe(true);
    expect(accepts('(Perfekt) "Hafta sonu Salzburg’a gittim ve fotoğraf çektim."', 'Am Wochenende bin ich nach Salzburg gereist und habe fotografiert.')).toBe(true);
  });
  it('still rejects real mistakes', () => {
    // (saat) items practise telling the time in words; digits stay wrong (same rule as m04)
    expect(accepts('(saat) "Kurs 8:30’da başlıyor."', 'Der Kurs beginnt um 8:30 Uhr.')).toBe(false);
    expect(accepts('(Akkusativ) "Bir kahve ve bir su istiyorum."', 'Ich möchte ein Kaffee und ein Wasser.')).toBe(false);
    expect(accepts('(ayrılabilen) "7’de kalkarım."', 'Ich aufstehe um 7 Uhr.')).toBe(false);
    expect(accepts('(Perfekt) "Hafta sonu Salzburg’a gittim ve fotoğraf çektim."', 'Am Wochenende habe ich nach Salzburg gefahren und habe Fotos gemacht.')).toBe(false);
  });
});
