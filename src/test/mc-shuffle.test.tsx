// P0-01: multiple-choice answer positions. The A2/B1 banks list the correct answer first in
// almost every question, so options must be shown in a stable, seeded random order whose
// answer mapping can never break.
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { COURSE } from '@/content/course';
import { COURSE_A2 } from '@/content/a2';
import { COURSE_B1 } from '@/content/b1';
import type { Course, Exercise, MultipleChoice } from '@/types/content';
import { mcContentKey, mcSeed, randomSeed, shuffleMc } from '@/lib/mcShuffle';
import { ExerciseItemView } from '@/features/exercise/ExerciseItem';
import { ExercisePlayer } from '@/features/exercise/ExercisePlayer';
import { setAzureVoice } from '@/lib/tts';
import { useStore } from '@/store/useStore';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ModuleDetail from '@/pages/ModuleDetail';

vi.mock('@/lib/sync', async (orig) => ({ ...(await orig<typeof import('@/lib/sync')>()), triggerSync: vi.fn() }));
const mistakeWrites = vi.hoisted(() => [] as unknown[]);
vi.mock('@/lib/db', async (orig) => ({
  ...(await orig<typeof import('@/lib/db')>()),
  saveProgress: vi.fn(async () => undefined),
  updateMistakes: vi.fn(async (fn: (s: { items: unknown[] }) => unknown) => void mistakeWrites.push(fn({ items: [] }))),
}));

beforeAll(() => setAzureVoice(false));

function courseMc(course: Course): MultipleChoice[] {
  const out: Exercise[] = [];
  for (const m of course.modules) {
    for (const l of m.lessons) for (const b of l.blocks) if (b.type === 'exercise') out.push(...b.items);
    out.push(...m.test.items);
  }
  return out.filter((e): e is MultipleChoice => e.kind === 'mc');
}

const BANKS = { A1: courseMc(COURSE), A2: courseMc(COURSE_A2), B1: courseMc(COURSE_B1) };
const ALL = Object.values(BANKS).flat();

const mc = (over: Partial<MultipleChoice> = {}): MultipleChoice => ({
  kind: 'mc',
  promptMd: 'Wie heißt du?',
  options: ['Ich heiße Lena.', 'Ich bin müde.', 'Ich wohne hier.', 'Danke, gut.'],
  correctIndex: 0,
  ...over,
});

const choiceButtons = () => screen.getAllByRole('button').filter((b) => b.hasAttribute('aria-pressed'));

describe('shuffleMc (pure)', () => {
  it('returns a permutation and the correct display index for every seed', () => {
    for (let n = 2; n <= 5; n++)
      for (let correct = 0; correct < n; correct++)
        for (let seed = 0; seed < 100; seed++) {
          const { order, correctIndex } = shuffleMc(n, correct, seed);
          expect([...order].sort()).toEqual([...Array(n).keys()]);
          expect(order[correctIndex]).toBe(correct);
        }
  });

  it('is deterministic for a seed and varies between seeds', () => {
    expect(shuffleMc(4, 0, 42)).toEqual(shuffleMc(4, 0, 42));
    const orders = new Set(Array.from({ length: 50 }, (_, s) => shuffleMc(4, 0, s).order.join('')));
    expect(orders.size).toBeGreaterThan(10);
    expect(mcSeed('a', 1)).toBe(mcSeed('a', 1));
    expect(mcSeed('a', 1)).not.toBe(mcSeed('a', 2));
    expect(Number.isInteger(randomSeed())).toBe(true);
  });

  it('does not favour the first position (correct answer first in the source)', () => {
    const firsts = Array.from({ length: 4000 }, (_, s) => shuffleMc(4, 0, mcSeed('x', s)).correctIndex);
    const counts = [0, 1, 2, 3].map((p) => firsts.filter((f) => f === p).length / firsts.length);
    for (const c of counts) expect(c).toBeGreaterThan(0.2);
    for (const c of counts) expect(c).toBeLessThan(0.3);
  });

  it('keeps invalid input safe (identity, no crash)', () => {
    expect(shuffleMc(3, 7, 1)).toEqual({ order: [0, 1, 2], correctIndex: 7 });
    expect(shuffleMc(1, 0, 1)).toEqual({ order: [0], correctIndex: 0 });
  });
});

