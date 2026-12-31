// Personel bölümü (Eder Hotels): bağlantı kapısı, ders içeriği, yol, arama, lehçe turu.
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
vi.mock('@/lib/db', async (orig) => ({
  ...(await orig<typeof import('@/lib/db')>()),
  saveSettings: vi.fn(async () => undefined),
  saveProgress: vi.fn(async () => undefined),
  saveProfileLearningSettings: vi.fn(async () => undefined),
}));
import { COURSE_EDER, COURSE_EDER_DE, COURSE_EDER_EN, COURSE_EDER_ES, isTeamModuleId } from '@/content/team';
import { ES } from '@/content/team/es';
import { REPLIES } from '@/content/team/replies';
import { ORDER_ALTS } from '@/content/team/orders';
import { normalizeLoose } from '@/lib/answer';
import { TIPS } from '@/content/team/tips';
import { es } from '@/i18n/es';
import { en } from '@/i18n/en';
import { getLang, loadLang, setLang, translate } from '@/i18n';
import { useStore } from '@/store/useStore';
import { __setAuthState } from '@/lib/auth';
import { courseForLevel, getDictionary, hasCourseInLang, practiceCourse } from '@/content/course';
import { DEPARTMENTS, hasTeamAccess, hasLinkKey, isTeamPath, joinTeam, keyFrom, saveMembership, TEAM_KEY_HASH } from '@/lib/teamAccess';
import { dialectQuestion, earRound, jobModules, lessonDone, nextLesson, phrases, searchPhrases, sentenceOfDay, teamPath, moduleByOrder, pendingTest } from '@/features/team/plan';
import { pickProfileLearningSettings } from '@/lib/db';
import { buildModulePlaylist } from '@/lib/listening';
import { cardsFromLesson } from '@/lib/cards';
import { moduleHero } from '@/lib/scenes';
import More from '@/pages/More';
import TeamHome from '@/features/team/TeamHome';
import * as guide from '@/content/team/guide';
import PlaceGuide from '@/features/team/PlaceGuide';
import EarRound from '@/features/team/EarRound';
import TeamJoin, { browserLang } from '@/features/team/TeamJoin';

vi.mock('@/lib/sync', async (orig) => ({ ...(await orig<typeof import('@/lib/sync')>()), triggerSync: vi.fn() }));

const KEY = 'testkey123';
const HASH = createHash('sha256').update(KEY).digest('hex');
const courses = [COURSE_EDER, COURSE_EDER_EN, COURSE_EDER_ES, COURSE_EDER_DE];
const lessons = courses.flatMap((c) => c.modules.flatMap((m) => m.lessons.map((l) => ({ m, l, lang: c.lang }))));

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  useStore.setState((s) => ({ settings: { ...s.settings, team: undefined, courseLang: 'tr' } }));
});
afterEach(() => __setAuthState({ status: 'disabled' }));

