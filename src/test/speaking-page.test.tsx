import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { DIALECT_ITEMS } from '@/content/speaking';

const store = vi.hoisted(() => ({ cards: [] as Array<Record<string, unknown>>, attempts: [] as Array<Record<string, unknown>> }));

vi.mock('@/lib/db', () => ({
  getCardsForModule: vi.fn(async () => store.cards),
  upsertCards: vi.fn(async (cards: Array<Record<string, unknown>>) => {
    for (const c of cards) if (!store.cards.some((x) => x.id === c.id)) store.cards.push(c);
  }),
  updateCard: vi.fn(async () => {}),
  addAttempt: vi.fn(async (a: Record<string, unknown>) => {
    store.attempts.push(a);
  }),
  getAttemptsSince: vi.fn(async () => store.attempts),
}));
vi.mock('@/lib/sync', () => ({ triggerSync: vi.fn() }));
vi.mock('@/lib/tts', () => ({
  speak: vi.fn(),
  ttsSupported: () => false,
  recognitionSupported: () => false,
  listenOnce: vi.fn(),
}));
vi.mock('@/store/useStore', () => {
  const state = {
    settings: { activeProfileId: 'p1', ttsRate: 0.9, ttsAccent: 'de-AT' },
    addXp: vi.fn(),
    markActiveToday: vi.fn(),
  };
  return { useStore: (sel: (s: typeof state) => unknown) => sel(state) };
});

import Speaking from '@/pages/Speaking';
import { FUNCTION_CHUNKS, FUNCTION_LABELS, RECEPTION_CHUNKS } from '@/content/speaking';

function renderPage() {
  return render(
    <MemoryRouter>
      <Speaking />
    </MemoryRouter>,
  );
}

describe('Sprechtrainer sayfası', () => {
  it('menü modları ve boş tepki süresi kartını gösterir', async () => {
    renderPage();
    expect(await screen.findByText('Henüz ölçüm yok — Reflex ile başla.')).toBeInTheDocument();
    expect(screen.getByText('Reflex')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Sprechtrainer' })).toBeInTheDocument();
    expect(screen.getByText('Kalıp tekrarı')).toBeInTheDocument();
    expect(screen.getByText('Blitz')).toBeInTheDocument();
    expect(screen.getByText('Salzburg kulağı')).toBeInTheDocument();
  });

  it('kalıp tekrarı durumu gösterir, cevapta Almanca + dikkat notu çıkar', async () => {
    store.cards = [];
    renderPage();
    fireEvent.click(screen.getByText('Kalıp tekrarı'));
    const first = RECEPTION_CHUNKS[0];
    expect(await screen.findByText(first.situation)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cevabı göster' }));
    expect(screen.getByText(first.de)).toBeInTheDocument();
    expect(screen.getByText(first.tr)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'İyi' }));
    await waitFor(() => expect(screen.getByText(RECEPTION_CHUNKS[1].situation)).toBeInTheDocument());
  });

  it('Blitz geri sayım gösterir; cevap sonrası Bilemedim/Söyledim ile ilerler', () => {
    renderPage();
    fireEvent.click(screen.getByText('Blitz'));
    expect(screen.getByLabelText('5 saniye')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cevabı göster' }));
    fireEvent.click(screen.getByRole('button', { name: 'Bilemedim' }));
    expect(screen.getByText('2 / 10')).toBeInTheDocument();
  });

  it('Salzburg kulağı dokununca standart karşılığı açar', () => {
    renderPage();
    fireEvent.click(screen.getByText('Salzburg kulağı'));
    const d = DIALECT_ITEMS[0];
    const btn = screen.getByText(d.heard).closest('button')!;
    expect(btn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(d.tr)).toBeInTheDocument();
  });

  it('Reflex: mikrofon yoksa dokunmayla ölçer, cevabı sonra gösterir ve denemeyi kaydeder', async () => {
    store.attempts = [];
    renderPage();
    fireEvent.click(screen.getByText('Reflex'));
    fireEvent.click(screen.getByRole('button', { name: /resepsiyon durumları/ }));
    const tap = await screen.findByRole('button', { name: 'Başladım' });
    // Cevap istem sırasında görünmez.
    const shown = RECEPTION_CHUNKS.find((c) => screen.queryByText(c.situation));
    expect(shown).toBeDefined();
    expect(screen.queryByText(shown!.de)).not.toBeInTheDocument();
    fireEvent.click(tap);
    fireEvent.click(screen.getByRole('button', { name: 'Bitirdim' }));
    expect(screen.getByText(shown!.de)).toBeInTheDocument();
    expect(screen.getByText(/Tepki süresi:/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'İyi' }));
    await waitFor(() => expect(store.attempts).toHaveLength(1));
    expect(store.attempts[0]).toMatchObject({ exerciseType: 'reflex-situation', contentId: shown!.id, latencySource: 'tap', selfRating: 'good' });
  });

  it('Reflex işlev turu: işlev adını gösterir ve reflex-function olarak kaydeder', async () => {
    store.attempts = [];
    renderPage();
    fireEvent.click(screen.getByText('Reflex'));
    fireEvent.click(screen.getByRole('button', { name: /konuşma işlevleri/ }));
    const tap = await screen.findByRole('button', { name: 'Başladım' });
    const shown = FUNCTION_CHUNKS.find((c) => screen.queryByText(c.situation));
    expect(shown).toBeDefined();
    expect(screen.getByText(FUNCTION_LABELS[shown!.fn!].de)).toBeInTheDocument();
    fireEvent.click(tap);
    fireEvent.click(screen.getByRole('button', { name: 'Bitirdim' }));
    fireEvent.click(screen.getByRole('button', { name: 'Kolay' }));
    await waitFor(() => expect(store.attempts).toHaveLength(1));
    expect(store.attempts[0]).toMatchObject({ exerciseType: 'reflex-function', contentId: shown!.id });
  });
});
