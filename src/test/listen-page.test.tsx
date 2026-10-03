import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

const calls: string[] = [];
let pauses = 0;
vi.mock('@/lib/speechPlayer', () => ({
  playSpeech: vi.fn(async (text: string, opts: { lang: string }) => {
    calls.push(`${opts.lang}:${text}`);
  }),
  // The first item's three pauses pass; afterwards a pause waits until it is aborted.
  waitAudio: vi.fn(
    (_ms: number, signal: AbortSignal) =>
      new Promise<void>((resolve, reject) => {
        if (++pauses <= 3) return resolve();
        signal.addEventListener('abort', () => reject(new DOMException('x', 'AbortError')), { once: true });
      }),
  ),
}));
vi.mock('@/features/music/MusicPlayer', () => ({
  useMusicPlayer: () => ({ controls: { pause: vi.fn() } }),
}));
vi.mock('@/lib/tts', () => ({ stopSpeaking: vi.fn() }));

import Listen from '@/pages/Listen';
import { useStore } from '@/store/useStore';

afterEach(() => {
  cleanup();
  calls.length = 0;
  pauses = 0;
});

const flush = () => act(async () => {
  await new Promise((r) => setTimeout(r, 10));
});

describe('Yolda Almanca', () => {
  it('plays German → Turkish → German, moves on, and pauses', async () => {
    useStore.setState((s) => ({
      progress: { ...s.progress, unlockedModules: ['m00', 'm01'] },
      settings: { ...s.settings, ttsAccent: 'de-AT', useAzureVoice: true },
    }));
    render(
      <MemoryRouter>
        <Listen />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByLabelText('Diyaloglar'));
    fireEvent.click(screen.getByRole('button', { name: /Başlat/ }));
    await flush();
    expect(calls.slice(0, 3)).toEqual(['de-AT:Hallo', 'tr-TR:merhaba', 'de-AT:Hallo']);
    expect(calls[3]).toMatch(/^de-AT:/);
    expect(screen.getByText(/^2\//)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Duraklat' }));
    await flush();
    expect(screen.getByRole('button', { name: 'Oynat' })).toBeInTheDocument();
    const n = calls.length;
    fireEvent.click(screen.getByRole('button', { name: 'Sonraki' }));
    await flush();
    expect(calls.length).toBe(n); // paused: skipping does not start audio
    expect(screen.getByText(/^3\//)).toBeInTheDocument();
  });
});
