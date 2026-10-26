import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { toPublicView } from '../engine';
import { Game } from '../ui/Game';
import { started } from './helpers';
import type { RoomApi } from '../realtime/useRoom';

const room = (): RoomApi => ({
  snap: {
    roomId: 'abcdefghjk', version: 1, seat: 0, view: toPublicView(started()),
    presence: [{ seat: 0, lastSeen: 1 }, { seat: 1, lastSeen: 1 }],
    realtime: null, reactions: [], serverTime: 1,
  },
  conn: 'live', busy: false, error: null, fresh: [], reactions: [],
  send: vi.fn(async () => true),
  react: vi.fn(async () => undefined),
  refresh: vi.fn(async () => undefined),
  clearError: vi.fn(),
});

describe('Estate Wars board sizing on narrow portrait phones', () => {
  const width = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'clientWidth');
  const height = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'clientHeight');

  beforeEach(() => {
    vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} });
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query.includes('orientation: portrait'), media: query,
      addEventListener: vi.fn(), removeEventListener: vi.fn(),
    }));
    Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, get: () => 360 });
    Object.defineProperty(HTMLElement.prototype, 'clientHeight', { configurable: true, get: () => 200 });
  });

  afterEach(() => {
    if (width) Object.defineProperty(HTMLElement.prototype, 'clientWidth', width);
    else delete (HTMLElement.prototype as unknown as Record<string, unknown>).clientWidth;
    if (height) Object.defineProperty(HTMLElement.prototype, 'clientHeight', height);
    else delete (HTMLElement.prototype as unknown as Record<string, unknown>).clientHeight;
    vi.unstubAllGlobals();
  });

  it('prioritizes full phone WIDTH over available height and allows vertical board scrolling', () => {
    // matchMedia lives on window in jsdom; using a stub makes the test independent of a real browser.
    window.matchMedia = (globalThis.matchMedia as typeof window.matchMedia);
    const { container } = render(<Game room={room()} onHome={vi.fn()} onResign={vi.fn()} />);
    const board = container.querySelector('.ew-board-wrap') as HTMLElement;
    expect(board).toBeTruthy();
    expect(board.style.width).toBe('360px'); // (360 - 12) + 12px frame stays inside the viewport
    expect(container.querySelector('.ew-board-box')).toHaveClass('overflow-auto');
    expect(screen.getByRole('navigation', { name: 'Oyun menüsü' })).toBeInTheDocument();
  });
});

