// Personel bölümü (Eder Hotels): bağlantı kapısı, ders içeriği, yol, arama, lehçe turu.
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { COURSE_EDER, COURSE_EDER_EN, isTeamModuleId } from '@/content/team';
import { courseForLevel, getDictionary, hasCourseInLang } from '@/content/course';
import { DEPARTMENTS, hasTeamAccess, isTeamPath, joinTeam, keyFrom, TEAM_KEY_HASH, teamGuestCanOpen } from '@/lib/teamAccess';
import { dialectQuestion, lessonDone, nextLesson, phrases, searchPhrases, sentenceOfDay, teamPath } from '@/features/team/plan';
import { cardsFromLesson } from '@/lib/cards';
import { moduleHero } from '@/lib/scenes';
import TeamHome from '@/features/team/TeamHome';
import TeamJoin from '@/features/team/TeamJoin';

vi.mock('@/lib/sync', async (orig) => ({ ...(await orig<typeof import('@/lib/sync')>()), triggerSync: vi.fn() }));

const KEY = 'testkey123';
const HASH = createHash('sha256').update(KEY).digest('hex');
const courses = [COURSE_EDER, COURSE_EDER_EN];
const lessons = courses.flatMap((c) => c.modules.flatMap((m) => m.lessons.map((l) => ({ m, l, lang: c.lang }))));

beforeEach(() => localStorage.clear());

