// Estate Wars — board and card texts per language. Presentation only: the engine, saved games and logs keep
// their Turkish names; indexes, prices and rules never change. Place names stay, generic words are translated.
import { GROUP_NAMES } from '../engine/board';
import { card } from '../engine/cards';
import { themeGroupName, themeTile } from '../engine/themes';
import type { GroupId, MapTheme, Tile, TradeSide } from '../engine/types';
import { money } from '../ui/format';
import { translate, type Key, type Lang } from './index';

const SHY = /­/g;

/** Turkish full tile name → German (only names with a generic word; pure place names stay as they are). */
export const DE_TILE_NAMES: Record<string, string> = {
  'Başlangıç': 'Los', 'Topluluk': 'Gemeinschaft', 'Şans': 'Ereignis', 'Gelir Vergisi': 'Einkommensteuer',
  'Lüks Vergisi': 'Luxussteuer', 'Hapishane · Ziyaret': 'Gefängnis · Besuch', 'Ücretsiz Park': 'Frei parken', 'Hapse Gir': 'Ins Gefängnis',
  // classic board
  'Kars Çarşısı': 'Kars-Basar', 'Erzurum Kapısı': 'Erzurum-Tor', 'Haydarpaşa Garı': 'Bahnhof Haydarpaşa',
  'Trabzon Meydanı': 'Trabzon-Platz', 'Rize Çay Bahçesi': 'Rize-Teegarten', 'Linz Limanı': 'Linzer Hafen',
  'Enerji A.Ş.': 'Energie AG', 'Graz Saat Kulesi': 'Grazer Uhrturm', 'Innsbruck Teleferiği': 'Innsbrucker Seilbahn',
  'Sirkeci Garı': 'Bahnhof Sirkeci', 'Salzburg Merkezi': 'Salzburg Zentrum', 'Su Şebekesi': 'Wasserwerk',
  'Hallstatt Göl Kıyısı': 'Hallstätter Seeufer', 'Viyana Merkezi': 'Wien Zentrum', 'Boğaziçi Yalısı': 'Bosporus-Villa',
  // mixed
  'Kadıköy Çarşı': 'Kadıköy-Markt', 'Moda Sahili': 'Moda-Ufer', 'Girne Limanı': 'Girne-Hafen', 'Bellapais Köyü': 'Dorf Bellapais',
  'Dağ Enerjisi': 'Bergenergie', 'Salzburg Eski Şehir': 'Salzburger Altstadt', 'Innsbruck Altın Çatı': 'Goldenes Dachl',
  'Fenerbahçe Parkı': 'Fenerbahçe-Park', 'Mağusa Suriçi': 'Mağusa-Altstadt', 'Karpaz Altın Kumsal': 'Karpaz-Goldstrand',
  'Hallstatt Gölü': 'Hallstätter See', 'Ada Su Şebekesi': 'Inselwasserwerk', 'Kitzbühel Meydanı': 'Kitzbüheler Stadtplatz',
  'Viyana Prater': 'Wiener Prater', 'Moda Kahve Sokağı': 'Moda-Kaffeegasse', 'Girne Kalesi': 'Burg Girne',
  // cyprus
  'Lefkoşa Otobüs Terminali': 'Busbahnhof Lefkoşa', 'Ada Elektrik': 'Inselstrom', 'Othello Kalesi': 'Othello-Turm',
  'Salamis Antik Kenti': 'Antikes Salamis', 'Girne Liman Hattı': 'Hafenlinie Girne', 'Güzelyurt Çarşısı': 'Güzelyurt-Markt',
  'Narenciye Bahçeleri': 'Zitrusgärten', 'Lefke Hanları': 'Karawansereien Lefke', 'Boğaz Balıkçı Limanı': 'Fischerhafen Boğaz',
  'Bafra Sahili': 'Bafra-Strand', 'Mağusa Liman Hattı': 'Hafenlinie Mağusa', 'Karpaz Köy Meydanı': 'Dorfplatz Karpaz',
  'Dipkarpaz Kahvesi': 'Dipkarpaz-Kaffeehaus', 'Ada Su İdaresi': 'Inselwasser AG', 'Altın Kumsal': 'Goldener Strand',
  'Lapta Sahil Yolu': 'Lapta-Uferstraße', 'Alsancak Koyu': 'Bucht von Alsancak', 'Karaoğlanoğlu Sahili': 'Karaoğlanoğlu-Strand',
  'Karpaz Sahil Hattı': 'Küstenlinie Karpaz', 'Escape Plajı': 'Escape-Strand', 'Girne Deniz Yalısı': 'Girne-Seevilla',
  // austria
  'Saalfelden Meydanı': 'Hauptplatz Saalfelden', 'Maria Alm Köyü': 'Dorf Maria Alm', 'Pinzgau Tren Hattı': 'Pinzgauer Lokalbahn',
  'Zell am See Gölü': 'Zeller See', 'Kaprun Merkezi': 'Kaprun Zentrum', 'Salzburg Mirabell': 'Schloss Mirabell',
  'Alp Enerjisi': 'Alpenenergie', 'Hohensalzburg Kalesi': 'Festung Hohensalzburg', 'Hofburg Meydanı': 'Hofburg-Platz',
  'Mur Nehri Kafesi': 'Café an der Mur', 'Linz Eski Şehir': 'Linzer Altstadt', 'Alp Su Kaynağı': 'Alpenquelle',
  'Schönbrunn Bahçeleri': 'Schlosspark Schönbrunn', 'Café Central Sokağı': 'Café-Central-Gasse',
  'Viyana Opera Meydanı': 'Wiener Staatsoper', 'Viyana Ringstrasse': 'Wiener Ringstraße',
  // istanbul
  'Kadıköy Çarşısı': 'Kadıköy-Markt', 'Yeldeğirmeni Sokakları': 'Gassen von Yeldeğirmeni', 'Bahariye Caddesi': 'Bahariye-Straße',
  'Süreyya Operası': 'Süreyya-Oper', 'Caferağa Mahallesi': 'Viertel Caferağa', 'İstanbul Elektrik': 'Istanbul Strom',
  'Moda Kahve Durağı': 'Moda-Kaffeestopp', 'Yoğurtçu Parkı': 'Yoğurtçu-Park', 'Kadıköy Vapur İskelesi': 'Fähranleger Kadıköy',
  'Caddebostan Sahili': 'Caddebostan-Strand', 'Bağdat Caddesi': 'Bağdat-Straße', 'Suadiye Sahili': 'Suadiye-Strand',
  'Bostancı İskelesi': 'Anleger Bostancı', 'Beşiktaş Vapur Hattı': 'Fährlinie Beşiktaş', 'Galata Kulesi': 'Galataturm',
  'Karaköy Kahve Sokağı': 'Karaköy-Kaffeegasse', 'Boğaz Su İdaresi': 'Bosporus-Wasserwerk', 'İstiklal Caddesi': 'İstiklal-Straße',
  'Ortaköy Meydanı': 'Ortaköy-Platz', 'Arnavutköy Sahili': 'Arnavutköy-Ufer', 'Bebek Kahve Kıyısı': 'Bebek-Kaffeeufer',
  'Çengelköy Sahili': 'Çengelköy-Ufer',
};

