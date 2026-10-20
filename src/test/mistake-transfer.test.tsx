// §5.6: after a mistake is answered correctly, a different item from the same lesson checks
// the topic (transfer evidence); the repeated item itself is not mastery evidence.
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { emptyEvidenceStore, type EvidenceStore } from '@/lib/evidence';
import { COURSE_A2 } from '@/content/a2';
import { addMistake, emptyMistakeStore, type MistakeStore } from '@/lib/mistakes';
import { setAzureVoice } from '@/lib/tts';
import type { MultipleChoice } from '@/types/content';

const box = vi.hoisted(() => ({ evidence: null as unknown as EvidenceStore, mistakes: null as unknown as MistakeStore }));
vi.mock('@/lib/db', async (orig) => ({
  ...(await orig<typeof import('@/lib/db')>()),
  saveProgress: vi.fn(async () => undefined),
  updateMistakes: vi.fn(async (fn: (s: MistakeStore) => MistakeStore) => (box.mistakes = fn(box.mistakes))),
  updateEvidence: vi.fn(async (fn: (s: EvidenceStore) => EvidenceStore) => (box.evidence = fn(box.evidence))),
}));
vi.mock('@/lib/sync', async (orig) => ({ ...(await orig<typeof import('@/lib/sync')>()), triggerSync: vi.fn() }));
beforeAll(() => setAzureVoice(false));

import { MistakeSession } from '@/pages/Mistakes';

describe('mistake → transfer item', () => {
  it('correct re-answer opens a different item from the same lesson; both are recorded with their own source', async () => {
    const lesson = COURSE_A2.modules[0].lessons[0];
    const mcs = lesson.blocks.flatMap((b) => (b.type === 'exercise' ? b.items : [])).filter((i): i is MultipleChoice => i.kind === 'mc');
    const wrong = mcs[0];
    box.evidence = emptyEvidenceStore();
    box.mistakes = addMistake(emptyMistakeStore(), { source: 'lesson', ref: lesson.id, item: wrong });
    const m = box.mistakes.items[0];
    render(
      <MemoryRouter>
        <MistakeSession items={[m]} onExit={() => {}} />
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('button', { name: wrong.options[wrong.correctIndex] }));
    fireEvent.click(screen.getByRole('button', { name: 'Kontrol et' }));
    fireEvent.click(screen.getByRole('button', { name: 'Devam' }));
    await act(async () => undefined);
    expect(await screen.findByText('Aynı konudan yeni bir soru')).toBeInTheDocument();
    expect(box.evidence.items[0]).toMatchObject({ source: 'mistake-review', validForMastery: false });
    // answer the transfer item (any option) → evidence with source transfer, then the summary.
    const opts = screen.getAllByRole('button').filter((b) => b.hasAttribute('aria-pressed'));
    if (opts.length) fireEvent.click(opts[0]);
    else fireEvent.change(screen.getAllByRole('textbox')[0], { target: { value: 'x' } });
    fireEvent.click(screen.getByRole('button', { name: 'Kontrol et' }));
    await act(async () => undefined);
    expect(box.evidence.items[1]).toMatchObject({ source: 'transfer', ref: lesson.id });
    fireEvent.click(screen.getByRole('button', { name: 'Devam' }));
    expect(await screen.findByText('Tekrar bitti!')).toBeInTheDocument();
    cleanup();
  });
});
