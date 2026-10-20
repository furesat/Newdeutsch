import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

vi.mock('@/lib/db', () => ({ EVIDENCE_EVENT: 'x', loadEvidence: vi.fn(async () => ({ v: 1, items: [] })) }));
import { LearningMetricsCard } from '@/features/profile/LearningMetricsCard';

describe('LearningMetricsCard', () => {
  it('shows an honest empty state and the local-only note', async () => {
    render(<LearningMetricsCard />);
    expect(await screen.findByText(/Henüz ölçülmüş cevap yok/)).toBeInTheDocument();
    expect(screen.getByText(/hiçbir yere gönderilmez/)).toBeInTheDocument();
  });

  it('shows first-try rate, delayed successes and per-skill counts', () => {
    render(
      <LearningMetricsCard
        metrics={{ answers: 4, firstTryRate: 2 / 3, helpRate: 0.25, productions: 1, delayedSuccesses: 1, activeDays: 4, bySkill: { listening: { right: 3, total: 4 } } }}
      />,
    );
    expect(screen.getByText('İlk denemede yardımsız doğru').nextSibling).toHaveTextContent('%67');
    expect(screen.getByText('Dinleme').nextSibling).toHaveTextContent('3 / 4');
    expect(screen.getByText('4 ölçülmüş cevap')).toBeInTheDocument();
  });
});
