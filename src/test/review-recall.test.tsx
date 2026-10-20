// P2-02 / §5.1: a review card can be answered by typing first; the system checks the answer,
// suggests a rating and records objective recall evidence. Flipping without typing stays possible.
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { emptyEvidenceStore, type EvidenceStore } from '@/lib/evidence';
import type { SrsCard } from '@/types/progress';

const box = vi.hoisted(() => ({ evidence: null as unknown as EvidenceStore }));
const card: SrsCard = { id: 'p_default::v:a2-m01:der-urlaub', front: 'tatil', back: 'der Urlaub', moduleId: 'a2-m01', ease: 2.5, intervalDays: 1, dueAt: 0, reps: 1, lapses: 0, createdAt: 0 };
vi.mock('@/lib/db', async (orig) => ({
  ...(await orig<typeof import('@/lib/db')>()),
  getDueCards: vi.fn(async () => [card]),
  countAllCards: vi.fn(async () => 1),
  updateCard: vi.fn(async () => undefined),
  saveProgress: vi.fn(async () => undefined),
  updateEvidence: vi.fn(async (fn: (s: EvidenceStore) => EvidenceStore) => (box.evidence = fn(box.evidence))),
}));
vi.mock('@/lib/sync', async (orig) => ({ ...(await orig<typeof import('@/lib/sync')>()), triggerSync: vi.fn() }));
vi.mock('@/features/mistakes/useMistakes', () => ({ MistakesBanner: () => null }));

import Review from '@/pages/Review';

const view = () =>
  render(
    <MemoryRouter>
      <Review />
    </MemoryRouter>,
  );
const flush = () => act(async () => undefined);

beforeEach(() => {
  cleanup();
  box.evidence = emptyEvidenceStore();
});

describe('review typed recall', () => {
  it('correct typed answer with article → check, suggested rating, objective evidence', async () => {
    view();
    const input = await screen.findByRole('textbox', { name: /Almancasını yaz/ });
    fireEvent.change(input, { target: { value: 'der urlaub' } });
    fireEvent.click(screen.getByRole('button', { name: /Cevabımı kontrol et/ }));
    await flush();
    expect(screen.getByText(/Doğru hatırladın/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /İyi/ })).toHaveAttribute('aria-describedby');
    expect(box.evidence.items[0]).toMatchObject({ source: 'srs', skill: 'vocabulary-recall', strength: 'recall', correct: true, validForMastery: true, ref: 'a2-m01' });
  });

  it('wrong typed answer suggests "again"', async () => {
    view();
    fireEvent.change(await screen.findByRole('textbox', { name: /Almancasını yaz/ }), { target: { value: 'Reise' } });
    fireEvent.click(screen.getByRole('button', { name: /Cevabımı kontrol et/ }));
    await flush();
    expect(screen.getByText(/Henüz değil/)).toBeInTheDocument();
    expect(box.evidence.items[0]).toMatchObject({ correct: false });
  });

  it('flipping without typing records no evidence', async () => {
    view();
    fireEvent.click(await screen.findByRole('button', { name: /Cevabı göster/ }));
    await flush();
    expect(box.evidence.items).toHaveLength(0);
  });
});

describe('recallAnswers', () => {
  it('drops pronunciation and notes, article optional', async () => {
    const { recallAnswers } = await import('@/lib/recall');
    expect(recallAnswers('die Ordination [or-di-na-tsi-ON] (AT)')).toEqual({ answer: 'die Ordination', alts: ['Ordination'] });
    expect(recallAnswers('gehen')).toEqual({ answer: 'gehen', alts: [] });
  });

  it('noun without article: word counts as recalled, article shown, suggested "hard"', async () => {
    view();
    fireEvent.change(await screen.findByRole('textbox', { name: /Almancasını yaz/ }), { target: { value: 'Urlaub' } });
    fireEvent.click(screen.getByRole('button', { name: /Cevabımı kontrol et/ }));
    await flush();
    expect(screen.getByText(/artikeli de söyle: der Urlaub/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Zor/ })).toHaveAttribute('aria-describedby');
    expect(box.evidence.items[0]).toMatchObject({ correct: true });
  });

  it('wrong article is a mistake: suggested "again", evidence not correct', async () => {
    view();
    fireEvent.change(await screen.findByRole('textbox', { name: /Almancasını yaz/ }), { target: { value: 'das Urlaub' } });
    fireEvent.click(screen.getByRole('button', { name: /Cevabımı kontrol et/ }));
    await flush();
    expect(screen.getByText(/artikel yanlış/)).toBeInTheDocument();
    expect(box.evidence.items[0]).toMatchObject({ correct: false });
  });
});
