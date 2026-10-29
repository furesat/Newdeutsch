// Estate Wars — shared game types (pure data, no I/O). Imported by the client and by api/estate.ts.
import type { Msg } from './messages.js';

export type TileKind = 'go' | 'street' | 'rail' | 'utility' | 'chance' | 'community' | 'tax' | 'jail' | 'parking' | 'gotojail';
export type GroupId = 'brown' | 'sky' | 'pink' | 'orange' | 'red' | 'yellow' | 'green' | 'navy' | 'rail' | 'utility';
export type DeckId = 'chance' | 'community';

export interface Tile {
  index: number;
  kind: TileKind;
  name: string;
  short: string;
  group?: GroupId;
  price?: number;
  /** Streets: [base, 1 house, 2, 3, 4, hotel]. */
  rent?: [number, number, number, number, number, number];
  houseCost?: number;
  tax?: number;
}

export type CardEffect =
  | { type: 'money'; amount: number }
  | { type: 'moveTo'; tile: number; passGo: boolean }
  | { type: 'back'; steps: number }
  | { type: 'nearest'; kind: 'rail' | 'utility' }
  | { type: 'jail' }
  | { type: 'jailFree' }
  | { type: 'repairs'; perHouse: number; perHotel: number }
  | { type: 'payEach'; amount: number }
  | { type: 'collectEach'; amount: number };

export interface Card {
  id: string;
  deck: DeckId;
  title: string;
  text: string;
  effect: CardEffect;
}

export interface PlayerStats {
  rentPaid: number;
  rentReceived: number;
  passedGo: number;
  trades: number;
  bought: number;
  built: number;
}

export type BotDifficulty = 'very_easy' | 'easy' | 'medium' | 'hard';
export interface LobbySlot { kind: 'human' | 'bot'; name?: string; pawn?: string; difficulty?: BotDifficulty; color?: string }
export interface BotProgress { nextAt: number; step: number; tradeTurns: Record<string, number>; offers: string[] }

export interface PlayerState {
  /** Missing on old saves means a joined human. */
  kind?: 'human' | 'bot';
  joined?: boolean;
  difficulty?: BotDifficulty;
  seat: number;
  name: string;
  pawn: string;
  color: string;
  cash: number;
  position: number;
  inJail: boolean;
  /** Failed doubles attempts in jail (0–2). */
  jailTurns: number;
  /** Card ids of held "get out of jail" cards. */
  jailCards: string[];
  bankrupt: boolean;
  ready: boolean;
  stats: PlayerStats;
}

export interface PropState {
  owner: number | null;
  mortgaged: boolean;
  /** 0–4 houses, 5 = hotel (streets only). */
  houses: number;
}

export type Creditor = number | 'bank';

/** What happens once a pending payment has been settled. */
export type Continuation =
  | { kind: 'afterMove' }
  | { kind: 'payments'; payments: { from: number; to: number; amount: number }[]; reason: string; why?: Msg }
  | { kind: 'jailMove'; dice: [number, number] }
  | { kind: 'resume'; phase: Phase };

export interface TradeSide {
  cash: number;
  props: number[];
  jailCards: string[];
}

export interface TradeOffer {
  id: string;
  rev: number;
  from: number;
  to: number;
  give: TradeSide;
  get: TradeSide;
  createdAt: number;
}

export type Phase =
  | { kind: 'lobby' }
  | { kind: 'awaitRoll' }
  | { kind: 'buy'; tile: number }
  | {
      kind: 'auction';
      /** Property auction (tile) or building auction for scarce bank stock. */
      lot: { type: 'property'; tile: number } | { type: 'building'; building: 'house' | 'hotel' };
      high: number;
      highBidder: number | null;
      /** Seats that withdrew. */
      passed: number[];
      /** Building auctions: target street per bidder (seat → tile). */
      targets: Record<string, number>;
      minBid: number;
      then: Continuation;
      /** Server clock (ms) when the auction closes; every bid pushes it out. Older saves have none (no timer). */
      endsAt?: number;
    }
  | { kind: 'debt'; debtor: number; creditor: Creditor; amount: number; reason: string; why?: Msg; then: Continuation; rent?: boolean }
  | { kind: 'postRoll'; canRollAgain: boolean }
  | { kind: 'over' };

