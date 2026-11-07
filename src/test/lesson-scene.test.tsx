import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/brain/load', () => ({ loadBrain: vi.fn(async () => { throw new Error('no idb'); }) }));

import { COURSE } from '@/content/course';
import { SceneSlot } from '@/features/district/SceneSlot';
import { LessonScene } from '@/features/district/LessonScene';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

const doctor = COURSE.modules.find((m) => m.id === 'm11')!;

describe('lesson inside the building scene', () => {
  it('list view: no scene', () => {
    const { container } = render(<SceneSlot module={doctor} />);
    expect(container.querySelector('figure')).toBeNull();
  });

  it('neighbourhood view: the module page opens in its building, with Vienna time and season', async () => {
    localStorage.setItem('deutschweg:curriculum-view', 'map');
    render(<SceneSlot module={doctor} />);
    expect(await screen.findByRole('figure', { name: /Sahne: Ordination, Viyana/ })).toBeInTheDocument();
  });

  it('shows the building sign and the Vienna moment', () => {
    render(<LessonScene module={doctor} now={new Date(Date.UTC(2026, 6, 1, 10))} />);
    expect(screen.getByRole('figure', { name: 'Sahne: Ordination, Viyana, gündüz, yaz' })).toHaveTextContent('Ordination');
    expect(screen.getByText('Viyana · gündüz · yaz')).toBeInTheDocument();
  });
});
