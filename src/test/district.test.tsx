import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/brain/load', () => ({ loadBrain: vi.fn(async () => { throw new Error('no idb'); }) }));

import Curriculum from '@/pages/Curriculum';
import { COURSE } from '@/content/course';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe('curriculum neighbourhood view', () => {
  it('switches to the district, every module is a labelled link to its page, and the choice is remembered', async () => {
    render(<MemoryRouter><Curriculum /></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: 'Mahalle' }));
    const group = await screen.findByRole('group', { name: /Wien-Viertel/ });
    const links = group.querySelectorAll('a');
    expect(links).toHaveLength(COURSE.modules.length);
    expect(screen.getByRole('link', { name: /^Ordination — .*: 0\/3 ders, ışıklar %0$/ })).toHaveAttribute('href', '/module/m11');
    expect(localStorage.getItem('deutschweg:curriculum-view')).toBe('map');
    fireEvent.click(screen.getByRole('button', { name: 'Liste' }));
    expect(screen.queryByRole('group', { name: /Wien-Viertel/ })).toBeNull();
  });

  it('the street shows Vienna right now (phase · season)', async () => {
    const { District } = await import('@/features/district/District');
    render(<MemoryRouter><District course={COURSE} now={new Date(Date.UTC(2026, 11, 10, 20))} /></MemoryRouter>);
    expect(await screen.findByText(/Viyana'da şimdi: gece · kış/)).toHaveTextContent('Advent pazarları');
  });
});
