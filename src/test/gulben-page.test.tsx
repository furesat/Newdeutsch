import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const state = vi.hoisted(() => ({ settings: { activeProfileId: 'gulben', language: 'tr' }, progress: { completedLessons: { 'm00-l1': true } as Record<string, boolean> } }));
vi.mock('@/store/useStore', () => ({ useStore: (select: (s: typeof state) => unknown) => select(state) }));
vi.mock('@/lib/tts', () => ({ speak: vi.fn() }));
import { speak } from '@/lib/tts';
import GulbenPlan from '@/pages/GulbenPlan';

describe('Gülben plan page', () => {
  it('lists weekly work, a bridge self-check and the A2 gate; marks persist per profile', () => {
    render(<MemoryRouter><GulbenPlan /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: 'Hızlandırılmış A1' })).toBeInTheDocument();
    expect(document.body.textContent).not.toContain('Gülben');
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

  it('shows explanations and interactive visuals in the bridges', () => {
    render(<MemoryRouter><GulbenPlan /></MemoryRouter>);
    expect(screen.getAllByText('Önce fikir').length).toBe(14);
    expect(screen.getAllByText('Sık yapılan hatalar').length).toBe(14);
    fireEvent.click(screen.getByRole('button', { name: 'ich war' }));
    expect(speak).toHaveBeenCalledWith('ich war');
    fireEvent.click(screen.getByRole('button', { name: 'weil' }));
    expect(screen.getByText(/bin en sona gider/)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: 'Akkusativ' })[0]);
    expect(screen.getByText(/Ich brauche den Stift/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Wohin?' }));
    expect(screen.getAllByText(/Ich lege das Buch auf/).length).toBeGreaterThan(0);
    fireEvent.click(within(screen.getByRole('group', { name: 'Zaman edatı' })).getByRole('button', { name: 'vor' }));
    expect(screen.getByText(/Vor drei Tagen war ich krank/)).toBeInTheDocument();
  });

  it('shows today with ten words and a next lesson', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 2, 12));
    render(<MemoryRouter><GulbenPlan /></MemoryRouter>);
    vi.useRealTimers();
    expect(screen.getByRole('heading', { name: /Bugün · 1\. hafta · 2\. gün/ })).toBeInTheDocument();
    expect(screen.getByText('Günün 10 kelimesi')).toBeInTheDocument();
    expect(screen.getByText(/Sıradaki ders/)).toBeInTheDocument();
  });

  it('recaps earlier bridges from week 2 on', () => {
    render(<MemoryRouter><GulbenPlan /></MemoryRouter>);
    expect(screen.getAllByText('Geçen haftaların tekrarı')).toHaveLength(7);
  });

  it('explains sein / haben / verb endings in the foundation section', () => {
    render(<MemoryRouter><GulbenPlan /></MemoryRouter>);
    expect(screen.getByText('Başlangıç: 5 temel taş')).toBeInTheDocument();
    expect(screen.getByText(/sein: Almancanın am \/ is \/ are/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'ich bin' }));
    expect(speak).toHaveBeenCalledWith('ich bin');
    expect(screen.getAllByText('Anladım')).toHaveLength(5);
  });
});
