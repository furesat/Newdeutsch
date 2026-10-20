// Evidence is recorded where learners answer: lessons, module tests, exam, smart practice,
// Hata Defteri. Retries and hints are marked; nothing is recorded without a source.
import { cleanup, fireEvent, render, screen, act, waitFor } from '@testing-library/react';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { EvidenceStore } from '@/lib/evidence';
import { emptyEvidenceStore } from '@/lib/evidence';
import { ExerciseItemView } from '@/features/exercise/ExerciseItem';
import { ExercisePlayer } from '@/features/exercise/ExercisePlayer';
import { EvidenceSourceProvider } from '@/features/exercise/evidenceSource';
import { setAzureVoice } from '@/lib/tts';
import type { Exercise } from '@/types/content';

const box = vi.hoisted(() => ({ store: null as unknown as EvidenceStore }));
vi.mock('@/lib/sync', async (orig) => ({ ...(await orig<typeof import('@/lib/sync')>()), triggerSync: vi.fn() }));
vi.mock('@/lib/db', async (orig) => ({
  ...(await orig<typeof import('@/lib/db')>()),
  saveProgress: vi.fn(async () => undefined),
  updateMistakes: vi.fn(async () => undefined),
  updateEvidence: vi.fn(async (fn: (s: EvidenceStore) => EvidenceStore) => {
    box.store = fn(box.store);
    return box.store;
  }),
}));

beforeAll(() => setAzureVoice(false));
beforeEach(() => {
  box.store = emptyEvidenceStore();
  cleanup();
});

const mc: Exercise = { kind: 'mc', promptMd: 'Wo wohnst du?', options: ['In Wien.', 'Ich bin 20.'], correctIndex: 0 };
const fill: Exercise = { kind: 'fill', promptMd: 'Ich ___ Lena.', blanks: [{ answer: 'heiße' }], hint: 'heißen' };

const answerMc = async (text: string) => {
  fireEvent.click(await screen.findByRole('button', { name: text }));
  fireEvent.click(screen.getByRole('button', { name: 'Kontrol et' }));
  await act(async () => undefined);
};

describe('evidence recording', () => {
  it('records a first, unassisted, objective lesson answer as mastery-valid', async () => {
    render(
      <EvidenceSourceProvider value={{ source: 'lesson', ref: 'a2-m01-l1', level: 'A2' }}>
        <ExerciseItemView item={mc} onDone={() => {}} shuffleSeed={1} />
      </EvidenceSourceProvider>,
    );
    await answerMc('In Wien.');
    expect(box.store.items).toHaveLength(1);
    expect(box.store.items[0]).toMatchObject({ source: 'lesson', ref: 'a2-m01-l1', level: 'A2', correct: true, firstAttempt: true, validForMastery: true, strength: 'recognition' });
  });

  it('records nothing without a source (e.g. tests, previews)', async () => {
    render(<ExerciseItemView item={mc} onDone={() => {}} shuffleSeed={1} />);
    await answerMc('In Wien.');
    expect(box.store.items).toHaveLength(0);
  });

  it('a visible hint marks the answer as assisted', async () => {
    render(
      <EvidenceSourceProvider value={{ source: 'lesson', ref: 'm01-l1' }}>
        <ExerciseItemView item={fill} onDone={() => {}} />
      </EvidenceSourceProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: /İpucu/ }));
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'heiße' } });
    fireEvent.click(screen.getByRole('button', { name: 'Kontrol et' }));
    await act(async () => undefined);
    expect(box.store.items[0]).toMatchObject({ correct: true, assistance: ['hint'], validForMastery: false });
  });

  it('without opening the hint the answer stays independent', async () => {
    render(
      <EvidenceSourceProvider value={{ source: 'lesson', ref: 'm01-l1' }}>
        <ExerciseItemView item={fill} onDone={() => {}} />
      </EvidenceSourceProvider>,
    );
    expect(screen.queryByText(/heißen/)).toBeNull();
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'heiße' } });
    fireEvent.click(screen.getByRole('button', { name: 'Kontrol et' }));
    await act(async () => undefined);
    expect(box.store.items[0]).toMatchObject({ correct: true, assistance: [], validForMastery: true, strength: 'recall' });
  });

  it('module test retries (wrong first) are recorded as not first attempt', async () => {
    render(
      <EvidenceSourceProvider value={{ source: 'module-test', ref: 'b1-m01' }}>
        <ExercisePlayer items={[mc]} onComplete={() => {}} />
      </EvidenceSourceProvider>,
    );
    await answerMc('Ich bin 20.');
    fireEvent.click(screen.getByRole('button', { name: 'Devam' }));
    await waitFor(() => expect(screen.getAllByRole('button', { name: 'Kontrol et' })).toHaveLength(1));
    await answerMc('In Wien.');
    expect(box.store.items.map((e) => [e.correct, e.firstAttempt, e.repeat, e.validForMastery])).toEqual([
      [false, true, false, true],
      [true, false, true, false],
    ]);
  });

  it('Hata Defteri re-check is a teaching step, not mastery evidence', async () => {
    render(
      <EvidenceSourceProvider value={{ source: 'mistake-review' }}>
        <ExerciseItemView item={mc} onDone={() => {}} shuffleSeed={2} />
      </EvidenceSourceProvider>,
    );
    await answerMc('In Wien.');
    expect(box.store.items[0]).toMatchObject({ source: 'mistake-review', correct: true, validForMastery: false });
  });
});
