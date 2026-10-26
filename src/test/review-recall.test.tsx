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
import { FlashcardBlockView } from '@/features/lesson/blocks';

const view = () =>
  render(
    <MemoryRouter>
      <Review />
    </MemoryRouter>,
  );
const flush = () => act(async () => undefined);

beforeEach(() => {
  cleanup();
  card.moduleId = 'a2-m01';
  card.front = 'tatil';
  box.evidence = emptyEvidenceStore();
});

describe('review typed recall', () => {
  it('also shows German first in lesson flashcards', () => {
    const { container } = render(<FlashcardBlockView block={{ type: 'flashcards', cards: [{ front: 'ev', back: 'das Haus' }] }} />);
    expect(screen.getByRole('button', { name: 'Kart: das Haus' })).toBeInTheDocument();
    expect(container.querySelector('[lang="de"]')).toHaveTextContent('das Haus');
  });

  it('keeps Speaking Lab production cards in their original direction', async () => {
    card.moduleId = 'speak';
    view();
    expect(await screen.findByRole('textbox', { name: /Almancasını yaz/ })).toHaveAttribute('lang', 'de');
    expect(document.querySelector('.review-face')?.textContent).toContain('tatil');
  });

  it('asks for English meanings in the English-medium course', async () => {
    card.moduleId = 'en-m01';
    card.front = 'holiday';
    view();
    const input = await screen.findByRole('textbox', { name: /İngilizce anlamını yaz/ });
    expect(input).toHaveAttribute('lang', 'en');
    expect(document.querySelector('.review-face')?.textContent).toContain('der Urlaub');
    fireEvent.change(input, { target: { value: 'holiday' } });
    fireEvent.click(screen.getByRole('button', { name: /Cevabımı kontrol et/ }));
    await flush();
    expect(screen.getByText(/Doğru hatırladın/)).toBeInTheDocument();
  });

  it('German prompt and Turkish typed meaning → check, rating, objective evidence', async () => {
    view();
    const input = await screen.findByRole('textbox', { name: /Türkçe anlamını yaz/ });
    expect(document.querySelector('.review-face')?.textContent).toContain('der Urlaub');
    expect(document.querySelector('.review-face')?.textContent).not.toContain('tatil');
    expect(input).toHaveAttribute('lang', 'tr');
    fireEvent.change(input, { target: { value: 'tatil' } });
    fireEvent.click(screen.getByRole('button', { name: /Cevabımı kontrol et/ }));
    await flush();
    expect(screen.getByText(/Doğru hatırladın/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /İyi/ })).toHaveAttribute('aria-describedby');
    expect(box.evidence.items[0]).toMatchObject({ source: 'srs', skill: 'vocabulary-recall', strength: 'recall', correct: true, validForMastery: true, ref: 'a2-m01' });
  });

  it('wrong typed answer suggests "again"', async () => {
    view();
    fireEvent.change(await screen.findByRole('textbox', { name: /Türkçe anlamını yaz/ }), { target: { value: 'Reise' } });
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

  it('does not accept the displayed German word as a Turkish answer', async () => {
    view();
    fireEvent.change(await screen.findByRole('textbox', { name: /Türkçe anlamını yaz/ }), { target: { value: 'der Urlaub' } });
    fireEvent.click(screen.getByRole('button', { name: /Cevabımı kontrol et/ }));
    await flush();
    expect(box.evidence.items[0]).toMatchObject({ correct: false });
    expect(screen.getByText(/Henüz değil/)).toHaveTextContent('tatil');
  });
});
