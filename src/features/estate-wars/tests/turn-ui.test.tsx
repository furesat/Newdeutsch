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

  it('offers a centred three-stage board zoom without losing the menu', () => {
    render(<Game room={playerRoom(0)} onHome={vi.fn()} onResign={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Tahtayı yakınlaştır' }));
    expect(screen.getByText('140%')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Tahtayı yakınlaştır' }));
    expect(screen.getByText('180%')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Tahtayı ekrana sığdır' }));
    expect(screen.getByText('100%')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Oyun menüsü' })).toBeInTheDocument();
  });
});
