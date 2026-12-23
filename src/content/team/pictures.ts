// Wörter mit Bildern (/eder/bilder): kelime resimle ve sesle öğrenilir, çeviri yoktur; bu yüzden dört anlatım dilinde aynıdır.
// Resimler: pictureArt.json – Microsoft Fluent Emoji (MIT); tisch, handtuch ve polster bu proje için çizildi.
import type { Department } from '@/lib/teamAccess';

export type Article = 'der' | 'die' | 'das';
/** [resim, artikel, kelime, çoğul]. Çoğulu yazılmayan kelime sayılmaz; '=' kelimenin kendisi çoğuldur (die Nudeln). */
export type PicWord = readonly [pic: string, article: Article, word: string, plural?: string];
export type Rel = 'auf' | 'unter' | 'neben';

export interface PicTopic {
  id: string;
  words: readonly PicWord[];
  /** Yer cümleleri: [eşya, yanında duracağı şey]. */
  places: readonly (readonly [string, string])[];
  depts: readonly Department[];
}

/** Yer cümlelerinde geçen, konunun kendisinde olmayan sabit eşyalar. */
export const ANCHORS: Record<string, PicWord> = {
  tisch: ['tisch', 'der', 'Tisch'],
  stuhl: ['stuhl', 'der', 'Stuhl'],
  bett: ['bett', 'das', 'Bett'],
};

