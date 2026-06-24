import type { Module } from '@/types/content';

export const m06: Module = {
  id: 'm06',
  order: 6,
  title: 'Alışveriş',
  titleDe: 'Einkaufen',
  goal: 'Markette/mağazada alışveriş yapabilir, fiyat sorabilir, miktar belirtebilirim.',
  icon: 'ShoppingCart',
  lessons: [
    {
      id: 'm06-l1',
      order: 1,
      title: 'Kelimeler & Fiyat',
      canDo: 'Alışveriş kelimelerini ve fiyat sormayı kullanabilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Alışveriş',
          items: [
            { de: 'der Supermarkt', tr: 'süpermarket', pron: 'zupa-markt', article: 'der' },
            { de: 'das Geschäft', tr: 'dükkân, mağaza', pron: 'geşeft', article: 'das' },
            { de: 'kaufen', tr: 'satın almak', pron: 'kaufın' },
            { de: 'einkaufen', tr: 'alışveriş yapmak', pron: 'ayn-kaufın' },
            { de: 'kosten', tr: '(fiyat) tutmak', pron: 'kostın' },
            { de: 'der Euro', tr: 'euro', pron: 'oyro', article: 'der' },
            { de: 'der Cent', tr: 'sent', pron: 'sent', article: 'der' },
            { de: 'billig', tr: 'ucuz', pron: 'bilih' },
            { de: 'teuer', tr: 'pahalı', pron: 'toya' },
            { de: 'die Kasse', tr: 'kasa', pron: 'di kase', article: 'die' },
            { de: 'das Geld', tr: 'para', pron: 'das gelt', article: 'das' },
            { de: 'brauchen', tr: 'ihtiyaç duymak', pron: 'brauhın' },
            { de: 'die Tasche', tr: 'çanta', pron: 'taşe', article: 'die' },
            { de: 'das Sackerl', tr: '(🇦🇹) poşet', pron: 'zakerl', article: 'das' },
            { de: 'mit Karte', tr: 'kartla', pron: 'mit karte' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Fiyat sorma + Akkusativ',
          explanationMd:
            'Fiyat sormak: **Was kostet das?** / **Wie viel macht das zusammen?** İhtiyaç ve satın alma fiilleri (brauchen, kaufen) Akkusativ ister: ein → **einen** (eril). Fiyatlarda virgül ondalık: 3,50 € = "drei Euro fünfzig".',
          examples: [
            { de: 'Was kostet das Brot?', tr: 'Ekmek kaça?' },
            { de: 'Ich brauche eine Tasche.', tr: 'Bir çantaya ihtiyacım var.' },
            { de: 'Ich zahle mit Karte.', tr: 'Kartla ödüyorum.' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Markette',
          register: 'formell',
          lines: [
            { speaker: 'Sen', de: 'Entschuldigung, was kostet das Brot?', tr: 'Affedersiniz, ekmek kaça?' },
            { speaker: 'Satıcı', de: 'Das Brot kostet zwei Euro fünfzig.', tr: 'Ekmek 2 euro 50.' },
            { speaker: 'Sen', de: 'Gut, ich nehme zwei Brote. Haben Sie auch Milch?', tr: 'Tamam, iki ekmek alayım. Süt de var mı?' },
            { speaker: 'Satıcı', de: 'Ja, die Milch ist dort.', tr: 'Evet, süt orada.' },
            { speaker: 'Sen', de: 'Danke. Wie viel macht das zusammen?', tr: 'Teşekkürler. Toplam ne kadar tutuyor?' },
            { speaker: 'Satıcı', de: 'Das macht sieben Euro zwanzig. Bar oder mit Karte?', tr: '7 euro 20 tutuyor. Nakit mi kartla mı?' },
          ],
        },
      ],
    },
    {
      id: 'm06-l2',
      order: 2,
      title: 'Pratik & Avusturya',
      canDo: 'Fiyat okuma ve Akkusativ’i pekiştirebilirim.',
      estMinutes: 7,
      blocks: [
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '3,50 € (yazıyla)', answer: 'drei Euro fünfzig', alts: ['drei Euro fuenfzig'] },
            { kind: 'fill', promptMd: 'Ich brauche ___ Tasche. (dişil)', blanks: [{ answer: 'eine' }] },
            { kind: 'fill', promptMd: 'Ich kaufe ___ Computer. (eril)', blanks: [{ answer: 'einen' }] },
            { kind: 'fill', promptMd: '___ kostet das? (kaça)', blanks: [{ answer: 'Was', alts: ['Wie viel'] }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Kartla ödüyorum.', answer: 'Ich zahle mit Karte', alts: ['Ich bezahle mit Karte'] },
            { kind: 'mc', promptMd: 'Poşet (🇦🇹) nasıl denir?', options: ['die Tüte', 'das Sackerl', 'der Beutel'], correctIndex: 1 },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya Marketleri',
          bodyMd:
            'Poşet için **"ein Sackerl"** denir (Almanya: Tüte). Market zincirleri: *Billa, Spar, Hofer (Aldi), Lidl, Penny.* **Pazar günleri marketler kapalıdır** (önemli! Cumartesi alışverişini önceden yap). Şişe/kutu için *Pfand* (depozito) olabilir.',
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Bu kaça?', back: 'Was kostet das?' },
            { front: 'Toplam ne kadar?', back: 'Wie viel macht das zusammen?' },
            { front: 'poşet (🇦🇹)', back: 'ein Sackerl' },
          ],
        },
        {
          type: 'task',
          instruction: '5 ürünlük bir alışveriş listesi yaz (artikelleriyle) ve toplam fiyatı Almanca söyle.',
        },
      ],
    },
  ],
  test: {
    id: 'm06-test',
    title: 'Modül 6 Testi',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: '12,99 € (yazıyla)', answer: 'zwölf Euro neunundneunzig', alts: ['zwoelf Euro neunundneunzig'] },
      { kind: 'fill', promptMd: 'Ich brauche ___ Computer. (eril)', blanks: [{ answer: 'einen' }] },
      { kind: 'match', pairs: [
        { left: 'teuer', right: 'pahalı' },
        { left: 'billig', right: 'ucuz' },
        { left: 'das Geld', right: 'para' },
        { left: 'die Kasse', right: 'kasa' },
      ] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Kartla ödüyorum.', answer: 'Ich zahle mit Karte', alts: ['Ich bezahle mit Karte'] },
      { kind: 'mc', promptMd: 'Avusturya’da marketler ne zaman kapalı?', options: ['Cumartesi', 'Pazar', 'Pazartesi'], correctIndex: 1 },
      { kind: 'fill', promptMd: '___ kostet das Brot? (kaça)', blanks: [{ answer: 'Was', alts: ['Wie viel'] }] },
    ],
  },
};
