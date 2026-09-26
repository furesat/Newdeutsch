import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { SHADOW_TEXTS } from '@/content/speaking';

const spoken = vi.hoisted(() => [] as string[]);
vi.mock('@/lib/db', () => ({ addAttempt: vi.fn(async () => {}), addRecording: vi.fn(async () => {}) }));
vi.mock('@/lib/tts', () => ({
  speak: (t: string, o: { onEnd?: () => void }) => {
    spoken.push(t);
    o.onEnd?.();
  },
  stopSpeaking: vi.fn(),
  ttsSupported: () => false,
}));
vi.mock('@/store/useStore', () => {
  const state = { settings: { ttsRate: 0.9, ttsAccent: 'de-AT' }, addXp: vi.fn(), markActiveToday: vi.fn() };
  return { useStore: (sel: (s: typeof state) => unknown) => sel(state) };
});

import { REBUILD_SECONDS, ShadowSession } from '@/features/speaking/Shadow';

describe('Shadow & Rebuild', () => {
  it('dinle (metin gizli) → shadow (metin açık) → kendi cümlen (metin gizli, 30 sn) → sonuç', async () => {
    vi.useFakeTimers();
    const onDone = vi.fn();
    render(<ShadowSession header={<h1>Shadow</h1>} count={1} onDone={onDone} />);
    const text = SHADOW_TEXTS.find((t) => screen.queryByText(t.title))!;
    expect(screen.queryByText(text.de)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Dinle/ }));
    expect(spoken).toEqual([text.de]);
    expect(screen.getByText(text.de)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Shadow başlat/ }));
    expect(spoken).toHaveLength(2);
    expect(screen.queryByText(text.de)).not.toBeInTheDocument();
    expect(screen.getByText(text.keyIdeas[0])).toBeInTheDocument();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /Kendi cümlelerinle anlat/ }));
    });
    await act(async () => {
      vi.advanceTimersByTime(REBUILD_SECONDS * 1000);
    });
    fireEvent.click(screen.getByLabelText(text.keyIdeas[0]));
    fireEvent.click(screen.getByRole('button', { name: 'Bitir' }));
    fireEvent.click(screen.getByRole('button', { name: 'Devam' }));
    const expected = Math.round((1 / text.keyIdeas.length) * 100);
    expect(onDone).toHaveBeenCalledWith(expect.objectContaining({ kind: 'shadow', explainScore: expected, total: 1 }));
    vi.useRealTimers();
  });

  it('metinler dolu, benzersiz; Sie yok', () => {
    expect(new Set(SHADOW_TEXTS.map((t) => t.id)).size).toBe(SHADOW_TEXTS.length);
    for (const t of SHADOW_TEXTS) {
      for (const v of [t.title, t.de, t.tr, t.en]) expect(v.trim(), t.id).not.toBe('');
      expect(t.keyIdeas.length, t.id).toBeGreaterThanOrEqual(3);
      expect(t.de, t.id).not.toMatch(/\b(Sie|Ihnen|Ihre[nmrs]?)\b/);
      const words = t.de.split(/\s+/).length;
      expect(words, t.id).toBeGreaterThanOrEqual(35);
      expect(words, t.id).toBeLessThanOrEqual(60);
    }
  });
});
