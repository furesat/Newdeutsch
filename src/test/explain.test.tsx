import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { EXPLAIN_TASKS, SPEAKING_CHUNKS } from '@/content/speaking';

vi.mock('@/lib/db', () => ({ addAttempt: vi.fn(async () => {}), addRecording: vi.fn(async () => {}) }));
vi.mock('@/store/useStore', () => {
  const state = { addXp: vi.fn(), markActiveToday: vi.fn() };
  return { useStore: (sel: (s: typeof state) => unknown) => sel(state) };
});

import { EXPLAIN_ROUNDS_S, ExplainSession } from '@/features/speaking/Explain';

describe('Explain It + Repeat Better', () => {
  it('3 tur: çerçeveler sadece ilk turda, süre dolunca tur biter, karşılaştırma ve sonuç bildirimi', async () => {
    vi.useFakeTimers();
    const onDone = vi.fn();
    const task = EXPLAIN_TASKS[0];
    render(<ExplainSession header={<h1>Explain It</h1>} task={task} onDone={onDone} />);
    const frame = SPEAKING_CHUNKS.find((c) => c.id === task.frameIds[0])!;

    for (let r = 0; r < EXPLAIN_ROUNDS_S.length; r++) {
      if (r === 0) expect(screen.getByText(`„${frame.de}"`)).toBeInTheDocument();
      else expect(screen.queryByText(`„${frame.de}"`)).not.toBeInTheDocument();
      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: /Kaydı başlat/ }));
      });
      await act(async () => {
        vi.advanceTimersByTime(EXPLAIN_ROUNDS_S[r] * 1000);
      });
      // mikrofon yok (jsdom): ölçüm yok ama kapsam işaretlenebilir
      fireEvent.click(screen.getByLabelText(task.points[0]));
      fireEvent.click(screen.getByRole('button', { name: r === 2 ? 'Karşılaştırmayı gör' : /Sonraki tur/ }));
    }
    expect(screen.getByText(/3 tur karşılaştırması/)).toBeInTheDocument();
    expect(screen.getAllByText(`1/${task.points.length}`)).toHaveLength(3);
    fireEvent.click(screen.getByRole('button', { name: 'Devam' }));
    expect(onDone).toHaveBeenCalledWith(expect.objectContaining({ kind: 'explain', explainScore: 25, total: 3 }));
    vi.useRealTimers();
  });

  it('görevler dolu; çerçeve kalıpları bankada var', () => {
    const ids = new Set(SPEAKING_CHUNKS.map((c) => c.id));
    expect(new Set(EXPLAIN_TASKS.map((t) => t.id)).size).toBe(EXPLAIN_TASKS.length);
    for (const t of EXPLAIN_TASKS) {
      expect(t.points.length, t.id).toBeGreaterThanOrEqual(3);
      for (const f of t.frameIds) expect(ids.has(f), `${t.id}:${f}`).toBe(true);
    }
  });
});
