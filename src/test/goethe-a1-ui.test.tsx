import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defaultProgress, defaultSettings } from '@/types/progress';
import { FORM, HEARING, LETTER, READING } from '@/content/goetheA1';
import { GOETHE_TESTS } from '@/content/goetheTests';
import {
  createGoetheAttempt,
  LISTEN_MS,
  ORAL_MS,
  WRITTEN_MS,
} from '@/lib/goetheA1';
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
  waitAudio: vi.fn(async () => {}),
}));
vi.mock('@/features/speaking/useTimedRecording', () => ({
  useTimedRecording: () => ({
    status: 'idle',
    micError: false,
    start: vi.fn(),
    stop: vi.fn(),
    release: vi.fn(),
  }),
}));
import { useStore } from '@/store/useStore';
import { saveProgress } from '@/lib/db';
import { playGoethe } from '@/features/goethe/audio';
import GoetheA1 from '@/features/goethe/GoetheA1';

const draw = () =>
  render(
    <MemoryRouter>
      <GoetheA1 profileId="p_default" />
    </MemoryRouter>,
  );
const click = (name: string) =>
  fireEvent.click(screen.getByRole('button', { name }));
const practice = () => {
  draw();
  fireEvent.click(screen.getByRole('radio', { name: 'Süresiz alıştırma' }));
  click('Alıştırmaya başla');
};
beforeEach(async () => {
  vi.clearAllMocks();
  localStorage.clear();
  // jsdom has no native dialog methods; exercise the actual browser flow below separately.
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open');
  };
  await setLang('tr');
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
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('Goethe preparation user flow', () => {
  it.each(GOETHE_TESTS.slice(2))(
    'lets model $number practice jump between all sections and questions before any submission',
    async (test) => {
      const attempt = createGoetheAttempt(
        'practice',
        Date.now() - 30 * 24 * 60 * 60 * 1000,
        test.id,
      );
      useStore.setState({
        progress: {
          ...defaultProgress,
          goetheA1: { draft: attempt, history: [] },
        },
      });
      draw();
      click('Kaldığın yerden devam et');
      expect(screen.queryByRole('timer')).not.toBeInTheDocument();
      expect(screen.getByText('Süre sınırı yok')).toBeInTheDocument();
      expect(
        screen
          .getByRole('combobox', { name: 'Soruyu seç' })
          .querySelectorAll('option'),
      ).toHaveLength(15);
      fireEvent.change(screen.getByRole('combobox', { name: 'Soruyu seç' }), {
        target: { value: '14' },
      });
      const hearing = test.hearing[14];
      fireEvent.click(
        screen.getByRole('radio', {
          name: `Soru 15: ${hearing.options[hearing.answer]}`,
        }),
      );
      click('Lesen · Okuma');
      fireEvent.change(screen.getByRole('combobox', { name: 'Soruyu seç' }), {
        target: { value: '5' },
      });
      expect(
        screen
          .getAllByRole('img')
          .some(
            (img) =>
              img.getAttribute('src') ===
              `/images/goethe-a1/${test.reading[5].image}`,
          ),
      ).toBe(true);
      const reading = test.reading[5];
      fireEvent.click(
        screen.getByRole('radio', {
          name: `Soru 6: ${reading.options[reading.answer]}`,
        }),
      );
      click('Sprechen · Konuşma');
      await act(async () => click('5'));
      expect(
        screen.getByRole('img', { name: test.speaking[4].cardLabel }),
      ).toBeInTheDocument();
      fireEvent.click(
        screen.getByRole('checkbox', { name: 'Bu görevi sesli tamamladım' }),
      );
      click('Schreiben · Yazma');
      fireEvent.change(
        screen.getByLabelText(`1. ${test.form.fields[0].label}`),
        { target: { value: test.form.fields[0].answers[0] } },
      );
      fireEvent.change(screen.getByLabelText('Yazdığın metin'), {
        target: { value: 'Guten Tag, ich möchte kommen.' },
      });
      click('Hören · Dinleme');
      expect(
        screen.getByRole('radio', {
          name: `Soru 15: ${hearing.options[hearing.answer]}`,
        }),
      ).toBeChecked();
      click('Lesen · Okuma');
      expect(
        screen.getByRole('radio', {
          name: `Soru 6: ${reading.options[reading.answer]}`,
        }),
      ).toBeChecked();
      click('Sprechen · Konuşma');
      await act(async () => click('5'));
      expect(
        screen.getByRole('checkbox', { name: 'Bu görevi sesli tamamladım' }),
      ).toBeChecked();
      const saved = useStore.getState().progress.goetheA1?.draft;
      expect(saved?.stage).toBe('written');
      expect(saved?.testId).toBe(test.id);
      expect(saved?.form[0]).toBe(test.form.fields[0].answers[0]);
      expect(saved?.letter).toBe('Guten Tag, ich möchte kommen.');
      expect(saved?.spoken[4]).toBe(true);
      click('Alıştırmayı bitir ve değerlendir');
      click('Vazgeç');
      expect(useStore.getState().progress.goetheA1?.draft?.stage).toBe(
        'written',
      );
    },
  );
  it('requires the sound check for the timed test and leaves untimed practice available', async () => {
    draw();
    expect(screen.getByRole('button', { name: 'Sınava başla' })).toBeDisabled();
    click('Sesi kontrol et');
    await waitFor(() =>
      expect(
        screen.getByRole('checkbox', { name: 'Sesi duydum' }),
      ).toBeInTheDocument(),
    );
    fireEvent.click(screen.getByRole('checkbox', { name: 'Sesi duydum' }));
    expect(screen.getByRole('button', { name: 'Sınava başla' })).toBeEnabled();
  });
  it('allows changing answers without revealing solutions or transcripts before submission', () => {
    practice();
    expect(screen.queryByText(HEARING[0].audio!)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: 'Soru 1: 39 Euro' }));
    fireEvent.click(screen.getByRole('radio', { name: 'Soru 1: 49 Euro' }));
    expect(
      screen.getByRole('radio', { name: 'Soru 1: 39 Euro' }),
    ).not.toBeChecked();
    expect(
      screen.getByRole('radio', { name: 'Soru 1: 49 Euro' }),
    ).toBeChecked();
    expect(screen.queryByText(HEARING[0].explanation)).not.toBeInTheDocument();
    expect(useStore.getState().progress.goetheA1?.draft?.answers.h1).toBe(1);
    click('Cevap kâğıdı');
    expect(
      screen.getByRole('button', { name: 'Hören · Dinleme 1 · Cevaplandı' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Hören · Dinleme 2 · Boş' }),
    ).toBeInTheDocument();
  });
  it('shows paired adverts as actual images, with German text alternatives', () => {
    practice();
    click('Lesen · Okuma');
    click('Cevap kâğıdı');
    click('Lesen · Okuma 6 · Boş');
    const img = screen
      .getAllByRole('img')
      .find((img) => img.getAttribute('src')?.includes('lesen-06'))!;
    expect(img).toHaveAttribute('src', '/images/goethe-a1/lesen-06-kurse.webp');
    expect(img.getAttribute('alt')).toContain('18–20 Uhr');
    expect(
      screen.getByRole('button', { name: 'İlanı büyüt' }),
    ).toBeInTheDocument();
  });
  it('saves form and text, then locks written answers after confirmed submission', () => {
    practice();
    click('Schreiben · Yazma');
    fireEvent.change(screen.getByLabelText('1. Geburtsdatum'), {
      target: { value: '12.03.1994' },
    });
    fireEvent.change(screen.getByLabelText('Yazdığın metin'), {
      target: { value: 'Guten Tag, ich möchte im November kommen.' },
    });
    expect(useStore.getState().progress.goetheA1?.draft?.form[0]).toBe(
      '12.03.1994',
    );
    expect(
      screen.getByText('7 kelime · hedef yaklaşık 30'),
    ).toBeInTheDocument();
    click('Alıştırmayı bitir ve değerlendir');
    expect(screen.getByText(/Alıştırmayı bitirince/)).toBeInTheDocument();
    click('Teslimi onayla');
    expect(screen.queryByLabelText('Yazdığın metin')).not.toBeInTheDocument();
    expect(useStore.getState().progress.goetheA1?.draft?.stage).toBe(
      'assessment',
    );
    expect(
      screen.getByRole('heading', { name: 'Yazma ve konuşmayı değerlendir' }),
    ).toBeInTheDocument();
  });
  it('expires according to wall-clock time across an inactive tab and preserves the saved answers', async () => {
    vi.useFakeTimers();
    const start = Date.now();
    const a = createGoetheAttempt('exam', start);
    a.answers.h1 = 1;
    useStore.setState({
      progress: { ...defaultProgress, goetheA1: { draft: a, history: [] } },
    });
    draw();
    click('Sesi kontrol et');
    await act(async () => {});
    fireEvent.click(screen.getByRole('checkbox', { name: 'Sesi duydum' }));
    click('Kaldığın yerden devam et');
    expect(
      screen.getByRole('button', { name: 'Lesen · Okuma' }),
    ).toBeDisabled();
    expect(
      screen.queryByRole('button', { name: 'Yazılı bölümü teslim et' }),
    ).not.toBeInTheDocument();
    vi.setSystemTime(start + LISTEN_MS);
    act(() => {
      window.dispatchEvent(new Event('focus'));
    });
    expect(screen.getByRole('button', { name: 'Lesen · Okuma' })).toBeEnabled();
    expect(screen.getByRole('timer')).toHaveTextContent('45:00');
    vi.setSystemTime(start + WRITTEN_MS);
    act(() => {
      window.dispatchEvent(new Event('focus'));
    });
    expect(screen.getByText('Yazılı bölüm teslim edildi')).toBeInTheDocument();
    expect(useStore.getState().progress.goetheA1?.draft?.answers.h1).toBe(1);
    click('15 dakikalık konuşmayı başlat');
    vi.setSystemTime(start + WRITTEN_MS + ORAL_MS);
    act(() => {
      window.dispatchEvent(new Event('focus'));
    });
    expect(
      screen.getByRole('heading', { name: 'Yazma ve konuşmayı değerlendir' }),
    ).toBeInTheDocument();
  });
  it('plays a scheduled example exactly twice and exposes no manual replay during the exam', async () => {
    vi.useFakeTimers();
    draw();
    click('Sesi kontrol et');
    await act(async () => {});
    fireEvent.click(screen.getByRole('checkbox', { name: 'Sesi duydum' }));
    click('Sınava başla');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(10_000);
    });
    expect(useStore.getState().progress.goetheA1?.draft?.plays['h0-1']).toBe(2);
    const plays = vi.mocked(playGoethe).mock.calls.length;
    await act(async () => {
      await vi.advanceTimersByTimeAsync(20_000);
    });
    expect(vi.mocked(playGoethe).mock.calls.length).toBe(plays);
    expect(
      screen.queryByRole('button', { name: /^Dinle ·/ }),
    ).not.toBeInTheDocument();
    // Navigating the answer sheet must not abort the scheduled exam track.
    click('Hören · Dinleme');
    click('Sonraki');
    await act(async () => {
      await vi.advanceTimersByTimeAsync(50_000);
    });
    expect(useStore.getState().progress.goetheA1?.draft?.plays.h1).toBe(2);
  });
  it('computes and stores one result only after all self-assessment criteria are selected', () => {
    const a = {
      ...createGoetheAttempt('practice'),
      stage: 'assessment' as const,
      answers: Object.fromEntries(
        [...HEARING, ...READING].map((q) => [q.id, q.answer]),
      ),
      form: FORM.fields.map((f) => f.answers[0]),
      letter: LETTER.model,
      spoken: Array(5).fill(true),
    };
    useStore.setState({
      progress: { ...defaultProgress, goetheA1: { draft: a, history: [] } },
    });
    draw();
    click('Kaldığın yerden devam et');
    expect(
      screen.getByRole('button', { name: 'Tahmini sonucu hesapla' }),
    ).toBeDisabled();
    for (const radio of screen.getAllByRole('radio', { name: 'Tam' }))
      fireEvent.click(radio);
    click('Tahmini sonucu hesapla');
    expect(
      screen.getByRole('heading', { name: 'Tahmini geçer' }),
    ).toBeInTheDocument();
    expect(useStore.getState().progress.goetheA1?.history).toHaveLength(1);
    expect(useStore.getState().progress.goetheA1?.history[0].total).toBe(100);
    // Self-assessments must not award a curriculum-test badge or quiz XP.
    expect(useStore.getState().progress.quizScores).toEqual({});
    expect(useStore.getState().progress.xp).toBe(0);
    expect(useStore.getState().progress.perfectQuizCount).toBe(0);
    expect(screen.getByText(HEARING[0].audio!)).toBeInTheDocument();
  });
  it('sends wrong Hören/Lesen answers to the mistakes notebook once', async () => {
    const { updateMistakes } = await import('@/lib/db');
    vi.mocked(updateMistakes).mockClear();
    const a = {
      ...createGoetheAttempt('practice'),
      stage: 'assessment' as const,
      answers: {
        ...Object.fromEntries(
          [...HEARING, ...READING].map((q) => [q.id, q.answer]),
        ),
        [HEARING[0].id]: (HEARING[0].answer + 1) % 3,
        [READING[0].id]: 1 - READING[0].answer,
      },
      form: FORM.fields.map((f) => f.answers[0]),
      letter: LETTER.model,
      spoken: Array(5).fill(true),
    };
    useStore.setState({
      progress: { ...defaultProgress, goetheA1: { draft: a, history: [] } },
    });
    draw();
    click('Kaldığın yerden devam et');
    for (const radio of screen.getAllByRole('radio', { name: 'Tam' }))
      fireEvent.click(radio);
    click('Tahmini sonucu hesapla');
    expect(updateMistakes).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('link', { name: /Hata Defteri/ })).toHaveAttribute(
      'href',
      '/mistakes',
    );
  });
  it('guards against a stale callback writing to a different active profile', () => {
    const store = useStore.getState();
    act(() =>
      useStore.setState({
        settings: { ...defaultSettings, activeProfileId: 'p_furkan' },
      }),
    );
    store.saveGoethe('p_default', {
      draft: createGoetheAttempt('exam'),
      history: [],
    });
    expect(useStore.getState().progress.goetheA1).toBeUndefined();
    expect(saveProgress).not.toHaveBeenCalled();
  });
  it.each(['de', 'en'] as const)(
    'uses the existing UI language preference for %s',
    async (lang) => {
      await setLang(lang);
      draw();
      expect(
        screen.getByRole('heading', {
          name:
            lang === 'de' ? 'Goethe A1 Vorbereitung' : 'Goethe A1 preparation',
        }),
      ).toBeInTheDocument();
    },
  );
});
