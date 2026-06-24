import type { Module } from '@/types/content';

export const m07: Module = {
  id: 'm07',
  order: 7,
  title: 'Ev ve Yaşam',
  titleDe: 'Wohnen',
  goal: 'Evimi/odamı tarif edebilir, eşyaların yerini söyleyebilir, ev ararken temel cümleler kurabilirim.',
  icon: 'Home',
  lessons: [
    {
      id: 'm07-l1',
      order: 1,
      title: 'Kelimeler & es gibt',
      canDo: 'Ev kelimelerini ve "es gibt" kalıbını kullanabilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Ev',
          items: [
            { de: 'die Wohnung', tr: 'daire', pron: 'di voonung', article: 'die' },
            { de: 'das Haus', tr: 'ev', pron: 'haus', article: 'das' },
            { de: 'das Zimmer', tr: 'oda', pron: 'tsima', article: 'das', plural: 'die Zimmer' },
            { de: 'die Küche', tr: 'mutfak', pron: 'di kühe', article: 'die' },
            { de: 'das Schlafzimmer', tr: 'yatak odası', pron: 'şlaf-tsima', article: 'das' },
            { de: 'das Bad', tr: 'banyo', pron: 'bat', article: 'das' },
            { de: 'das Wohnzimmer', tr: 'oturma odası', pron: 'voon-tsima', article: 'das' },
            { de: 'der Tisch', tr: 'masa', pron: 'tiş', article: 'der', plural: 'die Tische' },
            { de: 'der Stuhl', tr: 'sandalye', pron: 'iştul', article: 'der', plural: 'die Stühle' },
            { de: 'das Bett', tr: 'yatak', pron: 'bet', article: 'das' },
            { de: 'das Sofa', tr: 'kanepe', pron: 'zofa', article: 'das' },
            { de: 'der Schrank', tr: 'dolap', pron: 'iştrank', article: 'der' },
            { de: 'die Miete', tr: 'kira', pron: 'di miite', article: 'die' },
            { de: 'groß', tr: 'büyük', pron: 'gros' },
            { de: 'klein', tr: 'küçük', pron: 'klayn' },
            { de: 'hell', tr: 'aydınlık', pron: 'hel' },
            { de: 'dunkel', tr: 'karanlık', pron: 'dunkıl' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 es gibt + Akkusativ + sıfat',
          explanationMd:
            '**es gibt** = … var, Akkusativ ister: *Hier gibt es **einen** Tisch.* Yüklem sıfatları çekimsizdir: *Die Wohnung **ist** klein.* Çoğulda fiil "sind": *Die Zimmer **sind** hell.*',
          examples: [
            { de: 'In der Küche gibt es einen Tisch.', tr: 'Mutfakta bir masa var.' },
            { de: 'Die Wohnung ist klein, aber sehr hell.', tr: 'Daire küçük ama çok aydınlık.' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Daire hakkında sohbet',
          register: 'informell',
          lines: [
            { speaker: 'A', de: 'Wie ist deine Wohnung?', tr: 'Dairen nasıl?' },
            { speaker: 'B', de: 'Sie ist klein, aber sehr hell.', tr: 'Küçük ama çok aydınlık.' },
            { speaker: 'A', de: 'Wie viele Zimmer hat sie?', tr: 'Kaç odası var?' },
            { speaker: 'B', de: 'Zwei Zimmer, eine Küche und ein Bad.', tr: 'İki oda, bir mutfak ve bir banyo.' },
            { speaker: 'A', de: 'Und wie hoch ist die Miete?', tr: 'Kira ne kadar?' },
            { speaker: 'B', de: 'Die Miete ist 700 Euro im Monat.', tr: 'Kira ayda 700 euro.' },
          ],
        },
      ],
    },
    {
      id: 'm07-l2',
      order: 2,
      title: 'Pratik & Avusturya',
      canDo: 'es gibt, çoğul ve sıfatları pekiştirebilirim.',
      estMinutes: 7,
      blocks: [
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'In der Küche gibt es ___ Tisch. (eril)', blanks: [{ answer: 'einen' }] },
            { kind: 'fill', promptMd: '… und ___ Lampe. (dişil)', blanks: [{ answer: 'eine' }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'das Zimmer → çoğul', answer: 'die Zimmer' },
            { kind: 'translate', direction: 'tr-de', prompt: 'der Stuhl → çoğul', answer: 'die Stühle', alts: ['die Stuehle'] },
            { kind: 'fill', promptMd: 'Die Wohnung ___ klein. (sein)', blanks: [{ answer: 'ist' }] },
            { kind: 'fill', promptMd: 'Die Zimmer ___ hell. (sein)', blanks: [{ answer: 'sind' }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Dairemin iki odası var.', answer: 'Meine Wohnung hat zwei Zimmer' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Kira & Meldezettel',
          bodyMd:
            'İlanlarda oda sayısı "Zimmer" ile verilir; mutfak ayrıdır. **Kaltmiete** (sadece kira) ↔ **Warmmiete/Betriebskosten** (aidat dâhil). **Kaution** = depozito (genelde 3 aylık kira). Yeni adrese taşınınca **3 gün içinde** belediyeye kayıt (*Meldezettel/Anmeldung*) yaptırmak yasal zorunluluktur.',
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Dairen nasıl?', back: 'Wie ist deine Wohnung?' },
            { front: 'Kira ne kadar?', back: 'Wie hoch ist die Miete?' },
            { front: 'depozito', back: 'die Kaution' },
          ],
        },
        {
          type: 'task',
          instruction: 'Odanı 4 cümleyle anlat: kaç eşya var (es gibt), nasıl (groß/klein/hell).',
        },
      ],
    },
  ],
  test: {
    id: 'm07-test',
    title: 'Modül 7 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Hier gibt es ___ Schrank. (eril)', blanks: [{ answer: 'einen' }] },
      { kind: 'translate', direction: 'tr-de', prompt: 'der Tisch → çoğul', answer: 'die Tische' },
      { kind: 'match', pairs: [
        { left: 'die Küche', right: 'mutfak' },
        { left: 'das Bett', right: 'yatak' },
        { left: 'die Miete', right: 'kira' },
        { left: 'hell', right: 'aydınlık' },
      ] },
      { kind: 'fill', promptMd: 'Die Zimmer ___ groß. (sein)', blanks: [{ answer: 'sind' }] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Dairem küçük ama aydınlık.', answer: 'Meine Wohnung ist klein, aber hell', alts: ['Meine Wohnung ist klein aber hell'] },
      { kind: 'mc', promptMd: 'İkamet kaydı belgesi (🇦🇹):', options: ['Meldezettel', 'Kaution', 'Speisekarte'], correctIndex: 0 },
    ],
  },
};
