import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { GUEST_LINES } from '@/content/speaking';

const saved = vi.hoisted(() => ({ attempts: [] as Array<Record<string, unknown>> }));

vi.mock('@/lib/db', () => ({
  addAttempt: vi.fn(async (a: Record<string, unknown>) => {
    saved.attempts.push(a);
  }),
}));
vi.mock('@/lib/tts', () => ({ speak: vi.fn(), ttsSupported: () => false }));
vi.mock('@/store/useStore', () => {
  const state = { settings: { ttsRate: 0.9, ttsAccent: 'de-AT' }, addXp: vi.fn(), markActiveToday: vi.fn() };
  return { useStore: (sel: (s: typeof state) => unknown) => sel(state) };
});
vi.mock('@/lib/noiseAudio', () => ({
  LOBBY_VOICES: ['v1', 'v2'],
  webAudioSupported: () => true,
  LobbyAudio: class {
    resume = async () => {};
    prepareNoise = async () => 'babble' as const;
    loadSpeech = async () => ({}) as AudioBuffer;
    play = (_b: AudioBuffer, _snr: number, onEnd: () => void) => onEnd();
    stop = () => {};
    close = () => {};
  },
}));

import { LobbyNoiseSession } from '@/features/speaking/LobbyNoise';

const lineOnScreen = () => GUEST_LINES.find((l) => screen.queryByRole('button', { name: l.tr }))!;

describe('Lobby Noise', () => {
  it('doğru cevapta metni gösterir; yanlışta önce ikinci dinleme ister; sonunda eşik verir', async () => {
    const onDone = vi.fn();
    render(<LobbyNoiseSession header={<h1>Lobby Noise</h1>} count={2} onDone={onDone} />);
    fireEvent.click(screen.getByRole('button', { name: /Başla/ }));
    expect(await screen.findByText('Was hast du verstanden?')).toBeInTheDocument();

    // 1. cümle: doğru → transcript
    const first = lineOnScreen();
    expect(screen.queryByText(first.de)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: first.tr }));
    expect(screen.getByText(first.de)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Sonraki' }));

    // 2. cümle: anlamadım → tekrar dinle → doğru → onarım kalıbı önerilir
    expect(await screen.findByText('Was hast du verstanden?')).toBeInTheDocument();
    const second = lineOnScreen();
    fireEvent.click(screen.getByRole('button', { name: 'Anlamadım' }));
    expect(screen.queryByText(second.de)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Tekrar dinle' }));
    fireEvent.click(screen.getByRole('button', { name: second.tr }));
    expect(screen.getByText(second.de)).toBeInTheDocument();
    expect(screen.getByText(/İşte anlamadığında/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Bitir' }));

    expect(screen.getByText('Gürültü eşiğin')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Devam' }));
    expect(onDone).toHaveBeenCalledWith(expect.objectContaining({ kind: 'noise', knew: 1, total: 2 }));
    await waitFor(() => expect(saved.attempts).toHaveLength(2));
    expect(saved.attempts.map((a) => a.correct)).toEqual([true, false]);
  });
});

describe('misafir dinleme cümleleri', () => {
  it('alanlar dolu, benzersiz, çeldiriciler doğru anlamdan farklı; Sie yok', () => {
    const ids = new Set(GUEST_LINES.map((l) => l.id));
    expect(ids.size).toBe(GUEST_LINES.length);
    for (const l of GUEST_LINES) {
      for (const v of [l.de, l.tr, l.en, ...l.distractors]) expect(v.trim(), l.id).not.toBe('');
      expect(new Set([l.tr, ...l.distractors]).size, l.id).toBe(3);
      expect(l.de, l.id).not.toMatch(/\b(Sie|Ihnen|Ihre[nmrs]?)\b/);
    }
  });
});