describe('MC question bank (A1/A2/B1 lessons + module tests)', () => {
  it('measures the source bias the audit found (correct answer first)', () => {
    const firstShare = (items: MultipleChoice[]) => items.filter((i) => i.correctIndex === 0).length / items.length;
    // Recorded so a later content rebalance is visible; the display shuffle below is the fix.
    expect(BANKS.A2.length).toBeGreaterThan(150);
    expect(BANKS.B1.length).toBeGreaterThan(200);
    expect(firstShare(BANKS.A2)).toBeGreaterThan(0.9);
    expect(firstShare(BANKS.B1)).toBeGreaterThan(0.9);
  });

  it('every MC has a valid answer key and distinct options', () => {
    for (const item of ALL) {
      expect(item.options.length, item.promptMd).toBeGreaterThanOrEqual(2);
      expect(Number.isInteger(item.correctIndex), item.promptMd).toBe(true);
      expect(item.correctIndex, item.promptMd).toBeGreaterThanOrEqual(0);
      expect(item.correctIndex, item.promptMd).toBeLessThan(item.options.length);
      expect(new Set(item.options.map((o) => o.trim())).size, item.promptMd).toBe(item.options.length);
    }
  });

  it('100 shuffles per question always map to the real answer', () => {
    for (const item of ALL)
      for (let s = 0; s < 100; s++) {
        const { order, correctIndex } = shuffleMc(item.options.length, item.correctIndex, mcSeed(mcContentKey(item), s));
        expect(item.options[order[correctIndex]]).toBe(item.options[item.correctIndex]);
      }
  });

  it('shown to learners, the correct answer is no longer mostly first', () => {
    for (const [level, items] of Object.entries(BANKS)) {
      // One session seed per run, position = question index (as ExercisePlayer does).
      for (const session of [1, 2, 3]) {
        const shownFirst = items.filter((item, i) => shuffleMc(item.options.length, item.correctIndex, mcSeed(mcContentKey(item), session, i)).correctIndex === 0).length;
        const share = shownFirst / items.length;
        const fair = items.reduce((a, i) => a + 1 / i.options.length, 0) / items.length;
        expect(share, `${level} session ${session}`).toBeLessThan(fair + 0.12);
      }
    }
  });
});

describe('MC rendering', () => {
  it('evaluates by option, not by display position (correct and wrong)', () => {
    for (const seed of [1, 2, 3, 4, 5, 6]) {
      const item = mc();
      const done = vi.fn();
      const { unmount } = render(<ExerciseItemView item={item} onDone={done} shuffleSeed={seed} />);
      fireEvent.click(screen.getByRole('button', { name: 'Ich heiße Lena.' }));
      fireEvent.click(screen.getByRole('button', { name: 'Kontrol et' }));
      expect(screen.getByText('Harika, doğru!')).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: 'Devam' }));
      expect(done).toHaveBeenCalledWith(true);
      unmount();

      render(<ExerciseItemView item={item} onDone={() => {}} shuffleSeed={seed} />);
      fireEvent.click(screen.getByRole('button', { name: 'Danke, gut.' }));
      fireEvent.click(screen.getByRole('button', { name: 'Kontrol et' }));
      expect(screen.getByText('Ich heiße Lena.', { selector: 'strong' })).toBeInTheDocument();
      cleanupAll();
    }
  });

  it('shows a seeded order that is stable across re-renders and differs between seeds', () => {
    const item = mc();
    const orderFor = (seed: number) => {
      const { unmount, rerender } = render(<ExerciseItemView item={item} onDone={() => {}} shuffleSeed={seed} />);
      const first = choiceButtons().map((b) => b.textContent);
      rerender(<ExerciseItemView item={item} onDone={() => {}} shuffleSeed={seed} />);
      expect(choiceButtons().map((b) => b.textContent)).toEqual(first);
      unmount();
      return first.join('|');
    };
    expect(orderFor(7)).toBe(orderFor(7));
    const seen = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(orderFor));
    expect(seen.size).toBeGreaterThan(1);
  });

  it('is a labelled group of native buttons (keyboard + screen reader)', () => {
    render(<ExerciseItemView item={mc()} onDone={() => {}} shuffleSeed={3} />);
    const group = screen.getByRole('group', { name: 'Wie heißt du?' });
    const buttons = choiceButtons();
    expect(buttons).toHaveLength(4);
    for (const b of buttons) {
      expect(group).toContainElement(b);
      expect(b.tagName).toBe('BUTTON');
      expect(b).toHaveAttribute('type', 'button');
      expect(b).toHaveAttribute('aria-pressed', 'false');
    }
    buttons[2].focus();
    expect(document.activeElement).toBe(buttons[2]);
    fireEvent.click(buttons[2]);
    expect(buttons[2]).toHaveAttribute('aria-pressed', 'true');
  });

  it('without a seed (exam, Hata Defteri) still shuffles per mount and answers correctly', () => {
    const shown = new Set<string>();
    for (let i = 0; i < 12; i++) {
      const done = vi.fn();
      render(<ExerciseItemView item={mc()} onDone={done} />);
      shown.add(choiceButtons()[0].textContent ?? '');
      fireEvent.click(screen.getByRole('button', { name: 'Ich heiße Lena.' }));
      fireEvent.click(screen.getByRole('button', { name: 'Kontrol et' }));
      fireEvent.click(screen.getByRole('button', { name: 'Devam' }));
      expect(done).toHaveBeenCalledWith(true);
      cleanupAll();
    }
    expect(shown.size).toBeGreaterThan(1);
  });

  it('records the original (unshuffled) item in Hata Defteri', async () => {
    const { MistakeSourceProvider } = await import('@/features/mistakes/mistakeSource');
    const item = mc();
    render(
      <MistakeSourceProvider value={{ source: 'quiz', ref: 'm01' }}>
        <ExerciseItemView item={item} onDone={() => {}} shuffleSeed={9} />
      </MistakeSourceProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Ich bin müde.' }));
    fireEvent.click(screen.getByRole('button', { name: 'Kontrol et' }));
    await act(async () => undefined);
    const store = mistakeWrites.at(-1) as { items: { item: MultipleChoice }[] };
    expect(store.items[0].item).toEqual(item);
  });
});

