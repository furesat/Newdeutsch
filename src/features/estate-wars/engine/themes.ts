// Estate Wars regional board skins. Index/price/rent/ownership never change: names and ambiance only.
import { GROUP_NAMES, TILES, tile } from './board.js';
import type { GroupId, MapTheme, Tile } from './types.js';

export const MAP_THEMES: { id: MapTheme; label: string; icon: string; detail: string }[] = [
  { id: 'mixed', label: 'Karışık rota', icon: '🌍', detail: 'KKTC, Avusturya, İstanbul ve biraz sürpriz' },
  { id: 'cyprus', label: 'KKTC / Kuzey Kıbrıs', icon: '🌴', detail: 'Girne, Lefkoşa, Mağusa ve sahil kahveleri' },
  { id: 'austria', label: 'Avusturya', icon: '🏔️', detail: 'Alpler, şehir meydanları ve Viyana kafeleri' },
  { id: 'istanbul', label: 'İstanbul & Kadıköy', icon: '⛴️', detail: 'Moda, Yeldeğirmeni, vapurlar ve Boğaz' },
];

export function mapTheme(input: unknown): MapTheme {
  return MAP_THEMES.some((x) => x.id === input) ? input as MapTheme : 'mixed';
}

type Names = Partial<Record<number, readonly [name: string, short: string]>>;
const PLACES: Record<MapTheme, Names> = {
  mixed: {
    1:['Kadıköy Çarşı','Kadıköy'],3:['Moda Sahili','Moda'],5:['Sirkeci Garı','Sirkeci'],
    6:['Girne Limanı','Girne'],8:['Büyük Han','Büyük Han'],9:['Bellapais Köyü','Bellapais'],
    11:['Maria Alm','Maria Alm'],12:['Dağ Enerjisi','Enerji'],13:['Salzburg Eski Şehir','Altstadt'],
    14:['Innsbruck Altın Çatı','Altın Çatı'],15:['Wien Hbf','Wien Hbf'],
    16:['Yeldeğirmeni','Yeldeğirmeni'],18:['Fenerbahçe Parkı','Fenerbahçe'],19:['Kalamış Marina','Kalamış'],
    21:['Mağusa Suriçi','Mağusa'],23:['Karpaz Altın Kumsal','Karpaz'],24:['Lefkoşa Arabahmet','Arabahmet'],
    25:['Haydarpaşa Garı','Haydarpaşa'],26:['Hallstatt Gölü','Hallstatt'],27:['Zell am See','Zell am See'],
    28:['Ada Su Şebekesi','Su'],29:['Kitzbühel Meydanı','Kitzbühel'],
    31:['Viyana Prater','Prater'],32:['Graz Saat Kulesi','Graz'],34:['Moda Kahve Sokağı','Moda Kahve'],
    35:['Salzburg Hbf','Salzburg Hbf'],37:['Girne Kalesi','Girne Kalesi'],39:['Boğaziçi Yalısı','Boğaziçi'],
  },
  cyprus: {
    1:['Lefkoşa Bandabuliya','Bandabuliya'],3:['Lefkoşa Büyük Han','Büyük Han'],5:['Lefkoşa Otobüs Terminali','Terminal'],
    6:['Girne Limanı','Girne Limanı'],8:['Girne Kalesi','Girne Kalesi'],9:['Bellapais Köyü','Bellapais'],
    11:['Mağusa Suriçi','Suriçi'],12:['Ada Elektrik','Elektrik'],13:['Othello Kalesi','Othello'],
    14:['Salamis Antik Kenti','Salamis'],15:['Girne Liman Hattı','Liman Hattı'],
    16:['Güzelyurt Çarşısı','Güzelyurt'],18:['Narenciye Bahçeleri','Narenciye'],19:['Lefke Hanları','Lefke'],
    21:['İskele Long Beach','Long Beach'],23:['Boğaz Balıkçı Limanı','Boğaz'],24:['Bafra Sahili','Bafra'],
    25:['Mağusa Liman Hattı','Mağusa Hat'],26:['Karpaz Köy Meydanı','Karpaz'],
    27:['Dipkarpaz Kahvesi','Dipkarpaz'],28:['Ada Su İdaresi','Ada Su'],29:['Altın Kumsal','Altın Kumsal'],
    31:['Lapta Sahil Yolu','Lapta'],32:['Alsancak Koyu','Alsancak'],34:['Karaoğlanoğlu Sahili','Karaoğlan'],
    35:['Karpaz Sahil Hattı','Karpaz Hat'],37:['Escape Plajı','Escape'],39:['Girne Deniz Yalısı','Deniz Yalısı'],
  },
  austria: {
    1:['Saalfelden Meydanı','Saalfelden'],3:['Maria Alm Köyü','Maria Alm'],5:['Pinzgau Tren Hattı','Pinzgau'],
    6:['Zell am See Gölü','Zell am See'],8:['Kaprun Merkezi','Kaprun'],9:['Schmittenhöhe','Schmitten'],
    11:['Salzburg Mirabell','Mirabell'],12:['Alp Enerjisi','Alp Enerji'],13:['Getreidegasse','Getreide'],
    14:['Hohensalzburg Kalesi','Kale'],15:['Salzburg Hbf','Salzburg Hbf'],
    16:['Innsbruck Altın Çatı','Altın Çatı'],18:['Hofburg Meydanı','Hofburg'],19:['Nordkette','Nordkette'],
    21:['Graz Saat Kulesi','Graz'],23:['Mur Nehri Kafesi','Mur Kafe'],24:['Linz Eski Şehir','Linz'],
    25:['Innsbruck Hbf','Innsbruck Hbf'],26:['Kitzbühel Meydanı','Kitzbühel'],
    27:['Hallstatt Göl Kıyısı','Hallstatt'],28:['Alp Su Kaynağı','Alp Su'],29:['Bad Gastein','Gastein'],
    31:['Viyana Prater','Prater'],32:['Schönbrunn Bahçeleri','Schönbrunn'],34:['Café Central Sokağı','Café Central'],
    35:['Wien Hauptbahnhof','Wien Hbf'],37:['Viyana Opera Meydanı','Opera'],39:['Viyana Ringstrasse','Ringstrasse'],
  },
  istanbul: {
    1:['Kadıköy Çarşısı','Kadıköy'],3:['Moda Sahili','Moda'],5:['Haydarpaşa Garı','Haydarpaşa'],
    6:['Yeldeğirmeni Sokakları','Yeldeğirmeni'],8:['Bahariye Caddesi','Bahariye'],9:['Süreyya Operası','Süreyya'],
    11:['Caferağa Mahallesi','Caferağa'],12:['İstanbul Elektrik','Elektrik'],
    13:['Moda Kahve Durağı','Moda Kafe'],14:['Yoğurtçu Parkı','Yoğurtçu'],15:['Kadıköy Vapur İskelesi','Kadıköy Vapur'],
    16:['Fenerbahçe Parkı','Fenerbahçe'],18:['Kalamış Marina','Kalamış'],19:['Caddebostan Sahili','Caddebostan'],
    21:['Bağdat Caddesi','Bağdat Cd.'],23:['Suadiye Sahili','Suadiye'],24:['Bostancı İskelesi','Bostancı'],
    25:['Beşiktaş Vapur Hattı','Beşiktaş'],26:['Galata Kulesi','Galata'],
    27:['Karaköy Kahve Sokağı','Karaköy'],28:['Boğaz Su İdaresi','Boğaz Su'],29:['İstiklal Caddesi','İstiklal'],
    31:['Ortaköy Meydanı','Ortaköy'],32:['Arnavutköy Sahili','Arnavutköy'],34:['Bebek Kahve Kıyısı','Bebek'],
    35:['Sirkeci Garı','Sirkeci'],37:['Çengelköy Sahili','Çengelköy'],39:['Boğaziçi Yalısı','Boğaziçi'],
  },
};

