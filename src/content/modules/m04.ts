import type { Module } from '@/types/content';

export const m04: Module = {
  id: 'm04',
  order: 4,
  title: 'Günlük Rutin ve Zaman',
  titleDe: 'Tagesablauf & Zeit',
  goal: 'Günümün nasıl geçtiğini anlatabilir, saat söyleyebilir, ne zaman ne yaptığımı belirtebilirim.',
  icon: 'Clock',
  lessons: [
    {
      id: 'm04-l1',
      order: 1,
      title: 'Rutin & Ayrılabilen Fiiller',
      canDo: 'Günlük rutin kelimelerini ve ayrılabilen fiilleri kullanabilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Günlük Rutin',
          items: [
            { de: 'aufstehen', tr: 'kalkmak', pron: 'auf-şteen' },
            { de: 'frühstücken', tr: 'kahvaltı yapmak', pron: 'frü-iştükın' },
            { de: 'arbeiten', tr: 'çalışmak', pron: 'arbaytın' },
            { de: 'essen', tr: 'yemek', pron: 'esın' },
            { de: 'trinken', tr: 'içmek', pron: 'trinkın' },
            { de: 'schlafen gehen', tr: 'uyumaya gitmek', pron: 'şlafın geen' },
            { de: 'der Morgen', tr: 'sabah', pron: 'morgın', article: 'der' },
            { de: 'der Vormittag', tr: 'öğleden önce', pron: 'for-mittak', article: 'der' },
            { de: 'der Mittag', tr: 'öğle', pron: 'mittak', article: 'der' },
            { de: 'der Nachmittag', tr: 'öğleden sonra', pron: 'nah-mittak', article: 'der' },
            { de: 'der Abend', tr: 'akşam', pron: 'abınt', article: 'der' },
            { de: 'die Nacht', tr: 'gece', pron: 'naht', article: 'die' },
            { de: 'früh', tr: 'erken', pron: 'frü' },
            { de: 'spät', tr: 'geç', pron: 'şpet' },
            { de: 'jeden Tag', tr: 'her gün', pron: 'yedın tak' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Ayrılabilen Fiiller + Saat',
          explanationMd:
            'Ayrılabilen fiillerde ön ek **sona** gider: *Ich stehe um 7 Uhr **auf**.* Saatte ⚠️ **halb zwölf = 11:30** (bir sonraki saate göre!). Zaman başta gelirse fiil yine 2. sırada: *Am Morgen frühstücke ich.*',
          tables: [
            {
              headers: ['Saat', 'Günlük söyleyiş'],
              rows: [
                ['7:30', 'halb acht'],
                ['8:15', 'Viertel nach acht'],
                ['9:45', 'Viertel vor zehn'],
                ['11:30', 'halb zwölf'],
              ],
            },
          ],
          examples: [
            { de: 'Ich stehe um sieben Uhr auf.', tr: 'Saat 7’de kalkarım.' },
            { de: 'Am Abend mache ich Videos.', tr: 'Akşam video yaparım.' },
          ],
          pitfalls: ['"Am Morgen ich frühstücke" YANLIŞ → "Am Morgen frühstücke ich" (fiil 2. sırada).'],
        },
        {
          type: 'dialogue',
          situation: 'Günlük program',
          register: 'informell',
          lines: [
            { speaker: 'A', de: 'Wann stehst du auf?', tr: 'Ne zaman kalkıyorsun?' },
            { speaker: 'B', de: 'Ich stehe um sieben Uhr auf.', tr: 'Saat 7’de kalkıyorum.' },
            { speaker: 'A', de: 'Und wann arbeitest du?', tr: 'Ne zaman çalışıyorsun?' },
            { speaker: 'B', de: 'Ich arbeite von neun bis fünf. Am Abend mache ich Videos.', tr: '9’dan 5’e çalışıyorum. Akşam video yapıyorum.' },
            { speaker: 'A', de: 'Wann gehst du schlafen?', tr: 'Ne zaman uyuyorsun?' },
            { speaker: 'B', de: 'Meistens um halb zwölf.', tr: 'Genelde 11:30’da.' },
          ],
        },
      ],
    },
    {
      id: 'm04-l2',
      order: 2,
      title: 'Pratik & Avusturya',
      canDo: 'Saat ve cümle sırasını alıştırmalarla pekiştirebilirim.',
      estMinutes: 7,
      blocks: [
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '7:30 (günlük söyleyiş)', answer: 'halb acht' },
            { kind: 'translate', direction: 'tr-de', prompt: '8:15 (günlük söyleyiş)', answer: 'Viertel nach acht' },
            { kind: 'fill', promptMd: 'Ich ___ um 6 Uhr ___ . (aufstehen)', blanks: [{ answer: 'stehe' }, { answer: 'auf' }] },
            {
              kind: 'order',
              promptMd: 'Cümleyi düzelt (fiil 2. sırada!):',
              words: ['Am', 'Morgen', 'frühstücke', 'ich'],
              answer: 'Am Morgen frühstücke ich',
            },
            { kind: 'translate', direction: 'tr-de', prompt: 'Akşam çalışıyorum.', answer: 'Am Abend arbeite ich', alts: ['Ich arbeite am Abend'] },
            { kind: 'mc', promptMd: '"halb zwölf" saat kaçtır?', options: ['12:30', '11:30', '11:00'], correctIndex: 1, explanation: 'halb + sonraki saat → 11:30.' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'die Jause',
          bodyMd:
            'Hafif öğün/atıştırma için Avusturya’da **"die Jause"** kullanılır (Almanya: Zwischenmahlzeit/Brotzeit). "Halb zwölf" = 11:30; bu "yarım saat" mantığı (bir SONRAKİ saate göre) başta kafa karıştırır — bol pratik yap.',
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Saat 7’de kalkıyorum', back: 'Ich stehe um 7 Uhr auf.' },
            { front: '11:30', back: 'halb zwölf' },
            { front: 'her gün', back: 'jeden Tag' },
          ],
        },
        {
          type: 'task',
          instruction: 'Gününü 5 cümleyle anlat (Morgen → Vormittag → Mittag → Nachmittag → Abend), her cümlede bir saat kullan.',
        },
      ],
    },
  ],
  test: {
    id: 'm04-test',
    title: 'Modül 4 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Ich ___ um 7 Uhr ___ . (aufstehen)', blanks: [{ answer: 'stehe' }, { answer: 'auf' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '9:45 (günlük söyleyiş)', answer: 'Viertel vor zehn' },
      { kind: 'order', words: ['Am', 'Abend', 'sehe', 'ich', 'fern'], answer: 'Am Abend sehe ich fern' },
      { kind: 'match', pairs: [
        { left: 'der Morgen', right: 'sabah' },
        { left: 'die Nacht', right: 'gece' },
        { left: 'früh', right: 'erken' },
        { left: 'arbeiten', right: 'çalışmak' },
      ] },
      { kind: 'mc', promptMd: '"halb acht" = ?', options: ['8:30', '7:30', '7:00'], correctIndex: 1 },
      { kind: 'translate', direction: 'tr-de', prompt: 'Akşam video yapıyorum.', answer: 'Am Abend mache ich Videos', alts: ['Ich mache am Abend Videos'] },
    ],
  },
};
