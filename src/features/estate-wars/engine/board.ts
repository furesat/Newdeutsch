// Estate Wars — the 40-tile board and economy. Original place names; classic mechanics and balance.
import type { GroupId, Settings, Tile } from './types';

export const BOARD_SIZE = 40;
export const JAIL_TILE = 10;
export const GO_TO_JAIL_TILE = 30;

export const DEFAULT_SETTINGS: Settings = {
  mode: 'classic',
  startCash: 1500,
  goSalary: 200,
  jailFine: 50,
  houses: 32,
  hotels: 12,
  maxPlayers: 2,
};

export const GROUP_COLORS: Record<GroupId, string> = {
  brown: '#955436',
  sky: '#A8DDF7',
  pink: '#D93A96',
  orange: '#F7941D',
  red: '#ED1B24',
  yellow: '#FEE612',
  green: '#1FB25A',
  navy: '#0072BB',
  rail: '#33363F',
  utility: '#8E99AB',
};

export const GROUP_NAMES: Record<GroupId, string> = {
  brown: 'Doğu',
  sky: 'Karadeniz',
  pink: 'Alpler',
  orange: 'Anadolu',
  red: 'Başkent',
  yellow: 'Salzburg',
  green: 'Ege',
  navy: 'Prestij',
  rail: 'Garlar',
  utility: 'Şirketler',
};

type StreetSpec = [index: number, name: string, short: string, group: GroupId, price: number, rent: Tile['rent'], houseCost: number];

const STREETS: StreetSpec[] = [
  [1, 'Kars Çarşısı', 'Kars', 'brown', 60, [2, 10, 30, 90, 160, 250], 50],
  [3, 'Erzurum Kapısı', 'Er\u00adzurum', 'brown', 60, [4, 20, 60, 180, 320, 450], 50],
  [6, 'Trabzon Meydanı', 'Trab\u00adzon', 'sky', 100, [6, 30, 90, 270, 400, 550], 50],
  [8, 'Rize Çay Bahçesi', 'Rize', 'sky', 100, [6, 30, 90, 270, 400, 550], 50],
  [9, 'Ordu Boztepe', 'Ordu', 'sky', 120, [8, 40, 100, 300, 450, 600], 50],
  [11, 'Linz Limanı', 'Linz', 'pink', 140, [10, 50, 150, 450, 625, 750], 100],
  [13, 'Graz Saat Kulesi', 'Graz', 'pink', 140, [10, 50, 150, 450, 625, 750], 100],
  [14, 'Innsbruck Teleferiği', 'Inns\u00adbruck', 'pink', 160, [12, 60, 180, 500, 700, 900], 100],
  [16, 'Eskişehir Odunpazarı', 'Eski\u00adşehir', 'orange', 180, [14, 70, 200, 550, 750, 950], 100],
  [18, 'Bursa Koza Han', 'Bursa', 'orange', 180, [14, 70, 200, 550, 750, 950], 100],
  [19, 'Konya Alaaddin', 'Konya', 'orange', 200, [16, 80, 220, 600, 800, 1000], 100],
  [21, 'Ankara Kızılay', 'Kızılay', 'red', 220, [18, 90, 250, 700, 875, 1050], 150],
  [23, 'Ankara Çankaya', 'Çankaya', 'red', 220, [18, 90, 250, 700, 875, 1050], 150],
  [24, 'Antalya Kaleiçi', 'Kaleiçi', 'red', 240, [20, 100, 300, 750, 925, 1100], 150],
  [26, 'Salzburg Merkezi', 'Salz\u00adburg', 'yellow', 260, [22, 110, 330, 800, 975, 1150], 150],
  [27, 'Getreidegasse', 'Getrei\u00adde', 'yellow', 260, [22, 110, 330, 800, 975, 1150], 150],
  [29, 'Hallstatt Göl Kıyısı', 'Hall\u00adstatt', 'yellow', 280, [24, 120, 360, 850, 1025, 1200], 150],
  [31, 'İzmir Kordon', 'Kordon', 'green', 300, [26, 130, 390, 900, 1100, 1275], 200],
  [32, 'Alsancak', 'Alsan\u00adcak', 'green', 300, [26, 130, 390, 900, 1100, 1275], 200],
  [34, 'Çeşme Marina', 'Çeşme', 'green', 320, [28, 150, 450, 1000, 1200, 1400], 200],
  [37, 'Viyana Merkezi', 'Viyana', 'navy', 350, [35, 175, 500, 1100, 1300, 1500], 200],
  [39, 'Boğaziçi Yalısı', 'Boğa\u00adziçi', 'navy', 400, [50, 200, 600, 1400, 1700, 2000], 200],
];

