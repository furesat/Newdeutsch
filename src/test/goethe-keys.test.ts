// Teacher review: Goethe A1/A2 keys. Every Richtig/Falsch statement must be decidable from the notice alone
// (no dependence on today's date, the weather or a partly true claim).
import { describe, expect, it } from 'vitest';
import { GOETHE_TESTS } from '@/content/goetheTests';

const reading = GOETHE_TESTS.flatMap((t) => t.reading);
const byId = (id: string) => reading.find((q) => q.id === id)!;

describe('Goethe A1 reading statements are unambiguous', () => {
  it('no statement depends on the reader’s current date', () => {
    const deictic = /\b(diese Woche|sofort)\b/i;
    expect(reading.filter((q) => q.part === 3 && deictic.test(q.prompt)).map((q) => q.id)).toEqual([]);
  });
  it('reworded items keep a key that follows from the notice', () => {
    expect(byId('b-l13').document).toContain('Vertretung: Dr. Weiß');
    expect(byId('b-l13').prompt).toMatch(/Dr\. Weiß/);
    expect(byId('b-l13').answer).toBe(0);
    expect(byId('b-l15').prompt).toMatch(/10 Jahren/);
    expect(byId('b-l15').answer).toBe(1);
    expect(byId('e-l12').prompt).toMatch(/ohne Anmeldung/);
    expect(byId('e-l12').answer).toBe(1);
    expect(byId('f-l12').prompt).toMatch(/Bei schönem Wetter/);
    expect(byId('f-l12').answer).toBe(0);
  });
});

import { GOETHE_A2_TESTS } from '@/content/goetheA2';

describe('Goethe A2 Lesen Teil 2 keys match the board', () => {
  const q = (testId: string, n: number) => {
    const t = GOETHE_A2_TESTS.find((x) => x.id === testId)!;
    const item = t.questions.find((x) => x.section === 'reading' && x.part === 2 && x.number === n)!;
    const board = t.parts.find((p) => p.section === 'reading' && p.part === 2)!.text!;
    const floor = item.options[item.answer];
    const line = board.split('\n').find((l) => l.replace(/^[a-e]\)\s*/, '').startsWith(floor))!;
    return { prompt: item.prompt, line };
  };
  it('a2-4: childcare, café and piano lead to the right floor', () => {
    const all = [6, 7, 8, 9, 10].map((n) => q('a2-4', n));
    expect(all.find((x) => /Betreuung/.test(x.prompt))!.line).toMatch(/Kinderbetreuung/);
    expect(all.find((x) => /Kaffee/.test(x.prompt))!.line).toMatch(/Café/);
    expect(all.find((x) => /Klavier/.test(x.prompt))!.line).toMatch(/Musikraum/);
  });
  it('a2-3: the sportswear item cannot also fit the shoe floor', () => {
    const item = q('a2-3', 9);
    expect(item.prompt).not.toMatch(/schuh/i);
    expect(item.line).toMatch(/Sportbekleidung/);
  });
});
