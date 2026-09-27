import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';

const attempts = vi.hoisted(() => [] as Array<Record<string, unknown>>);
vi.mock('@/lib/db', () => ({
  addAttempt: vi.fn(async (a: Record<string, unknown>) => {
    attempts.push(a);
  }),
}));
vi.mock('@/store/useStore', () => {
  const state = { markActiveToday: () => {}, addXp: () => {} };
  return { useStore: (sel: (s: typeof state) => unknown) => sel(state) };
});

import { SpeakerEarSession } from '@/features/speaking/SpeakerEar';
import { GUEST_LINES } from '@/content/speaking';

const requested: string[] = [];

beforeEach(() => {
  requested.length = 0;
  attempts.length = 0;
  vi.stubGlobal(
    'fetch',
    vi.fn(async (u: string) => {
      requested.push(u);
      return new Response(new Blob(['mp3'], { type: 'audio/mpeg' }));
    }),
  );
  URL.createObjectURL = vi.fn(() => 'blob:x');
  URL.revokeObjectURL = vi.fn();
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function (this: HTMLMediaElement) {
    setTimeout(() => this.onended?.(new Event('ended')), 0);
    return Promise.resolve();
  });
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('Konuşmacı kulağı', () => {
  it('3 farklı sesi indirir; yanlışta ikinci sesle tekrar sorar; sonuç ilk dinlemeye göre', async () => {
    const onDone = vi.fn();
    render(<SpeakerEarSession header={null} count={1} onDone={onDone} />);
    expect(await screen.findByText('Was hast du verstanden?')).toBeInTheDocument();
    const voices = requested.map((u) => new URL(u, 'http://x').searchParams.get('voice'));
    expect(new Set(voices).size).toBe(3);
    expect(voices[0]).toMatch(/^de-AT-/);

    fireEvent.click(screen.getByRole('button', { name: 'Anlamadım' }));
    expect(await screen.findByText(/Başka biri söyledi/)).toBeInTheDocument();
    expect(attempts[0]).toMatchObject({ exerciseType: 'speaker-ear', correct: false });

    // İkinci denemede doğru cevap → metin + üç ses karşılaştırması.
    const line = GUEST_LINES.find((l) => [l.tr, ...l.distractors].every((t) => screen.queryByRole('button', { name: t })))!;
    fireEvent.click(screen.getByRole('button', { name: line.tr }));
    expect(await screen.findByText(line.de)).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /konuşmacıyı dinle/ })).toHaveLength(3);

    fireEvent.click(screen.getByRole('button', { name: 'Bitir' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Devam' }));
    expect(onDone).toHaveBeenCalledWith({ kind: 'ear', knew: 0, total: 1 });
  });

  it('ses servisi yoksa boş durum; oturumda yerel alternatife düşer', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 401 })));
    const { unmount } = render(<SpeakerEarSession header={null} count={1} onDone={() => {}} />);
    expect(await screen.findByText('Ses servisi gerekli')).toBeInTheDocument();
    unmount();
    render(<SpeakerEarSession header={null} count={1} onDone={() => {}} fallback={<p>yerel liste</p>} />);
    await waitFor(() => expect(screen.getByText('yerel liste')).toBeInTheDocument());
    await act(async () => {});
  });
});
