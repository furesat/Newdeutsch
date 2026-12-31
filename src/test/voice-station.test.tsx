import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';

const attempts = vi.hoisted(() => [] as Array<Record<string, unknown>>);
const voice = vi.hoisted(() => ({
  id: 'v1',
  profileId: 'p',
  lineId: 'ear-a03',
  speaker: 'Resi · Salzburg',
  accent: 'de-AT' as const,
  consent: true as const,
  createdAt: 1,
  mimeType: 'audio/webm',
  durationMs: 2000,
  blob: new Blob(['x'], { type: 'audio/webm' }),
}));
vi.mock('@/lib/db', () => ({
  addAttempt: vi.fn(async (a: Record<string, unknown>) => {
    attempts.push(a);
  }),
  getAttemptsSince: vi.fn(async () => []),
  voicesForLines: vi.fn(async () => new Map([[voice.lineId, [voice]]])),
  listVoices: vi.fn(async () => [voice]),
  addVoice: vi.fn(async () => {}),
  deleteVoice: vi.fn(async () => {}),
  deleteAllVoices: vi.fn(async () => 0),
}));
vi.mock('@/store/useStore', () => {
  const state = { markActiveToday: () => {}, addXp: () => {} };
  return { useStore: (sel: (s: typeof state) => unknown) => sel(state) };
});

import { SpeakerEarSession } from '@/features/speaking/SpeakerEar';
import { VoiceStation } from '@/features/speaking/VoiceStation';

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

describe('real voices', () => {
  it('a recorded line is played first with the real voice; synthetic voices remain for comparison', async () => {
    render(<SpeakerEarSession header={null} count={1} prefer={[voice.lineId]} onDone={() => {}} />);
    expect(await screen.findByText('Was hast du verstanden?')).toBeInTheDocument();
    expect(requested).toHaveLength(3); // synthetic takes are fetched, one is replaced by the real voice
    fireEvent.click(screen.getByRole('button', { name: 'Dolapta askı kalmamış.' }));
    expect(attempts[0]).toMatchObject({ contentId: voice.lineId, accent: 'de-AT', correct: true });
    expect(await screen.findByText('Resi · Salzburg')).toBeInTheDocument();
    expect(screen.getByText('Gerçek ses')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /konuşmacıyı dinle/ })).toHaveLength(3);
  });

  it('station: recording needs a name and consent; saved voices are listed', async () => {
    vi.stubGlobal('MediaRecorder', function () {} as unknown as typeof MediaRecorder);
    render(<VoiceStation header={null} />);
    expect(await screen.findByText('Resi · Salzburg · Avusturya')).toBeInTheDocument();
    const rec = screen.getByRole('button', { name: /Kaydet \(en fazla 20 sn\)/ });
    expect(rec).toBeDisabled();
    fireEvent.change(screen.getByLabelText('Konuşan kişi'), { target: { value: 'Vinzenz' } });
    expect(rec).toBeDisabled();
    fireEvent.click(screen.getByLabelText(/izin verdi/));
    expect(rec).toBeEnabled();
  });
});
