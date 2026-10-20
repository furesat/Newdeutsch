// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { m05 } from '@/content/modules/m05';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...m05.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m05.test.items,
];
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('m05 accepts natural correct answers', () => {
  it('paying: taught "Ich möchte bezahlen" and Austrian "Zahlen, bitte"', () => {
    expect(accepts('"Hesap, lütfen!"', 'Ich möchte bezahlen.')).toBe(true);
    expect(accepts('"Hesap, lütfen!"', 'Zahlen, bitte!')).toBe(true);
  });
  it('hungry / thirsty with adjectives', () => {
    expect(accepts('"Acıktım."', 'Ich bin hungrig.')).toBe(true);
    expect(accepts('"Susadım."', 'Ich bin durstig.')).toBe(true);
  });
  it('ordering and preferences', () => {
    expect(accepts('"Bir salata alayım."', 'Ich hätte gern einen Salat.')).toBe(true);
    expect(accepts('"Bir çay istiyorum."', 'Ich hätte gern einen Tee.')).toBe(true);
    expect(accepts('"Bir çay istiyorum."', 'Ich will einen Tee.')).toBe(true);
    expect(accepts('"Bir çorba istiyorum, lütfen."', 'Ich hätte gern eine Suppe, bitte.')).toBe(true);
    expect(accepts('"Kahve içmeyi severim."', 'Ich trinke gerne Kaffee.')).toBe(true);
  });
  it('colloquial short forms', () => {
    expect(accepts('"Beğendin mi?"', "Schmeckt's dir?")).toBe(true);
    expect(accepts('Garson sorusu: "Başka bir şey?"', 'Sonst noch was?')).toBe(true);
  });
  it('still rejects the classic mistakes', () => {
    expect(accepts('"Acıktım."', 'Ich bin Hunger.')).toBe(false);
    expect(accepts('"Bir salata alayım."', 'Ich nehme ein Salat.')).toBe(false);
  });
});
