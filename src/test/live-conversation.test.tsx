import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { LIVE_SCENARIOS, buildLiveInstruction } from '@/content/speaking';

const h = vi.hoisted(() => ({ handlers: null as null | { onReady: () => void; onEvent: (e: unknown) => void; onClose: (r: 'ended' | 'error') => void } }));

vi.mock('@/store/useStore', () => {
  const state = { settings: { ttsRate: 0.9, ttsAccent: 'de-AT' }, addXp: vi.fn(), markActiveToday: vi.fn() };
  return { useStore: (sel: (s: typeof state) => unknown) => sel(state) };
});
vi.mock('@/lib/tts', () => ({ speak: vi.fn(), ttsSupported: () => false }));
vi.mock('@/lib/db', () => ({ upsertCards: vi.fn(async () => {}) }));
vi.mock('@/lib/sync', () => ({ triggerSync: vi.fn() }));
vi.mock('@/lib/labAi', async (orig) => ({
  ...(await orig<typeof import('@/lib/labAi')>()),
  getAccessStatus: vi.fn(async () => ({ configured: true, aiConfigured: true, liveConfigured: true, authorized: true })),
  requestLiveToken: vi.fn(async () => ({ token: 'auth_tokens/x', model: 'models/m', maxMinutes: 5 })),
}));
vi.mock('@/lib/liveClient', () => ({
  liveSupported: () => true,
  LiveConversation: class {
    constructor(handlers: typeof h.handlers) {
      h.handlers = handlers;
    }
    start = async () => {};
    stop = () => h.handlers?.onClose('ended');
  },
}));

import { LiveConversationSession, appendTurn } from '@/features/speaking/LiveConversation';

describe('Gespräch Live', () => {
  it('senaryo → bağlan → canlı döküm → bitir → özet + AI geri bildirim düğmesi', async () => {
    render(<LiveConversationSession header={<h1>Live</h1>} />);
    const s = LIVE_SCENARIOS[0];
    await screen.findByText(/Gemini bir misafiri/);
    await act(async () => {
      fireEvent.click(await screen.findByText(s.title));
    });
    act(() => h.handlers!.onReady());
    expect(screen.getByText(/Kalan:/)).toBeInTheDocument();
    act(() => {
      h.handlers!.onEvent({ outputText: 'Grüß Gott, wir haben reserviert.' });
      h.handlers!.onEvent({ inputText: 'Hallo, ' });
      h.handlers!.onEvent({ inputText: 'auf welchen Namen?' });
    });
    fireEvent.click(screen.getByRole('button', { name: 'Metni göster' }));
    expect(screen.getByText(/auf welchen Namen\?/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Bitir/ }));
    expect(screen.getByText('Konuşma bitti')).toBeInTheDocument();
    expect(await screen.findByRole('button', { name: /AI geri bildirim al/ })).toBeInTheDocument();
  });

  it('döküm parçaları konuşmacıya göre birleşir', () => {
    let t = appendTurn([], 'me', 'Hallo ');
    t = appendTurn(t, 'me', 'zusammen');
    t = appendTurn(t, 'ai', ' Grüß Gott');
    expect(t).toEqual([
      { who: 'me', text: 'Hallo zusammen' },
      { who: 'ai', text: 'Grüß Gott' },
    ]);
  });

  it('senaryolar dolu, persona du/ihr kuralını içerir; Sie yok', () => {
    expect(new Set(LIVE_SCENARIOS.map((s) => s.id)).size).toBe(LIVE_SCENARIOS.length);
    for (const s of LIVE_SCENARIOS) {
      for (const v of [s.title, s.briefTr, s.goalTr, s.personaDe, s.complicationDe]) expect(v.trim(), s.id).not.toBe('');
      expect(`${s.personaDe} ${s.complicationDe}`, s.id).not.toMatch(/\b(Sie|Ihnen)\b/);
      expect(buildLiveInstruction(s)).toMatch(/du bzw\. ihr, niemals Sie/);
    }
  });
});
