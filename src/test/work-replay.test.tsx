import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

const saved = vi.hoisted(() => ({ cards: [] as Array<Record<string, unknown>>, store: null as unknown }));
vi.mock('@/lib/db', () => ({
  upsertCards: vi.fn(async (c: Array<Record<string, unknown>>) => saved.cards.push(...c)),
  loadReplayStore: vi.fn(async () => ({ meta: {}, roleplays: [] })),
  saveReplayStore: vi.fn(async (s: unknown) => {
    saved.store = s;
  }),
}));
vi.mock('@/lib/sync', () => ({ triggerSync: vi.fn() }));
vi.mock('@/lib/tts', () => ({ speak: vi.fn(), ttsSupported: () => false }));
vi.mock('@/store/useStore', () => {
  const state = { settings: { ttsRate: 0.9, ttsAccent: 'de-AT' }, addXp: vi.fn(), markActiveToday: vi.fn() };
  return { useStore: (sel: (s: typeof state) => unknown) => sel(state) };
});
vi.mock('@/lib/labAi', async (orig) => ({
  ...(await orig<typeof import('@/lib/labAi')>()),
  getAccessStatus: vi.fn(async () => ({ configured: true, aiConfigured: true, authorized: true })),
  requestReplay: vi.fn(async () => ({
    summaryTr: 'Su kesintisini anlatırken takıldı.',
    chunks: [
      { situation: 'Kesintiyi açıkla', de: 'Das warme Wasser ist gerade ausgefallen.', tr: 'Sıcak su kesildi.', en: 'E', fn: 'explain-problem', register: 'neutral' },
      { situation: 'Zaman kazan', de: 'Ich kläre das sofort für euch.', tr: 'Hemen netleştiriyorum.', en: 'E', fn: 'gain-time', register: 'plural' },
    ],
    roleplay: { guestLineDe: 'Wann geht es wieder?', guestLineTr: 'Ne zaman düzelir?', goalTr: 'Zaman ver.', modelReplyDe: 'Ich kläre das.', modelReplyTr: 'Netleştiriyorum.' },
  })),
}));

import { WorkReplay } from '@/features/speaking/WorkReplay';

describe('Bugün takıldım', () => {
  it('yazı → öneri → kullanıcı düzenler/eler → yalnız onaylananlar kart olur, rol oyunu kaydedilir', async () => {
    render(<WorkReplay header={<h1>Bugün takıldım</h1>} />);
    fireEvent.change(await screen.findByPlaceholderText(/takıldım/), { target: { value: 'Su sorunu anlatırken takıldım' } });
    fireEvent.click(screen.getByRole('button', { name: 'Öneri al' }));
    expect(await screen.findByText('Su kesintisini anlatırken takıldı.')).toBeInTheDocument();
    const boxes = screen.getAllByRole('checkbox', { name: 'Ekle' });
    fireEvent.click(boxes[1]); // ikinciyi ekleme
    const de = screen.getByDisplayValue('Das warme Wasser ist gerade ausgefallen.');
    fireEvent.change(de, { target: { value: 'Das warme Wasser ist leider ausgefallen.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Onayla ve ekle' }));
    expect(await screen.findByText('Kaydedildi')).toBeInTheDocument();
    expect(saved.cards).toHaveLength(1);
    expect(saved.cards[0]).toMatchObject({ moduleId: 'speak-replay', back: 'Das warme Wasser ist leider ausgefallen.' });
    await waitFor(() => expect((saved.store as { roleplays: unknown[] }).roleplays).toHaveLength(1));
  });
});
