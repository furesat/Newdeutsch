import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';

const attempts = vi.hoisted(() => [] as Array<Record<string, unknown>>);
vi.mock('@/lib/db', () => ({
  addAttempt: vi.fn(async (a: Record<string, unknown>) => {
    attempts.push(a);
  }),
  getAttemptsSince: vi.fn(async () => []),
}));
vi.mock('@/store/useStore', () => {
  const state = { markActiveToday: () => {}, addXp: () => {} };
  return { useStore: (sel: (s: typeof state) => unknown) => sel(state) };
});

import { SpeakerEarSession } from '@/features/speaking/SpeakerEar';
import { ALL_EAR_LINES } from '@/lib/earTrainer';

const requested: string[] = [];

beforeEach(() => {
  requested.length = 0;
  attempts.length = 0;
  vi.stubGlobal(
    'fetch',
    vi.fn(async (u: string) => {
      requested.push(u);
      // jsdom'un Blob'u Node'un Response'una verilemez; uygulamanın okuduğu iki alanı vermek yeter.
      return { ok: true, blob: async () => new Blob(['mp3'], { type: 'audio/mpeg' }) };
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
    expect(attempts[0]).toMatchObject({ exerciseType: 'speaker-ear', correct: false, earTask: 'meaning' });
    expect(attempts[0].accent).toBe('de-AT');

    // İkinci denemede doğru cevap → metin + üç ses karşılaştırması.
    const line = ALL_EAR_LINES.find((l) => [l.tr, ...l.distractors].every((t) => screen.queryByRole('button', { name: t })))!;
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

  it('aksan görevi: üç aksandan birer ses, ikinci şans yok, doğru aksan işaretlenir', async () => {
    const onDone = vi.fn();
    render(<SpeakerEarSession header={null} count={1} options={{ task: 'accent', dialect: false, phone: false }} onDone={onDone} />);
    expect(await screen.findByText('Bu konuşmacı nereden?')).toBeInTheDocument();
    const voices = requested.map((u) => new URL(u, 'http://x').searchParams.get('voice')!);
    expect(new Set(voices.map((v) => v.slice(0, 5))).size).toBe(3);
    const label = { 'de-AT': 'Avusturya', 'de-DE': 'Almanya', 'de-CH': 'İsviçre' }[voices[0].slice(0, 5)]!;
    fireEvent.click(screen.getByRole('button', { name: label }));
    expect(attempts[0]).toMatchObject({ earTask: 'accent', correct: true, accent: voices[0].slice(0, 5) });
    fireEvent.click(await screen.findByRole('button', { name: 'Bitir' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Devam' }));
    expect(onDone).toHaveBeenCalledWith({ kind: 'ear', knew: 1, total: 1 });
  });

  it('ana bilgi görevi: anahtar sorusu ve seçenekleri gösterilir', async () => {
    render(<SpeakerEarSession header={null} count={1} options={{ task: 'detail', dialect: false, phone: false }} onDone={() => {}} />);
    const line = await waitFor(() => {
      const l = ALL_EAR_LINES.find((x) => x.key && screen.queryByText(x.key.q));
      expect(l).toBeTruthy();
      return l!;
    });
    fireEvent.click(screen.getByRole('button', { name: line.key!.options[0] }));
    expect(attempts[0]).toMatchObject({ earTask: 'detail', correct: true });
    expect(await screen.findByText(line.de)).toBeInTheDocument();
  });

  it('deneysel Gemini aksanı ikinci dinleme olarak eklenir; başarısız olursa Azure ile devam', async () => {
    render(<SpeakerEarSession header={null} count={1} options={{ task: 'meaning', dialect: false, phone: false, gemini: 'salzburg' }} onDone={() => {}} />);
    expect(await screen.findByText('Was hast du verstanden?')).toBeInTheDocument();
    expect(requested.filter((u) => u.includes('/api/lab-tts'))).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: 'Anlamadım' }));
    expect(await screen.findByText(/Başka biri söyledi/)).toBeInTheDocument();
    const line = ALL_EAR_LINES.find((l) => [l.tr, ...l.distractors].every((t) => screen.queryByRole('button', { name: t })))!;
    fireEvent.click(await screen.findByRole('button', { name: line.tr }));
    expect(await screen.findByText('Gemini · Salzburg tarzı')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /konuşmacıyı dinle/ })).toHaveLength(3);
  });
});
