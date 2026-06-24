import type { Module } from '@/types/content';

export const m08: Module = {
  id: 'm08',
  order: 8,
  title: 'Şehir, Yön ve Ulaşım',
  titleDe: 'Stadt, Wege & Verkehr',
  goal: 'Yol sorabilir/tarif edebilir, ulaşım araçlarından bahsedebilir, bilet alabilirim.',
  icon: 'TramFront',
  lessons: [
    {
      id: 'm08-l1',
      order: 1,
      title: 'Kelimeler & Yön',
      canDo: 'Ulaşım kelimelerini, "mit + araç" ve emir kipini kullanabilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Şehir & Ulaşım',
          items: [
            { de: 'die Straße', tr: 'cadde, sokak', pron: 'iştrase', article: 'die' },
            { de: 'der Bahnhof', tr: 'tren garı', pron: 'baan-hof', article: 'der' },
            { de: 'die Haltestelle', tr: 'durak', pron: 'halte-iştele', article: 'die' },
            { de: 'der Bus', tr: 'otobüs', pron: 'bus', article: 'der' },
            { de: 'die U-Bahn', tr: 'metro', pron: 'u-baan', article: 'die' },
            { de: 'die Straßenbahn', tr: 'tramvay', pron: 'iştrasen-baan', article: 'die' },
            { de: 'der Zug', tr: 'tren', pron: 'tsuk', article: 'der' },
            { de: 'die Fahrkarte', tr: 'bilet', pron: 'faar-karte', article: 'die' },
            { de: 'links', tr: 'sol', pron: 'links' },
            { de: 'rechts', tr: 'sağ', pron: 'rehts' },
            { de: 'geradeaus', tr: 'düz', pron: 'gerade-aus' },
            { de: 'die Ecke', tr: 'köşe', pron: 'di eke', article: 'die' },
            { de: 'die Apotheke', tr: 'eczane', pron: 'apoteke', article: 'die' },
            { de: 'das Krankenhaus', tr: 'hastane', pron: 'krankın-haus', article: 'das' },
            { de: 'nah', tr: 'yakın', pron: 'naa' },
            { de: 'weit', tr: 'uzak', pron: 'vayt' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 mit + araç + Emir Kipi',
          explanationMd:
            'Araçla gitmek: **mit** + araç (edat değişmez): *mit dem Bus, mit der U-Bahn.* Yol tarifinde emir kipi (Sie): *Gehen Sie geradeaus!* İzin/olasılık için **können**: *Kann ich mit der U-Bahn fahren?*',
          examples: [
            { de: 'Ich fahre mit dem Bus.', tr: 'Otobüsle gidiyorum.' },
            { de: 'Gehen Sie geradeaus und dann links.', tr: 'Düz gidin, sonra sola.' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Yol sorma',
          register: 'formell',
          lines: [
            { speaker: 'Sen', de: 'Entschuldigung, wo ist der Bahnhof?', tr: 'Affedersiniz, gar nerede?' },
            { speaker: 'Yaya', de: 'Gehen Sie geradeaus und dann links.', tr: 'Düz gidin, sonra sola.' },
            { speaker: 'Sen', de: 'Ist das weit?', tr: 'Uzak mı?' },
            { speaker: 'Yaya', de: 'Nein, fünf Minuten zu Fuß.', tr: 'Hayır, yürüyerek 5 dakika.' },
            { speaker: 'Sen', de: 'Kann ich auch mit der U-Bahn fahren?', tr: 'Metroyla da gidebilir miyim?' },
            { speaker: 'Yaya', de: 'Ja, nehmen Sie die U2.', tr: 'Evet, U2’yi alın.' },
          ],
        },
      ],
    },
    {
      id: 'm08-l2',
      order: 2,
      title: 'Pratik & Avusturya',
      canDo: 'Yön ve ulaşım kalıplarını pekiştirebilirim.',
      estMinutes: 7,
      blocks: [
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'Ich fahre ___ dem Bus. (edat)', blanks: [{ answer: 'mit' }] },
            { kind: 'fill', promptMd: 'Ich fahre ___ der U-Bahn. (edat)', blanks: [{ answer: 'mit' }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Sağa gidin, sonra düz.', answer: 'Gehen Sie rechts und dann geradeaus' },
            { kind: 'fill', promptMd: '___ ist die Apotheke? (nerede)', blanks: [{ answer: 'Wo' }] },
            { kind: 'fill', promptMd: '___ ich hier parken? (-ebilir miyim, ich)', blanks: [{ answer: 'Kann' }] },
            { kind: 'order', words: ['Gehen', 'Sie', 'geradeaus'], answer: 'Gehen Sie geradeaus' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Wiener Linien & ÖBB',
          bodyMd:
            'Viyana toplu taşıması **Wiener Linien** (U-Bahn, Straßenbahn=Bim, Bus). Yıllık bilet **"365-Euro-Ticket / Jahreskarte"** çok popülerdir. Biletsiz binmek = **Schwarzfahren** (cezası ağır!). Tren için **ÖBB**. "Metro" kelimesi kullanılmaz, **U-Bahn** denir.',
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Gar nerede?', back: 'Wo ist der Bahnhof?' },
            { front: 'Düz gidin', back: 'Gehen Sie geradeaus.' },
            { front: 'Otobüsle gidiyorum', back: 'Ich fahre mit dem Bus.' },
          ],
        },
        {
          type: 'task',
          instruction: 'Evinden en yakın markete giden yolu Almanca tarif et (links/rechts/geradeaus kullan).',
        },
      ],
    },
  ],
  test: {
    id: 'm08-test',
    title: 'Modül 8 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Ich fahre ___ der Straßenbahn. (edat)', blanks: [{ answer: 'mit' }] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Gar nerede?', answer: 'Wo ist der Bahnhof' },
      { kind: 'match', pairs: [
        { left: 'links', right: 'sol' },
        { left: 'rechts', right: 'sağ' },
        { left: 'die Apotheke', right: 'eczane' },
        { left: 'weit', right: 'uzak' },
      ] },
      { kind: 'order', words: ['Gehen', 'Sie', 'rechts', 'und', 'dann', 'geradeaus'], answer: 'Gehen Sie rechts und dann geradeaus' },
      { kind: 'fill', promptMd: '___ ich hier parken? (ich)', blanks: [{ answer: 'Kann' }] },
      { kind: 'mc', promptMd: 'Viyana toplu taşıma kurumu:', options: ['Wiener Linien', 'Deutsche Bahn', 'SBB'], correctIndex: 0 },
    ],
  },
};
