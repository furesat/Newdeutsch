import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { addPlayer, applyAction, createGame, DEFAULT_SETTINGS, fromPublicView, toPublicView } from '../engine';
import { api } from '../realtime/api';
import { useRoom, type RoomApi } from '../realtime/useRoom';
import { Game } from '../ui/Game';
import { HomeScreen, LobbyScreen } from '../ui/Screens';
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
  it('starts the bot heartbeat promptly when START replaces a pending lobby poll', async () => {
    vi.useFakeTimers();
    try {
      const v = view(); v.players[1].kind = 'bot'; v.players[1].difficulty = 'hard';
      const playing = { roomId: 'abcdefghjk', version: 2, seat: 0, view: v, presence: [], realtime: null, reactions: [], serverTime: NOW };
      const lobby = { ...playing, version: 1, view: { ...v, status: 'lobby' as const } };
      const state = vi.spyOn(api, 'state').mockResolvedValue(lobby);
      vi.spyOn(api, 'command').mockResolvedValue(playing);
      const session = { roomId: 'abcdefghjk', token: 'test', seat: 0, name: 'Host', savedAt: NOW };
      const lost = vi.fn();
      const hook = renderHook(() => useRoom(session, lost));
      await act(async () => {});
      state.mockResolvedValue(playing);
      await act(async () => { await hook.result.current.send({ type: 'START' }); });
      const calls = state.mock.calls.length;
      await act(async () => { await vi.advanceTimersByTimeAsync(650); });
      expect(state.mock.calls.length).toBeGreaterThan(calls);
      hook.unmount();
      expect(vi.getTimerCount()).toBe(0);
    } finally { vi.useRealTimers(); }
  });

  it('creates independent bot difficulties from the new seat setup UI', async () => {
    const create = vi.spyOn(api, 'create').mockResolvedValue({ roomId: 'abcdefghjk', token: 'test', invite: 'invite' } as Awaited<ReturnType<typeof api.create>>);
    render(<HomeScreen go={vi.fn()} theme="mixed" setTheme={vi.fn()} />);
    fireEvent.change(screen.getByLabelText('Adın'), { target: { value: 'Host' } });
    fireEvent.change(screen.getByLabelText('Toplam oyuncu'), { target: { value: '4' } });
    fireEvent.change(screen.getByLabelText('Koltuk 3'), { target: { value: 'bot' } });
    fireEvent.change(document.getElementById('ew-seat-2-difficulty')!, { target: { value: 'very_easy' } });
    fireEvent.change(screen.getByLabelText('Koltuk 4'), { target: { value: 'bot' } });
    fireEvent.change(document.getElementById('ew-seat-3-difficulty')!, { target: { value: 'hard' } });
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Masayı kur' })); });
    expect(create).toHaveBeenCalledWith('Host', 'rocket', 'mixed', expect.arrayContaining([
      expect.objectContaining({ kind: 'bot', difficulty: 'very_easy' }), expect.objectContaining({ kind: 'bot', difficulty: 'hard' }),
    ]));
  });
  it('keeps the host\'s unapplied seat edits when a guest joins', () => {
    const lobbyView = (guestJoined: boolean) => {
      const v = view(); v.status = 'lobby';
      v.players[1].joined = guestJoined; v.players[2].kind = 'bot'; v.players[2].difficulty = 'medium'; v.players[3].joined = false;
      return v;
    };
    const roomFor = (v: ReturnType<typeof view>, version: number): RoomApi => ({ snap: { roomId: 'abcdefghjk', version, seat: 0, view: v, presence: [], realtime: null, reactions: [], serverTime: NOW }, conn: 'live', error: null, busy: false, fresh: [], reactions: [], send: vi.fn(async () => true), react: vi.fn(async () => {}), refresh: vi.fn(async () => {}), clearError: vi.fn() });
    const session = { roomId: 'abcdefghjk', token: 'test', seat: 0, name: 'Host', savedAt: NOW };
    const { rerender } = render(<LobbyScreen room={roomFor(lobbyView(false), 3)} session={session} go={vi.fn()} />);
    fireEvent.change(document.getElementById('ew-seat-2-difficulty')!, { target: { value: 'hard' } });
    rerender(<LobbyScreen room={roomFor(lobbyView(true), 4)} session={session} go={vi.fn()} />);
    expect(document.getElementById('ew-seat-2-difficulty')).toHaveValue('hard');
    expect(document.getElementById('ew-seat-1-kind')).toBeDisabled();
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
  it('can offer a trade to the third opponent instead of a fixed index', async () => {
    const v = view(), send = vi.fn(async () => true);
    render(<TradeSheet g={{ view: v, eng: fromPublicView(v), me: 0, busy: false, send }} onClose={vi.fn()} />);
    fireEvent.change(screen.getByLabelText('Takas ortağı'), { target: { value: '3' } });
    fireEvent.change(document.getElementById('cash-0')!, { target: { value: '10' } });
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Teklifi gönder' })); });
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ type: 'PROPOSE_TRADE', to: 3, give: expect.objectContaining({ cash: 10 }) }));
  });
});
