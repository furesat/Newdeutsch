import { tile, unmortgageCost } from '../board.js';
import { canDo } from '../engine.js';
import type { Action, GameState, Rng } from '../types.js';
import { auctionAction } from './auction.js';
import { completion, difficulty, propertyValue, reserve } from './evaluator.js';
import { invest, rescueDebt } from './finance.js';
import { rentExposure } from './risk.js';
import { STRATEGIES } from './strategies.js';
import { proposeTrade, respondTrade } from './trade.js';

/** Side-effect-free planning. No deck order, seat tokens, persistence, clock or live dice access. */
export function planBotAction(state: GameState, seat: number, rng: Rng): Action | null {
  const player = state.players[seat];
  if (!player || player.kind !== 'bot' || player.bankrupt || state.status !== 'playing') return null;
  // Discard secret queues before any evaluation or legality preview. Only public card counts remain.
  const s: GameState = { ...state, decks: { chance: [], community: [] }, recent: [] };
  const candidate = (): Action | null => {
    if (s.phase.kind === 'debt') return respondTrade(s, seat, rng) ?? rescueDebt(s, seat, rng);
    if (s.phase.kind === 'auction') return auctionAction(s, seat, rng);
    const reply = respondTrade(s, seat, rng);
    if (reply) return reply;
    const choice = s.mortgageChoices.find(m => m.seat === seat);
    if (choice) return { type: 'MORTGAGE_CHOICE', tile: choice.tile, lift: player.cash - unmortgageCost(choice.tile) >= reserve(s, seat) };
    if (s.turn.seat !== seat) return null;
    const strategy = STRATEGIES[difficulty(s, seat)];
    if (s.phase.kind === 'buy') {
      const i = s.phase.tile, price = tile(i).price!, cashAfter = player.cash - price;
      if (cashAfter < 0) return { type: 'DECLINE' };
      if (difficulty(s, seat) === 'very_easy') return { type: rng.int(100) < 65 ? 'BUY' : 'DECLINE' };
      const keep = reserve(s, seat) * (completion(s, seat, i) ? .45 : 1);
      // .7: an unowned street declined here usually goes to auction anyway; with one opponent the old .9
      // made medium/hard bots decline ~80 % of offers (visit weight is low), then win the auction cheap.
      const good = cashAfter >= keep && propertyValue(s, seat, i) >= price * .7;
      const mistake = rng.int(100) < strategy.mistakes;
      return { type: good !== mistake ? 'BUY' : 'DECLINE' };
    }
    if (s.phase.kind !== 'awaitRoll' && s.phase.kind !== 'postRoll') return null;
    if (player.inJail && s.phase.kind === 'awaitRoll') {
      // Forecast the board as if released: paying or using a card makes odd sums reachable too.
      const released: GameState = { ...s, players: s.players.map(p => p.seat === seat ? { ...p, inJail: false } : p) };
      const lateDanger = strategy.forecast && rentExposure(released, seat, strategy.forecast).expected > 45;
      if (!lateDanger) {
        if (player.jailCards.length) return { type: 'USE_JAIL_CARD' };
        if (player.cash - s.settings.jailFine > reserve(s, seat) && rng.int(100) >= strategy.mistakes) return { type: 'PAY_JAIL' };
      }
    }
    const investment = invest(s, seat, rng);
    if (investment) return investment;
    const trade = proposeTrade(s, seat);
    if (trade) return trade;
    return s.phase.kind === 'awaitRoll' || s.phase.canRollAgain ? { type: 'ROLL' } : { type: 'END_TURN' };
  };
  const action = candidate();
  // Legality never changes dice: ROLL validation is phase-only; actual RNG belongs to applyAction on the server.
  if (action && canDo(s, seat, action)) return action;
  return null;
}
