// Teacher review: every Richtig/Falsch statement must be decidable from the notice alone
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