const CATEGORIES: Record<MapTheme, Partial<Record<GroupId, string>>> = {
  mixed: { brown:'İstanbul', sky:'Kıbrıs', pink:'Alpler', orange:'Kadıköy', red:'Ada Macerası', yellow:'Göller', green:'Rota', navy:'Efsane' },
  cyprus: { brown:'Lefkoşa', sky:'Girne', pink:'Mağusa', orange:'Güzelyurt', red:'Doğu Sahili', yellow:'Karpaz', green:'Batı Sahili', navy:'Prestij' },
  austria: { brown:'Pinzgau', sky:'Göller', pink:'Salzburg', orange:'Tirol', red:'Şehirler', yellow:'Dağlar', green:'Viyana', navy:'Prestij' },
  istanbul: { brown:'Kadıköy', sky:'Moda', pink:'Kafeler', orange:'Sahil', red:'Bağdat Caddesi', yellow:'Avrupa Yakası', green:'Boğaz', navy:'Prestij' },
};

/** Fallback to classic labels for games created before regional boards existed. */
export function themeTile(index: number, selected?: MapTheme): Tile {
  const base = tile(index);
  // Existing saved tables did not have mapTheme: retain their exact historic names.
  if (!selected) return base;
  const named = PLACES[mapTheme(selected)][index];
  return named ? { ...base, name: named[0], short: named[1] } : base;
}
export function themeGroupName(group: GroupId, selected?: MapTheme): string {
  if (!selected) return GROUP_NAMES[group]; // Backward-compatible with pre-theme saved rooms.
  return CATEGORIES[mapTheme(selected)][group] ?? GROUP_NAMES[group];
}
export function themeName(selected?: MapTheme): string {
  return MAP_THEMES.find((t) => t.id === mapTheme(selected))!.label;
}

