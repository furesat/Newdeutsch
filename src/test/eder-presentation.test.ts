import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { REPLIES, TEAM_COURSES } from '@/content/team';
import { DEPT_MODULE } from '@/features/team/plan';
import { PRESENTATION, TRY } from '@/features/team/presentationCopy';
import { presentationLang } from '@/features/team/presentationLang';
import { showEderPresentation } from '@/features/team/presentationRoute';
import { videoLessons } from '@/lib/lessonVideo';
import { DEPARTMENTS } from '@/lib/teamAccess';

const LANGS = ['de', 'en', 'es', 'tr'] as const;

const visitor = { pathname: '/eder', search: '', hasInvite: false, hasAccess: false, hasMembership: false, pendingJoin: false, signedIn: false };
describe('Eder project presentation and protected routing', () => {
  it('shows the overview to new visitors', () => {
    expect(showEderPresentation(visitor)).toBe(true);
    expect(showEderPresentation({ ...visitor, pathname: '/eder/' })).toBe(true);
  });
  it('keeps invitations, explicit entry, pending account setup and returning members in the original flow', () => {
    for (const flags of [{ hasInvite: true }, { search: '?learn=1' }, { pendingJoin: true }, { hasAccess: true }, { hasMembership: true }, { signedIn: true }]) {
      expect(showEderPresentation({ ...visitor, ...flags })).toBe(false);
    }
    expect(showEderPresentation({ ...visitor, search: '?info=1', hasInvite: true })).toBe(false);
    expect(showEderPresentation({ ...visitor, search: '?info=1&learn=1' })).toBe(false);
  });
  it('gives existing staff an explicit information page but never intercepts other staff routes', () => {
    expect(showEderPresentation({ ...visitor, signedIn: true, hasMembership: true, search: '?info=1' })).toBe(true);
    for (const pathname of ['/eder-collection', '/eder/lehrer', '/eder/bilder', '/eder/hoeren', '/eder/ort', '/lesson/de-eder-m00-l1']) {
      expect(showEderPresentation({ ...visitor, pathname, search: '?info=1' })).toBe(false);
    }
  });
  it('uses the chosen language, then the phone language, then German', () => {
    expect(presentationLang('en', true, 'tr-TR')).toBe('en');
    expect(presentationLang('tr', false, 'es-ES')).toBe('es');
    expect(presentationLang('tr', false, 'hu-HU')).toBe('de');
  });
  it('has every photo and every app screen in four languages', () => {
    const files = ['reception', 'reception-800', 'housekeeping', 'service', 'kitchen', 'family', 'tech', ...LANGS.flatMap((l) => ['home', 'bilder', 'uebung', 'ort'].flatMap((n) => [`${l}-${n}`, `${l}-${n}-pc`]))];
    for (const name of files) expect(existsSync(`public/images/landing/eder/${name}.webp`), name).toBe(true);
  });
  // Ders adları kurstan üretilir. Kurs değişince: npx vitest run src/test/eder-presentation.test.ts -u
  it('keeps the course outline in step with the real course', async () => {
    const outline = Object.fromEntries(LANGS.map((l) => [l, TEAM_COURSES[l].modules.map((m) => ({ title: m.title, goal: m.goal, lessons: m.lessons.map((x) => x.title) }))]));
    await expect(`${JSON.stringify(outline, null, 1)}\n`).toMatchFileSnapshot('../content/team/outline.json');
  });
  it('states numbers and exercises that are true for the course', () => {
    for (const l of LANGS) {
      const { modules } = TEAM_COURSES[l];
      const lessons = modules.flatMap((m) => m.lessons);
      expect(PRESENTATION[l].facts.map(([n]) => n)).toEqual([String(lessons.length), String(modules.length), String(DEPARTMENTS.length), String(LANGS.length)]);
      expect([Math.min(...lessons.map((x) => x.estMinutes)), Math.max(...lessons.map((x) => x.estMinutes))]).toEqual([10, 14]);
      expect(videoLessons(l, true)).toHaveLength(11);
      expect(modules.every((m) => m.test.passScore === 70)).toBe(true);
    }
    const replies = Object.values(REPLIES).flat();
    for (const d of DEPARTMENTS) {
      const q = TRY[d];
      const [, right, ...wrong] = replies.find(([heard]) => heard === q.heard)!;
      expect(q.module).toBe(DEPT_MODULE[d]);
      expect(q.answers[q.right]).toBe(right);
      expect([...q.answers].sort()).toEqual([right, ...wrong].sort());
    }
  });
});
