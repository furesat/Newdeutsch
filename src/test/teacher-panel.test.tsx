import { readFileSync } from 'node:fs';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setLang } from '@/i18n';
import { activeIn, idle, lessonsDone, parseOverview, passed, sortStudents, testRows, toCsv } from '@/features/team/teacher';
import { TEACHER_COPY } from '@/features/team/teacherCopy';
import { teamCourse } from '@/features/team/plan';
import { isTeamPath, saveMembership, TEACHER_PATH } from '@/lib/teamAccess';
import { useStore } from '@/store/useStore';
import { todayStr } from '@/lib/utils';
import { defaultProgress } from '@/types/progress';

vi.mock('@/lib/db', async (orig) => ({
  ...(await orig<typeof import('@/lib/db')>()),
  saveSettings: vi.fn(async () => undefined),
  saveProgress: vi.fn(async () => undefined),
  saveProfileLearningSettings: vi.fn(async () => undefined),
}));
vi.mock('@/lib/sync', async (orig) => ({ ...(await orig<typeof import('@/lib/sync')>()), triggerSync: vi.fn() }));
const rpc = vi.fn();
vi.mock('@/lib/supabase', () => ({
  supabaseEnabled: false,
  getSupabase: () => Promise.resolve({ rpc }),
}));
import TeacherPanel from '@/features/team/TeacherPanel';
import TeamHome from '@/features/team/TeamHome';

const today = todayStr();
const raw = {
  waiting: 2,
  scope: 'all',
  people: [
    { key: 'a', name: 'Zoe', hotel: 'frida', dept: 'kitchen', lang: 'es', synced: `${today}T10:00:00Z`, lessons: ['es-eder-m00-l1', 'eder-m00-l1', 'es-eder-m08-l2'], tests: { 'es-eder-m00-test': 60, 'en-eder-m00-test': 90 }, log: { 'es-eder-m00-test': { s: 60, n: 2, at: '2026-12-20' }, 'en-eder-m00-test': { s: 80, n: 1, at: '2026-12-22' } }, days: [today] },
    { key: 'b', name: '=Ana;1', hotel: 'sepp', dept: 'service', lang: 'es', synced: 'x', lessons: [], tests: { 'eder-m01-test': 40 }, log: {}, days: ['2026-01-01'] },
    { key: 'c', name: 'Bo', hotel: 'ritz', dept: 'boss', lessons: 'x', tests: { 'eder-m02-test': 900, 'm01-test': 80 }, log: { 'eder-m03-test': { s: 'x', at: 1 } }, days: 5 },
  ],
};
const course = teamCourse('tr');

describe('teacher overview data', () => {
  const { students, waiting } = parseOverview(raw);
  const [zoe, ana, bo] = students;

  it('merges explanation languages and ignores broken or foreign values', () => {
    expect(waiting).toBe(2);
    expect(lessonsDone(zoe, course)).toBe(2);
    expect(zoe.tests.get(0)).toEqual({ best: 90, last: 80, date: '2026-12-22', tries: 3 });
    expect(bo.dept).toBeUndefined();
    expect(bo.tests.size + bo.lessons.size + bo.days.length).toBe(0);
    expect(parseOverview(null)).toEqual({ students: [], waiting: 0, scope: 'all', owner: false });
  });

  it('counts passes, activity and test rows', () => {
    expect([passed(zoe, course), passed(ana, course)]).toEqual([1, 0]);
    expect([idle(zoe, today), idle(ana, today), idle(bo, today)]).toEqual([false, true, true]);
    expect(activeIn(zoe, today, 14)).toBe(1);
    const rows = testRows(students, course);
    expect(rows).toHaveLength(course.modules.length);
    expect(rows[0]).toMatchObject({ taken: 1, passed: 1, average: 90 });
    expect(rows[1].below.map((s) => s.name)).toEqual(['=Ana;1']);
    expect(rows[2].average).toBeUndefined();
    expect(sortStudents(students, 'progress', course)[0].name).toBe('Zoe');
    expect(sortStudents(students, 'last', course).map((s) => s.key)).toEqual(['a', 'b', 'c']);
  });

  it('exports a table that Excel does not run as a formula', () => {
    const csv = toCsv(students, course, { name: 'Ad', hotel: 'Otel', dept: 'Bölüm', lessons: 'Ders', last: 'Son', test: 'Test' }, { kitchen: 'Mutfak' } as never);
    const lines = csv.trim().split('\r\n');
    expect(lines).toHaveLength(4);
    expect(lines[1]).toContain('Zoe;Eder Frida;Mutfak;2;');
    expect(lines[2]).toContain(`"'=Ana;1"`);
  });
});

