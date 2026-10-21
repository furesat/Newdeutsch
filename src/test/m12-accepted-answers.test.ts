// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { m12 } from '@/content/modules/m12';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...m12.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m12.test.items,
];
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('m12 accepts natural correct answers', () => {
  it('weather and seasons', () => {
    expect(accepts('"Bugün hava nasıl?"', 'Wie ist heute das Wetter?')).toBe(true);
    expect(accepts('"10 derece."', 'Es ist 10 Grad.')).toBe(true);
    expect(accepts('"10 derece."', 'Es hat 10 Grad.')).toBe(true);
    expect(accepts('"10 derece."', 'Es sind zehn Grad.')).toBe(true);
    expect(accepts('"Kışın kar yağıyor."', 'Es schneit im Winter.')).toBe(true);
    expect(accepts('"Hangi mevsimi seversin?"', 'Welche Jahreszeit hast du gern?')).toBe(true);
  });
  it('clothes', () => {
    expect(accepts('"Bir kazak giyiyorum."', 'Ich trage einen Pullover.')).toBe(true);
    expect(accepts('"Kışın bir palto ve bir bereye ihtiyacım var."', 'Im Winter brauche ich einen Mantel und eine Haube.')).toBe(true);
    expect(accepts('"Kışın bir palto ve bereye ihtiyacım var."', 'Ich brauche im Winter einen Mantel und eine Mütze.')).toBe(true);
    expect(accepts('"Soğuk, bu yüzden bir cekete ihtiyacım var."', 'Es ist kalt, deshalb brauche ich eine Jacke.')).toBe(true);
    expect(accepts('"Yağmur yağarsa şemsiye alıyorum."', 'Ich nehme einen Regenschirm, wenn es regnet.')).toBe(true);
    expect(accepts('"Yağmur yağarsa şemsiye alıyorum."', 'Ich nehme einen Schirm, wenn es regnet.')).toBe(true);
  });
  it('still rejects real mistakes', () => {
    expect(accepts('"Kışın bir palto ve bereye ihtiyacım var."', 'Im Winter brauche ich ein Mantel und eine Mütze.')).toBe(false);
    expect(accepts('"Soğuk, bu yüzden bir cekete ihtiyacım var."', 'Es ist kalt, deshalb ich brauche eine Jacke.')).toBe(false);
    expect(accepts('"Yağmur yağarsa şemsiye alıyorum."', 'Wenn es regnet, ich nehme einen Regenschirm.')).toBe(false);
  });
});
