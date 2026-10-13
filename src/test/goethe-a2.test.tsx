import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defaultProgress, defaultSettings } from '@/types/progress';
import { GOETHE_A2_TESTS, TEST_A2_01 } from '@/content/goetheA2';
import { A2_SECTION_MS, advanceA2, canEditA2, countPlayA2, createA2Attempt, createA2Exam, finishA2, gradeA2, nextA2Section, normalizeA2Progress, playsLeftA2, safeA2Draft, writingRaw } from '@/lib/goetheA2';
import { GOETHE_A2_COPY } from '@/features/goethe/copyA2';
import { setLang } from '@/i18n';

vi.mock('@/lib/db', () => ({
  saveProgress: vi.fn(async () => {}),
  saveSettings: vi.fn(async () => {}),
  saveProfileLearningSettings: vi.fn(async () => {}),
  pickProfileLearningSettings: vi.fn(),
  loadProgress: vi.fn(),
  loadSettings: vi.fn(),
  loadProfileLearningSettings: vi.fn(),
  resetAll: vi.fn(),
  setActiveProfileId: vi.fn(),
  deleteProfileData: vi.fn(),
  updateMistakes: vi.fn(async () => ({ items: [] })),
}));
vi.mock('@/lib/sync', () => ({ triggerSync: vi.fn(), reconcileOnStartup: vi.fn() }));
vi.mock('@/features/music/MusicPlayer', () => ({ useMusicPlayer: () => ({ controls: { pause: vi.fn() } }) }));
vi.mock('@/lib/tts', () => ({ stopSpeaking: vi.fn() }));
vi.mock('@/features/goethe/audio', () => ({ playGoethe: vi.fn(async () => {}) }));
vi.mock('@/features/mistakes/mistakeSource', () => ({ recordMistake: vi.fn() }));
const ai = vi.hoisted(() => ({ status: null as null | Record<string, boolean> }));
vi.mock('@/lib/labAi', async (orig) => ({
  ...(await orig<typeof import('@/lib/labAi')>()),
  getAccessStatus: vi.fn(async () => ai.status),
  requestTranscriptFeedback: vi.fn(async () => ({ transcript: 'x', mainError: null, secondary: [], naturalAlternative: null, coveredPoints: [], confident: true })),
}));

import { useStore } from '@/store/useStore';
import { recordMistake } from '@/features/mistakes/mistakeSource';
import { playGoethe } from '@/features/goethe/audio';
import GoetheA2 from '@/features/goethe/GoetheA2';

