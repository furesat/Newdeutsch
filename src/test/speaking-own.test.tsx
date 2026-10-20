// P1-02 / §6.5: speaking blocks ask for the learner's own answer. With a microphone it is
// recorded on the page only; without one the learner writes and speaking stays "not assessed".
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { emptyEvidenceStore, type EvidenceStore } from '@/lib/evidence';
import { EvidenceSourceProvider } from '@/features/exercise/evidenceSource';

const box = vi.hoisted(() => ({ evidence: null as unknown as EvidenceStore, mic: false }));
vi.mock('@/lib/db', async (orig) => ({
  ...(await orig<typeof import('@/lib/db')>()),
  updateEvidence: vi.fn(async (fn: (s: EvidenceStore) => EvidenceStore) => (box.evidence = fn(box.evidence))),
}));
vi.mock('@/lib/vad', async (orig) => ({ ...(await orig<typeof import('@/lib/vad')>()), micSupported: () => box.mic }));
vi.mock('@/lib/recorder', async (orig) => ({ ...(await orig<typeof import('@/lib/recorder')>()), recorderSupported: () => box.mic }));
vi.mock('@/features/speaking/useTimedRecording', async () => {
  const React = await import('react');
  return {
  useTimedRecording: () => {
    const [status, setStatus] = React.useState<'idle' | 'recording'>('idle');
    return {
      status,
      micError: false,
      start: async () => setStatus('recording'),
      stop: async () => {
        setStatus('idle');
        return { startedAt: 0, durationMs: 4000, metrics: null, blob: new Blob(['x'], { type: 'audio/webm' }) };
      },
      release: () => {},
    };
  },
  };
});

import { SpeakingBlockView } from '@/features/lesson/blocks';

const block = { type: 'speaking' as const, prompt: 'Stell dich vor: Name, Stadt, Beruf.', modelPhrases: ['Ich heiße Lena. = Adım Lena.'] };
const flush = () => act(async () => undefined);
const view = () =>
  render(
    <EvidenceSourceProvider value={{ source: 'lesson', ref: 'm01-l1', level: 'A1' }}>
      <SpeakingBlockView block={block} speakKey="m01-l1#5" />
    </EvidenceSourceProvider>,
  );

beforeEach(() => {
  cleanup();
  box.evidence = emptyEvidenceStore();
  globalThis.URL.createObjectURL = vi.fn(() => 'blob:x');
  globalThis.URL.revokeObjectURL = vi.fn();
});

describe('own spoken answer', () => {
  it('without a microphone: write instead, speaking stays not assessed', async () => {
    box.mic = false;
    view();
    expect(screen.getByText(/Konuşma becerin bu yolla ölçülmez/)).toBeInTheDocument();
    fireEvent.change(screen.getByRole('textbox', { name: /Cevabını yaz/ }), { target: { value: 'Ich heiße Ali. Ich wohne in Wien.' } });
    fireEvent.click(screen.getByRole('button', { name: /Kaydet/ }));
    await flush();
    expect(box.evidence.items[0]).toMatchObject({ skill: 'writing', evaluation: 'self-report', validForMastery: false });
    expect(box.evidence.items.some((e) => e.skill === 'spoken-production')).toBe(false);
  });

  it('with a microphone: record, listen back, self-check → spoken self-report', async () => {
    box.mic = true;
    view();
    fireEvent.click(screen.getByRole('button', { name: /Cevabını kaydet/ }));
    await flush();
    fireEvent.click(screen.getByRole('button', { name: /Durdur/ }));
    await flush();
    expect(screen.getByLabelText(/Kaydın/)).toBeInTheDocument();
    const checks = screen.getAllByRole('checkbox');
    fireEvent.click(checks[0]);
    fireEvent.click(checks[1]);
    fireEvent.click(screen.getByRole('button', { name: /Öz kontrolü kaydet/ }));
    await flush();
    expect(box.evidence.items[0]).toMatchObject({ skill: 'spoken-production', evaluation: 'self-report', validForMastery: false, selfScore: 0.5 });
    expect(screen.getByText(/yalnızca bu sayfada kalır/)).toBeInTheDocument();
  });
});
