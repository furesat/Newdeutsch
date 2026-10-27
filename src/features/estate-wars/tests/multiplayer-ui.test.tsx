import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { addPlayer, applyAction, createGame, DEFAULT_SETTINGS, fromPublicView, toPublicView } from '../engine';
import { api } from '../realtime/api';
import type { RoomApi } from '../realtime/useRoom';
import { Game } from '../ui/Game';
import { HomeScreen } from '../ui/Screens';
import { TradeSheet } from '../ui/Trade';
import { NOW, scripted } from './helpers';
function view() {
  let s = createGame({ name: 'Host', pawn: 'rocket' }, NOW, { ...DEFAULT_SETTINGS, maxPlayers: 4 });
  for (const [index, pawn] of ['crown', 'anchor', 'tulip'].entries()) s = addPlayer(s, { name: `Opponent${index + 1}`, pawn }, NOW).state;
  for (let seat = 0; seat < 4; seat++) s = applyAction(s, seat, { type: 'SET_READY', ready: true }, scripted([]), NOW);
  s = applyAction(s, 0, { type: 'START' }, scripted([6, 5, 1, 2, 1, 3, 1, 4]), NOW);
  return toPublicView(s);
}
beforeEach(() => { vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} }); });
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });
describe('multiplayer UI', () => {
  it('creates independent bot difficulties from the new seat setup UI', async () => {
    const create = vi.spyOn(api, 'create').mockResolvedValue({ roomId: 'abcdefghjk', token: 'test', invite: 'invite' } as Awaited<ReturnType<typeof api.create>>);
    render(<HomeScreen go={vi.fn()} theme="mixed" setTheme={vi.fn()} />);
    fireEvent.change(screen.getByLabelText('Adın'), { target: { value: 'Host' } });
    fireEvent.change(screen.getByLabelText('Toplam oyuncu'), { target: { value: '4' } });
    fireEvent.change(screen.getByLabelText('Koltuk 3'), { target: { value: 'bot' } });
    fireEvent.change(document.getElementById('ew-seat-2-difficulty')!, { target: { value: 'very_easy' } });
    fireEvent.change(screen.getByLabelText('Koltuk 4'), { target: { value: 'bot' } });
    fireEvent.change(document.getElementById('ew-seat-3-difficulty')!, { target: { value: 'hard' } });
    fireEvent.click(screen.getByRole('button', { name: 'Masayı kur' }));
    expect(create).toHaveBeenCalledWith('Host', 'rocket', 'mixed', expect.arrayContaining([
      expect.objectContaining({ kind: 'bot', difficulty: 'very_easy' }), expect.objectContaining({ kind: 'bot', difficulty: 'hard' }),
    ]));
  });
  it('shows four cards, bot difficulty and no fake offline warnings for bots', () => {
    const v = view(); v.players.slice(1).forEach(p => { p.kind = 'bot'; p.difficulty = 'hard'; });
    const room: RoomApi = { snap: { roomId: 'abcdefghjk', version: 1, seat: 0, view: v, presence: [], realtime: null, reactions: [], serverTime: NOW }, conn: 'live', error: null, busy: false, fresh: [], reactions: [], send: vi.fn(async () => true), react: vi.fn(async () => {}), refresh: vi.fn(async () => {}), clearError: vi.fn() };
    const { container } = render(<Game room={room} onHome={vi.fn()} onResign={vi.fn()} />);
    expect(container.querySelectorAll('.ew-player-card')).toHaveLength(4);
    expect(container.querySelector('.ew-player-grid')).toHaveAttribute('data-count', '4');
    expect(screen.getAllByText('Akıllı')).toHaveLength(3);
    expect(screen.queryByLabelText('bağlantı yok')).not.toBeInTheDocument();
  });
  it('can offer a trade to the third opponent instead of a fixed index', () => {
    const v = view(), send = vi.fn(async () => true);
    render(<TradeSheet g={{ view: v, eng: fromPublicView(v), me: 0, busy: false, send }} onClose={vi.fn()} />);
    fireEvent.change(screen.getByLabelText('Takas ortağı'), { target: { value: '3' } });
    fireEvent.change(document.getElementById('cash-0')!, { target: { value: '10' } });
    fireEvent.click(screen.getByRole('button', { name: 'Teklifi gönder' }));
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ type: 'PROPOSE_TRADE', to: 3, give: expect.objectContaining({ cash: 10 }) }));
  });
});
