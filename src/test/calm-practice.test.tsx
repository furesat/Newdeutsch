import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { EXPLAIN_TASKS, SPEAKING_CHUNKS } from '@/content/speaking';
import { REAL_LIFE_SCENARIOS } from '@/content/speaking/realLife';
import { LIVE_SCENARIOS, buildLiveInstruction } from '@/content/speaking/liveScenarios';
import { PRACTICE_COPY } from '@/content/speaking/practiceCopy';
import { defaultLearnerModel, normalizeLearnerModel } from '@/lib/labModel';
import { addAttempt } from '@/lib/db';

vi.mock('@/lib/db', () => ({
  addAttempt: vi.fn(async () => {}), addRecording: vi.fn(async () => {}),
  loadLabModel: vi.fn(async () => defaultLearnerModel()), saveLabTransfer: vi.fn(async () => {}),
}));
vi.mock('@/store/useStore', () => {
  const state = { settings: { activeProfileId: 'furkan' }, addXp: vi.fn(), markActiveToday: vi.fn() };
  return { useStore: (sel: (s: typeof state) => unknown) => sel(state) };
});
import { ExplainSession } from '@/features/speaking/Explain';
afterEach(() => vi.useRealTimers());

describe('Calm real-life rehearsal', () => {
  it('can finish after one round without speed grading; records actual elapsed time without a microphone', async () => {
    vi.useFakeTimers();
    const onDone = vi.fn();
    const task = EXPLAIN_TASKS.find((t) => t.id === 'real-wifi')!;
    render(<ExplainSession header={<h1>Prova</h1>} task={task} practiceMode="calm" onDone={onDone} />);
    expect(screen.getByText(PRACTICE_COPY.prepare.tr)).toBeInTheDocument();
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /Kaydı başlat/ })); });
    expect(screen.queryByText('120')).not.toBeInTheDocument();
    expect(screen.getByText(PRACTICE_COPY.speaking.tr)).toBeInTheDocument();
    await act(async () => { vi.advanceTimersByTime(20000); fireEvent.click(screen.getByRole('button', { name: 'Bitirdim' })); });
    fireEvent.click(screen.getByLabelText(task.points[0]));
    fireEvent.click(screen.getByRole('button', { name: PRACTICE_COPY.finish.tr }));
    expect(screen.getByText(PRACTICE_COPY.summary.tr)).toBeInTheDocument();
    expect(screen.getByText(PRACTICE_COPY.details.tr).closest('details')).not.toHaveAttribute('open');
    expect(addAttempt).toHaveBeenCalledWith(expect.objectContaining({ exerciseType: 'explain-calm', durationMs: 20000 }));
    fireEvent.click(screen.getByRole('button', { name: 'Devam' }));
    expect(onDone).toHaveBeenCalledWith({ kind: 'explain', total: 1 });
  });

  it('has complete translations and existing sentence frames; scenarios reach both practice surfaces', () => {
    const frameIds = new Set(SPEAKING_CHUNKS.map((s) => s.id));
    expect(REAL_LIFE_SCENARIOS).toHaveLength(8);
    for (const s of REAL_LIFE_SCENARIOS) {
      for (const value of [s.title, s.brief, s.transfer, ...s.points]) {
        for (const lang of ['tr', 'de', 'en'] as const) expect(value[lang].trim().length).toBeGreaterThan(3);
      }
      s.frames.forEach((id) => expect(frameIds.has(id), `${s.id}: ${id}`).toBe(true));
      expect(EXPLAIN_TASKS.some((task) => task.id === s.id)).toBe(true);
      const live = LIVE_SCENARIOS.find((task) => task.id === s.id)!;
      const instruction = buildLiveInstruction(live);
      expect(instruction).toContain(s.brief.de);
      expect(instruction).not.toContain('Du spielst einen Kollegen an der Rezeption');
      expect(instruction).toContain('Erzwinge kein Missverständnis');
    }
    for (const value of Object.values(PRACTICE_COPY)) expect(Object.keys(value).sort()).toEqual(['de', 'en', 'tr']);
  });

  it('normalizes optional transfer progress for backup/restore without changing old skill data', () => {
    const old = defaultLearnerModel();
    expect(normalizeLearnerModel(old)).toEqual(old);
    const transfer = { taskId: 'real-wifi', plannedAt: 1234, outcome: 'difficult' as const };
    const restored = normalizeLearnerModel(JSON.parse(JSON.stringify({ ...old, transfer })));
    expect(restored.transfer).toEqual(transfer);
    expect(restored.skills).toEqual(old.skills);
    expect(normalizeLearnerModel({ transfer: { taskId: '<bad>', plannedAt: NaN } }).transfer).toBeUndefined();
  });
});
