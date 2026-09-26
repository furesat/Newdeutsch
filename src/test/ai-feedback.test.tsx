import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

const cards = vi.hoisted(() => [] as Array<Record<string, unknown>>);
const model = vi.hoisted(() => ({ saved: null as unknown }));
vi.mock('@/lib/db', async () => {
  const { defaultLearnerModel } = await import('@/lib/labModel');
  return {
    upsertCards: vi.fn(async (c: Array<Record<string, unknown>>) => cards.push(...c)),
    loadLabModel: vi.fn(async () => defaultLearnerModel()),
    saveLabModel: vi.fn(async (m: unknown) => {
      model.saved = m;
    }),
  };
});
vi.mock('@/lib/sync', () => ({ triggerSync: vi.fn() }));
vi.mock('@/lib/tts', () => ({ speak: vi.fn(), ttsSupported: () => false }));
vi.mock('@/store/useStore', () => {
  const state = { settings: { ttsRate: 0.9, ttsAccent: 'de-AT' } };
  return { useStore: (sel: (s: typeof state) => unknown) => sel(state) };
});
vi.mock('@/lib/labAi', async (orig) => ({
  ...(await orig<typeof import('@/lib/labAi')>()),
  getAccessStatus: vi.fn(async () => ({ configured: true, aiConfigured: true, authorized: true })),
  requestFeedback: vi.fn(async () => ({
    transcript: 'äh wir können nicht finden die Zahlung',
    mainError: {
      excerpt: 'wir können nicht finden die Zahlung',
      correction: 'wir können die Zahlung nicht finden',
      tag: 'verb-second',
      severity: 'critical',
      hintTr: 'Modal fiille mastar sona gider.',
      promptDe: 'Kannst du den letzten Teil noch einmal formulieren?',
    },
    secondary: [],
    naturalAlternative: { de: 'Wir finden die Zahlung leider nicht.', tr: 'Ödemeyi maalesef bulamıyoruz.' },
    coveredPoints: [1],
    confident: true,
  })),
}));

import { AiFeedback } from '@/features/speaking/AiFeedback';

describe('AI geri bildirim akışı', () => {
  it('önce hatalı parça + kendi düzeltmen, sonra doğru biçim; düzeltme kartı eklenir; kapsam önerisi', async () => {
    const onCovered = vi.fn();
    render(<AiFeedback blob={new Blob(['x'], { type: 'audio/webm' })} task={{ kind: 'explain', title: 'T', points: ['a', 'b'] }} onCovered={onCovered} />);
    fireEvent.click(await screen.findByRole('button', { name: /AI geri bildirim al/ }));
    expect(await screen.findByText('Kannst du den letzten Teil noch einmal formulieren?')).toBeInTheDocument();
    expect(screen.queryByText('wir können die Zahlung nicht finden')).not.toBeInTheDocument();
    expect(onCovered).toHaveBeenCalledWith([1]);
    fireEvent.click(screen.getByRole('button', { name: /doğrusunu göster/ }));
    expect(screen.getByText('wir können die Zahlung nicht finden')).toBeInTheDocument();
    expect(screen.getByText('Wir finden die Zahlung leider nicht.')).toBeInTheDocument();
    await waitFor(() => expect(cards[0]).toMatchObject({ moduleId: 'speak-fix', back: 'wir können die Zahlung nicht finden' }));
    await waitFor(() => expect((model.saved as { errorStats: Record<string, { count: number }> }).errorStats['verb-second'].count).toBe(1));
  });
});
