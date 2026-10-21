// Teacher review: A2 fill-in blanks accept equally correct words.
import { describe, expect, it } from 'vitest';
import { checkAnswer } from '@/lib/answer';
import { COURSE_A2 } from '@/content/a2';
import type { Exercise } from '@/types/content';

const fills = COURSE_A2.modules.flatMap((m) => [
  ...m.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))),
  ...m.test.items,
]).filter((e): e is Extract<Exercise, { kind: 'fill' }> => e.kind === 'fill');
const ok = (part: string, typed: string, i = 0) => {
  const found = fills.filter((f) => f.promptMd.includes(part));
  expect(found.length).toBeGreaterThan(0);
  return found.every((f) => checkAnswer(typed, f.blanks[i].answer, f.blanks[i].alts));
};

describe('A2 fill-in keys', () => {
  it('accept equally correct words', () => {
    expect(ok('Ich habe ein Zimmer ___', 'gebucht')).toBe(true);
    expect(ok('wann die Bank ___', 'aufmacht')).toBe(true);
    expect(ok('Ich ___ gern einen Termin', 'möchte')).toBe(true);
    expect(ok('Zwei ___ für die Vorstellung', 'Karten')).toBe(true);
    expect(ok('die Prüfung bestehen ___', 'möchte')).toBe(true);
    expect(ok('Was ___ Sie empfehlen', 'könnten')).toBe(true);
    expect(ok('Man ___ das Licht ausmachen', 'muss')).toBe(true);
    expect(ok('Man ___ Energie sparen', 'muss')).toBe(true);
    expect(ok('im dritten ___', 'Stockwerk')).toBe(true);
  });
  it('still reject wrong forms', () => {
    expect(ok('Ich ___ gern einen Termin', 'habe')).toBe(false);
    expect(ok('wann die Bank ___', 'macht auf')).toBe(false);
  });
});
