import type { Module } from '@/types/content';

export const m05: Module = {
  id: 'm05',
  order: 5,
  title: 'Yemek-İçmek ve Restoran',
  titleDe: 'Essen & Restaurant',
  goal: 'Restoran/kafede sipariş verebilir, ne sevdiğimi söyleyebilir, hesabı isteyebilirim.',
  icon: 'UtensilsCrossed',
  lessons: [
    {
      id: 'm05-l1',
      order: 1,
      title: 'Kelimeler & Akkusativ',
      canDo: 'Yemek kelimelerini, "möchten" ve Akkusativ’i kullanabilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Restoran',
          items: [
            { de: 'der Kaffee', tr: 'kahve', pron: 'kafe', article: 'der' },
            { de: 'der Tee', tr: 'çay', pron: 'tee', article: 'der' },
            { de: 'das Wasser', tr: 'su', pron: 'das vasa', article: 'das' },
            { de: 'das Brot', tr: 'ekmek', pron: 'brot', article: 'das' },
            { de: 'die Semmel', tr: '(🇦🇹) sandviç ekmeği', pron: 'zemel', article: 'die' },
            { de: 'das Frühstück', tr: 'kahvaltı', pron: 'frü-iştük', article: 'das' },
            { de: 'das Mittagessen', tr: 'öğle yemeği', pron: 'mittak-esın', article: 'das' },
            { de: 'das Abendessen', tr: 'akşam yemeği', pron: 'abınt-esın', article: 'das' },
            { de: 'die Speisekarte', tr: 'menü', pron: 'iştpayze-karte', article: 'die' },
            { de: 'die Rechnung', tr: 'hesap', pron: 'di rehnung', article: 'die' },
            { de: 'bestellen', tr: 'sipariş vermek', pron: 'beştelın' },
            { de: 'lecker', tr: 'lezzetli', pron: 'leka' },
            { de: 'die Suppe', tr: 'çorba', pron: 'zupe', article: 'die' },
            { de: 'der Salat', tr: 'salata', pron: 'zalat', article: 'der' },
            { de: 'das Fleisch', tr: 'et', pron: 'flayş', article: 'das' },
            { de: 'der Fisch', tr: 'balık', pron: 'fiş', article: 'der' },
            { de: 'zahlen', tr: 'ödemek', pron: 'tsaalın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 möchten + Akkusativ + kein',
          explanationMd:
            'Sipariş için **möchten** (kibar "istemek") en çok kullandığın fiildir. Akkusativde sadece **eril** değişir: ein → **einen**. Olumsuzlukta **kein**: *Ich esse **kein** Fleisch.* "Severek" için **gern**.',
          tables: [
            {
              headers: ['Cinsiyet', 'Nom.', 'Akk. (möchte/nehme)'],
              rows: [
                ['eril', 'der Kaffee', 'einen Kaffee'],
                ['dişil', 'die Suppe', 'eine Suppe'],
                ['nötr', 'das Brot', 'ein Brot'],
              ],
            },
          ],
          examples: [
            { de: 'Ich möchte einen Kaffee, bitte.', tr: 'Bir kahve istiyorum, lütfen.' },
            { de: 'Ich esse kein Fleisch.', tr: 'Et yemiyorum.' },
            { de: 'Ich trinke gern Tee.', tr: 'Çay içmeyi severim.' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Kafede sipariş',
          register: 'formell',
          lines: [
            { speaker: 'Garson', de: 'Guten Tag! Was möchten Sie?', tr: 'İyi günler! Ne arzu edersiniz?' },
            { speaker: 'Sen', de: 'Ich möchte einen Kaffee und ein Wasser, bitte.', tr: 'Bir kahve ve bir su istiyorum, lütfen.' },
            { speaker: 'Garson', de: 'Möchten Sie auch etwas essen?', tr: 'Bir şey yemek de ister misiniz?' },
            { speaker: 'Sen', de: 'Ja, ich nehme einen Salat. Ich esse kein Fleisch.', tr: 'Evet, bir salata alayım. Et yemiyorum.' },
            { speaker: 'Garson', de: 'Gern. Sonst noch etwas?', tr: 'Memnuniyetle. Başka bir şey?' },
            { speaker: 'Sen', de: 'Nein, danke. Die Rechnung, bitte!', tr: 'Hayır, teşekkürler. Hesap, lütfen!' },
          ],
        },
      ],
    },
    {
      id: 'm05-l2',
      order: 2,
      title: 'Pratik & Avusturya',
      canDo: 'Akkusativ ve sipariş kalıplarını pekiştirebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'Ich möchte ___ Kaffee. (eril)', blanks: [{ answer: 'einen' }] },
            { kind: 'fill', promptMd: 'Ich nehme ___ Suppe. (dişil)', blanks: [{ answer: 'eine' }] },
            { kind: 'fill', promptMd: 'Ich esse ___ Brot. (nötr)', blanks: [{ answer: 'ein' }] },
            { kind: 'fill', promptMd: 'Ich trinke ___ Kaffee. (olumsuz, eril)', blanks: [{ answer: 'keinen' }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Et yemiyorum ama balık yiyorum.', answer: 'Ich esse kein Fleisch, aber ich esse Fisch', alts: ['Ich esse kein Fleisch aber ich esse Fisch'] },
            { kind: 'fill', promptMd: 'Ich trinke ___ Tee. (severek)', blanks: [{ answer: 'gern' }, ] , hint: '"severek"' },
            {
              kind: 'dialogue-complete',
              promptMd: 'Garsondan hesabı iste:',
              lines: [
                { speaker: 'Garson', de: 'Sonst noch etwas?', tr: 'Başka bir şey?' },
                { blank: true, answer: 'Die Rechnung, bitte', tr: 'Hesap, lütfen.', alts: ['Die Rechnung bitte'] },
              ],
            },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya Mutfağı & Bahşiş',
          bodyMd:
            'Avusturya yemek kelimeleri farklıdır: **Erdäpfel** (patates), **Paradeiser** (domates), **Marille** (kayısı), **Topfen** (lor), **Semmel** (sandviç ekmeği). Bahşiş (Trinkgeld) âdettir: toplamı yukarı yuvarlarsın; garsona **"Stimmt so"** (üstü kalsın) dersin. Kahveler: *Melange, Verlängerter, Brauner.*',
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Bir kahve istiyorum', back: 'Ich möchte einen Kaffee.' },
            { front: 'Hesap lütfen', back: 'Die Rechnung, bitte.' },
            { front: 'Üstü kalsın', back: 'Stimmt so.' },
          ],
        },
        {
          type: 'task',
          instruction: 'Bir Viyana kafesinde sipariş verdiğin 6 satırlık bir diyalog yaz (sen + garson).',
        },
      ],
    },
  ],
  test: {
    id: 'm05-test',
    title: 'Modül 5 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Ich möchte ___ Salat. (eril)', blanks: [{ answer: 'einen' }] },
      { kind: 'fill', promptMd: 'Ich esse ___ Fleisch. (olumsuz, nötr)', blanks: [{ answer: 'kein' }] },
      { kind: 'match', pairs: [
        { left: 'die Rechnung', right: 'hesap' },
        { left: 'das Wasser', right: 'su' },
        { left: 'lecker', right: 'lezzetli' },
        { left: 'bestellen', right: 'sipariş vermek' },
      ] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Bir kahve istiyorum.', answer: 'Ich möchte einen Kaffee', alts: ['Ich moechte einen Kaffee'] },
      { kind: 'mc', promptMd: '"Üstü kalsın" (🇦🇹):', options: ['Stimmt so', 'Auf Wiedersehen', 'Guten Appetit'], correctIndex: 0 },
      { kind: 'order', words: ['Ich', 'nehme', 'eine', 'Suppe'], answer: 'Ich nehme eine Suppe' },
    ],
  },
};
