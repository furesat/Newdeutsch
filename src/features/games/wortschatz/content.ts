// Wortschatz content: Vienna districts + landmarks for the night map, Austrian collector cards,
// "Doppelgänger" duels (often confused pairs). German is learning content; explanations TR/DE/EN.
import type { UiLang } from '@/i18n';

type L = Record<UiLang, string>;

/** The 23 Viennese districts (Bezirke) in official order; modules are mapped onto them in order. */
export const BEZIRKE = [
  'Innere Stadt', 'Leopoldstadt', 'Landstraße', 'Wieden', 'Margareten', 'Mariahilf', 'Neubau', 'Josefstadt',
  'Alsergrund', 'Favoriten', 'Simmering', 'Meidling', 'Hietzing', 'Penzing', 'Rudolfsheim-Fünfhaus', 'Ottakring',
  'Hernals', 'Währing', 'Döbling', 'Brigittenau', 'Floridsdorf', 'Donaustadt', 'Liesing',
];

export type LandmarkId =
  | 'riesenrad' | 'stephansdom' | 'schoenbrunn' | 'belvedere' | 'karlskirche' | 'hofburg' | 'staatsoper'
  | 'rathaus' | 'donauturm' | 'hundertwasser' | 'parlament' | 'secession' | 'votivkirche' | 'naschmarkt' | 'universitaet';

/** Unlocked one per fully lit district, in this order; the last district always shows the University. */
export const LANDMARKS: { id: LandmarkId; name: string }[] = [
  { id: 'riesenrad', name: 'Riesenrad' },
  { id: 'stephansdom', name: 'Stephansdom' },
  { id: 'schoenbrunn', name: 'Schönbrunn' },
  { id: 'belvedere', name: 'Belvedere' },
  { id: 'karlskirche', name: 'Karlskirche' },
  { id: 'hofburg', name: 'Hofburg' },
  { id: 'staatsoper', name: 'Staatsoper' },
  { id: 'rathaus', name: 'Rathaus' },
  { id: 'donauturm', name: 'Donauturm' },
  { id: 'hundertwasser', name: 'Hundertwasserhaus' },
  { id: 'parlament', name: 'Parlament' },
  { id: 'secession', name: 'Secession' },
  { id: 'votivkirche', name: 'Votivkirche' },
  { id: 'naschmarkt', name: 'Naschmarkt' },
];
export const FINAL_LANDMARK = { id: 'universitaet' as const, name: 'Universität Wien' };

export function landmarkFor(index: number, total: number): { id: LandmarkId; name: string } {
  if (index === total - 1) return FINAL_LANDMARK;
  return LANDMARKS[index % LANDMARKS.length];
}

export type Rarity = 'rare' | 'epic' | 'legendary';

export interface LegendCard {
  id: string;
  /** Austrian word (learning content). */
  de: string;
  /** Usual word in Germany. */
  standard: string;
  tr: string;
  rarity: Rarity;
}

