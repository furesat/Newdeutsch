import type { BotDifficulty } from '../types.js';
/** Cash values are in game lira. Reserve is emergency liquidity, horizon is opponent rolls.
 * Mistakes only alter lawful preferences, never credit, dice or affordability. */
export const STRATEGIES: Record<BotDifficulty, {
  reserve: number; forecast: number; monopoly: number; blocking: number; mistakes: number;
  buildChance: number; tradeMargin: number; auctionPremium: number;
}> = {
  very_easy: { reserve: 0, forecast: 0, monopoly: 0, blocking: 0, mistakes: 55, buildChance: 22, tradeMargin: -.55, auctionPremium: 1.4 },
  easy: { reserve: 60, forecast: 0, monopoly: .25, blocking: 0, mistakes: 22, buildChance: 65, tradeMargin: -.15, auctionPremium: 1.15 },
  medium: { reserve: 150, forecast: 1, monopoly: .7, blocking: .15, mistakes: 7, buildChance: 94, tradeMargin: .02, auctionPremium: .95 },
  hard: { reserve: 180, forecast: 2, monopoly: 1, blocking: .65, mistakes: 0, buildChance: 100, tradeMargin: .04, auctionPremium: 1 },
};