describe('teacher panel screen', () => {
  beforeEach(() => {
    rpc.mockReset();
    localStorage.setItem('deutschweg:teacher-lang', '1');
    rpc.mockResolvedValue({ data: null, error: null });
    useStore.setState((s) => ({ progress: defaultProgress, settings: { ...s.settings, team: undefined, courseLang: 'tr' } }));
  });
  afterEach(async () => {
    cleanup();
    await setLang('tr');
  });
  const show = (el: JSX.Element) => render(<MemoryRouter>{el}</MemoryRouter>);

  it('lists everyone, filters by department and shows single results and tests', async () => {
    rpc.mockResolvedValue({ data: raw, error: null });
    show(<TeacherPanel />);
    expect(await screen.findByText('Zoe')).toBeInTheDocument();
    expect(rpc).toHaveBeenCalledWith('team_overview');
    expect(screen.getByText(/2 kişi bilgilendirmeyi/)).toBeInTheDocument();
    const zoe = screen.getByText('Zoe').closest('details')!;
    expect(within(zoe).getByText('%90')).toBeInTheDocument();
    expect(within(zoe).getByText(/Son deneme: %80/)).toHaveTextContent('3. deneme');
    fireEvent.change(screen.getByLabelText('Bölüm'), { target: { value: 'service' } });
    expect(screen.queryByText('Zoe')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Testler' }));
    expect(screen.getByText(/Geçemeyenler: =Ana;1 \(%40\)/)).toBeInTheDocument();
  });

  it('filters by hotel for the whole collection and hides the filter from a hotel teacher', async () => {
    rpc.mockResolvedValue({ data: raw, error: null });
    show(<TeacherPanel />);
    expect(await screen.findByText('Zoe')).toBeInTheDocument();
    expect(screen.getByText(/otel seçmedi/)).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Otel'), { target: { value: 'sepp' } });
    expect(screen.queryByText('Zoe')).toBeNull();
    expect(screen.getByText('=Ana;1')).toBeInTheDocument();
    cleanup();
    rpc.mockResolvedValue({ data: { ...raw, scope: 'frida', people: raw.people.slice(0, 1) }, error: null });
    show(<TeacherPanel />);
    expect(await screen.findByText('Eder Frida')).toBeInTheDocument();
    expect(screen.queryByLabelText('Otel')).toBeNull();
  });

  it('switches between German and Turkish and keeps the choice', async () => {
    rpc.mockResolvedValue({ data: raw, error: null });
    localStorage.removeItem('deutschweg:teacher-lang');
    useStore.setState((s) => ({ settings: { ...s.settings, onboarded: false } }));
    show(<TeacherPanel />);
    // Test tarayıcısı İngilizce: ilk açılış Almanca.
    expect(await screen.findByRole('heading', { name: 'Lehrerbereich' })).toBeInTheDocument();
    fireEvent.click(await screen.findByRole('button', { name: 'Türkçe' }));
    expect(await screen.findByRole('heading', { name: 'Öğretmen paneli' })).toBeInTheDocument();
    cleanup();
    show(<TeacherPanel />);
    expect(await screen.findByRole('heading', { name: 'Öğretmen paneli' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Deutsch' }));
    expect(await screen.findByText('Sepp Hotel · Service')).toBeInTheDocument();
  });

  it('lets the owner give, change and remove access; other teachers do not see it', async () => {
    let grants = [{ email: 'a@x.at', hotel: 'sepp', joined: false }];
    rpc.mockImplementation(async (fn: string) => ({ data: fn === 'team_overview' ? { scope: 'all', owner: true, waiting: 0, people: [] } : fn === 'team_grants' ? grants : null, error: null }));
    show(<TeacherPanel />);
    fireEvent.click(await screen.findByRole('button', { name: 'Öğretmenler' }));
    expect(await screen.findByText('a@x.at')).toBeInTheDocument();
    expect(screen.getByText('Henüz giriş yapmadı')).toBeInTheDocument();
    const give = screen.getByRole('button', { name: 'Yetki ver' });
    expect(give).toBeDisabled();
    fireEvent.change(screen.getByLabelText('E-posta adresi'), { target: { value: 'ayse@gmail' } });
    fireEvent.change(screen.getAllByLabelText('Göreceği otel')[0], { target: { value: 'frida' } });
    fireEvent.click(give);
    expect(screen.getByText('E-posta adresini kontrol et.')).toBeInTheDocument();
    expect(rpc).not.toHaveBeenCalledWith('team_grant_set', expect.anything());
    fireEvent.change(screen.getByLabelText('E-posta adresi'), { target: { value: ' Ayse@Gmail.com ' } });
    grants = [...grants, { email: 'ayse@gmail.com', hotel: 'frida', joined: true }];
    fireEvent.click(give);
    expect(await screen.findByText('ayse@gmail.com artık öğretmen.')).toBeInTheDocument();
    expect(rpc).toHaveBeenCalledWith('team_grant_set', { p_email: 'ayse@gmail.com', p_hotel: 'frida' });
    // Kaldırmadan önce sorar.
    fireEvent.click(screen.getAllByRole('button', { name: 'Yetkiyi kaldır' })[0]);
    expect(rpc).not.toHaveBeenCalledWith('team_grant_remove', expect.anything());
    grants = grants.slice(1);
    fireEvent.click(screen.getByRole('button', { name: 'Evet, kaldır' }));
    expect(await screen.findByText('a@x.at artık öğretmen değil.')).toBeInTheDocument();
    expect(rpc).toHaveBeenCalledWith('team_grant_remove', { p_email: 'a@x.at' });
    cleanup();
    rpc.mockImplementation(async () => ({ data: raw, error: null }));
    show(<TeacherPanel />);
    expect(await screen.findByText('Zoe')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Öğretmenler' })).toBeNull();
  });

  it.each([
    ['42501', 'Bu sayfa yalnız öğretmenler için'],
    ['PGRST202', 'Panel henüz açılmadı'],
    ['500', 'Sonuçlar yüklenemedi'],
  ])('explains error %s without showing data', async (code, text) => {
    rpc.mockResolvedValue({ data: null, error: { code } });
    show(<TeacherPanel />);
    expect(await screen.findByText(text)).toBeInTheDocument();
    expect(screen.queryByText('Zoe')).toBeNull();
  });

  it('asks earlier members before they appear and keeps the answer when the department changes', async () => {
    saveMembership('kitchen', true);
    expect(useStore.getState().settings.team?.share).toBeUndefined();
    show(<TeamHome />);
    expect(screen.getByRole('button', { name: TEACHER_COPY.tr.seenOk })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Eder Frida' }));
    fireEvent.click(screen.getByRole('button', { name: TEACHER_COPY.tr.seenOk }));
    expect(useStore.getState().settings.team?.share).toBe(true);
    expect(screen.queryByText(TEACHER_COPY.tr.seenTitle)).toBeNull();
    expect(screen.getByText(TEACHER_COPY.tr.seen)).toBeInTheDocument();
    act(() => saveMembership('service', true));
    expect(useStore.getState().settings.team).toMatchObject({ dept: 'service', share: true, hotel: 'frida' });
    expect(screen.queryByText(TEACHER_COPY.tr.title)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: TEACHER_COPY.tr.seenStop }));
    expect(useStore.getState().settings.team).toEqual({ tag: expect.stringMatching(/^eder:/), dept: 'service', basics: true, hotel: 'frida' });
  });

  it('gives the module badge only for a passed test', () => {
    const { recordQuiz } = useStore.getState();
    recordQuiz('es-eder-m00-test', 63);
    expect(useStore.getState().progress.achievements).not.toContain('first-module');
    recordQuiz('es-eder-m00-test', 71);
    expect(useStore.getState().progress.achievements).toContain('first-module');
  });

  it('shows the shortcut only to teachers', async () => {
    rpc.mockResolvedValue({ data: 'frida', error: null });
    saveMembership('kitchen', true, { share: true, hotel: 'sepp' });
    show(<TeamHome />);
    await waitFor(() => expect(screen.getByText(TEACHER_COPY.tr.title).closest('a')).toHaveAttribute('href', TEACHER_PATH));
  });

  it('does not ask teachers to join as staff', () => {
    expect(isTeamPath(TEACHER_PATH)).toBe(false);
    expect(isTeamPath(`${TEACHER_PATH}/`)).toBe(false);
    expect(isTeamPath('/eder/ort')).toBe(true);
  });

  it('logs the last attempt of a test', () => {
    const { recordQuiz } = useStore.getState();
    recordQuiz('eder-m00-test', 90);
    recordQuiz('eder-m00-test', 50);
    const p = useStore.getState().progress;
    expect(p.quizScores['eder-m00-test']).toBe(90);
    expect(p.quizLog?.['eder-m00-test']).toEqual({ s: 50, n: 2, at: today });
  });
});

describe('teacher panel migration', () => {
  const sql = readFileSync('supabase/migrations/0008_team_teacher_grants.sql', 'utf8');
  it('checks the teacher first, needs the notice and never returns mail or ids', () => {
    expect(sql).toMatch(/raise exception 'not a teacher'/);
    expect(sql).toMatch(/scope = 'all' or s\.data #>> '\{snapshot,learning,team,hotel\}' = scope/);
    // Yetki yalnız doğrulanmış e-postaya; listeyi yalnız yönetici okur ve değiştirir.
    expect(sql).toMatch(/email_confirmed_at is not null/);
    expect(sql.match(/is distinct from 'owner'/g)).toHaveLength(3);
    expect(sql).toMatch(/revoke all on public\.team_teacher_grants from anon, authenticated;/);
    expect(sql).toMatch(/\{team,share\}' = 'true'/);
    expect(sql).toMatch(/revoke all on function .*team_overview\(\).*team_grant_set\(text, text\).* from public, anon;/);
    expect(sql.slice(sql.indexOf('function public.team_overview'), sql.indexOf('function public.team_grants'))).not.toMatch(/'email'|'user_id',|lessonNotes|savedWords/);
  });
  it('has the same placeholders in every language', () => {
    const vars = (s: string) => [...s.matchAll(/\{\w+\}/g)].map((m) => m[0]).sort();
    for (const l of ['de', 'en', 'es'] as const)
      for (const k of Object.keys(TEACHER_COPY.tr) as (keyof typeof TEACHER_COPY.tr)[]) expect(vars(TEACHER_COPY[l][k]), `${l} ${k}`).toEqual(vars(TEACHER_COPY.tr[k]));
  });
});
