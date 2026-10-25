// P1-02: writing tasks collect the learner's own text (draft kept), offer a self-check and a
// second version. Self-checks are recorded as self-report evidence, never as mastery.
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { EvidenceStore } from '@/lib/evidence';
import { emptyEvidenceStore } from '@/lib/evidence';
import { adoptLegacyOutput, emptyOutputStore, markSelfChecked, normalizeOutputStore, saveOutputDraft, type OutputStore } from '@/lib/outputs';
import { TaskBlockView } from '@/features/lesson/blocks';
import { levelOfTaskKey } from '@/features/lesson/WritingTask';
import { legacyBlockKeys } from '@/lib/lessonKeys';
import { COURSE, getLesson } from '@/content/course';
import { EvidenceSourceProvider } from '@/features/exercise/evidenceSource';

const box = vi.hoisted(() => ({ outputs: null as unknown as OutputStore, evidence: null as unknown as EvidenceStore }));
vi.mock('@/lib/db', async (orig) => ({
  ...(await orig<typeof import('@/lib/db')>()),
  loadOutputs: vi.fn(async () => box.outputs),
  updateOutputs: vi.fn(async (fn: (s: OutputStore) => OutputStore) => (box.outputs = fn(box.outputs))),
  updateEvidence: vi.fn(async (fn: (s: EvidenceStore) => EvidenceStore) => (box.evidence = fn(box.evidence))),
}));

const ai = vi.hoisted(() => ({ status: null as null | { configured: boolean; aiConfigured: boolean; authorized: boolean }, tasks: [] as unknown[] }));
vi.mock('@/lib/labAi', async (orig) => ({
  ...(await orig<typeof import('@/lib/labAi')>()),
  getAccessStatus: vi.fn(async () => ai.status),
  requestTranscriptFeedback: vi.fn(async (_t: string, task: unknown) => {
    ai.tasks.push(task);
    return 'network' as const;
  }),
}));

const block = { type: 'task' as const, instruction: 'Dünü 5 cümleyle yaz.' };
const flush = () => act(async () => undefined);

beforeEach(() => {
  cleanup();
  box.outputs = emptyOutputStore();
  box.evidence = emptyEvidenceStore();
  ai.status = null;
  ai.tasks = [];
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

  it('after the self-check, optional AI feedback uses the lesson level and the learner text', async () => {
    ai.status = { configured: true, aiConfigured: true, authorized: true };
    box.outputs = saveOutputDraft(emptyOutputStore(), 'a2-m01-l1#7', 'Gestern habe ich eingekauft.', 1);
    box.outputs = markSelfChecked(box.outputs, 'a2-m01-l1#7', [0]);
    view();
    await flush();
    await flush();
    fireEvent.click(screen.getByRole('button', { name: /geri bildirim/i }));
    await flush();
    expect(ai.tasks[0]).toMatchObject({ context: 'lesson', level: 'A2', title: 'Dünü 5 cümleyle yaz.' });
  });

  it('shows no AI feedback when AI is not configured', async () => {
    box.outputs = saveOutputDraft(emptyOutputStore(), 'a2-m01-l1#7', 'Gestern habe ich eingekauft.', 1);
    box.outputs = markSelfChecked(box.outputs, 'a2-m01-l1#7', [0]);
    view();
    await flush();
    await flush();
    expect(screen.queryByRole('button', { name: /geri bildirim/i })).toBeNull();
  });
});

describe('drafts saved while practice blocks sat before speaking', () => {
  it('maps the moved steps of shifted lessons to their old key', () => {
    const l = getLesson('m01-l1')!.lesson;
    const task = l.blocks.findIndex((b) => b.type === 'task');
    expect(legacyBlockKeys('m01', l, task)).toEqual([`m01-l1#${task + 1}`]);
    expect(legacyBlockKeys('m01', l, 0)).toEqual([]);
    expect(legacyBlockKeys('m10', COURSE.modules.find((m) => m.id === 'm10')!.lessons[0], task)).toEqual([]);
  });
  it('adopts the newer draft and drops the old key', () => {
    const old = saveOutputDraft(emptyOutputStore(), 'k#12', 'Ich heiße Mert.', 5);
    const moved = adoptLegacyOutput(old, 'k#11', ['k#12']);
    expect(moved.items['k#11']?.text).toBe('Ich heiße Mert.');
    expect(moved.items['k#12']).toBeUndefined();
    const both = saveOutputDraft(old, 'k#11', 'Neuer Text.', 9);
    expect(adoptLegacyOutput(both, 'k#11', ['k#12'])).toBe(both);
  });
  it('the writing task shows a draft saved under the old key', async () => {
    box.outputs = saveOutputDraft(emptyOutputStore(), 'a2-m01-l1#8', 'Ich war im Kino.', 1);
    render(<TaskBlockView block={block} taskKey="a2-m01-l1#7" legacyKeys={['a2-m01-l1#8']} />);
    await flush();
    expect((screen.getByRole('textbox') as HTMLTextAreaElement).value).toBe('Ich war im Kino.');
    expect(box.outputs.items['a2-m01-l1#7']?.text).toBe('Ich war im Kino.');
  });
});

describe('levelOfTaskKey', () => {
  it('reads the course level from the lesson id', () => {
    expect(levelOfTaskKey('m03-l2#4')).toBe('A1');
    expect(levelOfTaskKey('m00-l1#1')).toBe('A1');
    expect(levelOfTaskKey('a2-m01-l1#7')).toBe('A2');
    expect(levelOfTaskKey('b1-m12-l3#2')).toBe('B1');
  });
});
