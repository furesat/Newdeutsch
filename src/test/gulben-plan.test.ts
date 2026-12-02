import { describe, expect, it } from 'vitest';
import { COURSE, COURSE_A2 } from '@/content/course';
import { GRAMMAR_BANK } from '@/content/grammarBank';
import { A2_PREVIEW, BONUS, BRIDGES, GATE, INTRO, WEEK_STEPS, planDay, STARTERS, WEEK_VIDEOS, planWords, WEEKS } from '@/features/gulben/plan';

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

  it('gives every week real extra work and one A2 bridge with a working self-check', () => {
    expect(WEEK_STEPS).toHaveLength(8);
    expect(BRIDGES).toHaveLength(8);
    expect(INTRO).toHaveLength(5);
    expect(GATE).toHaveLength(8);
    const topic = (id: string) => GRAMMAR_BANK.some((g) => g.id === id);
    for (const steps of WEEK_STEPS) {
      expect(steps.length).toBeGreaterThanOrEqual(4);
      for (const s of steps) if (s.to.startsWith('/grammar?topic=')) expect(topic(s.to.split('=')[1]), s.to).toBe(true);
    }
    for (const b of [...INTRO, ...BRIDGES, ...Object.values(BONUS)]) {
      expect(b.checks).toHaveLength(3);
      expect(b.examples.length).toBeGreaterThanOrEqual(5);
      for (const c of b.checks) {
        expect(c.options).toContain(c.answer);
        expect(new Set(c.options).size).toBe(c.options.length);
      }
      for (const id of b.grammar) expect(topic(id), id).toBe(true);
      expect(b.story.length).toBeGreaterThan(60);
      expect(b.mistakes.length).toBeGreaterThanOrEqual(3);
      const v = b.visual;
      if (v.kind === 'table') for (const row of v.rows) expect(row).toHaveLength(v.head.length);
      if (v.kind === 'swap') for (const st of v.states) expect(new Set(st.chips.map((c) => c.id)).size).toBe(st.chips.length);
    }
    expect(new Set(BRIDGES.map((b) => b.visual.kind)).size).toBeGreaterThanOrEqual(5);
  });

  it('keeps the whole A1 course in the plan and previews real A2 lessons', () => {
    const planned = WEEKS.flatMap((w) => w.modules);
    expect(planned).toContain('m14');
    expect(new Set(planned).size).toBe(planned.length);
    for (const p of A2_PREVIEW) {
      const id = p.to.split('/').pop()!;
      expect(COURSE_A2.modules.some((m) => m.lessons.some((l) => l.id === id)), id).toBe(true);
    }
  });

  it('maps calendar days onto the 8-week plan', () => {
    expect(planDay(new Date(2026, 10, 30)).phase).toBe('before');
    expect(planDay(new Date(2026, 11, 1))).toEqual({ phase: 'active', week: 0, day: 0 });
    expect(planDay(new Date(2026, 11, 8))).toEqual({ phase: 'active', week: 1, day: 0 });
    expect(planDay(new Date(2026, 11, 7))).toEqual({ phase: 'active', week: 0, day: 6 });
    expect(planDay(new Date(2027, 0, 25))).toEqual({ phase: 'active', week: 7, day: 6 });
    expect(planDay(new Date(2027, 0, 26)).phase).toBe('after');
  });

  it('gives each week five speaking frames', () => {
    expect(STARTERS).toHaveLength(8);
    for (const w of STARTERS) { expect(w).toHaveLength(5); for (const [de, tr] of w) expect(de.trim() && tr.trim()).toBeTruthy(); }
  });

  it('lists extra YouTube videos with well-formed ids and no duplicates', () => {
    const vids = [...INTRO, ...BRIDGES].flatMap((b) => b.videos ?? []).concat(Object.values(WEEK_VIDEOS).flat());
    expect(vids.length).toBeGreaterThanOrEqual(10);
    for (const v of vids) { expect(v.id).toMatch(/^[\w-]{11}$/); expect(v.title.trim()).not.toBe(''); }
    expect(new Set(vids.map((v) => v.id)).size).toBe(vids.length);
  });
});

import { A1_DEPTH } from '@/content/a1Depth';
describe('A1 depth blocks', () => {
  it('attach to real lessons, right after the first grammar block, with a table or examples', () => {
    for (const [id, block] of Object.entries(A1_DEPTH)) {
      const lesson = COURSE.modules.flatMap((m) => m.lessons).find((l) => l.id === id);
      expect(lesson, id).toBeTruthy();
      const at = lesson!.blocks.findIndex((b) => b === block);
      expect(at, id).toBeGreaterThan(0);
      expect(lesson!.blocks[at - 1].type).toBe('grammar');
      expect(block.explanationMd.length).toBeGreaterThan(200);
      expect(block.examples.length).toBeGreaterThanOrEqual(3);
      for (const t of block.tables ?? []) for (const r of t.rows) expect(r).toHaveLength(t.headers.length);
    }
  });
});