/** Turkish board label (soft hyphens removed) → German board label. Soft hyphens mark where long words may break. */
export const DE_TILE_SHORTS: Record<string, string> = {
  'Başla': 'Los', 'Topluluk': 'Gemein­schaft', 'Şans': 'Ereig­nis', 'Vergi': 'Steuer', 'Lüks': 'Luxus',
  'Hapis': 'Gefäng­nis', 'Park': 'Parken', 'Hapse Gir': 'Ins Gefäng­nis', 'Enerji': 'Energie', 'Su': 'Wasser',
  'Viyana': 'Wien', 'Altın Çatı': 'Goldenes Dachl', 'Girne Kalesi': 'Burg Girne', 'Girne Limanı': 'Girne-Hafen',
  'Suriçi': 'Altstadt', 'Elektrik': 'Strom', 'Liman Hattı': 'Hafen­linie', 'Narenciye': 'Zitrus',
  'Mağusa Hat': 'Mağusa-Linie', 'Ada Su': 'Insel­wasser', 'Altın Kumsal': 'Gold­strand', 'Karpaz Hat': 'Karpaz-Linie',
  'Deniz Yalısı': 'See­villa', 'Alp Enerji': 'Alpen­strom', 'Kale': 'Festung', 'Mur Kafe': 'Mur-Café',
  'Alp Su': 'Alpen­wasser', 'Opera': 'Oper', 'Ringstrasse': 'Ring­straße', 'Moda Kafe': 'Moda-Café',
  'Moda Kahve': 'Moda-Kaffee', 'Kadıköy Vapur': 'Kadıköy-Fähre', 'Bağdat Cd.': 'Bağdat-Str.', 'Boğaz Su': 'Bosporus-Wasser',
};