const originals = TILES.filter((t) => t.kind === 'street' || t.kind === 'rail' || t.kind === 'utility')
  .slice().sort((a, b) => b.name.length - a.name.length);
const namePattern = new RegExp(originals.map((t) => t.name.replace(/[.*+?^{}()|[\]\\]/g, '\\$&')).join('|'), 'g');
const originalToIndex = new Map(originals.map((t) => [t.name, t.index]));

/** Map historic server logs to the chosen board, without changing game rules or saved games. */
export function themeText(text: string, selected?: MapTheme): string {
  const human = text
    .replace(/İlk sıra (.+?) adlı oyuncuda\./g, (_match, name: string) => `İlk zar ${nameLocative(name)}! 🎲`)
    .replace(/Sıra (.+?) adlı oyuncuda\./g, (_match, name: string) => `Sıra ${nameLocative(name)}! 🎲`)
    .replace(/ hapse girdi \(Hapse Gir karesi\)\./g, ' hapse girdi! 🚓')
    .replace(/([\\p{L}]+) adlı oyuncuya/gu, (_match, name: string) => nameDative(name));
  return selected ? human.replace(namePattern, (name) => themeTile(originalToIndex.get(name)!, selected).name) : human;
}

/** Natural Turkish: Furkan'da, Gülben'de, Mert'te, Ayşe'de. */
export function nameLocative(name: string): string {
  const trimmed = name.trim();
  const vowels = (trimmed.toLocaleLowerCase('tr-TR').match(/[aeıioöuü]/g) ?? []);
  const last = vowels.at(-1) ?? 'a';
  const back = 'aıou'.includes(last);
  const hard = /[çfhkpsşt]$/i.test(trimmed);
  return `${trimmed}'${hard ? 't' : 'd'}${back ? 'a' : 'e'}`;
}
export function nameDative(name: string): string {
  const trimmed = name.trim();
  const vowels = trimmed.toLocaleLowerCase('tr-TR').match(/[aeıioöuü]/g) ?? [];
  const last = vowels.at(-1) ?? 'a';
  const glide = /[aeıioöuü]$/i.test(trimmed) ? 'y' : '';
  return `${trimmed}'${glide}${'aıou'.includes(last) ? 'a' : 'e'}`;
}
