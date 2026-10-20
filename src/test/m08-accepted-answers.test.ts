// Teacher review: correct German answers that a learner naturally writes must be accepted.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { m08 } from '@/content/modules/m08';
import type { Exercise } from '@/types/content';

const all: Exercise[] = [
  ...m08.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m08.test.items,
];
const accepts = (prompt: string, typed: string) => {
  const found = all.filter((e): e is Extract<Exercise, { kind: 'translate' }> => e.kind === 'translate' && e.prompt === prompt);
  expect(found.length).toBeGreaterThan(0);
  return found.every((e) => checkAnswer(typed, e.answer, e.alts));
};

describe('m08 accepts natural correct answers', () => {
  it('directions', () => {
    expect(accepts('"Düz gidin."', 'Gehen Sie immer geradeaus.')).toBe(true);
    expect(accepts('"Sağa dönün." (abbiegen)', 'Biegen Sie nach rechts ab.')).toBe(true);
    expect(accepts('"Işığa kadar düz gidin."', 'Gehen Sie bis zur Ampel geradeaus.')).toBe(true);
    expect(accepts('"Eczane marketin karşısında."', 'Die Apotheke ist gegenüber vom Supermarkt.')).toBe(true);
  });
  it('getting around and nearby', () => {
    expect(accepts('"İşe nasıl gidiyorsun?"', 'Wie fährst du zur Arbeit?')).toBe(true);
    expect(accepts('"Park yakında."', 'Der Park ist nah.')).toBe(true);
    expect(accepts('"Burada banka var mı?"', 'Gibt es hier in der Nähe eine Bank?')).toBe(true);
  });
  it('still rejects classic mistakes', () => {
    expect(accepts('"Yürüyerek gidiyorum."', 'Ich fahre mit Fuß.')).toBe(false);
    expect(accepts('"Sağa dönün." (abbiegen)', 'Abbiegen Sie rechts.')).toBe(false);
  });
});