/** Austrian words for the Sammelalbum. */
export const LEGENDS: LegendCard[] = [
  { id: 'paradeiser', de: 'der Paradeiser', standard: 'die Tomate', tr: 'domates', rarity: 'legendary' },
  { id: 'erdaepfel', de: 'der Erdapfel', standard: 'die Kartoffel', tr: 'patates', rarity: 'legendary' },
  { id: 'semmel', de: 'die Semmel', standard: 'das Brötchen', tr: 'küçük yuvarlak ekmek', rarity: 'legendary' },
  { id: 'sackerl', de: 'das Sackerl', standard: 'die Tüte', tr: 'poşet', rarity: 'legendary' },
  { id: 'jaenner', de: 'der Jänner', standard: 'der Januar', tr: 'ocak (ay)', rarity: 'legendary' },
  { id: 'servus', de: 'Servus!', standard: 'Hallo! / Tschüss!', tr: 'selam / hoşça kal (samimi)', rarity: 'legendary' },
  { id: 'marille', de: 'die Marille', standard: 'die Aprikose', tr: 'kayısı', rarity: 'epic' },
  { id: 'karfiol', de: 'der Karfiol', standard: 'der Blumenkohl', tr: 'karnabahar', rarity: 'epic' },
  { id: 'schlagobers', de: 'das Schlagobers', standard: 'die Schlagsahne', tr: 'krem şanti', rarity: 'epic' },
  { id: 'topfen', de: 'der Topfen', standard: 'der Quark', tr: 'lor peyniri', rarity: 'epic' },
  { id: 'kren', de: 'der Kren', standard: 'der Meerrettich', tr: 'yaban turpu', rarity: 'epic' },
  { id: 'fisolen', de: 'die Fisolen', standard: 'die grünen Bohnen', tr: 'taze fasulye', rarity: 'epic' },
  { id: 'palatschinke', de: 'die Palatschinke', standard: 'der Pfannkuchen', tr: 'krep', rarity: 'epic' },
  { id: 'faschiertes', de: 'das Faschierte', standard: 'das Hackfleisch', tr: 'kıyma', rarity: 'epic' },
  { id: 'gruessgott', de: 'Grüß Gott!', standard: 'Guten Tag!', tr: 'merhaba / iyi günler', rarity: 'epic' },
  { id: 'feber', de: 'der Feber', standard: 'der Februar', tr: 'şubat', rarity: 'epic' },
  { id: 'ribisel', de: 'die Ribisel', standard: 'die Johannisbeere', tr: 'frenk üzümü', rarity: 'rare' },
  { id: 'obers', de: 'das Obers', standard: 'die Sahne', tr: 'krema', rarity: 'rare' },
  { id: 'stiege', de: 'die Stiege', standard: 'die Treppe', tr: 'merdiven', rarity: 'rare' },
  { id: 'polster', de: 'der Polster', standard: 'das Kissen', tr: 'yastık', rarity: 'rare' },
  { id: 'kasten', de: 'der Kasten', standard: 'der Schrank', tr: 'dolap', rarity: 'rare' },
  { id: 'sessel', de: 'der Sessel', standard: 'der Stuhl', tr: 'sandalye', rarity: 'rare' },
  { id: 'bim', de: 'die Bim', standard: 'die Straßenbahn', tr: 'tramvay (Viyana)', rarity: 'rare' },
  { id: 'beisl', de: 'das Beisl', standard: 'die Kneipe', tr: 'mahalle lokantası', rarity: 'rare' },
  { id: 'gehsteig', de: 'der Gehsteig', standard: 'der Bürgersteig', tr: 'kaldırım', rarity: 'rare' },
  { id: 'trafik', de: 'die Trafik', standard: 'der Kiosk', tr: 'tütün ve gazete bayii', rarity: 'rare' },
  { id: 'jause', de: 'die Jause', standard: 'die Zwischenmahlzeit', tr: 'ara öğün', rarity: 'rare' },
  { id: 'kipferl', de: 'das Kipferl', standard: 'das Hörnchen', tr: 'ay çöreği', rarity: 'rare' },
  { id: 'haeferl', de: 'das Häferl', standard: 'die Tasse', tr: 'kupa', rarity: 'rare' },
  { id: 'krapfen', de: 'der Krapfen', standard: 'der Berliner', tr: 'içi reçelli pişi', rarity: 'rare' },
  { id: 'baba', de: 'Baba!', standard: 'Tschüss!', tr: 'hoşça kal (samimi)', rarity: 'rare' },
  { id: 'matura', de: 'die Matura', standard: 'das Abitur', tr: 'lise bitirme sınavı', rarity: 'rare' },
];

export interface Duel {
  id: string;
  pair: [string, string];
  /** Sentence with ___ for the blank. */
  de: string;
  answer: string;
  why: L;
}

