import { describe, expect, it } from 'vitest';
import { COURSE } from '@/content/course';
import { pickWarmup } from '@/lib/warmup';

const ids = COURSE.modules.flatMap((m) => m.lessons.map((l) => l.id));

describe('pickWarmup', () => {
  it('nothing before the first lesson or without completed earlier lessons', () => {
    expect(pickWarmup(COURSE, ids[0], {}, '2026-10-25')).toEqual([]);
    expect(pickWarmup(COURSE, ids[5], {}, '2026-10-25')).toEqual([]);
  });

  it('only from completed earlier lessons, no microphone items, stable per day', () => {
    const lesson = ids[6];
    const completed = Object.fromEntries(ids.slice(0, 6).map((id) => [id, true]));
    const a = pickWarmup(COURSE, lesson, completed, '2026-10-25');
    const b = pickWarmup(COURSE, lesson, completed, '2026-10-25');
    expect(a).toHaveLength(3);
    expect(a).toEqual(b);
    expect(a.every((i) => i.kind !== 'speak' && i.kind !== 'dictation')).toBe(true);
    const earlier = new Set(
      COURSE.modules.flatMap((m) => m.lessons.filter((l) => ids.indexOf(l.id) < 6).flatMap((l) => l.blocks.flatMap((bl) => (bl.type === 'exercise' ? bl.items : [])))),
    );
    for (const item of a) expect(earlier.has(item)).toBe(true);
  });

  it('ignores lessons that were not completed', () => {
    const lesson = ids[3];
    const out = pickWarmup(COURSE, lesson, { [ids[1]]: true }, '2026-10-25');
    const l1 = new Set(COURSE.modules.flatMap((m) => m.lessons).find((l) => l.id === ids[1])!.blocks.flatMap((bl) => (bl.type === 'exercise' ? bl.items : [])));
    expect(out.length).toBeGreaterThan(0);
    for (const item of out) expect(l1.has(item)).toBe(true);
  });
});
