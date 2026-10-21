// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { COURSE_A2 } from '@/content/a2';
import type { Exercise } from '@/types/content';

const all: Exercise[] = COURSE_A2.modules.flatMap((m) => [
  ...m.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m.test.items,
]);
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('A2 accepts natural correct answers', () => {
  it('a2-m01 – a2-m05', () => {
    expect(accepts('"Çocukken çok utangaçtım."', 'Ich war als Kind sehr schüchtern.')).toBe(true);
    expect(accepts('"O zamanlar öğretmen olmak istiyordum."', 'Ich wollte damals Lehrerin werden.')).toBe(true);
    expect(accepts('"Kira ne kadar?"', 'Was kostet die Miete?')).toBe(true);
    expect(accepts('"Sana fotoğraflarımı göstereyim."', 'Lass mich dir meine Fotos zeigen.')).toBe(true);
    expect(accepts('"Beyaz bluzu deneyebilir miyim?"', 'Darf ich die weiße Bluse anprobieren?')).toBe(true);
    expect(accepts('"Nakit ödemek istiyorum."', 'Ich möchte bar zahlen.')).toBe(true);
    expect(accepts('"Dünden beri dişim ağrıyor."', 'Ich habe seit gestern Zahnschmerzen.')).toBe(true);
    expect(accepts('"Üç gündür öksürüğüm var."', 'Seit drei Tagen habe ich Husten.')).toBe(true);
  });
  it('a2-m06 – a2-m09: connectors and word order', () => {
    expect(accepts('"İşimi seviyorum çünkü iş arkadaşlarım iyi."', 'Ich mag meine Arbeit, denn meine Kollegen sind nett.')).toBe(true);
    expect(accepts('"Bilgisayar çalışmazsa IT’yi ararım."', 'Ich rufe die IT an, wenn der Computer nicht funktioniert.')).toBe(true);
    expect(accepts('"Geç kalırsam haber veririm."', 'Ich sage Bescheid, wenn ich zu spät komme.')).toBe(true);
    expect(accepts('"Daha iyi bir iş bulmak için kurs yapıyorum."', 'Um eine bessere Arbeit zu finden, mache ich einen Kurs.')).toBe(true);
    expect(accepts('"İnternetten bir oda ayırttım."', 'Ich habe im Internet ein Zimmer gebucht.')).toBe(true);
    expect(accepts('"En çok şarkıcıyı beğendim."', 'Die Sängerin hat mir am besten gefallen.')).toBe(true);
  });
  it('a2-m10 – a2-m13', () => {
    expect(accepts('"Birinin cüzdanımı bulup bulmadığını öğrenmek istiyorum."', 'Ich möchte wissen, ob jemand meine Geldtasche gefunden hat.')).toBe(true);
    expect(accepts('"Sisli olduğunda yavaş sürerim."', 'Ich fahre langsam, wenn es neblig ist.')).toBe(true);
    expect(accepts('"Vejetaryen bir ana yemeğiniz var mı?"', 'Haben Sie ein vegetarisches Hauptgericht?')).toBe(true);
    expect(accepts('"Gelmek isterdim ama maalesef çalışmam gerekiyor."', 'Ich würde gerne kommen, aber leider muss ich arbeiten.')).toBe(true);
  });
  it('still rejects real mistakes', () => {
    expect(accepts('"İşimi seviyorum çünkü iş arkadaşlarım iyi."', 'Ich mag meinen Job, weil meine Kollegen sind nett.')).toBe(false);
    expect(accepts('"İşimi seviyorum çünkü iş arkadaşlarım iyi."', 'Ich mag meinen Job, denn meine Kollegen nett sind.')).toBe(false);
    expect(accepts('"Geç kalırsam haber veririm."', 'Wenn ich zu spät komme, ich sage Bescheid.')).toBe(false);
    expect(accepts('"Dünden beri dişim ağrıyor."', 'Ich habe seit gestern Zahn weh.')).toBe(false);
  });
});
