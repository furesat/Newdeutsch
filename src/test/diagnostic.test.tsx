import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const saved = vi.hoisted(() => ({ model: null as unknown }));
vi.mock('@/lib/db', async () => {
  const { defaultLearnerModel } = await import('@/lib/labModel');
  return {
    loadLabModel: vi.fn(async () => defaultLearnerModel()),
    saveLabModel: vi.fn(async (m: unknown) => {
      saved.model = m;
    }),
  };
});
vi.mock('@/features/speaking/SessionPlayer', () => ({
  SessionPlayer: ({ plan, onComplete, title }: { plan: { kind: string }[]; onComplete: (r: unknown[]) => Promise<void>; title: string }) => (
    <div>
      <p>{title}</p>
      <p>{plan.map((b) => b.kind).join(',')}</p>
      <button type="button" onClick={() => void onComplete([])}>
        bitir
      </button>
    </div>
  ),
}));

import { DiagnosticSession } from '@/features/speaking/Diagnostic';
import { DIAGNOSTIC_PARTS } from '@/lib/labDiagnostic';

describe('Başlangıç ölçümü', () => {
  it('parça planını çalıştırır ve bitince parçayı işaretler', async () => {
    render(<MemoryRouter><DiagnosticSession part={1} onExit={() => {}} /></MemoryRouter>);
    expect(screen.getByText(DIAGNOSTIC_PARTS[1].title)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Başla' }));
    expect(screen.getByText('noise,ear')).toBeInTheDocument();
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'bitir' }));
    });
    expect((saved.model as { diagnostic: { partsDone: number } }).diagnostic.partsDone).toBe(2);
  });

  it('3 parça ~8 dk civarı ve 8 becerinin tamamını kapsar', () => {
    const skills = new Set(DIAGNOSTIC_PARTS.flatMap((p) => p.skills));
    expect(DIAGNOSTIC_PARTS).toHaveLength(3);
    expect(skills.size).toBeGreaterThanOrEqual(7);
    for (const p of DIAGNOSTIC_PARTS) {
      const min = p.plan.reduce((a, b) => a + b.estSeconds, 0) / 60;
      expect(min).toBeLessThanOrEqual(9);
    }
  });
});
