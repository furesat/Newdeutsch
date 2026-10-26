// Estate Wars — pure rule helpers: ownership, rent, buildings, mortgages, wealth.
import { GROUP_TILES, RAIL_RENT, UTILITY_MULTIPLIER, isOwnable, mortgageValue, tile, unmortgageCost } from './board.js';
import type { GameState, GroupId, PropState } from './types';

export function propOf(s: GameState, index: number): PropState {
  const p = s.props[String(index)];
  if (!p) throw new Error(`not ownable ${index}`);
  return p;
}

export function groupOf(index: number): GroupId {
  const g = tile(index).group;
  if (!g) throw new Error(`no group ${index}`);
  return g;
}

export function ownedBy(s: GameState, seat: number): number[] {
  return Object.keys(s.props)
    .map(Number)
    .filter((i) => s.props[String(i)].owner === seat)
    .sort((a, b) => a - b);
}

export function ownsGroup(s: GameState, seat: number, group: GroupId): boolean {
  return GROUP_TILES[group].every((i) => propOf(s, i).owner === seat);
}

export function groupBuildings(s: GameState, group: GroupId): number {
  return GROUP_TILES[group].reduce((n, i) => n + propOf(s, i).houses, 0);
}

export function countOwnedInGroup(s: GameState, seat: number, group: GroupId): number {
  return GROUP_TILES[group].filter((i) => propOf(s, i).owner === seat).length;
}

export interface RentContext {
  /** Dice that moved the player (utilities). */
  dice: [number, number] | null;
  /** Card: pay twice the railway rent. */
  railDouble?: boolean;
  /** Card: utilities charge 10 × this dice total regardless of how many are owned. */
  utilityTen?: number;
}

/** Rent the visitor owes for landing on `index` (0 when unowned or mortgaged). */
export function calculateRent(s: GameState, index: number, ctx: RentContext): number {
  if (!isOwnable(index)) return 0;
  const p = propOf(s, index);
  if (p.owner === null || p.mortgaged) return 0;
  const t = tile(index);
  if (t.kind === 'street') {
    const rent = t.rent!;
    if (p.houses > 0) return rent[p.houses];
    // Owning the whole colour group doubles the rent of unimproved lots.
    return ownsGroup(s, p.owner, t.group!) ? rent[0] * 2 : rent[0];
  }
  if (t.kind === 'rail') {
    const base = RAIL_RENT[countOwnedInGroup(s, p.owner, 'rail')];
    return ctx.railDouble ? base * 2 : base;
  }
  // Utility
  if (ctx.utilityTen !== undefined) return ctx.utilityTen * 10;
  const total = ctx.dice ? ctx.dice[0] + ctx.dice[1] : 0;
  return total * UTILITY_MULTIPLIER[countOwnedInGroup(s, p.owner, 'utility')];
}

export type Check = { ok: true } | { ok: false; reason: string };
const ok: Check = { ok: true };
const no = (reason: string): Check => ({ ok: false, reason });

/** Can `seat` add one building level on `index`? (cash checked separately with `cash`). */
export function checkBuild(s: GameState, seat: number, index: number, opts: { ignoreCash?: boolean; ignoreStock?: boolean } = {}): Check {
  const t = tile(index);
  if (t.kind !== 'street') return no('Bu alana bina yapılamaz.');
  const p = propOf(s, index);
  if (p.owner !== seat) return no('Bu arsa senin değil.');
  const g = t.group!;
  if (!ownsGroup(s, seat, g)) return no('Önce renk grubunun tamamına sahip olmalısın.');
  const members = GROUP_TILES[g].map((i) => propOf(s, i));
  if (members.some((m) => m.mortgaged)) return no('Grupta ipotekli arsa varken inşaat yapılamaz.');
  if (p.houses >= 5) return no('Bu arsada zaten otel var.');
  const min = Math.min(...members.map((m) => m.houses));
  if (p.houses > min) return no('Dengeli inşaat: önce gruptaki diğer arsalara ev yap.');
  if (!opts.ignoreStock) {
    if (p.houses < 4 && s.bank.houses <= 0) return no('Bankada ev kalmadı.');
    if (p.houses === 4 && s.bank.hotels <= 0) return no('Bankada otel kalmadı.');
  }
  if (!opts.ignoreCash && s.players[seat].cash < t.houseCost!) return no('Yeterli paran yok.');
  return ok;
}

export function checkSellBuilding(s: GameState, seat: number, index: number): Check {
  const t = tile(index);
  if (t.kind !== 'street') return no('Bu alanda bina yok.');
  const p = propOf(s, index);
  if (p.owner !== seat) return no('Bu arsa senin değil.');
  if (p.houses === 0) return no('Bu arsada bina yok.');
  const max = Math.max(...GROUP_TILES[t.group!].map((i) => propOf(s, i).houses));
  if (p.houses < max) return no('Dengeli satış: önce en çok binası olan arsadan sat.');
  if (p.houses === 5 && s.bank.houses < 4) return no('Bankada oteli eve çevirecek 4 ev yok. Gruptaki tüm binaları birlikte satabilirsin.');
  return ok;
}

export function checkMortgage(s: GameState, seat: number, index: number): Check {
  if (!isOwnable(index)) return no('Bu alan ipotek edilemez.');
  const p = propOf(s, index);
  if (p.owner !== seat) return no('Bu mülk senin değil.');
  if (p.mortgaged) return no('Zaten ipotekli.');
  const t = tile(index);
  if (t.kind === 'street' && groupBuildings(s, t.group!) > 0) return no('Önce bu renk grubundaki binaları satmalısın.');
  return ok;
}

export function checkUnmortgage(s: GameState, seat: number, index: number): Check {
  if (!isOwnable(index)) return no('Bu alan ipotekli olamaz.');
  const p = propOf(s, index);
  if (p.owner !== seat) return no('Bu mülk senin değil.');
  if (!p.mortgaged) return no('Bu mülk ipotekli değil.');
  if (s.players[seat].cash < unmortgageCost(index)) return no('İpoteği kaldırmak için yeterli paran yok.');
  return ok;
}

/** Half of everything ever paid for the buildings on a street. */
export function buildingRefund(index: number, level: number): number {
  return (level * tile(index).houseCost!) / 2;
}

export function buildingCounts(s: GameState, seat: number): { houses: number; hotels: number } {
  let houses = 0;
  let hotels = 0;
  for (const i of ownedBy(s, seat)) {
    const h = propOf(s, i).houses;
    if (h === 5) hotels++;
    else houses += h;
  }
  return { houses, hotels };
}

/** Everything a player could raise right now: cash + selling all buildings + mortgaging all free property. */
export function liquidationValue(s: GameState, seat: number): number {
  let total = s.players[seat].cash;
  for (const i of ownedBy(s, seat)) {
    const p = propOf(s, i);
    if (p.houses > 0) total += buildingRefund(i, p.houses);
    if (!p.mortgaged) total += mortgageValue(i);
  }
  return total;
}

/** Cash + property at price (mortgaged at price − loan) + buildings at cost. */
export function netWorth(s: GameState, seat: number): number {
  let total = s.players[seat].cash;
  for (const i of ownedBy(s, seat)) {
    const p = propOf(s, i);
    const t = tile(i);
    total += p.mortgaged ? (t.price ?? 0) - mortgageValue(i) : (t.price ?? 0);
    if (p.houses > 0) total += p.houses * t.houseCost!;
  }
  return total;
}

export function activeSeats(s: GameState): number[] {
  return s.players.filter((p) => !p.bankrupt).map((p) => p.seat);
}