/** Often confused pairs; every sentence has exactly one correct option. */
export const DUELS: Duel[] = [
  { id: 'wer-1', pair: ['Wer', 'Wo'], de: '___ ist deine Lehrerin? – Frau Berger.', answer: 'Wer', why: { tr: 'Kişi soruyoruz: wer = kim.', de: 'Wir fragen nach einer Person: wer.', en: 'We ask about a person: wer = who.' } },
  { id: 'wo-1', pair: ['Wer', 'Wo'], de: '___ ist der Bahnhof? – Dort links.', answer: 'Wo', why: { tr: 'Yer soruyoruz: wo = nerede.', de: 'Wir fragen nach einem Ort: wo.', en: 'We ask about a place: wo = where.' } },
  { id: 'studieren', pair: ['lerne', 'studiere'], de: 'Ich ___ an der Universität Wien Medizin.', answer: 'studiere', why: { tr: 'Üniversitede okumak: studieren.', de: 'An der Universität: studieren.', en: 'At university: studieren.' } },
  { id: 'lernen', pair: ['lerne', 'studiere'], de: 'Ich ___ jeden Tag zehn neue Wörter.', answer: 'lerne', why: { tr: 'Bir şeyi öğrenmek/ezberlemek: lernen.', de: 'Etwas einüben: lernen.', en: 'To learn/practise something: lernen.' } },
  { id: 'kein', pair: ['nicht', 'kein'], de: 'Ich habe ___ Auto.', answer: 'kein', why: { tr: 'Artikelsiz/ein\'li ismi olumsuz yapar: kein.', de: 'Ein Nomen ohne Artikel oder mit „ein“ verneint man mit kein.', en: 'A noun with “ein” or no article is negated with kein.' } },
  { id: 'nicht', pair: ['nicht', 'kein'], de: 'Das Auto ist ___ neu.', answer: 'nicht', why: { tr: 'Sıfatı ve fiili olumsuz yapar: nicht.', de: 'Adjektive und Verben verneint man mit nicht.', en: 'Adjectives and verbs are negated with nicht.' } },
  { id: 'aus', pair: ['aus', 'nach'], de: 'Ich komme ___ der Türkei.', answer: 'aus', why: { tr: 'Nereden geldiğin: kommen aus.', de: 'Herkunft: kommen aus.', en: 'Origin: kommen aus.' } },
  { id: 'nach', pair: ['aus', 'nach'], de: 'Morgen fahre ich ___ Salzburg.', answer: 'nach', why: { tr: 'Şehre/ülkeye gitmek: fahren nach.', de: 'Ziel Stadt/Land: fahren nach.', en: 'Going to a city/country: fahren nach.' } },
  { id: 'wann', pair: ['Wann', 'Wenn'], de: '___ kommst du nach Hause?', answer: 'Wann', why: { tr: 'Soru: wann = ne zaman?', de: 'Fragewort: wann.', en: 'Question word: wann = when?' } },
  { id: 'wenn', pair: ['Wann', 'Wenn'], de: '___ es regnet, bleibe ich zu Hause.', answer: 'Wenn', why: { tr: 'Koşul: wenn = -ırsa/-dığında.', de: 'Bedingung: wenn.', en: 'Condition: wenn = if/when.' } },
  { id: 'als', pair: ['Als', 'Wenn'], de: '___ ich klein war, wohnte ich in Izmir.', answer: 'Als', why: { tr: 'Geçmişte tek bir dönem: als.', de: 'Einmalig in der Vergangenheit: als.', en: 'One past period: als.' } },
  { id: 'seit', pair: ['seit', 'vor'], de: 'Ich wohne ___ zwei Jahren in Wien.', answer: 'seit', why: { tr: 'Hâlâ süren durum: seit = -dır.', de: 'Dauert noch an: seit.', en: 'Still going on: seit = for/since.' } },
  { id: 'vor', pair: ['seit', 'vor'], de: 'Ich bin ___ zwei Jahren nach Wien gekommen.', answer: 'vor', why: { tr: 'Geçmişte bir an: vor = önce.', de: 'Zeitpunkt in der Vergangenheit: vor.', en: 'A point in the past: vor = ago.' } },
  { id: 'denn', pair: ['denn', 'dann'], de: 'Ich gehe nach Hause, ___ ich bin müde.', answer: 'denn', why: { tr: 'Sebep: denn = çünkü.', de: 'Grund: denn.', en: 'Reason: denn = because.' } },
  { id: 'dann', pair: ['denn', 'dann'], de: 'Zuerst essen wir, ___ gehen wir spazieren.', answer: 'dann', why: { tr: 'Sıra: dann = sonra.', de: 'Reihenfolge: dann.', en: 'Sequence: dann = then.' } },
  { id: 'liegt', pair: ['liegt', 'legt'], de: 'Das Buch ___ auf dem Tisch.', answer: 'liegt', why: { tr: 'Durum (nerede?): liegen.', de: 'Zustand (wo?): liegen.', en: 'State (where?): liegen.' } },
  { id: 'lege', pair: ['liege', 'lege'], de: 'Ich ___ das Buch auf den Tisch.', answer: 'lege', why: { tr: 'Hareket (nereye?): legen + Akkusativ.', de: 'Bewegung (wohin?): legen + Akkusativ.', en: 'Movement (where to?): legen + accusative.' } },
  { id: 'moechte', pair: ['mag', 'möchte'], de: 'Ich ___ einen Kaffee, bitte.', answer: 'möchte', why: { tr: 'Kibar istek: möchte.', de: 'Höflicher Wunsch: möchte.', en: 'Polite wish: möchte.' } },
  { id: 'mag', pair: ['mag', 'möchte'], de: 'Ich ___ Schokolade sehr.', answer: 'mag', why: { tr: 'Genel olarak sevmek: mögen.', de: 'Etwas gern haben: mögen.', en: 'To like something in general: mögen.' } },
  { id: 'nachhause', pair: ['nach', 'zu'], de: 'Ich gehe jetzt ___ Hause.', answer: 'nach', why: { tr: 'Eve gitmek: nach Hause (evdeyim: zu Hause).', de: 'Richtung: nach Hause (Ort: zu Hause).', en: 'Going home: nach Hause (at home: zu Hause).' } },
];

/** Encouraging banners (game chrome). */
export const FIEBER_NAME = 'Wiener Fieber';
