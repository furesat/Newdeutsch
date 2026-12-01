import { describe, expect, it } from 'vitest';
import { COURSE } from '@/content/course';
import { planWords, WEEKS } from '@/features/gulben/plan';

describe('A2 preparation path', () => {
  it('has eight weeks with real A1 lessons and a unique 400-item study set', () => {
    const words = planWords();
    expect(WEEKS).toHaveLength(8);
    expect(words.map((w) => w.length)).toEqual(Array(8).fill(50));
    const keys = words.flat().map((w) => w.de.toLocaleLowerCase('de').trim());
    expect(new Set(keys).size).toBe(400);
    expect(words.flat().every((w) => Boolean(w.de.trim() && w.tr.trim()))).toBe(true);
    for (const week of WEEKS) for (const id of week.modules) {
      const module = COURSE.modules.find((m) => m.id === id);
      expect(module?.lessons.length).toBeGreaterThan(0);
      expect(module?.test.items.length).toBeGreaterThan(0);
    }
  });
});
