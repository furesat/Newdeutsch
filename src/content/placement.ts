// Seviye kontrolü soru bankası (audit P1-03): ders ve test bankasından ayrı, özgün maddeler.
// Her seviye 5 madde: 3 dil yapısı (Sprachbausteine), 1 okuma, 1 dinleme. Kesin seviye ölçmez.
import type { MultipleChoice } from '@/types/content';

export type PlacementLevel = 'A1' | 'A2' | 'B1';
export type PlacementSkill = 'grammar' | 'reading' | 'listening';
export const PLACEMENT_LEVELS: PlacementLevel[] = ['A1', 'A2', 'B1'];

export interface PlacementItem {
  id: string;
  level: PlacementLevel;
  skill: PlacementSkill;
  item: MultipleChoice;
}

const mc = (promptMd: string, options: string[], audioText?: string): MultipleChoice => ({ kind: 'mc', promptMd, options, correctIndex: 0, ...(audioText ? { audioText } : {}) });

export const PLACEMENT_ITEMS: PlacementItem[] = [
  // ── A1 ──
  { id: 'pl-a1-g1', level: 'A1', skill: 'grammar', item: mc('Seviye kontrolü · Uygun cevap hangisi?\n\n**„Wie heißt du?“**', ['Ich heiße Ali.', 'Ich bin dreißig.', 'Ich wohne in Wien.']) },
  { id: 'pl-a1-g2', level: 'A1', skill: 'grammar', item: mc('Seviye kontrolü · Boşluğu doldur:\n\n**Ich ___ aus der Türkei.**', ['komme', 'kommst', 'kommt']) },
  { id: 'pl-a1-g3', level: 'A1', skill: 'grammar', item: mc('Seviye kontrolü · Boşluğu doldur:\n\n**Das ist ___ Tisch.**', ['ein', 'eine', 'einen']) },
  {
    id: 'pl-a1-r1',
    level: 'A1',
    skill: 'reading',
    item: mc('Seviye kontrolü · Oku ve cevapla:\n\n*Hallo, ich bin Murat. Ich wohne in Graz und arbeite in einem Hotel. Am Wochenende spiele ich Fußball.*\n\n**Wo arbeitet Murat?**', ['In einem Hotel.', 'In einer Schule.', 'In einem Supermarkt.']),
  },
  {
    id: 'pl-a1-l1',
    level: 'A1',
    skill: 'listening',
    item: mc('Seviye kontrolü · Dinle ve cevapla:\n\n**Wann fährt der Zug?**', ['Um 14:30 Uhr.', 'Um 15:30 Uhr.', 'Um 14:05 Uhr.'], 'Der Zug nach Salzburg fährt um vierzehn Uhr dreißig von Gleis fünf.'),
  },
  // ── A2 ──
  { id: 'pl-a2-g1', level: 'A2', skill: 'grammar', item: mc('Seviye kontrolü · Boşluğu doldur:\n\n**Gestern ___ ich mit meiner Schwester ins Kino gegangen.**', ['bin', 'habe', 'war']) },
  { id: 'pl-a2-g2', level: 'A2', skill: 'grammar', item: mc('Seviye kontrolü · Boşluğu doldur:\n\n**Ich schenke ___ Freund ein Buch.**', ['meinem', 'meinen', 'mein']) },
  { id: 'pl-a2-g3', level: 'A2', skill: 'grammar', item: mc('Seviye kontrolü · Cümleyi tamamla:\n\n**Ich lerne Deutsch, weil ich in Österreich ___.**', ['arbeiten möchte', 'möchte arbeiten', 'arbeite möchte']) },
  {
    id: 'pl-a2-r1',
    level: 'A2',
    skill: 'reading',
    item: mc(
      'Seviye kontrolü · Oku ve cevapla:\n\n*Liebe Anna, leider kann ich am Samstag nicht zu deiner Party kommen. Meine Mutter ist krank und ich fahre zu ihr nach Linz. Können wir uns nächste Woche treffen? Liebe Grüße, Selin*\n\n**Warum kommt Selin nicht?**',
      ['Ihre Mutter ist krank.', 'Sie muss am Samstag arbeiten.', 'Sie wohnt jetzt in Linz.'],
    ),
  },
  {
    id: 'pl-a2-l1',
    level: 'A2',
    skill: 'listening',
    item: mc('Seviye kontrolü · Dinle ve cevapla:\n\n**Was soll die Patientin machen?**', ['In der Praxis anrufen.', 'Am Dienstag kommen.', 'Eine E-Mail schreiben.'], 'Guten Tag, hier ist die Praxis Doktor Huber. Ihr Termin am Dienstag muss leider ausfallen. Bitte rufen Sie uns an, dann finden wir einen neuen Termin.'),
  },
  // ── B1 ──
  { id: 'pl-b1-g1', level: 'B1', skill: 'grammar', item: mc('Seviye kontrolü · Boşluğu doldur:\n\n**Das ist die Kollegin, ___ ich gestern geholfen habe.**', ['der', 'die', 'den']) },
  { id: 'pl-b1-g2', level: 'B1', skill: 'grammar', item: mc('Seviye kontrolü · Boşluğu doldur:\n\n**Wenn ich mehr Zeit ___, würde ich einen Kurs machen.**', ['hätte', 'habe', 'hatte']) },
  { id: 'pl-b1-g3', level: 'B1', skill: 'grammar', item: mc('Seviye kontrolü · Boşluğu doldur:\n\n**Die Formulare müssen bis Freitag ___.**', ['abgegeben werden', 'abgeben werden', 'abgegeben worden']) },
  {
    id: 'pl-b1-r1',
    level: 'B1',
    skill: 'reading',
    item: mc(
      'Seviye kontrolü · Oku ve cevapla:\n\n*Viele Firmen erlauben inzwischen Homeoffice. Die Beschäftigten sparen Zeit, weil der Weg zur Arbeit wegfällt. Kritiker sagen jedoch, dass der Kontakt im Team leidet und neue Kolleginnen und Kollegen schwerer eingearbeitet werden.*\n\n**Was ist laut den Kritikern ein Nachteil?**',
      ['Der Kontakt im Team wird schwächer.', 'Die Beschäftigten verlieren Zeit.', 'Die Firmen müssen mehr bezahlen.'],
    ),
  },
  {
    id: 'pl-b1-l1',
    level: 'B1',
    skill: 'listening',
    item: mc('Seviye kontrolü · Dinle ve cevapla:\n\n**Was sollen die Fahrgäste tun?**', ['Den Ersatzbus nehmen.', 'Auf die nächste Bahn warten.', 'Zu Fuß zum Stadtpark gehen.'], 'Achtung, eine Durchsage: Wegen Bauarbeiten fährt die Linie vier heute zwischen Bahnhof und Stadtpark nicht. Bitte nehmen Sie den Ersatzbus vor dem Haupteingang.'),
  },
];