const OTHER: Tile[] = [
  { index: 0, kind: 'go', name: 'Başlangıç', short: 'Başla' },
  { index: 2, kind: 'community', name: 'Topluluk', short: 'Top\u00adluluk' },
  { index: 4, kind: 'tax', name: 'Gelir Vergisi', short: 'Vergi', tax: 200 },
  { index: 5, kind: 'rail', name: 'Haydarpaşa Garı', short: 'Haydar\u00adpaşa', group: 'rail', price: 200 },
  { index: 7, kind: 'chance', name: 'Şans', short: 'Şans' },
  { index: 10, kind: 'jail', name: 'Hapishane · Ziyaret', short: 'Hapis' },
  { index: 12, kind: 'utility', name: 'Enerji A.Ş.', short: 'Enerji', group: 'utility', price: 150 },
  { index: 15, kind: 'rail', name: 'Wien Hauptbahnhof', short: 'Wien Hbf', group: 'rail', price: 200 },
  { index: 17, kind: 'community', name: 'Topluluk', short: 'Top\u00adluluk' },
  { index: 20, kind: 'parking', name: 'Ücretsiz Park', short: 'Park' },
  { index: 22, kind: 'chance', name: 'Şans', short: 'Şans' },
  { index: 25, kind: 'rail', name: 'Sirkeci Garı', short: 'Sirkeci', group: 'rail', price: 200 },
  { index: 28, kind: 'utility', name: 'Su Şebekesi', short: 'Su', group: 'utility', price: 150 },
  { index: 30, kind: 'gotojail', name: 'Hapse Gir', short: 'Hapse Gir' },
  { index: 33, kind: 'community', name: 'Topluluk', short: 'Top\u00adluluk' },
  { index: 35, kind: 'rail', name: 'Salzburg Hbf', short: 'Salz\u00adburg Hbf', group: 'rail', price: 200 },
  { index: 36, kind: 'chance', name: 'Şans', short: 'Şans' },
  { index: 38, kind: 'tax', name: 'Lüks Vergisi', short: 'Lüks', tax: 100 },
];

export const TILES: Tile[] = [
  ...STREETS.map(([index, name, short, group, price, rent, houseCost]): Tile => ({ index, kind: 'street', name, short, group, price, rent, houseCost })),
  ...OTHER,
].sort((a, b) => a.index - b.index);

export const OWNABLE = TILES.filter((t) => t.kind === 'street' || t.kind === 'rail' || t.kind === 'utility').map((t) => t.index);

export const GROUP_TILES: Record<GroupId, number[]> = TILES.reduce(
  (acc, t) => {
    if (t.group) (acc[t.group] ??= []).push(t.index);
    return acc;
  },
  {} as Record<GroupId, number[]>,
);

export const RAIL_RENT = [0, 25, 50, 100, 200];
export const UTILITY_MULTIPLIER = [0, 4, 10];

export function tile(index: number): Tile {
  const t = TILES[index];
  if (!t || t.index !== index) throw new Error(`bad tile ${index}`);
  return t;
}

export function isOwnable(index: number): boolean {
  return OWNABLE.includes(index);
}

export function mortgageValue(index: number): number {
  return Math.floor((tile(index).price ?? 0) / 2);
}

/** Lifting a mortgage costs the principal plus 10 % interest (rounded up). */
export function unmortgageCost(index: number): number {
  return mortgageValue(index) + interestOnly(index);
}

export function interestOnly(index: number): number {
  return Math.ceil(mortgageValue(index) / 10);
}
