import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { COURSE } from '@/content/course';
import { buildBrain } from '@/lib/brain/model';

const NOW = Date.now();
vi.mock('@/lib/brain/load', () => ({
  loadBrain: vi.fn(async () =>
    buildBrain({
      now: NOW,
      cards: [{ id: 'v:m01:hund', front: 'köpek', back: 'der Hund', moduleId: 'm01', ease: 2.5, intervalDays: 2, dueAt: NOW - 4 * 86_400_000, reps: 3, lapses: 1, createdAt: 0 }],
    }),
  ),
}));
vi.mock('@/features/mistakes/useMistakes', () => ({ useDueMistakeCount: () => 2 }));
vi.mock('@/features/journey/useJourney', () => ({ useJourney: () => ({ dailyGoalMinutes: 15 }) }));

import { SessionPlanCard, defaultMinutes } from '@/features/home/SessionPlanCard';

afterEach(() => {
  cleanup();
  sessionStorage.clear();
});

describe('home: "how many minutes do you have today?"', () => {
  it('default follows the daily goal (nearest choice)', () => {
    expect(defaultMinutes(15)).toBe(12);
    expect(defaultMinutes(25)).toBe(20);
    expect(defaultMinutes(undefined)).toBe(12);
  });

  it('shows a plan from the brain, changes with the chosen minutes and marks opened blocks as done', async () => {
    render(
      <MemoryRouter>
        <SessionPlanCard />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'Bugün kaç dakikan var?' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: '12 dk' })).toBeChecked();
    expect(screen.getByRole('group', { name: 'Süre seç' })).toBeInTheDocument();
    const mistakes = await screen.findByRole('link', { name: /2 hata seni bekliyor/ });
    expect(mistakes).toHaveAttribute('href', '/mistakes');
    expect(screen.getByRole('link', { name: /Unutmak üzere olduğun 1 kelime/ })).toHaveAttribute('href', '/review');
    expect(screen.queryByRole('link', { name: /Yeni ders/ })).toBeNull();

    fireEvent.click(screen.getByRole('radio', { name: '30 dk' }));
    const first = COURSE.modules[0].lessons[0];
    await waitFor(() => expect(screen.getByRole('link', { name: new RegExp(`Yeni ders: ${first.title}`) })).toHaveAttribute('href', `/lesson/${first.id}`));

    fireEvent.click(mistakes);
    expect(screen.getByRole('link', { name: /2 hata seni bekliyor.*Yapıldı/ })).toBeInTheDocument();
  });
});

describe('home plan card states', () => {
  it('says so when the plan cannot be built', async () => {
    const { loadBrain } = await import('@/lib/brain/load');
    vi.mocked(loadBrain).mockRejectedValueOnce(new Error('idb'));
    render(
      <MemoryRouter>
        <SessionPlanCard />
      </MemoryRouter>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Plan hazırlanıyor');
    expect(await screen.findByRole('alert')).toHaveTextContent('Plan şu an hazırlanamadı');
  });
});