export type LogKind =
  | 'info'
  | 'dice'
  | 'move'
  | 'money'
  | 'buy'
  | 'auction'
  | 'build'
  | 'sell'
  | 'mortgage'
  | 'card'
  | 'jail'
  | 'trade'
  | 'turn'
  | 'bankrupt'
  | 'win';

export interface LogEntry {
  seq: number;
  at: number;
  kind: LogKind;
  text: string;
  seat?: number;
  dice?: [number, number];
  from?: number;
  to?: number;
  /** Movement style for animations. */
  path?: 'forward' | 'back' | 'jump';
  amount?: number;
  tile?: number;
  card?: string;
  /** Key + parameters of `text`, so each reader sees it in their own language (older entries have only `text`). */
  msg?: Msg;
}

export type MapTheme = 'mixed' | 'cyprus' | 'austria' | 'istanbul';

export interface Settings {
  /** Regional display skin shared across the room; older games omit this field. */
  mapTheme?: MapTheme;
  mode: 'classic';
  startCash: number;
  goSalary: number;
  jailFine: number;
  houses: number;
  hotels: number;
  maxPlayers: number;
}

export interface GameState {
  v: 1;
  /** Server-only scheduling and bounded strategy memory; excluded from public views. */
  botProgress?: BotProgress;
  settings: Settings;
  status: 'lobby' | 'playing' | 'over';
  players: PlayerState[];
  /** Keyed by tile index (only ownable tiles). */
  props: Record<string, PropState>;
  bank: { houses: number; hotels: number };
  /** Card id queues, top of deck first. Never sent to clients (see view.ts). */
  decks: Record<DeckId, string[]>;
  turn: { seat: number; number: number; doubles: number; dice: [number, number] | null };
  phase: Phase;
  trade: TradeOffer | null;
  /** Mortgaged properties received in a trade: receiver decides to lift now or keep. */
  mortgageChoices: { seat: number; tile: number }[];
  log: LogEntry[];
  seq: number;
  winner: number | null;
  startedAt: number | null;
  endedAt: number | null;
  /** Ids of recently applied commands (idempotency inside the snapshot). */
  recent: string[];
}

export type Action =
  | { type: 'CONFIGURE_LOBBY'; slots: LobbySlot[] }
  | { type: 'SET_READY'; ready: boolean }
  | { type: 'START' }
  | { type: 'ROLL' }
  | { type: 'PAY_JAIL' }
  | { type: 'USE_JAIL_CARD' }
  | { type: 'BUY' }
  | { type: 'DECLINE' }
  | { type: 'BID'; amount: number; target?: number }
  | { type: 'PASS_AUCTION' }
  | { type: 'BUILD'; tile: number }
  | { type: 'SELL_BUILDING'; tile: number }
  | { type: 'SELL_ALL_BUILDINGS'; group: GroupId }
  | { type: 'MORTGAGE'; tile: number }
  | { type: 'UNMORTGAGE'; tile: number }
  | { type: 'MORTGAGE_CHOICE'; tile: number; lift: boolean }
  | { type: 'PAY_DEBT' }
  | { type: 'BANKRUPT' }
  | { type: 'RESIGN' }
  | { type: 'END_TURN' }
  | { type: 'PROPOSE_TRADE'; to: number; give: TradeSide; get: TradeSide; counterOf?: string }
  | { type: 'ACCEPT_TRADE'; id: string; rev: number }
  | { type: 'REJECT_TRADE'; id: string }
  | { type: 'CANCEL_TRADE'; id: string };

export interface Rng {
  /** Uniform integer in [0, n). */
  int(n: number): number;
}

export class RuleError extends Error {
  constructor(
    public code: string,
    message: string,
    public msg?: Msg,
  ) {
    super(message);
  }
}

