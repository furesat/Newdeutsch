import type { GrammarTable } from '@/types/content';

// Shared reference tables belong to the bank, not to the course lesson sequence.
export const BANK_TABLES: Record<string, GrammarTable[]> = {
  genitiv: [{ headers: ['Hâl', 'Eril', 'Dişil', 'Nötr', 'Çoğul'], rows: [
    ['Nominativ', 'der / ein', 'die / eine', 'das / ein', 'die / —'],
    ['Akkusativ', 'den / einen', 'die / eine', 'das / ein', 'die / —'],
    ['Dativ', 'dem / einem', 'der / einer', 'dem / einem', 'den (+ isim -n)'],
    ['Genitiv', 'des / eines (+ isim -(e)s)', 'der / einer', 'des / eines (+ isim -(e)s)', 'der'],
  ] }],
  'adjektive-vollstaendig': [
    { headers: ['Belirli artikel sonrası', 'Eril', 'Dişil', 'Nötr', 'Çoğul'], rows: [
      ['Nominativ', '-e', '-e', '-e', '-en'], ['Akkusativ', '-en', '-e', '-e', '-en'], ['Dativ', '-en', '-en', '-en', '-en'], ['Genitiv', '-en', '-en', '-en', '-en'],
    ] },
    { headers: ['ein/kein/mein grubu', 'Eril', 'Dişil', 'Nötr', 'Çoğul (keine/meine)'], rows: [
      ['Nominativ', '-er', '-e', '-es', '-en'], ['Akkusativ', '-en', '-e', '-es', '-en'], ['Dativ', '-en', '-en', '-en', '-en'], ['Genitiv', '-en', '-en', '-en', '-en'],
    ] },
    { headers: ['Artikelsiz', 'Eril', 'Dişil', 'Nötr', 'Çoğul'], rows: [
      ['Nominativ', '-er', '-e', '-es', '-e'], ['Akkusativ', '-en', '-e', '-es', '-e'], ['Dativ', '-em', '-er', '-em', '-en'], ['Genitiv', '-en', '-er', '-en', '-er'],
    ] },
  ],
  'relativsaetze-erweitert': [{ headers: ['Hâl', 'Eril', 'Dişil', 'Nötr', 'Çoğul'], rows: [
    ['Nominativ', 'der', 'die', 'das', 'die'], ['Akkusativ', 'den', 'die', 'das', 'die'], ['Dativ', 'dem', 'der', 'dem', 'denen'], ['Genitiv', 'dessen', 'deren', 'dessen', 'deren'],
  ] }],
  'konjunktiv-eins': [{ headers: ['Kişi', 'sein', 'haben', 'kommen'], rows: [
    ['ich', 'sei', 'habe', 'komme'], ['du', 'seiest', 'habest', 'kommest'], ['er/sie/es', 'sei', 'habe', 'komme'], ['wir', 'seien', 'haben', 'kommen'], ['ihr', 'seiet', 'habet', 'kommet'], ['sie/Sie', 'seien', 'haben', 'kommen'],
  ] }],
  'konjunktiv-zwei': [{ headers: ['Kişi', 'sein', 'haben', 'würde', 'können'], rows: [
    ['ich', 'wäre', 'hätte', 'würde', 'könnte'], ['du', 'wärst', 'hättest', 'würdest', 'könntest'], ['er/sie/es', 'wäre', 'hätte', 'würde', 'könnte'], ['wir', 'wären', 'hätten', 'würden', 'könnten'], ['ihr', 'wärt', 'hättet', 'würdet', 'könntet'], ['sie/Sie', 'wären', 'hätten', 'würden', 'könnten'],
  ] }],
  'reflexive-verben': [{ headers: ['Kişi', 'Akkusativ', 'Dativ'], rows: [
    ['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er/sie/es', 'sich', 'sich'], ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie/Sie', 'sich', 'sich'],
  ] }],
  praeteritum: [{ headers: ['Mastar', 'Präteritum (ich/er)', 'Partizip II', 'Perfekt yardımcısı'], rows: [
    ['gehen', 'ging', 'gegangen', 'sein'], ['kommen', 'kam', 'gekommen', 'sein'], ['fahren', 'fuhr', 'gefahren', 'sein (yere gitme)'], ['bleiben', 'blieb', 'geblieben', 'sein'], ['sehen', 'sah', 'gesehen', 'haben'], ['nehmen', 'nahm', 'genommen', 'haben'], ['geben', 'gab', 'gegeben', 'haben'], ['sprechen', 'sprach', 'gesprochen', 'haben'], ['lesen', 'las', 'gelesen', 'haben'], ['schreiben', 'schrieb', 'geschrieben', 'haben'], ['finden', 'fand', 'gefunden', 'haben'], ['denken', 'dachte', 'gedacht', 'haben'], ['bringen', 'brachte', 'gebracht', 'haben'],
  ] }],
  zustandspassiv: [{ headers: ['Yapı', 'Örnek', 'İşlev'], rows: [
    ['Präsens işlem', 'Die Tür wird geöffnet.', 'Açılma işlemi'], ['Präteritum işlem', 'Die Tür wurde geöffnet.', 'Geçmiş açılma'], ['Perfekt işlem', 'Die Tür ist geöffnet worden.', 'Geçmiş açılma'], ['Plusquamperfekt işlem', 'Die Tür war geöffnet worden.', 'Daha önceki açılma'], ['Futur I işlem', 'Die Tür wird geöffnet werden.', 'Gelecekte açılma'], ['Durum', 'Die Tür ist geöffnet.', 'Kapı açık'], ['Modal işlem', 'Die Tür muss geöffnet werden.', 'Açılması gerekiyor'],
  ] }],
};