describe('team link', () => {
  it('reads the key from a full link or a bare key', () => {
    expect(keyFrom('https://www.deutschda.org/eder#k=abc123')).toBe('abc123');
    expect(keyFrom(' ABC123 ')).toBe('abc123');
    expect(keyFrom('https://www.deutschda.org/eder-collection#Some-Word ')).toBe('some-word');
    expect(['#k=abc', '#some-word', '', '#access_token=x&type=signup'].map(hasLinkKey)).toEqual([true, true, false, false]);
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
    for (const f of ['docs/EDER_TEAM.md', 'src/lib/teamAccess.ts', 'AGENTS.md']) expect(readFileSync(f, 'utf8')).not.toMatch(/#k=[a-z0-9]{12,}|eder-collection#[a-z]/);
  });
  it('gates the home and every team lesson, nothing else', () => {
    for (const p of ['/eder', '/eder-collection', '/module/eder-m01', '/module/en-eder-m12', '/module/es-eder-m00', '/lesson/eder-m05-l2']) expect(isTeamPath(p), p).toBe(true);
    for (const p of ['/', '/app', '/module/m01', '/lesson/en-m01-l1', '/ederx', '/eder-collectionx']) expect(isTeamPath(p), p).toBe(false);
  });
  it('membership travels with the account: no link needed on a new phone', () => {
    expect(hasTeamAccess()).toBe(false);
    saveMembership('kitchen', true);
    localStorage.clear();
    expect(hasTeamAccess()).toBe(true);
    expect(pickProfileLearningSettings(useStore.getState().settings).team).toMatchObject({ dept: 'kitchen', basics: true });
  });
  it('a membership from an old link no longer opens the area', () => {
    useStore.setState((s) => ({ settings: { ...s.settings, team: { tag: 'eder:000000000000', dept: 'tech', basics: false } } }));
    expect(hasTeamAccess()).toBe(false);
  });
});

describe('team content', () => {
  it('has the same modules in all four languages', () => {
    expect(COURSE_EDER.modules.map((m) => `en-${m.id}`)).toEqual(COURSE_EDER_EN.modules.map((m) => m.id));
    expect(COURSE_EDER.modules.map((m) => `es-${m.id}`)).toEqual(COURSE_EDER_ES.modules.map((m) => m.id));
    expect(COURSE_EDER.modules.map((m) => `de-${m.id}`)).toEqual(COURSE_EDER_DE.modules.map((m) => m.id));
    expect(COURSE_EDER.modules).toHaveLength(14);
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
    // Almanca anlatımda çeviri satırı yoktur, adlar yalnız bir kez geçer.
    for (const { l, lang } of lessons) {
      const german = JSON.stringify(l.blocks.filter((b) => b.type !== 'culture'));
      expect((german.match(/Maria Alm|Frida|\bEder\b|\bSepp\b|Hochkönig|Pinzgau|Natrun/g) ?? []).length, l.id).toBeGreaterThan(lang === 'de' ? 1 : 2);
    }
  });
  it('has no Turkish left in the English version', () => {
    const strip = JSON.stringify([COURSE_EDER_EN, COURSE_EDER_ES, COURSE_EDER_DE]);
    expect(strip.match(/[ğışİŞĞ]/g)).toBeNull();
  });
  it('guests are addressed with du/ihr, never Sie', () => {
    // m13 spielt im Gemeindeamt und beim Arzt: dort ist Sie richtig und wird gelehrt.
    for (const { m, l } of lessons) if (m.order !== 13) for (const b of l.blocks) if (b.type === 'dialogue') for (const x of b.lines) expect(x.de, l.id).not.toMatch(/\bIhnen\b|(können|möchten|haben) Sie\b/);
  });
  it('a dialogue is marked formal exactly when it uses Sie', () => {
    for (const { l } of lessons) for (const b of l.blocks) if (b.type === 'dialogue') expect(b.register === 'formell', l.id).toBe(b.lines.some((x) => /\w+(en|ind) Sie\b/.test(x.de)));
  });
  it('order items can be solved from their words', () => {
    for (const { l } of lessons) for (const b of l.blocks) if (b.type === 'exercise') for (const it of b.items) if (it.kind === 'order') expect([...it.words].sort()).toEqual(it.answer.split(' ').sort());
  });
  it('other correct word orders use the same words and belong to an item', () => {
    const bag = (s: string) => normalizeLoose(s).split(' ').sort();
    const answers = lessons.flatMap(({ l }) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items.flatMap((it) => (it.kind === 'order' ? [it.answer] : [])) : [])));
    for (const [a, alts] of Object.entries(ORDER_ALTS)) {
      expect(answers).toContain(a);
      for (const x of alts) expect(bag(x), x).toEqual(bag(a));
    }
  });
  it('never asks a beginner to type: every question is tapped', () => {
    const texts = lessons.flatMap(({ l }) => l.blocks.filter((b) => b.type === 'reading'));
    for (const b of texts) for (const q of b.type === 'reading' ? b.questions : []) {
      expect(q.wrong, q.q).toHaveLength(2);
      expect(new Set([q.a, ...q.wrong!]).size, q.q).toBe(3);
    }
    const items = [...lessons.flatMap(({ l }) => l.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : []))), ...courses.flatMap((c) => c.modules.flatMap((m) => m.test.items))];
    for (const it of items) {
      expect(['fill', 'dictation', 'translate', 'dialogue-complete']).not.toContain(it.kind);
      if (it.kind === 'mc') expect(it.options.length, it.promptMd).toBeGreaterThanOrEqual(3);
      if (it.kind === 'spot') expect(new Set([it.fix, ...(it.wrong ?? []), it.sentence.split(' ')[it.wrongIndex].replace(/[?.,!]/g, '')]).size, it.sentence).toBe(4);
      if (it.kind === 'speak') expect(it.tiles).toBe(true);
      // Fazladan kelime cümlede geçmez; kısa cümle tek dokunuşla çözülmez.
      if (it.kind === 'order') {
        for (const x of it.extra ?? []) expect(it.words).not.toContain(x);
        expect(it.words.length + (it.extra?.length ?? 0), it.answer).toBeGreaterThanOrEqual(3);
      }
    }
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
    for (const m of courses.flatMap((c) => c.modules)) expect(existsSync(`public${moduleHero(m.id)}`), m.id).toBe(true);
  });
});