/** Group / district names that are generic words; place names (Salzburg, Karpaz, Tirol …) stay. */
export const DE_GROUP_NAMES: Record<string, string> = {
  'Doğu': 'Osten', 'Karadeniz': 'Schwarzmeer', 'Alpler': 'Alpen', 'Anadolu': 'Anatolien', 'Başkent': 'Hauptstadt',
  'Ege': 'Ägäis', 'Prestij': 'Prestige', 'Garlar': 'Bahnhöfe', 'Şirketler': 'Versorger', 'İstanbul': 'Istanbul',
  'Kıbrıs': 'Zypern', 'Ada Macerası': 'Inselabenteuer', 'Göller': 'Seen', 'Rota': 'Route', 'Efsane': 'Legende',
  'Doğu Sahili': 'Ostküste', 'Batı Sahili': 'Westküste', 'Şehirler': 'Städte', 'Dağlar': 'Berge', 'Viyana': 'Wien',
  'Kafeler': 'Cafés', 'Sahil': 'Küste', 'Bağdat Caddesi': 'Bağdat-Straße', 'Avrupa Yakası': 'Europäische Seite', 'Boğaz': 'Bosporus',
};

/** The tile as shown on the chosen board in the reader's language. `labelLang` marks untranslated (Turkish) labels. */
export function boardTile(lang: Lang, index: number, theme?: MapTheme): Tile & { labelLang: Lang } {
  const t = themeTile(index, theme);
  if (lang === 'tr') return { ...t, labelLang: 'tr' };
  const short = DE_TILE_SHORTS[t.short.replace(SHY, '')];
  return { ...t, name: DE_TILE_NAMES[t.name] ?? t.name, short: short ?? t.short, labelLang: short ? lang : 'tr' };
}

export function groupLabel(lang: Lang, group: GroupId, theme?: MapTheme): string {
  const name = themeGroupName(group, theme) ?? GROUP_NAMES[group];
  return lang === 'tr' ? name : DE_GROUP_NAMES[name] ?? name;
}

export const cardTitle = (lang: Lang, id: string) => translate(lang, `cardTitle.${id}` as Key);

/** Card text with the target tile named as on the chosen board. */
export function cardText(lang: Lang, id: string, theme?: MapTheme): string {
  const effect = card(id).effect;
  const tile = effect.type === 'moveTo' && effect.tile !== 0 ? boardTile(lang, effect.tile, theme).name : '';
  return translate(lang, `cardText.${id}` as Key, { tile });
}

/** One-line summary of a trade side, with the map's place names, in the reader's language. */
export function sideText(lang: Lang, side: TradeSide, theme?: MapTheme): string {
  const parts: string[] = [];
  if (side.cash > 0) parts.push(money(side.cash));
  for (const i of side.props) parts.push(boardTile(lang, i, theme).name);
  if (side.jailCards.length) parts.push(translate(lang, 'tr.jailCards', { n: side.jailCards.length }));
  return parts.length ? parts.join(', ') : translate(lang, 'tr.nothing');
}
