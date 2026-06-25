import type { Module } from '@/types/content';

export const m13: Module = {
  id: 'm13',
  order: 13,
  title: 'Seyahat ve Randevular',
  titleDe: 'Reisen & Termine',
  goal: 'Bir geziyi (geçmiş zaman) anlatabilir, randevu ayarlayabilir, tarih ve gün söyleyebilirim.',
  icon: 'Plane',
  lessons: [
    {
      id: 'm13-l1',
      order: 1,
      title: 'Seyahat & Perfekt',
      canDo: 'Seyahat kelimelerini ve Perfekt (geçmiş zaman) kullanabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Seyahat',
          items: [
            { de: 'die Reise', tr: 'seyahat', pron: 'di rayze', article: 'die' },
            { de: 'der Urlaub', tr: 'tatil', pron: 'urlaup', article: 'der' },
            { de: 'das Flugzeug', tr: 'uçak', pron: 'fluk-tsoyk', article: 'das' },
            { de: 'der Flughafen', tr: 'havalimanı', pron: 'fluk-haafın', article: 'der' },
            { de: 'abfahren', tr: 'hareket etmek', pron: 'ap-faarın' },
            { de: 'ankommen', tr: 'varmak', pron: 'an-komın' },
            { de: 'das Hotel', tr: 'otel', pron: 'hotel', article: 'das' },
            { de: 'der Termin', tr: 'randevu', pron: 'termin', article: 'der' },
            { de: 'der Kalender', tr: 'takvim', pron: 'kalenda', article: 'der' },
            { de: 'gestern', tr: 'dün', pron: 'gestırn' },
            { de: 'heute', tr: 'bugün', pron: 'hoyte' },
            { de: 'morgen', tr: 'yarın', pron: 'morgın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Perfekt (geçmiş zaman)',
          explanationMd:
            'Yapı: **haben/sein** (2. sırada) + **Partizip II** (SONDA). Hareket fiilleri **sein** ister: *Ich **bin** gefahren.* Diğerleri **haben**: *Ich **habe** gemacht.* Günler **am** ile: *am Sonntag.*',
          tables: [
            {
              headers: ['Fiil', 'Perfekt'],
              rows: [
                ['fahren (sein)', 'ich bin gefahren'],
                ['machen (haben)', 'ich habe gemacht'],
                ['zurückkommen (sein)', 'ich bin zurückgekommen'],
              ],
            },
          ],
          examples: [
            { de: 'Ich bin mit dem Zug gefahren.', tr: 'Trenle gittim.' },
            { de: 'Ich habe viele Fotos gemacht.', tr: 'Çok fotoğraf çektim.' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Tatil sonrası',
          register: 'informell',
          lines: [
            { speaker: 'A', de: 'Wo warst du im Urlaub?', tr: 'Tatilde neredeydin?' },
            { speaker: 'B', de: 'Ich war in Salzburg. Ich bin mit dem Zug gefahren.', tr: 'Salzburg’daydım. Trenle gittim.' },
            { speaker: 'A', de: 'Schön! Was hast du dort gemacht?', tr: 'Güzel! Orada ne yaptın?' },
            { speaker: 'B', de: 'Ich habe viele Fotos gemacht und ein Video gefilmt.', tr: 'Çok fotoğraf çektim ve bir video çektim.' },
            { speaker: 'A', de: 'Wann bist du zurückgekommen?', tr: 'Ne zaman döndün?' },
            { speaker: 'B', de: 'Am Sonntag.', tr: 'Pazar günü.' },
          ],
        },
      ],
    },
    {
      id: 'm13-l2',
      order: 2,
      title: 'Pratik & Avusturya',
      canDo: 'Perfekt ve zaman edatlarını pekiştirebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'Perfekt: Ich ___ mit dem Zug ___ . (fahren → sein!)', blanks: [{ answer: 'bin' }, { answer: 'gefahren' }] },
            { kind: 'fill', promptMd: 'Perfekt: Ich ___ viele Fotos ___ . (machen)', blanks: [{ answer: 'habe' }, { answer: 'gemacht' }] },
            { kind: 'fill', promptMd: '___ Montag (Pazartesi’de)', blanks: [{ answer: 'Am' }] },
            { kind: 'fill', promptMd: '___ 8 Uhr (saat 8’de)', blanks: [{ answer: 'um' }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Pazar günü döndüm. (zurückkommen)', answer: 'Ich bin am Sonntag zurückgekommen' },
            {
              kind: 'dialogue-complete',
              promptMd: 'Cevap ver (Perfekt):',
              lines: [
                { speaker: 'A', de: 'Was hast du gemacht?', tr: 'Ne yaptın?' },
                { blank: true, answer: 'Ich habe viele Fotos gemacht', tr: 'Çok fotoğraf çektim.', alts: ['Ich habe ein Video gemacht'] },
              ],
            },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'ÖBB & Klimaticket',
          bodyMd:
            'Tren = **ÖBB**; ucuz bilet için **Sparschiene** ve **Klimaticket** (tüm Avusturya yıllık ulaşım). Viyana havalimanı = **Wien-Schwechat**. Resmî randevu için *"Ich möchte einen Termin vereinbaren."* Pazar ve resmî tatillerde işyerleri kapalı → randevuları hafta içi planla.',
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Trenle gittim', back: 'Ich bin mit dem Zug gefahren.' },
            { front: 'Randevu almak istiyorum', back: 'Ich möchte einen Termin vereinbaren.' },
            { front: 'Avusturya yıllık ulaşım kartı', back: 'das Klimaticket' },
          ],
        },
        {
          type: 'task',
          instruction: 'Geçen hafta sonunu Perfekt’le 4 cümleyle anlat (en az 1 "sein", 1 "haben" fiili kullan).',
        },
      ],
    },
  ],
  test: {
    id: 'm13-test',
    title: 'Modül 13 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Perfekt: Ich ___ nach Wien ___ . (fahren → sein)', blanks: [{ answer: 'bin' }, { answer: 'gefahren' }] },
      { kind: 'fill', promptMd: 'Perfekt: Ich ___ Kaffee ___ . (trinken)', blanks: [{ answer: 'habe' }, { answer: 'getrunken' }] },
      { kind: 'match', pairs: [
        { left: 'der Urlaub', right: 'tatil' },
        { left: 'gestern', right: 'dün' },
        { left: 'der Flughafen', right: 'havalimanı' },
        { left: 'morgen', right: 'yarın' },
      ] },
      { kind: 'fill', promptMd: '___ Sonntag (Pazar’da)', blanks: [{ answer: 'Am' }] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Trenle gittim.', answer: 'Ich bin mit dem Zug gefahren' },
      { kind: 'mc', promptMd: 'Avusturya demiryolları:', options: ['ÖBB', 'DB', 'SNCF'], correctIndex: 0 },
    ],
  },
};
