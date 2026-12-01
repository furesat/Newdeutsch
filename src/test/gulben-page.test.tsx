import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const state = vi.hoisted(() => ({ settings: { activeProfileId: 'gulben', language: 'tr' }, progress: { completedLessons: { 'm00-l1': true } as Record<string, boolean> } }));
vi.mock('@/store/useStore', () => ({ useStore: (select: (s: typeof state) => unknown) => select(state) }));
import GulbenPlan from '@/pages/GulbenPlan';

describe('Gülben plan page', () => {
  it('lists weekly work, a bridge self-check and the A2 gate; marks persist per profile', () => {
    render(<MemoryRouter><GulbenPlan /></MemoryRouter>);
    expect(screen.getAllByText('Bu haftanın işleri').length).toBe(8);
    expect(screen.getAllByText(/A2’ye köprü/).length).toBeGreaterThanOrEqual(8);
    expect(screen.getByText('A2 kapı kontrolü')).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: 'waren' })[0]);
    expect(screen.getByText(/✓ Doğru/)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: 'wart' })[0]);
    expect(screen.getByText(/✗ Tekrar dene/)).toBeInTheDocument();
    const box = screen.getAllByLabelText('Köprüyü bitirdim')[0] as HTMLInputElement;
    fireEvent.click(box);
    expect(box.checked).toBe(true);
    expect(localStorage.getItem('deutschweg:gulben-plan:v1:gulben')).toContain('bridge:0');
  });
});