describe('ExercisePlayer (lessons + module tests)', () => {
  const items = BANKS.B1.slice(0, 8);

  const shownOrders = () => choiceButtons().map((b) => b.textContent).join('|');

  it('B1 module test: first shown option is not always the answer', () => {
    let firstCorrect = 0;
    for (const item of items) {
      render(<ExercisePlayer items={[item]} onComplete={() => {}} initialResume={{ pos: 0, correctFirstTry: [], answeredFirst: [], retryOrigIndexes: [], seed: 11 }} />);
      if (choiceButtons()[0].textContent === item.options[item.correctIndex]) firstCorrect++;
      cleanupAll();
    }
    expect(firstCorrect).toBeLessThan(items.length);
  });

  it('saves the session seed and shows the same order after reload (resume)', async () => {
    const saves: unknown[] = [];
    const { unmount } = render(<ExercisePlayer items={items} onComplete={() => {}} onResumeChange={(v) => saves.push(v)} />);
    const answer = items[0].options[items[0].correctIndex];
    fireEvent.click(screen.getByRole('button', { name: answer }));
    fireEvent.click(screen.getByRole('button', { name: 'Kontrol et' }));
    fireEvent.click(screen.getByRole('button', { name: 'Devam' }));
    await screen.findByText('Soru 2 / 8');
    await waitFor(() => expect(screen.queryByRole('button', { name: answer })).toBeNull());
    const before = shownOrders();
    unmount();
    const saved = saves.at(-1) as { seed?: number; pos: number };
    expect(saved.pos).toBe(1);
    expect(Number.isInteger(saved.seed)).toBe(true);
    render(<ExercisePlayer items={items} onComplete={() => {}} initialResume={saved as never} />);
    expect(shownOrders()).toBe(before);
  });

  it('first-try scoring still counts correct answers whatever the order', async () => {
    const done = vi.fn();
    const two = items.slice(0, 2);
    render(<ExercisePlayer items={two} onComplete={done} />);
    for (const item of two) {
      fireEvent.click(await screen.findByRole('button', { name: item.options[item.correctIndex] }));
      fireEvent.click(screen.getByRole('button', { name: 'Kontrol et' }));
      fireEvent.click(screen.getByRole('button', { name: 'Devam' }));
    }
    expect(done).toHaveBeenCalledWith(100);
  });
});

describe('quiz score history', () => {
  it('keeps the old best score and starts a separate shuffled-assessment score', () => {
    useStore.setState((s) => ({ progress: { ...s.progress, quizScores: { 'old-quiz': 90 }, assessedQuizScores: undefined } }));
    useStore.getState().recordQuiz('old-quiz', 40);
    const p = useStore.getState().progress;
    expect(p.quizScores['old-quiz']).toBe(90);
    expect(p.assessedQuizScores?.['old-quiz']).toBe(40);
    useStore.getState().recordQuiz('old-quiz', 70);
    expect(useStore.getState().progress.assessedQuizScores?.['old-quiz']).toBe(70);
    useStore.getState().recordQuiz('old-quiz', 50);
    expect(useStore.getState().progress.assessedQuizScores?.['old-quiz']).toBe(70);
  });

  it('module page keeps the old best score and labels it as the old test format', () => {
    const m = COURSE_A2.modules[0];
    useStore.setState((s) => ({ progress: { ...s.progress, quizScores: { [m.test.id]: 95 }, assessedQuizScores: undefined } }));
    const view = () =>
      render(
        <MemoryRouter initialEntries={[`/module/${m.id}`]}>
          <Routes>
            <Route path="/module/:id" element={<ModuleDetail />} />
          </Routes>
        </MemoryRouter>,
      );
    view();
    expect(screen.getAllByText(/95/).length).toBeGreaterThan(0);
    expect(screen.getByText(/seçeneklerin karıştırılmadığı eski teste ait/)).toBeInTheDocument();
    cleanup();
    useStore.setState((s) => ({ progress: { ...s.progress, assessedQuizScores: { [m.test.id]: 60 } } }));
    view();
    expect(screen.queryByText(/seçeneklerin karıştırılmadığı eski teste ait/)).toBeNull();
  });
});

function cleanupAll() {
  cleanup();
}
