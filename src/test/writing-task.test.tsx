// P1-02: writing tasks collect the learner's own text (draft kept), offer a self-check and a
// second version. Self-checks are recorded as self-report evidence, never as mastery.
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { EvidenceStore } from '@/lib/evidence';
import { emptyEvidenceStore } from '@/lib/evidence';
import { emptyOutputStore, normalizeOutputStore, saveOutputDraft, type OutputStore } from '@/lib/outputs';
import { TaskBlockView } from '@/features/lesson/blocks';
import { EvidenceSourceProvider } from '@/features/exercise/evidenceSource';

const box = vi.hoisted(() => ({ outputs: null as unknown as OutputStore, evidence: null as unknown as EvidenceStore }));
vi.mock('@/lib/db', async (orig) => ({
  ...(await orig<typeof import('@/lib/db')>()),
  loadOutputs: vi.fn(async () => box.outputs),
  updateOutputs: vi.fn(async (fn: (s: OutputStore) => OutputStore) => (box.outputs = fn(box.outputs))),
  updateEvidence: vi.fn(async (fn: (s: EvidenceStore) => EvidenceStore) => (box.evidence = fn(box.evidence))),
}));

const block = { type: 'task' as const, instruction: 'Dünü 5 cümleyle yaz.' };
const flush = () => act(async () => undefined);

beforeEach(() => {
  cleanup();
  box.outputs = emptyOutputStore();
  box.evidence = emptyEvidenceStore();
});

const view = () =>
  render(
    <EvidenceSourceProvider value={{ source: 'lesson', ref: 'a2-m01-l1', level: 'A2' }}>
      <TaskBlockView block={block} taskKey="a2-m01-l1#7" />
    </EvidenceSourceProvider>,
  );

describe('output store', () => {
  it('keeps the first version and validates stored data', () => {
    let s = saveOutputDraft(emptyOutputStore(), 'k', 'Ich habe eingekauft.', 1);
    s = saveOutputDraft(s, 'k', 'Ich habe gestern eingekauft.', 2);
    expect(s.items.k).toMatchObject({ text: 'Ich habe gestern eingekauft.', createdAt: 1, updatedAt: 2 });
    expect(normalizeOutputStore({ items: { k: { text: 5 }, j: { text: 'ok', createdAt: 1, updatedAt: 1 } } }).items).toEqual({ j: expect.objectContaining({ text: 'ok' }) });
  });
});

describe('writing task', () => {
  it('learner writes, the draft is saved, then self-checks and revises', async () => {
    view();
    await flush();
    const area = screen.getByRole('textbox', { name: /Kendi metnin/ });
    expect(area).toHaveAttribute('lang', 'de');
    fireEvent.change(area, { target: { value: 'Gestern habe ich eingekauft. Dann habe ich angerufen.' } });
    fireEvent.blur(area);
    await flush();
    expect(box.outputs.items['a2-m01-l1#7'].text).toContain('eingekauft');
    expect(screen.getByText(/8 kelime/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Bitirdim, kontrol et/ }));
    const boxes = screen.getAllByRole('checkbox');
    expect(boxes.length).toBeGreaterThanOrEqual(4);
    fireEvent.click(boxes[0]);
    fireEvent.click(boxes[1]);
    fireEvent.click(screen.getByRole('button', { name: /Kontrolü kaydet/ }));
    await flush();
    expect(box.evidence.items[0]).toMatchObject({ source: 'writing', skill: 'writing', strength: 'production', evaluation: 'self-report', validForMastery: false });
    expect(box.outputs.items['a2-m01-l1#7'].selfCheck).toHaveLength(2);

    fireEvent.click(screen.getByRole('button', { name: /İkinci sürüm/ }));
    const area2 = screen.getByRole('textbox', { name: /Kendi metnin/ });
    fireEvent.change(area2, { target: { value: 'Gestern habe ich eingekauft. Danach habe ich meine Mutter angerufen.' } });
    fireEvent.click(screen.getByRole('button', { name: /Düzeltmeyi kaydet/ }));
    await flush();
    expect(box.outputs.items['a2-m01-l1#7']).toMatchObject({ firstText: 'Gestern habe ich eingekauft. Dann habe ich angerufen.', revisions: 1 });
  });

  it('reopening the lesson shows the saved text', async () => {
    box.outputs = saveOutputDraft(emptyOutputStore(), 'a2-m01-l1#7', 'Ich war im Park.', 1);
    view();
    await flush();
    expect(screen.getByRole('textbox', { name: /Kendi metnin/ })).toHaveValue('Ich war im Park.');
  });
});