export const PIC_TOPICS: readonly PicTopic[] = [
  {
    id: 'zimmer',
    depts: ['housekeeping', 'reception'],
    words: [
      ['bett', 'das', 'Bett', 'Betten'], ['polster', 'der', 'Polster', 'Pölster'], ['tuer', 'die', 'Tür', 'Türen'], ['fenster', 'das', 'Fenster', 'Fenster'], ['tisch', 'der', 'Tisch', 'Tische'],
      ['stuhl', 'der', 'Stuhl', 'Stühle'], ['fernseher', 'der', 'Fernseher', 'Fernseher'], ['telefon', 'das', 'Telefon', 'Telefone'], ['schluessel', 'der', 'Schlüssel', 'Schlüssel'], ['koffer', 'der', 'Koffer', 'Koffer'],
    ],
    places: [['koffer', 'bett'], ['schluessel', 'tisch'], ['telefon', 'tisch'], ['polster', 'stuhl']],
  },
  {
    id: 'bad',
    depts: ['housekeeping'],
    words: [
      ['dusche', 'die', 'Dusche', 'Duschen'], ['badewanne', 'die', 'Badewanne', 'Badewannen'], ['toilette', 'die', 'Toilette', 'Toiletten'], ['spiegel', 'der', 'Spiegel', 'Spiegel'], ['seife', 'die', 'Seife', 'Seifen'],
      ['handtuch', 'das', 'Handtuch', 'Handtücher'], ['klopapier', 'das', 'Klopapier'], ['kuebel', 'der', 'Kübel', 'Kübel'], ['besen', 'der', 'Besen', 'Besen'], ['mistkuebel', 'der', 'Mistkübel', 'Mistkübel'],
    ],
    places: [['handtuch', 'stuhl'], ['kuebel', 'tisch'], ['seife', 'tisch']],
  },
  {
    id: 'fruehstueck',
    depts: ['service', 'kitchen'],
    words: [
      ['brot', 'das', 'Brot', 'Brote'], ['ei', 'das', 'Ei', 'Eier'], ['butter', 'die', 'Butter'], ['kaese', 'der', 'Käse'], ['honig', 'der', 'Honig'],
      ['kaffee', 'der', 'Kaffee'], ['milch', 'die', 'Milch'], ['kuchen', 'der', 'Kuchen', 'Kuchen'],
    ],
    places: [['kaffee', 'tisch'], ['honig', 'tisch'], ['brot', 'stuhl'], ['milch', 'tisch']],
  },
  {
    id: 'restaurant',
    depts: ['service'],
    words: [
      ['salat', 'der', 'Salat', 'Salate'], ['nudeln', 'die', 'Nudeln', '='], ['pizza', 'die', 'Pizza', 'Pizzen'], ['fisch', 'der', 'Fisch', 'Fische'], ['fleisch', 'das', 'Fleisch'],
      ['reis', 'der', 'Reis'], ['eis', 'das', 'Eis'], ['bier', 'das', 'Bier'], ['wein', 'der', 'Wein'],
    ],
    places: [['bier', 'tisch'], ['wein', 'tisch'], ['pizza', 'stuhl'], ['eis', 'tisch']],
  },
  {
    id: 'kueche',
    depts: ['kitchen', 'service'],
    words: [
      ['messer', 'das', 'Messer', 'Messer'], ['loeffel', 'der', 'Löffel', 'Löffel'], ['teller', 'der', 'Teller', 'Teller'], ['topf', 'der', 'Topf', 'Töpfe'], ['pfanne', 'die', 'Pfanne', 'Pfannen'],
      ['schuessel', 'die', 'Schüssel', 'Schüsseln'], ['salz', 'das', 'Salz'], ['feuer', 'das', 'Feuer'],
    ],
    places: [['messer', 'teller'], ['topf', 'tisch'], ['loeffel', 'teller'], ['salz', 'tisch']],
  },
  {
    id: 'gemuese',
    depts: ['kitchen'],
    words: [
      ['erdapfel', 'der', 'Erdapfel', 'Erdäpfel'], ['zwiebel', 'die', 'Zwiebel', 'Zwiebeln'], ['karotte', 'die', 'Karotte', 'Karotten'], ['paradeiser', 'die', 'Tomate', 'Tomaten'], ['schwammerl', 'das', 'Schwammerl', 'Schwammerl'],
      ['zitrone', 'die', 'Zitrone', 'Zitronen'], ['apfel', 'der', 'Apfel', 'Äpfel'], ['banane', 'die', 'Banane', 'Bananen'],
    ],
    places: [['zitrone', 'tisch'], ['apfel', 'stuhl'], ['karotte', 'tisch']],
  },
  {
    id: 'technik',
    depts: ['tech'],
    words: [
      ['hammer', 'der', 'Hammer', 'Hämmer'], ['schraubenschluessel', 'der', 'Schraubenschlüssel', 'Schraubenschlüssel'], ['schraube', 'die', 'Schraube', 'Schrauben'], ['leiter', 'die', 'Leiter', 'Leitern'], ['gluehbirne', 'die', 'Glühbirne', 'Glühbirnen'],
      ['batterie', 'die', 'Batterie', 'Batterien'], ['stecker', 'der', 'Stecker', 'Stecker'], ['feuerloescher', 'der', 'Feuerlöscher', 'Feuerlöscher'], ['pflaster', 'das', 'Pflaster', 'Pflaster'],
    ],
    places: [['hammer', 'leiter'], ['batterie', 'tisch'], ['feuerloescher', 'stuhl']],
  },
  {
    id: 'familie',
    depts: ['family'],
    words: [
      ['frau', 'die', 'Frau', 'Frauen'], ['mann', 'der', 'Mann', 'Männer'], ['baby', 'das', 'Baby', 'Babys'], ['teddy', 'der', 'Teddybär', 'Teddybären'], ['hund', 'der', 'Hund', 'Hunde'], ['katze', 'die', 'Katze', 'Katzen'],
    ],
    places: [['hund', 'tisch'], ['katze', 'stuhl'], ['teddy', 'bett']],
  },
  {
    id: 'unterwegs',
    depts: ['reception'],
    words: [
      ['bus', 'der', 'Bus', 'Busse'], ['auto', 'das', 'Auto', 'Autos'], ['zug', 'der', 'Zug', 'Züge'], ['fahrrad', 'das', 'Fahrrad', 'Fahrräder'], ['gondel', 'die', 'Gondel', 'Gondeln'], ['haus', 'das', 'Haus', 'Häuser'], ['kirche', 'die', 'Kirche', 'Kirchen'],
    ],
    places: [['fahrrad', 'auto'], ['fahrrad', 'bus']],
  },
  {
    id: 'skidepot',
    depts: ['family', 'tech'],
    words: [
      ['ski', 'der', 'Ski'], ['brille', 'die', 'Skibrille', 'Skibrillen'], ['handschuh', 'der', 'Handschuh', 'Handschuhe'], ['wanderschuh', 'der', 'Wanderschuh', 'Wanderschuhe'], ['jacke', 'die', 'Jacke', 'Jacken'], ['schal', 'der', 'Schal', 'Schals'], ['rucksack', 'der', 'Rucksack', 'Rucksäcke'],
    ],
    places: [['jacke', 'stuhl'], ['rucksack', 'tisch'], ['wanderschuh', 'stuhl']],
  },
  {
    id: 'natur',
    depts: [],
    words: [
      ['berg', 'der', 'Berg', 'Berge'], ['sonne', 'die', 'Sonne'], ['regen', 'der', 'Regen'], ['schnee', 'der', 'Schnee'], ['baum', 'der', 'Baum', 'Bäume'], ['blume', 'die', 'Blume', 'Blumen'], ['kuh', 'die', 'Kuh', 'Kühe'], ['pferd', 'das', 'Pferd', 'Pferde'],
    ],
    places: [['kuh', 'baum'], ['pferd', 'baum'], ['blume', 'tisch']],
  },
];
