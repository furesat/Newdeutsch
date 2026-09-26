import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { INTERRUPTIONS } from '@/content/speaking';

const saved = vi.hoisted(() => ({ attempts: [] as Array<Record<string, unknown>>, spoken: [] as string[] }));

vi.mock('@/lib/db', () => ({
  addAttempt: vi.fn(async (a: Record<string, unknown>) => {
    saved.attempts.push(a);
  }),
}));
vi.mock('@/lib/tts', () => ({
  speak: (text: string, o: { onEnd?: () => void }) => {
    saved.spoken.push(text);
    o.onEnd?.();
  },
  stopSpeaking: vi.fn(),
  ttsSupported: () => false,
}));
vi.mock('@/store/useStore', () => {
  const state = { settings: { ttsRate: 0.9, ttsAccent: 'de-AT' }, addXp: vi.fn(), markActiveToday: vi.fn() };
  return { useStore: (sel: (s: typeof state) => unknown) => sel(state) };
});

import { INTERRUPT_AFTER_MS, InterruptSession } from '@/features/speaking/Interrupt';

describe('Söz kesme', () => {
  it('anlatım → araya girme (TTS) → toparlanma süresi → örnek cevap; sonunda sonucu bildirir', async () => {
    vi.useFakeTimers();
    const onDone = vi.fn();
    render(<InterruptSession header={<h1>Söz kesme</h1>} count={1} onDone={onDone} />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Başla/ }));
    });
    const item = INTERRUPTIONS.find((i) => screen.queryByText(i.setup))!;
    expect(item).toBeDefined();
    fireEvent.click(screen.getByRole('button', { name: 'Anlatmaya başladım' }));
    expect(saved.spoken).toHaveLength(0);
    act(() => {
      vi.advanceTimersByTime(INTERRUPT_AFTER_MS);
    });
    expect(saved.spoken).toEqual([item.interruption]);
    fireEvent.click(screen.getByRole('button', { name: 'Cevaba başladım' }));
    fireEvent.click(screen.getByRole('button', { name: 'Bitirdim' }));
    expect(screen.getByText(item.reply.de)).toBeInTheDocument();
    expect(screen.getByText(/Toparlanma süresi/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Bitir' }));
    fireEvent.click(screen.getByRole('button', { name: 'Devam' }));
    expect(onDone).toHaveBeenCalledWith(expect.objectContaining({ kind: 'reflex-interrupt', timeouts: 0 }));
    vi.useRealTimers();
    await waitFor(() => expect(saved.attempts[0]).toMatchObject({ exerciseType: 'reflex-interrupt', contentId: item.id, latencySource: 'tap' }));
  });

  it('senaryolar dolu, benzersiz; Sie yok', () => {
    expect(new Set(INTERRUPTIONS.map((i) => i.id)).size).toBe(INTERRUPTIONS.length);
    for (const i of INTERRUPTIONS) {
      for (const v of [i.setup, i.interruption, i.interruptionTr, i.reply.de, i.reply.tr, i.reply.en]) expect(v.trim(), i.id).not.toBe('');
      expect(`${i.interruption} ${i.reply.de}`, i.id).not.toMatch(/\b(Sie|Ihnen|Ihre[nmrs]?)\b/);
    }
  });
});
