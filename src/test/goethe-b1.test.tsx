import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { existsSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GOETHE_B1_TESTS, b1Questions, B1_MODULES } from '@/content/goetheB1';
import {
  B1_TIMES,
  B1_PREP_MS,
  advanceB1,
  b1Passed,
  b1PlaysLeft,
  canEditB1,
  createB1,
  finishB1,
  gradeB1,
  normalizeB1Progress,
  safeB1Draft,
} from '@/lib/goetheB1';
import { GOETHE_B1_COPY } from '@/features/goethe/copyB1';
import { defaultProgress, defaultSettings } from '@/types/progress';
import { setLang } from '@/i18n';
import { guestCanOpen } from '@/lib/guestAccess';
import { LANDING_STATS } from '@/features/landing/stats';
import { GOETHE_TESTS } from '@/content/goetheTests';
import { GOETHE_A2_TESTS } from '@/content/goetheA2';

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
vi.mock('@/lib/sync', () => ({
  triggerSync: vi.fn(),
  reconcileOnStartup: vi.fn(),
}));
vi.mock('@/features/music/MusicPlayer', () => ({
  useMusicPlayer: () => ({ controls: { pause: vi.fn() } }),
}));
vi.mock('@/lib/tts', () => ({ stopSpeaking: vi.fn() }));
vi.mock('@/features/goethe/audio', () => ({
  playGoethe: vi.fn(async (_text, _azure, _signal, onStart) => {
    onStart?.();
  }),
}));
vi.mock('@/features/mistakes/mistakeSource', () => ({
  recordMistake: vi.fn(),
}));
import { useStore } from '@/store/useStore';
import GoetheB1, { B1Photo } from '@/features/goethe/GoetheB1';
import { recordMistake } from '@/features/mistakes/mistakeSource';
import { playGoethe } from '@/features/goethe/audio';