describe('Goethe A2 content follows the exam format', () => {
  it.each(GOETHE_A2_TESTS)('test $number: 4 Lesen + 4 Hören parts with 5 items each, 2 writing tasks, 3 speaking parts', (t) => {
    for (const section of ['reading', 'hearing'] as const) {
      const qs = t.questions.filter((q) => q.section === section);
      expect(qs).toHaveLength(20);
      expect(qs.map((q) => q.number)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
      for (const part of [1, 2, 3, 4] as const) {
        expect(qs.filter((q) => q.part === part)).toHaveLength(5);
        expect(t.parts.some((p) => p.section === section && p.part === part)).toBe(true);
      }
    }
    for (const q of t.questions) {
      expect(q.options[q.answer], q.id).toBeTruthy();
      expect(q.explanation.length).toBeGreaterThan(3);
    }
    // Hören 1 + 3: one clip per item; Hören 2 + 4: one shared clip per part.
    for (const q of t.questions.filter((q) => q.section === 'hearing')) {
      if (q.part === 1 || q.part === 3) expect(q.audio, q.id).toBeTruthy();
      else expect(t.parts.find((p) => p.section === 'hearing' && p.part === q.part)?.audio).toBeTruthy();
    }
    for (const p of t.parts.filter((p) => p.section === 'reading')) expect(p.text).toBeTruthy();
    expect(t.writing.map((w) => w.words)).toEqual([[20, 30], [30, 40]]);
    expect(t.writing.every((w) => w.points.length === 3)).toBe(true);
    expect(t.speaking.map((s) => s.part)).toEqual([1, 2, 3]);
    expect(t.speaking.reduce((s, x) => s + x.weight, 0)).toBe(25);
    expect(new Set(t.questions.map((q) => q.id)).size).toBe(t.questions.length);
  });

  it('23 mock tests with ids unique across tests', () => {
    expect(GOETHE_A2_TESTS.map((t) => t.number)).toEqual(Array.from({ length: 23 }, (_, i) => i + 1));
    const ids = GOETHE_A2_TESTS.flatMap((t) => t.questions.map((q) => q.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const t of GOETHE_A2_TESTS) expect(t.questions.every((q) => q.id.startsWith(`${t.id}-`))).toBe(true);
  });

  it('every UI language has every copy key', () => {
    const keys = Object.keys(GOETHE_A2_COPY.tr).sort();
    expect(Object.keys(GOETHE_A2_COPY.de).sort()).toEqual(keys);
    expect(Object.keys(GOETHE_A2_COPY.en).sort()).toEqual(keys);
  });
});

describe('Goethe A2 scoring', () => {
  const perfect = () => {
    const a = createA2Attempt(TEST_A2_01.id, 0);
    for (const q of TEST_A2_01.questions) a.answers[q.id] = q.answer;
    a.writing = ['Liebe Fini, es tut mir leid …', 'Sehr geehrte Frau Huber, …'];
    a.writingRatings = Array(8).fill(1);
    a.speakingRatings = [1, 1, 1];
    return a;
  };

  it('full marks = 25 per section, 100 total, passed', () => {
    const g = gradeA2(perfect());
    expect(g.points).toEqual([25, 25, 25, 25]);
    expect(g.total).toBe(100);
    expect(g.passed).toBe(true);
  });

  it('needs 45/75 written AND 15/25 speaking', () => {
    const weakOral = perfect();
    weakOral.speakingRatings = [1, 0.5, 0]; // 5 + 5 = 10 < 15
    expect(gradeA2(weakOral).total).toBeGreaterThanOrEqual(60);
    expect(gradeA2(weakOral).passed).toBe(false);

    const weakWritten = perfect();
    weakWritten.answers = {};
    weakWritten.writing = ['', ''];
    expect(gradeA2(weakWritten).written).toBe(0);
    expect(gradeA2(weakWritten).passed).toBe(false);
  });

  it('empty text or no content point fulfilled → writing task scores 0', () => {
    const a = perfect();
    a.writing = ['', 'text'];
    expect(writingRaw(a)).toBe(10);
    a.writing = ['text', 'text'];
    a.writingRatings = [0, 0, 0, 1, 1, 1, 1, 1];
    expect(writingRaw(a)).toBe(10);
  });

  it('unrated parts block a pass; malformed drafts are dropped', () => {
    const a = perfect();
    a.speakingRatings = [1, 1, null];
    expect(gradeA2(a).passed).toBe(false);
    expect(safeA2Draft({ ...a, testId: 'nope' })).toBeUndefined();
    expect(safeA2Draft({ ...a, answers: { 'a2-1-l1': 9 } })).toBeUndefined();
    expect(safeA2Draft(a)?.id).toBe(a.id);
    const p = finishA2(normalizeA2Progress({ draft: a, history: [] }), a, 5);
    expect(p.draft).toBeUndefined();
    expect(p.history[0]).toMatchObject({ id: a.id, at: 5 });
  });
});

describe('Goethe A2 exam mode', () => {
  it('runs sections in order on the wall clock and locks finished ones', () => {
    const a = createA2Exam(TEST_A2_01.id, 0);
    expect(a.section).toBe(0);
    expect(canEditA2(a, 0, 10)).toBe(true);
    expect(canEditA2(a, 1, 10)).toBe(false);
    // A reload long after the start skips every expired section, but never past Sprechen.
    const late = advanceA2(a, A2_SECTION_MS[0] + A2_SECTION_MS[1] + 5);
    expect(late.section).toBe(2);
    expect(canEditA2(late, 0, A2_SECTION_MS[0] + A2_SECTION_MS[1] + 5)).toBe(false);
    expect(advanceA2(a, 10 ** 9).section).toBe(3);
    expect(advanceA2(a, 10 ** 9).sectionEndsAt).toBeUndefined();
    expect(nextA2Section(nextA2Section(nextA2Section(a, 1), 2), 3).section).toBe(3);
  });

  it('limits plays to the official count, only during Hören; practice is unlimited', () => {
    let a = createA2Exam(TEST_A2_01.id, 0);
    expect(playsLeftA2(a, 'a2-1-h1', 2)).toBe(0);
    a = nextA2Section(a, 1);
    expect(playsLeftA2(a, 'a2-1-h1', 2)).toBe(2);
    a = countPlayA2(countPlayA2(a, 'a2-1-h1'), 'a2-1-h1');
    expect(playsLeftA2(a, 'a2-1-h1', 2)).toBe(0);
    expect(playsLeftA2(createA2Attempt(TEST_A2_01.id, 0), 'a2-1-h1', 2)).toBe(Infinity);
    expect(safeA2Draft(a)?.plays).toEqual({ 'a2-1-h1': 2 });
    expect(safeA2Draft({ ...a, section: 7 })).toBeUndefined();
    expect(safeA2Draft({ ...a, plays: { x: -1 } })).toBeUndefined();
  });
});

describe('Goethe A2 practice flow', () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    await setLang('tr');
    useStore.setState({
      progress: structuredClone(defaultProgress),
      settings: { ...defaultSettings, activeProfileId: 'p_default', useAzureVoice: false },
      hydrated: true,
      celebrations: [],
    });
  });
  afterEach(cleanup);

  it('starts, answers, plays audio, finishes and stores history + mistakes', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    render(<MemoryRouter><GoetheA2 profileId="p_default" /></MemoryRouter>);
    fireEvent.click(within(screen.getByRole('group', { name: 'Deneme 1' })).getByRole('button', { name: 'Denemeyi başlat' }));
    expect(useStore.getState().progress.goetheA2?.draft).toBeTruthy();

    // Lesen 1: pick the right option, Lesen 2: a wrong one.
    fireEvent.click(screen.getByRole('radio', { name: /hat früher in einem Hotel gearbeitet/ }));
    fireEvent.click(screen.getAllByRole('radio', { name: /^c\) 3\. Stock$/ })[0]);

    fireEvent.click(screen.getByRole('tab', { name: 'Hören' }));
    fireEvent.click(screen.getAllByRole('button', { name: /Dinle/ })[0]);
    expect(playGoethe).toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: /Denemeyi bitir/ }));
    expect(await screen.findByRole('heading', { name: 'Sonuç' })).toBeTruthy();
    const p = useStore.getState().progress.goetheA2!;
    expect(p.draft).toBeUndefined();
    expect(p.history).toHaveLength(1);
    expect(p.history[0].passed).toBe(false);
    expect(recordMistake).toHaveBeenCalledTimes(1);
  });

  it('new visual exam 23 starts, persists an answer across remount, and displays the photograph board', () => {
    const first = render(<MemoryRouter><GoetheA2 profileId="p_default" /></MemoryRouter>);
    fireEvent.click(within(screen.getByRole('group', { name: 'Deneme 23' })).getByRole('button', { name: 'Denemeyi başlat' }));
    expect(useStore.getState().progress.goetheA2?.draft?.testId).toBe('a2-23');
    const q = GOETHE_A2_TESTS[22].questions[0];
    const option = within(screen.getByRole('group', { name: `1. ${q.prompt}` })).getAllByRole('radio')[q.answer];
    fireEvent.click(option);
    expect(useStore.getState().progress.goetheA2?.draft?.answers[q.id]).toBe(q.answer);
    first.unmount();
    render(<MemoryRouter><GoetheA2 profileId="p_default" /></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: /devam et/i }));
    expect(within(screen.getByRole('group', { name: `1. ${q.prompt}` })).getAllByRole('radio')[q.answer]).toBeChecked();
    fireEvent.click(screen.getByRole('tab', { name: 'Hören' }));
    expect(screen.getByRole('img')).toHaveAttribute('src', '/images/goethe-a2/activities.webp');
    expect(screen.getAllByRole('radio')).toHaveLength(85);
  });

  it('another mock test can be started; it replaces the open draft only after confirming', () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    render(<MemoryRouter><GoetheA2 profileId="p_default" /></MemoryRouter>);
    fireEvent.click(within(screen.getByRole('group', { name: 'Deneme 1' })).getByRole('button', { name: 'Denemeyi başlat' }));
    expect(useStore.getState().progress.goetheA2?.draft?.testId).toBe('a2-1');
    cleanup();
    render(<MemoryRouter><GoetheA2 profileId="p_default" /></MemoryRouter>);
    fireEvent.click(within(screen.getByRole('group', { name: 'Deneme 2' })).getByRole('button', { name: 'Denemeyi başlat' }));
    expect(confirm).toHaveBeenCalled();
    expect(useStore.getState().progress.goetheA2?.draft?.testId).toBe('a2-1');
    confirm.mockReturnValue(true);
    fireEvent.click(within(screen.getByRole('group', { name: 'Deneme 3' })).getByRole('button', { name: 'Denemeyi başlat' }));
    expect(useStore.getState().progress.goetheA2?.draft?.testId).toBe('a2-3');
    expect(screen.getByRole('radio', { name: /arbeitet in Villach/ })).toBeTruthy();
  });

  it('writing: AI feedback is offered with the a2 context only when AI is configured', async () => {
    const { requestTranscriptFeedback } = await import('@/lib/labAi');
    ai.status = { configured: true, aiConfigured: true, authorized: true };
    try {
      render(<MemoryRouter><GoetheA2 profileId="p_default" /></MemoryRouter>);
      fireEvent.click(within(screen.getByRole('group', { name: 'Deneme 1' })).getByRole('button', { name: 'Denemeyi başlat' }));
      fireEvent.click(screen.getByRole('tab', { name: 'Schreiben' }));
      expect(screen.queryByRole('button', { name: /AI geri bildirim al/ })).toBeNull(); // empty text → nothing to check
      fireEvent.change(screen.getAllByPlaceholderText('Metnini buraya yaz…')[1], { target: { value: 'Sehr geehrte Frau Huber, ich bin leider krank.' } });
      fireEvent.click(await screen.findByRole('button', { name: /AI geri bildirim al/ }));
      expect(requestTranscriptFeedback).toHaveBeenCalledWith('Sehr geehrte Frau Huber, ich bin leider krank.', expect.objectContaining({ context: 'a2', title: expect.stringMatching(/^Schreiben Teil 2 \(Sie\)/) }));
      expect(screen.getByText(/puanını değiştirmez/)).toBeTruthy();
    } finally {
      ai.status = null;
    }
  });

  it('speaking: one part records at a time, stop returns to idle (no mic → measure only, nothing saved)', async () => {
    render(<MemoryRouter><GoetheA2 profileId="p_default" /></MemoryRouter>);
    fireEvent.click(within(screen.getByRole('group', { name: 'Deneme 1' })).getByRole('button', { name: 'Denemeyi başlat' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Sprechen' }));
    const recordButtons = () => screen.getAllByRole('button', { name: /Sesimi kaydet|Kaydı bitir|Mikrofon hazırlanıyor/ });
    expect(recordButtons()).toHaveLength(3);
    fireEvent.click(recordButtons()[1]);
    expect(await screen.findByRole('status')).toHaveTextContent('Kayıt yapılıyor');
    expect((recordButtons()[0] as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Kaydı bitir' }));
    await screen.findAllByRole('button', { name: 'Sesimi kaydet' });
    expect(screen.queryByRole('status')).toBeNull();
    expect(document.querySelector('audio')).toBeNull();
    expect(useStore.getState().progress.goetheA2?.draft).not.toHaveProperty('clips');
  });

  it('exam mode: only the current section is open, Hören plays are limited, submitting locks Lesen', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    render(<MemoryRouter><GoetheA2 profileId="p_default" /></MemoryRouter>);
    fireEvent.click(within(screen.getByRole('group', { name: 'Deneme 1' })).getByRole('button', { name: 'Süreli sınav başlat' }));
    expect(screen.getByRole('timer').textContent).toMatch(/kalan süre (29:5\d|30:00)/);
    expect((screen.getByRole('tab', { name: 'Hören' }) as HTMLButtonElement).disabled).toBe(true);

    fireEvent.click(screen.getByRole('radio', { name: /hat früher in einem Hotel gearbeitet/ }));
    fireEvent.click(screen.getAllByRole('button', { name: 'Bölümü teslim et' })[0]);
    expect(useStore.getState().progress.goetheA2?.draft?.section).toBe(1);

    // Back on Lesen: read-only.
    fireEvent.click(screen.getByRole('tab', { name: 'Lesen' }));
    expect((screen.getByRole('radio', { name: /hat früher in einem Hotel gearbeitet/ }) as HTMLInputElement).disabled).toBe(true);
    expect(screen.getByText('Bu bölüm teslim edildi; cevaplar artık değiştirilemez.')).toBeTruthy();

    fireEvent.click(screen.getByRole('tab', { name: 'Hören' }));
    const first = () => screen.getAllByRole('button', { name: /Dinle/ })[1]; // Hören Teil 1, item 2 (2 plays)
    expect(screen.queryByRole('button', { name: 'Metni göster' })).toBeNull();
    fireEvent.click(first());
    await screen.findAllByRole('button', { name: /Dinle/ });
    fireEvent.click(first());
    await screen.findAllByRole('button', { name: /Dinle/ });
    expect(Object.values(useStore.getState().progress.goetheA2?.draft?.plays ?? {})).toContain(2);
  });
});

