// P1-01: every lesson and module test has a stable, versioned learning objective; every
// assessed item links to at least one objective. Content without objectives is reported.
import { describe, expect, it } from 'vitest';
import { TYPED_COURSES } from '@/content/course';
import { allObjectives, refsForObjective, objectiveIdsForRef, objectivesForLesson, objectiveRevision, unlinkedContent } from '@/lib/objectives';

describe('objective graph', () => {
  const objs = allObjectives();

  it('one objective per lesson and per module, with unique stable ids', () => {
    const lessons = TYPED_COURSES.flatMap((c) => c.modules.flatMap((m) => m.lessons));
    const modules = TYPED_COURSES.flatMap((c) => c.modules);
    expect(objs.length).toBe(lessons.length + modules.length);
    expect(new Set(objs.map((o) => o.id)).size).toBe(objs.length);
    expect(objectivesForLesson('m01-l1')[0]).toMatchObject({ id: 'obj:m01-l1', level: 'A1', kind: 'lesson' });
    expect(objectivesForLesson('b1-m02-l1')[0].level).toBe('B1');
  });

  it('lesson objectives require the module objective (prerequisite chain) and list modalities', () => {
    const o = objectivesForLesson('a2-m01-l1')[0];
    expect(o.partOf).toBe('obj:a2-m01');
    expect(o.modalities.length).toBeGreaterThan(0);
    const second = objs.find((x) => x.id === 'obj:a2-m01-l2')!;
    expect(second.prerequisites).toContain('obj:a2-m01-l1');
  });

  it('evidence refs map to objectives (lesson → lesson + module, module test → module)', () => {
    expect(objectiveIdsForRef('a2-m01-l1')).toEqual(['obj:a2-m01-l1', 'obj:a2-m01']);
    expect(objectiveIdsForRef('a2-m01')).toEqual(['obj:a2-m01']);
    expect(objectiveIdsForRef('nope')).toEqual([]);
  });

  it('objective → evidence refs', () => {
    expect(refsForObjective('obj:a2-m01-l2')).toEqual(['a2-m01-l2']);
    expect(refsForObjective('obj:a2-m01').sort()).toEqual(['a2-m01', 'a2-m01-l1', 'a2-m01-l2', 'a2-m01-l3']);
  });

  it('revision changes when the can-do text changes', () => {
    expect(objectiveRevision('Kendini tanıtabilirim.')).not.toBe(objectiveRevision('Kendimi tanıtabilirim.'));
  });

  it('no assessed content without an objective', () => {
    expect(unlinkedContent()).toEqual([]);
  });
});
