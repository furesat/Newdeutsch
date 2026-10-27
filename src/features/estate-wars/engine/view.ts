// Estate Wars — what a player may see. Deck order is secret (no peeking at upcoming cards).
import type { GameState } from './types';

export type PublicState = Omit<GameState, 'decks' | 'recent' | 'botProgress'> & { decks: { chance: number; community: number } };

export function toPublicView(s: GameState): PublicState {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { decks, recent, botProgress, ...rest } = s;
  return { ...rest, decks: { chance: decks.chance.length, community: decks.community.length } };
}

/** Rebuild an engine-shaped state from a public view (deck contents are placeholders: client checks only). */
export function fromPublicView(v: PublicState): GameState {
  return {
    ...v,
    decks: { chance: Array.from({ length: v.decks.chance }, () => 'c07'), community: Array.from({ length: v.decks.community }, () => 'k07') },
    recent: [],
  };
}

