import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { toPublicView } from '../engine';
import { Game } from '../ui/Game';
import { started } from './helpers';
import type { RoomApi } from '../realtime/useRoom';

const playerRoom = (seat: number): RoomApi => {
  const view = toPublicView(started());
  return {
    snap: {
      roomId: 'abcdefghjk',
      version: 1,
      seat,
      view,
      presence: [{ seat: 0, lastSeen: 123 }, { seat: 1, lastSeen: 123 }],
      reactions: [],
      realtime: null,
      serverTime: 123,
    },
    conn: 'live',
    error: null,
    busy: false,
    fresh: [],
    reactions: [],
    send: vi.fn(async () => true),
    react: vi.fn(async () => undefined),
    refresh: vi.fn(async () => undefined),
    clearError: vi.fn(),
  };
};

describe('Estate Wars compact turn UI', () => {
  beforeEach(() => {
    vi.stubGlobal('ResizeObserver', class {
      observe() {}
      unobserve() {}
      disconnect() {}
    });
  });
  afterEach(() => { vi.unstubAllGlobals(); });

  it('clearly highlights the current player while hiding the passive waiting box', () => {
    render(<Game room={playerRoom(1)} onHome={vi.fn()} onResign={vi.fn()} />);
    expect(screen.getByLabelText(/Furkan, şu an oynuyor/)).toHaveAttribute('data-turn', 'true');
    expect(screen.getByLabelText(/Gülben, sırasını bekliyor/)).toHaveAttribute('data-turn', 'false');
    expect(screen.getByText('🎲 SIRA')).toBeInTheDocument();
    expect(screen.queryByText(/Furkan oynuyor/)).not.toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Oyun menüsü' })).toBeInTheDocument();
  });

  it('offers a keyboard-accessible slider, fit reset and dismissal without losing the menu', () => {
    localStorage.removeItem('estate-wars:board-zoom');
    render(<Game room={playerRoom(0)} onHome={vi.fn()} onResign={vi.fn()} />);
    const trigger = screen.getByRole('button', { name: 'Tahta yakınlaştırma' });
    fireEvent.click(trigger);
    const slider = screen.getByRole('slider', { name: 'Tahta yakınlaştırma' });
    expect(slider).toHaveFocus();
    expect(slider).toHaveAttribute('step', '5');
    fireEvent.blur(slider, { relatedTarget: null });
    expect(screen.getByRole('slider')).toBeInTheDocument();
    fireEvent.change(slider, { target: { value: '175' } });
    expect(localStorage.getItem('estate-wars:board-zoom')).toBe('1.75');
    expect(trigger).toHaveTextContent('175%');
    fireEvent.click(screen.getByRole('button', { name: 'Sığdır' }));
    expect(trigger).toHaveTextContent('100%');
    fireEvent.keyDown(slider, { key: 'Escape' });
    expect(screen.queryByRole('slider')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    fireEvent.click(trigger);
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole('slider')).not.toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Oyun menüsü' })).toBeInTheDocument();
  });
});
