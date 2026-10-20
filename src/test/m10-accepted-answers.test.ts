// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { m10 } from '@/content/modules/m10';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...m10.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m10.test.items,
];
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('m10 accepts natural correct answers', () => {
  it('work', () => {
    expect(accepts('"Serbest çalışıyorum."', 'Ich bin selbständig.')).toBe(true);
    expect(accepts('"Serbest çalışıyorum."', 'Ich arbeite freiberuflich.')).toBe(true);
    expect(accepts('können: "Evden çalışabilirim."', 'Ich kann von zu Hause arbeiten.')).toBe(true);
    expect(accepts('müssen: "Bugün çalışmam gerek."', 'Heute muss ich arbeiten.')).toBe(true);
    expect(accepts('"Bir e-posta yazmam gerek."', 'Ich muss eine Mail schreiben.')).toBe(true);
  });
  it('studies and plans', () => {
    expect(accepts('"Bilgisayar bilimi okumak istiyorum."', 'Ich will Informatik studieren.')).toBe(true);
    expect(accepts('"Avusturya’da okumak istiyorum."', 'Ich will in Österreich studieren.')).toBe(true);
    expect(accepts('"B2’ye ulaşmak istiyorum."', 'Ich möchte B2 erreichen.')).toBe(true);
    expect(accepts('"Her gün dersim var."', 'Ich habe jeden Tag Unterricht.')).toBe(true);
    expect(accepts('"Kütüphanede çalışıyorum."', 'Ich arbeite in der Bibliothek.')).toBe(true);
    expect(accepts('"Gelecek planların ne?"', 'Was sind deine Zukunftspläne?')).toBe(true);
    expect(accepts('"Sıfırdan başlıyorum."', 'Ich beginne bei null.')).toBe(true);
    expect(accepts('"Önce sınavı geçmem gerek."', 'Ich muss zuerst die Prüfung bestehen.')).toBe(true);
  });
  it('still rejects verb-position mistakes', () => {
    expect(accepts('müssen: "Bugün çalışmam gerek."', 'Ich muss arbeiten heute.')).toBe(false);
    expect(accepts('denn ile: "Çok çalışıyorum, çünkü okumak istiyorum."', 'Ich lerne viel, denn ich studieren möchte.')).toBe(false);
  });
});