describe('team link', () => {
  it('reads the key from a full link or a bare key', () => {
    expect(keyFrom('https://www.deutschda.org/eder#k=abc123')).toBe('abc123');
    expect(keyFrom(' ABC123 ')).toBe('abc123');
  });
  it('opens only with the right key', async () => {
    expect(await joinTeam('wrong', HASH)).toBe(false);
    expect(await joinTeam('', HASH)).toBe(false);
    expect(hasTeamAccess()).toBe(false);
    expect(await joinTeam(`#k=${KEY}`, HASH)).toBe(true);
    expect(hasTeamAccess()).toBe(true);
  });
  it('a new key closes devices opened with the old one', () => {
    localStorage.setItem('deutschweg:team', 'eder:000000000000');
    expect(hasTeamAccess()).toBe(false);
  });
  it('keeps the plain key out of the repo', () => {
    expect(TEAM_KEY_HASH).toMatch(/^[0-9a-f]{64}$/);
    for (const f of ['docs/EDER_TEAM.md', 'src/lib/teamAccess.ts', 'AGENTS.md']) expect(readFileSync(f, 'utf8')).not.toMatch(/#k=[a-z0-9]{12,}/);
  });
  it('gates the home and every team lesson, nothing else', () => {
    for (const p of ['/eder', '/module/eder-m01', '/module/en-eder-m12', '/lesson/eder-m05-l2']) expect(isTeamPath(p), p).toBe(true);
    for (const p of ['/', '/app', '/module/m01', '/lesson/en-m01-l1', '/ederx']) expect(isTeamPath(p), p).toBe(false);
  });
  it('opens learning pages for staff without an account, not the AI ones', () => {
    for (const p of ['/lesson/m05-l1', '/review', '/artikel', '/spiele/wortschatz']) expect(teamGuestCanOpen(p), p).toBe(true);
    for (const p of ['/sprechen', '/exam', '/akademie', '/c1/lesson/c1-1-1-1', '/gulben']) expect(teamGuestCanOpen(p), p).toBe(false);
  });
});

describe('team content', () => {
  it('has the same twelve modules in both languages', () => {
    expect(COURSE_EDER.modules.map((m) => `en-${m.id}`)).toEqual(COURSE_EDER_EN.modules.map((m) => m.id));
    expect(COURSE_EDER.modules).toHaveLength(12);
    for (const { l } of lessons) expect(isTeamModuleId(l.id)).toBe(true);
  });
  it('stays out of level choice and the public dictionary', () => {
    expect(courseForLevel('A1', 'en')?.id).toBe('a1-en');
    expect(courseForLevel('A2', 'en')?.id).not.toMatch(/eder/);
    expect(hasCourseInLang('A2', 'en')).toBe(false);
    expect(getDictionary().some((e) => isTeamModuleId(e.moduleId))).toBe(false);
  });
  it('teaches verified hotel facts and never contradicts them', () => {
    const text = JSON.stringify(COURSE_EDER);
    expect(text).toContain('Das Frida hat 93 Zimmer.');
    expect(text).toContain('2.941 Meter');
    expect(text).not.toMatch(/\b82 Zimmer/);
  });
  it('names our hotels or our region several times in every lesson', () => {
    for (const { l } of lessons) {
      const german = JSON.stringify(l.blocks.filter((b) => b.type !== 'culture'));
      expect((german.match(/Maria Alm|Frida|\bEder\b|\bSepp\b|Hochkönig|Pinzgau|Natrun/g) ?? []).length, l.id).toBeGreaterThan(2);
    }
  });
  it('has no Turkish left in the English version', () => {
    const strip = JSON.stringify(COURSE_EDER_EN);
    expect(strip.match(/[ğışİŞĞ]/g)).toBeNull();
  });
  it('guests are addressed with du/ihr, never Sie', () => {
    for (const { l } of lessons) for (const b of l.blocks) if (b.type === 'dialogue') for (const x of b.lines) expect(x.de, l.id).not.toMatch(/\bIhnen\b|(können|möchten|haben) Sie\b/);
  });
  it('order items can be solved from their words', () => {
    for (const { l } of lessons) for (const b of l.blocks) if (b.type === 'exercise') for (const it of b.items) if (it.kind === 'order') expect([...it.words].sort()).toEqual(it.answer.split(' ').sort());
  });
  it('multiple choice options are distinct', () => {
    for (const { l } of lessons) for (const b of l.blocks) if (b.type === 'exercise') for (const it of b.items) if (it.kind === 'mc') expect(new Set(it.options).size, it.promptMd).toBe(it.options.length);
  });
  it('markdown has no nested emphasis the renderer cannot show', () => {
    for (const { l } of lessons) for (const b of l.blocks) {
      const md = b.type === 'grammar' ? b.explanationMd : b.type === 'culture' ? b.bodyMd : '';
      const rest = md.replace(/\*\*[^*]+\*\*|\*[^*]+\*/g, '');
      expect(rest, l.id).not.toContain('*');
    }
  });
  it('every word becomes a review card', () => {
    for (const { m, l } of lessons) expect(cardsFromLesson(l, m.id), l.id).toHaveLength(10);
  });
  it('module pictures exist', () => {
    for (const m of [...COURSE_EDER.modules, ...COURSE_EDER_EN.modules]) expect(existsSync(`public${moduleHero(m.id)}`), m.id).toBe(true);
  });
});

describe('team plan', () => {
  it('covers every module once for every department', () => {
    for (const d of DEPARTMENTS) expect([...teamPath(d)].sort((a, b) => a - b), d).toEqual(COURSE_EDER.modules.map((m) => m.order));
  });
  it('moves on after a lesson and keeps progress when the language changes', () => {
    expect(nextLesson(COURSE_EDER, 'kitchen', {})?.lesson.id).toBe('eder-m01-l1');
    expect(nextLesson(COURSE_EDER_EN, 'kitchen', { 'eder-m01-l1': true, 'eder-m01-l2': true })?.lesson.id).toBe('en-eder-m08-l1');
    expect(lessonDone('eder-m01-l1', { 'en-eder-m01-l1': true })).toBe(true);
  });
  it('finds phrases in Turkish, English and German without special letters', () => {
    const tr = phrases(COURSE_EDER);
    expect(searchPhrases(tr, 'havlu').some((p) => p.de.includes('Handtuch'))).toBe(true);
    expect(searchPhrases(tr, 'handtucher').length).toBeGreaterThan(0);
    expect(searchPhrases(phrases(COURSE_EDER_EN), 'allergy').length).toBeGreaterThan(0);
    expect(searchPhrases(tr, 'x')).toEqual([]);
  });
  it('sentence of the day is stable, dialect questions have one right answer', () => {
    expect(sentenceOfDay(COURSE_EDER, 'service', '2026-12-24')).toEqual(sentenceOfDay(COURSE_EDER, 'service', '2026-12-24'));
    for (let s = 1; s < 60; s++) {
      const q = dialectQuestion(COURSE_EDER, s);
      expect(new Set(q.options).size).toBe(3);
      expect(q.options.filter((o) => o === q.answer)).toHaveLength(1);
    }
  });
});

describe('team UI', () => {
  it('home shows the next lesson and searches phrases', () => {
    render(<MemoryRouter><TeamHome /></MemoryRouter>);
    expect(screen.getByRole('link', { name: /Başla/ })).toHaveAttribute('href', '/lesson/eder-m01-l1');
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'havlu' } });
    expect(screen.getByText('das Handtuch')).toBeInTheDocument();
  });
  it('join: without the link it stays locked', async () => {
    render(<MemoryRouter initialEntries={['/eder#k=wrongkey']}><TeamJoin /></MemoryRouter>);
    await waitFor(() => expect(screen.getByRole('alert')).toBeInTheDocument());
    expect(hasTeamAccess()).toBe(false);
  });
  // Kurulum (ad + bölüm → temiz profil) IndexedDB ister; Chromium'da denendi, bkz. .ai/CONTINUATION.md.
});