describe('team plan', () => {
  it('covers every module once for every department', () => {
    for (const d of DEPARTMENTS) expect([...teamPath(d)].sort((a, b) => a - b), d).toEqual(COURSE_EDER.modules.map((m) => m.order));
  });
  it('moves on after a lesson and keeps progress when the language changes', () => {
    expect(nextLesson(COURSE_EDER, 'kitchen', {})?.lesson.id).toBe('eder-m00-l1');
    // Biraz bilen temel modülü atlar; Türkçede biten ders İspanyolcada da bitmiştir.
    expect(nextLesson(COURSE_EDER_ES, 'kitchen', {}, false)?.lesson.id).toBe('es-eder-m01-l1');
    expect(nextLesson(COURSE_EDER_ES, 'kitchen', { 'eder-m01-l1': true, 'en-eder-m01-l2': true, 'de-eder-m01-l3': true }, false)?.lesson.id).toBe('es-eder-m08-l1');
    expect(lessonDone('eder-m01-l1', { 'en-eder-m01-l1': true })).toBe(true);
  });
  it('finds phrases in Turkish, English, Spanish and German without special letters', () => {
    const tr = phrases(COURSE_EDER);
    expect(searchPhrases(tr, 'havlu').some((p) => p.de.includes('Handtuch'))).toBe(true);
    expect(searchPhrases(tr, 'handtucher').length).toBeGreaterThan(0);
    expect(searchPhrases(phrases(COURSE_EDER_EN), 'allergy').length).toBeGreaterThan(0);
    expect(searchPhrases(phrases(COURSE_EDER_ES), 'habitacion').length).toBeGreaterThan(0);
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

describe('Spanish version', () => {
  it('translates everything: no English left, no unused entry', () => {
    // Metin alanlarını İngilizce sürümle yan yana karşılaştırır; aynı kalabilen: Almanca, sayılar, kısa dil bilgisi terimleri.
    const pairs: [string, string][] = [];
    const walk = (a: unknown, b: unknown, key = '') => {
      if (typeof a === 'string' && typeof b === 'string') pairs.push([a, b]);
      else if (Array.isArray(a) && Array.isArray(b)) a.forEach((x, i) => walk(x, b[i], key));
      else if (a && b && typeof a === 'object') for (const k of Object.keys(a)) walk((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], k);
    };
    walk(COURSE_EDER_EN, COURSE_EDER_ES);
    const same = new Set(pairs.filter(([a, b]) => a === b).map(([a]) => a));
    for (const s of same) expect(s, s).not.toMatch(/\b(the|you|your|and|with|is a|what|which|where|how)\b/);
    const used = JSON.stringify(COURSE_EDER_EN);
    for (const [k, v] of Object.entries(ES)) {
      expect(v.trim(), k).not.toBe('');
      expect(used.includes(JSON.stringify(k).slice(1, -1)) || k.includes('*'), k).toBe(true);
    }
  });
  it('keeps the bold and italic marks balanced', () => {
    for (const v of Object.values(ES)) expect((v.match(/\*\*/g) ?? []).length % 2, v).toBe(0);
  });
  it('gives English and Spanish speakers their own tip in every hotel lesson', () => {
    expect(Object.keys(TIPS)).toHaveLength(37);
    for (const c of [COURSE_EDER_EN, COURSE_EDER_ES])
      for (const m of c.modules.filter((x) => x.order > 0))
        m.lessons.forEach((l, i) => expect(JSON.stringify(l.blocks), l.id).toContain(JSON.stringify(TIPS[`${m.order}-${i + 1}`][c.lang as 'en' | 'es']).slice(1, -1)));
  });
  it('makes a review card from every word', () => {
    for (const m of COURSE_EDER_ES.modules) for (const l of m.lessons) expect(cardsFromLesson(l, m.id).length, l.id).toBeGreaterThanOrEqual(9);
  });
  it('interface: every Spanish key exists and keeps its placeholders', () => {
    for (const [k, v] of Object.entries(es)) {
      const source = en[k as keyof typeof en];
      expect(source, k).toBeTruthy();
      const vars = (s: string) => new Set(s.match(/\{\w+\}/g) ?? []);
      for (const x of vars(v!)) expect(vars(source).has(x), `${k} ${x}`).toBe(true);
    }
  });
  it('interface: Spanish sits on top of English and switches cleanly', async () => {
    await loadLang('es');
    setLang('es');
    expect(getLang()).toBe('en');
    expect(document.documentElement.lang).toBe('es');
    expect(translate(getLang(), 'ex.continue')).toBe('Continuar');
    expect(translate(getLang(), 'gram.intro')).toBe(en['gram.intro']);
    setLang('en');
    expect(translate(getLang(), 'ex.continue')).toBe('Continue');
    setLang('tr');
  });
  it('shows the new language as soon as its dictionary has loaded', async () => {
    vi.resetModules();
    const i18n = await import('@/i18n');
    function Probe() {
      return <p>{i18n.useT().t('auth.signUp')}</p>;
    }
    localStorage.setItem('deutschweg:ui-lang', 'es'); // seçildi, sözlük henüz yok
    render(<Probe />);
    expect(screen.getByText('Hesap oluştur')).toBeInTheDocument();
    act(() => i18n.setLang('es'));
    expect(await screen.findByText('Crear cuenta')).toBeInTheDocument();
    i18n.setLang('tr');
  });
  it('the general course falls back to English, not Turkish', () => {
    expect(courseForLevel('A1', 'es')?.id).toBe('a1-en');
    expect(practiceCourse('es').id).toBe('eder-es');
  });
});

describe('German explained in German', () => {
  const english = /\b(the|you|your|and|with|what|which|where|how|guest|room)\b/i;
  it('leaves no English in lessons', () => {
    const walk = (a: unknown): string[] => (typeof a === 'string' ? [a] : a && typeof a === 'object' ? Object.values(a).flatMap(walk) : []);
    // Tek istisna: Biletin resmî adı.
    for (const s of walk(COURSE_EDER_DE.modules)) expect(s.replace(/Guest Mobility Ticket/g, '')).not.toMatch(english);
  });
  it('describes every word without repeating it, each description once', () => {
    const words = COURSE_EDER_DE.modules.flatMap((m) => m.lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'vocab' ? b.items : []))));
    expect(words.length).toBeGreaterThan(270);
    expect(new Set(words.map((w) => w.tr)).size).toBe(words.length);
    for (const w of words) expect(w.tr.toLowerCase().split(/[^a-zäöüß]+/), w.de).not.toContain(w.de.replace(/^(der|die|das) /, '').toLowerCase());
  });
  it('plays dialogues without an empty translation step', () => {
    const items = buildModulePlaylist(COURSE_EDER_DE.modules[1], { vocab: true, dialogues: true, order: 'de-tr' });
    for (const it of items) for (const s of it.steps) if (s.kind === 'say') expect(s.text.trim(), it.id).not.toBe('');
  });
});

describe('team UI', () => {
  it('join asks for an account first and offers no guest mode', async () => {
    __setAuthState({ status: 'signedOut' });
    render(<MemoryRouter initialEntries={['/eder']}><TeamJoin /></MemoryRouter>);
    localStorage.setItem('deutschweg:team', `eder:${TEAM_KEY_HASH.slice(0, 12)}`);
    cleanup();
    render(<MemoryRouter initialEntries={['/eder']}><TeamJoin /></MemoryRouter>);
    expect(document.querySelector('input[type=password]')).toHaveAttribute('autocomplete', 'new-password');
    await waitFor(() => expect(document.body.textContent).toMatch(/Create account|Hesap oluştur/));
    expect(document.body.textContent).not.toMatch(/guest|misafir/i);
  });
  it('picks the language of the phone', () => {
    expect([browserLang('es-AR'), browserLang('tr-TR'), browserLang('hr-HR'), browserLang('de-AT')]).toEqual(['es', 'tr', 'en', 'de']);
  });
  it('home shows the next lesson and searches phrases', () => {
    render(<MemoryRouter><TeamHome /></MemoryRouter>);
    expect(screen.getByRole('link', { name: /Başla/ })).toHaveAttribute('href', '/lesson/eder-m00-l1');
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'havlu' } });
    expect(screen.getByText('das Handtuch')).toBeInTheDocument();
  });
  it('offers the test of a finished module until it is passed', () => {
    const m = moduleByOrder(COURSE_EDER, 0);
    const done = Object.fromEntries(m.lessons.map((l) => [`es-${l.id}`, true]));
    expect(pendingTest(COURSE_EDER, 'kitchen', done, {})?.id).toBe(m.id);
    expect(pendingTest(COURSE_EDER, 'kitchen', done, { [m.test.id]: 60 })?.id).toBe(m.id);
    expect(pendingTest(COURSE_EDER, 'kitchen', done, { [`es-${m.test.id}`]: 80 })).toBeUndefined();
  });
  it('ear round asks only about finished lessons, mostly the own job', () => {
    expect(earRound('kitchen', {}, 1)).toEqual([]);
    const one = earRound('kitchen', { 'es-eder-m08-l1': true }, 1);
    expect(one).toHaveLength(3);
    expect(one.every((q) => q.lessonId === 'eder-m08-l1' && q.options.length === 3 && q.options.includes(q.answer))).toBe(true);
    const all = Object.fromEntries(COURSE_EDER.modules.flatMap((m) => m.lessons.map((l) => [l.id, true])));
    for (const d of DEPARTMENTS)
      for (let seed = 0; seed < 20; seed++) {
        const r = earRound(d, all, seed);
        expect(new Set(r.map((q) => q.heard)).size).toBe(8);
        expect(r.filter((q) => jobModules(d).includes(Number(q.lessonId.slice(6, 8)))).length).toBeGreaterThanOrEqual(4);
      }
  });
  it('ear round: a wrong answer comes back at the end and is listed with its lesson', () => {
    useStore.setState((s) => ({ progress: { ...s.progress, completedLessons: { 'eder-m00-l1': true } } }));
    render(<MemoryRouter><EarRound /></MemoryRouter>);
    const rows = REPLIES['0-1'];
    const answer = (right: boolean) => {
      const row = rows.find((r) => r.slice(1).every((o) => screen.queryByRole('button', { name: o })))!;
      fireEvent.click(screen.getByRole('button', { name: right ? row[1] : row[2] }));
      fireEvent.click(screen.getByRole('button', { name: 'Devam et' }));
    };
    answer(false);
    for (let i = 0; i < 3; i++) answer(true);
    expect(screen.getByRole('status')).toHaveTextContent('2 / 3');
    expect(document.querySelector('a[href="/lesson/eder-m00-l1"]')).toBeTruthy();
    useStore.setState((s) => ({ progress: { ...s.progress, completedLessons: {} } }));
  });
  it('menus hide the Turkish-only sections from staff learning in another language', () => {
    const links = () => {
      cleanup();
      render(<MemoryRouter><More /></MemoryRouter>);
      return ['/gulben', '/spiele', '/grammar', '/review', '/artikel'].filter((to) => document.querySelector(`a[href="${to}"]`));
    };
    saveMembership('service', true);
    expect(links()).toEqual(['/gulben', '/spiele', '/grammar', '/artikel']);
    useStore.setState((s) => ({ settings: { ...s.settings, courseLang: 'es' } }));
    expect(links()).toEqual(['/artikel']);
    useStore.setState((s) => ({ settings: { ...s.settings, team: undefined, courseLang: 'en' } }));
    expect(links()).toEqual(['/spiele', '/grammar', '/artikel']);
  });
  it('guide: complete in four languages, with map, phone and German sentences', () => {
    const walk = (v: unknown): void => {
      if (Array.isArray(v) && v.length && v.every((s) => typeof s === 'string')) for (const s of v) expect(s.trim(), String(v[0])).not.toBe('');
      else if (v && typeof v === 'object') Object.values(v).forEach(walk);
    };
    walk(guide);
    const all = JSON.stringify([guide.BUS_SAY, guide.LIFT_SAY, guide.PLACE_SAY, guide.FIRST_SAY]);
    expect(all).not.toMatch(/\bIhnen\b|\bSie\b/);
    render(<MemoryRouter><PlaceGuide /></MemoryRouter>);
    expect(screen.getByRole('heading', { level: 1, name: 'Maria Alm rehberi' })).toBeInTheDocument();
    expect(document.querySelector('a[href="tel:+4365847705"]')).toBeTruthy();
    expect(document.querySelectorAll('a[href^="https://www.google.com/maps"]').length).toBe(guide.LIFTS.length + guide.PLACES.length);
  });
  it('guide: first steps can be ticked and stay ticked for this profile', () => {
    const view = () => render(<MemoryRouter><PlaceGuide /></MemoryRouter>);
    const box = () => screen.getByRole('checkbox', { name: /adresini kaydet/ });
    view();
    expect(screen.getAllByRole('checkbox')).toHaveLength(guide.FIRST.length);
    fireEvent.click(box());
    cleanup();
    view();
    expect(box()).toBeChecked();
    expect(screen.getByRole('status')).toHaveTextContent(`1 / ${guide.FIRST.length}`);
    fireEvent.click(box());
    expect(box()).not.toBeChecked();
  });
  it('guide: guests ride the 620 with the Guest Mobility Ticket', () => {
    for (const t of guide.BUS_TIP) expect(t).toContain('Guest Mobility Ticket');
  });
  it('shows the Las Eders logo in its original colour on every entry screen', async () => {
    const svg = readFileSync('public/images/brand/las-eders.svg', 'utf8');
    expect(svg).toContain('#385725');
    expect(svg).not.toMatch(/<script|https?:\/\/(?!www\.w3\.org)/);
    render(<MemoryRouter initialEntries={['/eder']}><TeamHome /></MemoryRouter>);
    expect(screen.getByRole('img', { name: 'Viva Las Eders' })).toHaveAttribute('src', '/images/brand/las-eders.svg');
    cleanup();
    render(<MemoryRouter initialEntries={['/eder']}><TeamJoin /></MemoryRouter>);
    expect(screen.getByRole('img', { name: 'Viva Las Eders' })).toBeInTheDocument();
  });
  it('join: without the link it stays locked', async () => {
    render(<MemoryRouter initialEntries={['/eder#k=wrongkey']}><TeamJoin /></MemoryRouter>);
    await waitFor(() => expect(screen.getByRole('alert')).toBeInTheDocument());
    expect(hasTeamAccess()).toBe(false);
  });
  // Kurulum (ad + bölüm → temiz profil) IndexedDB ister; Chromium'da denendi, bkz. .ai/CONTINUATION.md.
});