afterEach(cleanup);
describe('original adult B1 format', () => {
  it('numbers the exams in order, counts them on the landing page, with no guest access', () => {
    expect(GOETHE_B1_TESTS.map((t) => t.number)).toEqual(
      Array.from({ length: GOETHE_B1_TESTS.length }, (_, i) => i + 1),
    );
    expect(LANDING_STATS.exams).toBe(
      GOETHE_TESTS.length + GOETHE_A2_TESTS.length + GOETHE_B1_TESTS.length,
    );
    expect(guestCanOpen('/exam', '?mode=goethe-b1')).toBe(false);
    const ids = GOETHE_B1_TESTS.flatMap((t) => b1Questions(t).map((q) => q.id));
    expect(new Set(ids).size).toBe(60 * GOETHE_B1_TESTS.length);
  });
  it.each(GOETHE_B1_TESTS)(
    'exam $number: exact task counts, one no-match, two topics, real photo and original scripts',
    (t) => {
      expect(
        t.parts
          .filter((p) => p.module === 'reading')
          .map((p) => p.blocks.flatMap((b) => b.questions).length),
      ).toEqual([6, 6, 7, 7, 4]);
      expect(
        t.parts
          .filter((p) => p.module === 'hearing')
          .map((p) => p.blocks.flatMap((b) => b.questions).length),
      ).toEqual([10, 5, 7, 8]);
      for (const module of ['reading', 'hearing'] as const)
        expect(b1Questions(t, module).map((q) => q.number)).toEqual(
          Array.from({ length: 30 }, (_, i) => i + 1),
        );
      for (const q of b1Questions(t)) {
        expect(q.options[q.answer], q.id).toBeTruthy();
        expect(new Set(q.options).size, q.id).toBe(q.options.length);
        expect(q.explanation.length).toBeGreaterThan(4);
      }
      const matches = t.parts[2].blocks[0].questions;
      expect(matches.filter((q) => q.answer === 10)).toHaveLength(1);
      expect(
        new Set(matches.filter((q) => q.answer !== 10).map((q) => q.answer))
          .size,
      ).toBe(6);
      expect(t.parts[2].blocks[0].text!.split('\n\n')).toHaveLength(10);
      const hearing = t.parts.filter((p) => p.module === 'hearing');
      expect(hearing.map((p) => p.blocks.length)).toEqual([5, 1, 1, 1]);
      expect(hearing.flatMap((p) => p.blocks.map((b) => b.plays))).toEqual([
        2, 2, 2, 2, 2, 1, 1, 2,
      ]);
      expect(t.writing.map((w) => w.words)).toEqual([80, 80, 40]);
      expect(t.writing.map((w) => w.points.length)).toEqual([3, 3, 2]);
      expect(t.speaking.topics).toHaveLength(2);
      expect(t.parts[0].blocks[0].photo?.cell).toBe(t.number - 1);
      expect(existsSync('public/images/goethe-b1/scenarios.webp')).toBe(true);
    },
  );
  it('all blog/article documents and all listening clips differ across the bank', () => {
    for (const part of [1, 2, 3, 4, 5]) {
      const docs = GOETHE_B1_TESTS.flatMap((t) =>
        t.parts
          .filter((p) => p.module === 'reading' && p.part === part)
          .flatMap((p) => p.blocks.map((b) => b.text)),
      );
      expect(new Set(docs).size).toBe(docs.length);
    }
    const clips = GOETHE_B1_TESTS.flatMap((t) =>
      t.parts
        .filter((p) => p.module === 'hearing')
        .flatMap((p) => p.blocks.map((b) => b.audio)),
    );
    expect(clips).toHaveLength(8 * GOETHE_B1_TESTS.length);
    expect(new Set(clips).size).toBe(clips.length);
    const keys = Object.keys(GOETHE_B1_COPY.tr).sort();
    for (const c of Object.values(GOETHE_B1_COPY)) {
      expect(Object.keys(c).sort()).toEqual(keys);
      expect(c.slides).toHaveLength(5);
      expect(c.bands).toHaveLength(5);
    }
  });
});
describe('B1 independent module scoring, clocks and validation', () => {
  it('18/30 = 60 passes, 17/30 = 57 fails; a strong module cannot compensate', () => {
    const a = createB1('b1-1');
    const t = GOETHE_B1_TESTS[0];
    b1Questions(t, 'reading').forEach((q) => (a.answers[q.id] = q.answer));
    b1Questions(t, 'hearing')
      .slice(0, 17)
      .forEach((q) => (a.answers[q.id] = q.answer));
    const scores = gradeB1(a);
    expect(scores.reading).toBe(100);
    expect(scores.hearing).toBe(57);
    expect(b1Passed(scores.hearing)).toBe(false);
    expect(scores.writing).toBeNull();
    expect(scores.speaking).toBeNull();
    const eighteenth = b1Questions(t, 'hearing')[17];
    a.answers[eighteenth.id] = eighteenth.answer;
    expect(gradeB1(a).hearing).toBe(60);
    expect(b1Passed(60)).toBe(true);
  });
  it('full subjective weights total 100; empty writing and missing fulfilment score zero', () => {
    const a = createB1('b1-1');
    a.writing = ['Text eins', 'Text zwei', 'Text drei'];
    a.writingRatings = a.writingRatings.map((r) => r.map(() => 1));
    a.speakingRatings.fill(1);
    expect(gradeB1(a)).toMatchObject({ writing: 100, speaking: 100 });
    a.writing[0] = '';
    expect(gradeB1(a).writing).toBe(60);
    a.writingRatings[1][0] = 0;
    expect(gradeB1(a).writing).toBe(20);
    a.speakingRatings[0] = null;
    expect(gradeB1(a).speaking).toBeNull();
  });
  it('times modules separately; reload expires and locks answers; speaking includes preparation', () => {
    expect(Object.values(B1_TIMES)).toEqual([
      65 * 60_000,
      40 * 60_000,
      60 * 60_000,
      15 * 60_000,
    ]);
    for (const m of B1_MODULES) {
      const a = createB1('b1-1', m, 100);
      expect(canEditB1(a, m, 101)).toBe(true);
      expect(advanceB1(a, a.endsAt!).submitted).toBe(true);
      expect(canEditB1(a, m, a.endsAt!)).toBe(false);
      expect(
        canEditB1(
          a,
          B1_MODULES.find((x) => x !== m)!,
          101,
        ),
      ).toBe(false);
    }
    const s = createB1('b1-1', 'speaking', 0);
    expect(s.prepEndsAt).toBe(B1_PREP_MS);
    expect(s.endsAt).toBe(30 * 60_000);
  });
  it('shares the two plays between both questions attached to a clip', () => {
    const a = createB1('b1-1', 'hearing', Date.now());
    const clip = GOETHE_B1_TESTS[0].parts[5].blocks[0];
    expect(clip.questions).toHaveLength(2);
    a.plays[clip.id] = 2;
    expect(b1PlaysLeft(a, clip.id, 2)).toBe(0);
    expect(b1PlaysLeft(createB1('b1-1'), clip.id, 2)).toBe(Infinity);
  });
  it('validates old/malformed drafts and round-trips JSON with 20 history entries max', () => {
    const a = createB1('b1-2');
    expect(safeB1Draft(JSON.parse(JSON.stringify(a)))?.testId).toBe('b1-2');
    for (const patch of [
      { testId: 'a2-1' },
      { answers: { 'bad-id': 0 } },
      { plays: { 'fake-clip': 2 } },
      { plays: { [GOETHE_B1_TESTS[1].parts[5].blocks[0].id]: -1 } },
      { topic: 3 },
      { writing: ['x'] },
      { writingRatings: [[1]] },
      { mode: 'exam', module: 'all' },
      { speakingRatings: [1, 1, 1, 999] },
    ])
      expect(safeB1Draft({ ...a, ...patch })).toBeUndefined();
    const history = Array.from({ length: 30 }, (_, i) => ({
      id: `id-${i}`,
      testId: 'b1-2',
      module: 'all' as const,
      at: i,
      scores: { reading: 100 },
    }));
    expect(normalizeB1Progress({ draft: a, history }).history).toHaveLength(20);
    expect(finishB1({ draft: a, history }, a, 50).draft).toBeUndefined();
    expect(finishB1({ history }, a, 50).history[0].at).toBe(50);
  });
});
describe('B1 practice and module UI', () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    vi.mocked(playGoethe).mockImplementation(
      async (_text, _azure, _signal, onStart) => {
        onStart?.();
      },
    );
    await setLang('tr');
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    useStore.setState({
      progress: structuredClone(defaultProgress),
      settings: {
        ...defaultSettings,
        activeProfileId: 'p_default',
        useAzureVoice: false,
      },
      hydrated: true,
      celebrations: [],
    });
  });
  const open = (n = 1) => {
    render(
      <MemoryRouter>
        <GoetheB1 profileId="p_default" />
      </MemoryRouter>,
    );
    return within(screen.getByRole('group', { name: `Deneme ${n}` }));
  };
  it('opens exam 2, saves an answer, resumes it, submits and stores history plus mistakes', () => {
    fireEvent.click(
      open(2).getByRole('button', { name: 'Süresiz pratik başlat' }),
    );
    expect(useStore.getState().progress.goetheB1?.draft?.testId).toBe('b1-2');
    const q = b1Questions(GOETHE_B1_TESTS[1], 'reading')[0],
      wrong = 1 - q.answer;
    const group = () =>
      within(screen.getByRole('group', { name: `1. ${q.prompt}` }));
    fireEvent.click(group().getAllByRole('radio')[wrong]);
    expect(screen.getByRole('img')).toHaveAttribute(
      'alt',
      GOETHE_B1_TESTS[1].parts[0].blocks[0].photo!.alt,
    );
    cleanup();
    render(
      <MemoryRouter>
        <GoetheB1 profileId="p_default" />
      </MemoryRouter>,
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Kaldığın yerden devam et/ }),
    );
    expect(group().getAllByRole('radio')[wrong]).toBeChecked();
    fireEvent.click(screen.getByRole('button', { name: 'Modülü teslim et' }));
    expect(group().getAllByRole('radio')[wrong]).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Sonucu kaydet' }));
    expect(useStore.getState().progress.goetheB1?.draft).toBeUndefined();
    expect(useStore.getState().progress.goetheB1?.history).toHaveLength(1);
    expect(recordMistake).toHaveBeenCalledTimes(1);
  });
  it('saves the part question with a wrong Leserbrief answer, so the mistake can be answered later', () => {
    fireEvent.click(
      open().getByRole('button', { name: 'Süresiz pratik başlat' }),
    );
    const part = GOETHE_B1_TESTS[0].parts.find((p) => p.module === 'reading' && p.part === 4)!;
    const q = part.blocks[0].questions[0];
    const group = within(screen.getByRole('group', { name: `${q.number}. ${q.prompt}` }));
    fireEvent.click(group.getAllByRole('radio')[1 - q.answer]);
    fireEvent.click(screen.getByRole('button', { name: 'Modülü teslim et' }));
    fireEvent.click(screen.getByRole('button', { name: 'Sonucu kaydet' }));
    const saved = vi.mocked(recordMistake).mock.calls.at(-1)![0];
    expect(saved.item.kind === 'mc' && saved.item.promptMd).toContain(part.instruction);
  });
  it('resumes the last practice module as well as its draft answers', () => {
    fireEvent.click(
      open().getByRole('button', { name: 'Süresiz pratik başlat' }),
    );
    fireEvent.click(screen.getByRole('tab', { name: 'Schreiben · Yazma' }));
    fireEvent.change(screen.getAllByRole('textbox')[0], {
      target: { value: 'Mein gespeicherter Text' },
    });
    cleanup();
    render(
      <MemoryRouter>
        <GoetheB1 profileId="p_default" />
      </MemoryRouter>,
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Kaldığın yerden devam et/ }),
    );
    expect(
      screen.getByRole('tab', { name: 'Schreiben · Yazma' }),
    ).toHaveAttribute('aria-selected', 'true');
    expect(screen.getAllByRole('textbox')[0]).toHaveValue(
      'Mein gespeicherter Text',
    );
  });
  it('timed listening hides transcripts and shares clip play allowance; unrelated modules are disabled', async () => {
    fireEvent.click(open().getByRole('button', { name: 'Hören · Dinleme' }));
    expect(screen.getByRole('timer')).toHaveTextContent(/40:00|39:5/);
    expect(screen.getByRole('tab', { name: 'Lesen · Okuma' })).toBeDisabled();
    expect(screen.queryByRole('button', { name: 'Metni göster' })).toBeNull();
    const play = () => screen.getAllByRole('button', { name: /Dinle/ })[0];
    await act(async () => {
      fireEvent.click(play());
    });
    await act(async () => {
      fireEvent.click(play());
    });
    expect(play()).toBeDisabled();
    expect(playGoethe).toHaveBeenCalledTimes(2);
    expect(
      useStore.getState().progress.goetheB1?.draft?.plays['b1-1-clip-0'],
    ).toBe(2);
  });
  it('keeps both clip counters when independent audio starts are batched', async () => {
    const pending: { start: () => void; finish: () => void }[] = [];
    vi.mocked(playGoethe).mockImplementation(
      (_text, _azure, _signal, onStart) =>
        new Promise<void>((resolve) => {
          pending.push({ start: () => onStart?.(), finish: resolve });
        }),
    );
    fireEvent.click(open().getByRole('button', { name: 'Hören · Dinleme' }));
    const buttons = screen.getAllByRole('button', { name: /Dinle/ });
    await act(async () => {
      fireEvent.click(buttons[0]);
      fireEvent.click(buttons[1]);
    });
    expect(pending).toHaveLength(2);
    await act(async () => {
      pending[0].start();
      pending[1].start();
      pending.forEach((p) => p.finish());
    });
    expect(useStore.getState().progress.goetheB1?.draft?.plays).toMatchObject({
      'b1-1-clip-0': 1,
      'b1-1-clip-1': 1,
    });
  });

  it('failed audio does not consume a timed play and offers a retry', async () => {
    vi.mocked(playGoethe).mockRejectedValueOnce(new Error('Audio unavailable'));
    fireEvent.click(open().getByRole('button', { name: 'Hören · Dinleme' }));
    await act(async () => {
      fireEvent.click(screen.getAllByRole('button', { name: /Dinle/ })[0]);
    });
    expect(screen.getByRole('alert')).toHaveTextContent('Ses oynatılamadı');
    expect(
      useStore.getState().progress.goetheB1?.draft?.plays['b1-1-clip-0'],
    ).toBeUndefined();
    expect(
      screen.getAllByRole('button', { name: /Dinle/ })[0],
    ).not.toBeDisabled();
  });

  it('writing remains locked on submission; ratings produce a separate estimated score', () => {
    fireEvent.click(open().getByRole('button', { name: 'Schreiben · Yazma' }));
    const fields = screen.getAllByRole('textbox');
    fields.forEach((f, i) =>
      fireEvent.change(f, { target: { value: `Eigener Text ${i}` } }),
    );
    expect(
      screen.queryByRole('button', { name: 'Örnek yanıtı göster' }),
    ).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Modülü teslim et' }));
    expect(
      screen.getByRole('button', { name: 'Sonucu kaydet' }),
    ).toBeDisabled();
    screen
      .getAllByRole('combobox')
      .forEach((el) => fireEvent.change(el, { target: { value: '1' } }));
    expect(
      screen
        .getAllByRole('textbox')
        .every((el) => (el as HTMLTextAreaElement).disabled),
    ).toBe(true);
    expect(
      screen.getByRole('button', { name: 'Sonucu kaydet' }),
    ).not.toBeDisabled();
    expect(
      useStore.getState().progress.goetheB1?.draft &&
        gradeB1(useStore.getState().progress.goetheB1!.draft!).writing,
    ).toBe(100);
  });
  it('offers two presentation topics and five slide cards during preparation, without recording yet', () => {
    fireEvent.click(open().getByRole('button', { name: 'Sprechen · Konuşma' }));
    expect(screen.getByRole('timer')).toHaveTextContent('Konuşma hazırlığı');
    expect(
      within(
        screen.getByRole('combobox', { name: 'Sunum konusu' }),
      ).getAllByRole('option'),
    ).toHaveLength(2);
    expect(screen.queryByRole('button', { name: 'Sesimi kaydet' })).toBeNull();
    GOETHE_B1_COPY.tr.slides.forEach((s) =>
      expect(screen.getByText(s, { exact: false })).toBeTruthy(),
    );
  });
  it('refuses stale writes after a profile switch and keeps all existing progress data', () => {
    const a = createB1('b1-1');
    useStore
      .getState()
      .saveGoetheB1('other-profile', { draft: a, history: [] });
    expect(useStore.getState().progress.goetheB1).toBeUndefined();
    useStore.getState().saveGoetheB1('p_default', { draft: a, history: [] });
    expect(useStore.getState().progress.completedLessons).toEqual({});
    expect(useStore.getState().progress.goetheB1?.draft?.testId).toBe('b1-1');
  });
  it('uses the last atlas cell without image edits and keeps a text fallback', () => {
    render(<B1Photo cell={19} alt="Wandern" />);
    const img = screen.getByRole('img');
    expect(img).toHaveStyle({ transform: 'translate(-75%, -80%)' });
    fireEvent.error(img);
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByText('Wandern')).toBeTruthy();
  });
});
