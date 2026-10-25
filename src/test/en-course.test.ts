import { describe, expect, it } from 'vitest';
import { COURSE, COURSE_EN_A1, contentLangOf, courseForLevel, getDictionary, hasCourseInLang } from '@/content/course';
import { pickProfileLearningSettings } from '@/lib/db';

describe('English-medium course', () => {
  it('is picked only for the English course language', () => {
    expect(courseForLevel('A1', 'en')).toBe(COURSE_EN_A1);
    expect(courseForLevel('A1', 'tr')).toBe(COURSE);
    expect(courseForLevel('A1')).toBe(COURSE);
    // No English A2/B1 yet → Turkish course.
    expect(hasCourseInLang('A2', 'en')).toBe(false);
    expect(courseForLevel('A2', 'en')?.lang ?? 'tr').toBe('tr');
  });
  it('knows the content language of a module', () => {
    expect(contentLangOf('en-m01')).toBe('en');
    expect(contentLangOf('m01')).toBe('tr');
  });
  it('ids are unique and prefixed', () => {
    const ids = COURSE_EN_A1.modules.flatMap((m) => [m.id, m.test.id, ...m.lessons.map((l) => l.id)]);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^en-m\d\d/);
  });
  it('has no "translate into Turkish" items (the UI label would say Turkish)', () => {
    const json = JSON.stringify(COURSE_EN_A1);
    expect(json).not.toContain('"direction":"de-tr"');
  });
  it('stays out of the Turkish dictionary', () => {
    expect(getDictionary().some((e) => e.tr === 'Nice to meet you!')).toBe(false);
  });
  it('course language is profile-scoped and defaults to Turkish', () => {
    expect(pickProfileLearningSettings({} as never).courseLang).toBe('tr');
    expect(pickProfileLearningSettings({ courseLang: 'en' } as never).courseLang).toBe('en');
  });
});
