// DeutschDa games: classic games + mini games. Each game has its own look (font + palette).
import type { UiLang } from '@/i18n';

export type GameId = 'wortschatz' | 'estate-wars' | 'sprachdetektiv' | 'gluecksrad' | 'galgenmaennchen' | 'wortsuche' | 'kreuzwortraetsel' | 'millionaer' | 'sprachstadt' | 'wortjaeger';

export interface GameInfo {
  id: GameId;
  group: 'classic' | 'mini';
  status: 'ready' | 'soon';
  levels: string;
  /** Google Fonts family used for the game's title + UI. */
  font: { family: string; css: string };
  /** Card gradient (from → to) and accent. */
  colors: { from: string; to: string; accent: string; ink: string };
  title: Record<UiLang, string>;
  text: Record<UiLang, string>;
  /** Standalone game with its own page (full page load instead of /spiele/:id). */
  href?: string;
}

export const GAMES: GameInfo[] = [
  {
    id: 'wortschatz',
    group: 'classic',
    status: 'ready',
    levels: 'A1–B1',
    font: { family: 'Playfair Display', css: "'Playfair Display', Georgia, serif" },
    colors: { from: '#0B1026', to: '#2A1B5E', accent: '#F5B83D', ink: '#FFF7E0' },
    title: { tr: 'Wortschatz: Kelime Hazinesi', de: 'Wortschatz', en: 'Wortschatz: Word Treasure' },
    text: {
      tr: 'Her kelime bir mücevher: tekrar ettikçe parlar, unuttukça kararır. 90 saniyelik turlar, artikel kaydırma ve gece Viyana haritası.',
      de: 'Jedes Wort ist ein Edelstein: Wiederholen lässt ihn leuchten. 90-Sekunden-Runden, Artikel-Swipe und Wien bei Nacht.',
      en: 'Every word is a gem that shines when you review it. 90-second rounds, article swipes and Vienna at night.',
    },
  },
  {
    id: 'estate-wars',
    group: 'classic',
    status: 'ready',
    levels: '2 kişi',
    font: { family: 'Lilita One', css: "'Lilita One', 'Fredoka', sans-serif" },
    colors: { from: '#072822', to: '#0F4A40', accent: '#F0B94E', ink: '#F7F0DF' },
    title: { tr: 'Estate Wars', de: 'Estate Wars', en: 'Estate Wars' },
    text: {
      tr: 'İki telefonda canlı emlak savaşı: arsa al, ev diz, kirayı topla, takas yap. Davet bağlantısıyla bir arkadaşınla oyna.',
      de: 'Live-Immobilienduell auf zwei Handys: Grundstücke kaufen, Häuser bauen, Miete kassieren, tauschen. Lade jemanden per Link ein.',
      en: 'A live property duel on two phones: buy lots, build houses, collect rent and trade. Invite a friend with a link.',
    },
    href: '/private/estate-wars',
  },
  {
    id: 'gluecksrad',
    group: 'classic',
    status: 'ready',
    levels: 'A1–C1',
    font: { family: 'Bungee', css: "'Bungee', 'Plus Jakarta Sans Variable', sans-serif" },
    colors: { from: '#2A0E61', to: '#7B1FA2', accent: '#FFC83D', ink: '#FFFFFF' },
    title: { tr: 'Çarkıfelek', de: 'Glücksrad', en: 'Wheel of Fortune' },
    text: {
      tr: 'Çarkı çevir, harf tahmin et, gizli Almanca kelimeyi ya da cümleyi bul. Doğru telaffuz bonus puan getirir.',
      de: 'Dreh am Rad, rate Buchstaben und finde das versteckte deutsche Wort oder den Satz. Gute Aussprache bringt Bonuspunkte.',
      en: 'Spin the wheel, guess letters and find the hidden German word or phrase. Good pronunciation earns bonus points.',
    },
  },
  {
    id: 'galgenmaennchen',
    group: 'classic',
    status: 'ready',
    levels: 'A1–C1',
    font: { family: 'Gochi Hand', css: "'Gochi Hand', cursive" },
    colors: { from: '#1F3A2E', to: '#2F5D46', accent: '#F5F1E3', ink: '#F5F1E3' },
    title: { tr: 'Adam Asmaca', de: 'Galgenmännchen', en: 'Hangman' },
    text: {
      tr: 'Almanca kelimeyi harf harf bul. İpuçları Almanca; doğru cevaptan sonra artikelini öğren.',
      de: 'Finde das deutsche Wort Buchstabe für Buchstabe – mit deutschen Hinweisen und dem Artikel zum Schluss.',
      en: 'Find the German word letter by letter, with German hints and its article at the end.',
    },
  },
  {
    id: 'wortsuche',
    group: 'classic',
    status: 'soon',
    levels: 'A1–B2',
    font: { family: 'Fredoka', css: "'Fredoka', sans-serif" },
    colors: { from: '#0E7490', to: '#22D3EE', accent: '#FDE047', ink: '#06303B' },
    title: { tr: 'Kelime Avı', de: 'Wortsuche', en: 'Word Search' },
    text: {
      tr: 'Karışık harfler arasından Almanca kelimeleri bul. Süreli veya süresiz mod.',
      de: 'Finde deutsche Wörter im Buchstabengitter – mit oder ohne Zeitlimit.',
      en: 'Find German words in the letter grid – timed or relaxed.',
    },
  },
  {
    id: 'kreuzwortraetsel',
    group: 'classic',
    status: 'soon',
    levels: 'A1–C1',
    font: { family: 'Special Elite', css: "'Special Elite', 'Courier New', monospace" },
    colors: { from: '#F4EEDF', to: '#E7DCC2', accent: '#B91C1C', ink: '#1C1917' },
    title: { tr: 'Almanca Bulmaca', de: 'Kreuzworträtsel', en: 'Crossword' },
    text: {
      tr: 'Türkçe veya Almanca ipuçlarıyla Almanca kare bulmacayı tamamla.',
      de: 'Löse das deutsche Kreuzworträtsel mit türkischen oder deutschen Hinweisen.',
      en: 'Complete the German crossword with Turkish or German clues.',
    },
  },
  {
    id: 'millionaer',
    group: 'classic',
    status: 'soon',
    levels: 'A1 → C1',
    font: { family: 'Cinzel', css: "'Cinzel', serif" },
    colors: { from: '#020617', to: '#1E3A8A', accent: '#F59E0B', ink: '#FFFFFF' },
    title: { tr: 'Milyoner', de: 'Wer wird Millionär?', en: 'Millionaire' },
    text: {
      tr: "A1'den C1'e zorlaşan sorular, jokerler, puanlar ve seviye ödülleri.",
      de: 'Fragen von A1 bis C1, immer schwerer – mit Jokern, Punkten und Stufenpreisen.',
      en: 'Questions from A1 to C1 that get harder – with lifelines, points and level rewards.',
    },
  },
  {
    id: 'sprachstadt',
    group: 'mini',
    status: 'soon',
    levels: 'A1–C1',
    font: { family: 'Baloo 2', css: "'Baloo 2', sans-serif" },
    colors: { from: '#FDBA74', to: '#F472B6', accent: '#1E293B', ink: '#1E293B' },
    title: { tr: 'Sprachstadt', de: 'Sprachstadt', en: 'Sprachstadt' },
    text: {
      tr: 'Sanal bir Alman şehrinde dolaş: fırından ekmek al, otelde rezervasyon yap, polisle konuş. Herkes Almanca cevap verir.',
      de: 'Bummle durch eine deutsche Stadt: Brot beim Bäcker, Zimmer im Hotel, Gespräch mit der Polizei – alle antworten auf Deutsch.',
      en: 'Wander a German town: buy bread, book a hotel, talk to the police – everyone answers in German.',
    },
  },
  {
    id: 'sprachdetektiv',
    group: 'mini',
    status: 'ready',
    levels: 'A1–B1',
    font: { family: 'Plus Jakarta Sans', css: "Georgia, 'Times New Roman', serif" },
    colors: { from: '#101C2B', to: '#294150', accent: '#F4C979', ink: '#F3EFE5' },
    title: { tr: 'Sprachdetektiv', de: 'Sprachdetektiv', en: 'Sprachdetektiv' },
    text: {
      tr: 'Her kelime bir iz bırakır. Tanıkları dinle, ipuçlarını birleştir ve altı özgün vakayı Almanca çöz.',
      de: 'Jedes Wort ist eine Spur. Höre Zeugen, verbinde Hinweise und löse sechs eigene Fälle auf Deutsch.',
      en: 'Every word leaves a clue. Listen to witnesses, connect evidence and solve six original cases in German.',
    },
  },
  {
    id: 'wortjaeger',
    group: 'mini',
    status: 'soon',
    levels: 'A1–B2',
    font: { family: 'Press Start 2P', css: "'Press Start 2P', monospace" },
    colors: { from: '#0B1020', to: '#312E81', accent: '#22C55E', ink: '#E0E7FF' },
    title: { tr: 'Wortjäger', de: 'Wortjäger', en: 'Wortjäger' },
    text: {
      tr: 'Düşen kelimeleri doğru anlamlarıyla yakala. Yanlış seçim can götürür, hız giderek artar.',
      de: 'Fang fallende Wörter mit der richtigen Bedeutung. Falsch kostet ein Leben – und es wird immer schneller.',
      en: 'Catch falling words with the right meaning. Wrong costs a life – and it keeps getting faster.',
    },
  },
];

export function gameById(id: string | undefined): GameInfo | undefined {
  return GAMES.find((g) => g.id === id);
}
