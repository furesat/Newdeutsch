import { DEFAULT_SETTINGS } from './board.js';
import type { GameState } from './types.js';
/** Old v1 saves remain two-player human games. No remapping of seats or ownership. */
export function normalizeGameState(state: GameState): GameState {
  return {
    ...state, settings: { ...DEFAULT_SETTINGS, ...state.settings },
    players: state.players.map(p => ({ ...p, kind: p.kind === 'bot' ? 'bot' : 'human', joined: p.joined !== false,
      ...(p.kind === 'bot' ? { difficulty: p.difficulty ?? 'medium', ready: true } : {}) })),
  };
}
