// P0-05: reading questions must be answered before the model answer shows.
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { emptyEvidenceStore, type EvidenceStore } from '@/lib/evidence';
import { ReadingBlockView } from '@/features/lesson/blocks';
import { EvidenceSourceProvider } from '@/features/exercise/evidenceSource';
import { useStore } from '@/store/useStore';

const box = vi.hoisted(() => ({ evidence: null as unknown as EvidenceStore }));
vi.mock('@/lib/db', async (orig) => ({
  ...(await orig<typeof import('@/lib/db')>()),
  updateEvidence: vi.fn(async (fn: (s: EvidenceStore) => EvidenceStore) => (box.evidence = fn(box.evidence))),
}));

const block = {
  type: 'reading' as const,
  textDe: 'Lena sagt am Morgen „Guten Morgen“. Sie trinkt Kaffee.',
  textTr: 'Lena sabah günaydın der. Kahve içer.',
  questions: [
    { q: 'Es ist Abend. (richtig/falsch)', a: 'falsch — sabah.' },
    { q: 'Was trinkt Lena?', a: 'Einen Kaffee.' },
  ],
};
const flush = () => act(async () => undefined);
const view = () =>
  render(
    <EvidenceSourceProvider value={{ source: 'lesson', ref: 'm01-l2', level: 'A1' }}>
      <ReadingBlockView block={block} />
    </EvidenceSourceProvider>,
  );

beforeEach(() => {
  cleanup();
  box.evidence = emptyEvidenceStore();
  useStore.setState((s) => ({ settings: { ...s.settings, showTranslation: false } }));
});

describe('reading questions', () => {
  it('model answers are hidden until the learner answers', () => {
    view();
    expect(screen.queryByText('falsch — sabah.')).toBeNull();
    expect(screen.queryByText('Einen Kaffee.')).toBeNull();
  });

  it('richtig/falsch is graded objectively and recorded as reading evidence', async () => {
    view();
    fireEvent.click(screen.getByRole('button', { name: 'falsch' }));
    await flush();
    expect(screen.getByText(/falsch — sabah\./)).toBeInTheDocument();
    expect(box.evidence.items[0]).toMatchObject({ skill: 'reading', evaluation: 'objective', correct: true, validForMastery: true });
  });

  it('opening the translation first makes the answer assisted', async () => {
    view();
    fireEvent.click(screen.getByRole('button', { name: /çeviriyi göster/ }));
    fireEvent.click(screen.getByRole('button', { name: 'richtig' }));
    await flush();
    expect(box.evidence.items[0]).toMatchObject({ correct: false, assistance: ['model-shown'], validForMastery: false });
  });

  it('open question: write own answer → compare with the model → self-report', async () => {
    view();
    const input = screen.getByRole('textbox', { name: /Was trinkt Lena\?/ });
    fireEvent.change(input, { target: { value: 'Sie trinkt Kaffee' } });
    fireEvent.click(screen.getByRole('button', { name: /Cevabı karşılaştır/ }));
    expect(screen.getByText('Einen Kaffee.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Doğru/ }));
    await flush();
    expect(box.evidence.items[0]).toMatchObject({ skill: 'reading', evaluation: 'self-report', selfScore: 1, validForMastery: false });
  });

  it('the translation stays behind a tap even when translations are always shown elsewhere', () => {
    useStore.setState((s) => ({ settings: { ...s.settings, showTranslation: true } }));
    view();
    expect(screen.queryByText(block.textTr)).toBeNull();
    expect(screen.getByRole('button', { name: /çeviriyi göster/ })).toBeInTheDocument();
  });

  it('"show answer" without answering records nothing', async () => {
    view();
    fireEvent.click(screen.getAllByRole('button', { name: /Cevabı göster/ })[1]);
    await flush();
    expect(screen.getByText('Einen Kaffee.')).toBeInTheDocument();
    expect(box.evidence.items).toHaveLength(0);
  });
});
