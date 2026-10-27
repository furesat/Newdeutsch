// Estate Wars — display helpers.
import { BOARD_SIZE, GROUP_COLORS, tile, type PublicState } from '../engine';

export const money = (n: number) => `₺${Math.round(n).toLocaleString('tr-TR')}`;

/** Light group colours (sky, yellow) need dark text for contrast. */
export function isLight(hex: string): boolean {
  const n = parseInt(hex.slice(1, 7), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 165;
}

/** Grid position of a tile on the 11 × 11 board (1-based rows/cols), GO bottom-right. */
export function cell(index: number): { row: number; col: number; side: 'bottom' | 'left' | 'top' | 'right' | 'corner' } {
  if (index === 0) return { row: 11, col: 11, side: 'corner' };
  if (index < 10) return { row: 11, col: 11 - index, side: 'bottom' };
  if (index === 10) return { row: 11, col: 1, side: 'corner' };
  if (index < 20) return { row: 21 - index, col: 1, side: 'left' };
  if (index === 20) return { row: 1, col: 1, side: 'corner' };
  if (index < 30) return { row: 1, col: index - 19, side: 'top' };
  if (index === 30) return { row: 1, col: 11, side: 'corner' };
  return { row: index - 29, col: 11, side: 'right' };
}

const CORNER = 1.9;
const TOTAL = CORNER * 2 + 9;
const edge = (k: number) => (k === 1 ? 0 : CORNER + (k - 2)) / TOTAL;
const span = (k: number) => (k === 1 || k === 11 ? CORNER : 1) / TOTAL;

/** Tile centre in board fractions (0–1). */
export function center(index: number, size?: number): { x: number; y: number } {
  const { row, col } = cell(index % BOARD_SIZE);
  const axis = (k: number) => size === undefined ? edge(k) + span(k) / 2
    : (2 + (edge(k) + span(k) / 2) * (size - 14) + k - 1) / size;
  return { x: axis(col), y: axis(row) };
}

export const GRID_TEMPLATE = `minmax(0, ${CORNER}fr) repeat(9, minmax(0, 1fr)) minmax(0, ${CORNER}fr)`;

export function tileColor(index: number): string | null {
  const t = tile(index);
  return t.kind === 'street' && t.group ? GROUP_COLORS[t.group] : null;
}

export function playerName(v: PublicState, seat: number): string {
  return v.players[seat]?.name ?? '—';
}

export function timeAgo(ms: number): string {
  const s = Math.max(0, Math.round(ms / 1000));
  if (s < 60) return `${s} sn`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m} dk`;
  return `${Math.round(m / 60)} sa`;
}

export function duration(ms: number): string {
  const m = Math.max(0, Math.round(ms / 60000));
  if (m < 60) return `${m} dk`;
  return `${Math.floor(m / 60)} sa ${m % 60} dk`;
}

