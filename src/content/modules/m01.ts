import type { Module } from '@/types/content';

export const m01: Module = {
  id: 'm01',
  order: 1,
  title: 'Selamlaşma ve Tanışma',
  titleDe: 'Begrüßung & Vorstellung',
  goal: 'Selamlaşabilir, kendimi tanıtabilir, "nasılsın?" sorup nereli olduğumu söyleyebilirim.',
  icon: 'Hand',
  lessons: [
    {
      id: 'm01-l1',
      order: 1,
      title: 'Kelimeler & sein',
      canDo: 'Selamlaşma kelimelerini ve "sein" fiilini kullanabilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Selamlaşma',
          items: [
            { de: 'Hallo', tr: 'merhaba', pron: 'halo' },
            { de: 'Grüß Gott', tr: 'merhaba (🇦🇹 resmî/yaygın)', pron: 'grüs got' },
            { de: 'Guten Morgen', tr: 'günaydın', pron: 'gutın morgın' },
            { de: 'Guten Tag', tr: 'iyi günler', pron: 'gutın tak' },
            { de: 'Guten Abend', tr: 'iyi akşamlar', pron: 'gutın abınt' },
            { de: 'Gute Nacht', tr: 'iyi geceler', pron: 'gute naht' },
            { de: 'Tschüss', tr: 'hoşça kal', pron: 'çüs' },
            { de: 'Auf Wiedersehen', tr: 'görüşürüz', pron: 'auf viderzeen' },
            { de: 'der Name', tr: 'isim', pron: 'der name', article: 'der' },
            { de: 'der Vorname', tr: 'ad', pron: 'for-name', article: 'der' },
            { de: 'der Nachname', tr: 'soyad', pron: 'nah-name', article: 'der' },
            { de: 'das Land', tr: 'ülke', pron: 'das lant', article: 'das' },
            { de: 'die Stadt', tr: 'şehir', pron: 'di iştat', article: 'die' },
            { de: 'willkommen', tr: 'hoş geldin(iz)', pron: 'vilkomın' },
            { de: 'Freut mich', tr: 'memnun oldum', pron: 'froyt mihş' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 sein (olmak) + W-soruları',
          explanationMd:
            '**sein** = olmak. Tanışmada en çok kullanılan fiil. Soru kelimeleri: **wie** (nasıl), **woher** (nereden), **wer** (kim). Resmî "siz" için **Sie**, samimi için **du**.',
          tables: [
            {
              headers: ['Zamir', 'sein', 'Örnek'],
              rows: [
                ['ich', 'bin', 'Ich bin Elif.'],
                ['du', 'bist', 'Du bist nett.'],
                ['er/sie/es', 'ist', 'Wien ist schön.'],
                ['Sie', 'sind', 'Sie sind Herr Gruber.'],
              ],
            },
          ],
          examples: [
            { de: 'Wie heißen Sie?', tr: 'Adınız ne? (resmî)' },
            { de: 'Woher kommst du?', tr: 'Nerelisin? (samimi)' },
            { de: 'Ich komme aus der Türkei.', tr: 'Türkiye’denim.' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Viyana’da tanışma',
          register: 'formell',
          lines: [
            { speaker: 'A', de: 'Grüß Gott! Wie heißen Sie?', tr: 'Merhaba! Adınız ne?' },
            { speaker: 'B', de: 'Guten Tag! Ich heiße Elif. Und Sie?', tr: 'İyi günler! Adım Elif. Ya siz?' },
            { speaker: 'A', de: 'Ich bin Herr Gruber. Woher kommen Sie?', tr: 'Ben Bay Gruber. Nerelisiniz?' },
            { speaker: 'B', de: 'Ich komme aus der Türkei, aus Istanbul.', tr: 'Türkiye’denim, İstanbul’dan.' },
            { speaker: 'A', de: 'Schön! Willkommen in Wien!', tr: 'Güzel! Viyana’ya hoş geldiniz!' },
            { speaker: 'B', de: 'Danke schön!', tr: 'Çok teşekkürler!' },
          ],
        },
      ],
    },
    {
      id: 'm01-l2',
      order: 2,
      title: 'Pratik & Avusturya',
      canDo: 'Tanışma cümlelerini alıştırmalarla pekiştirip Avusturya selamlaşmalarını öğrenebilirim.',
      estMinutes: 7,
      blocks: [
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'Ich ___ Elif. (sein)', blanks: [{ answer: 'bin' }] },
            { kind: 'fill', promptMd: 'Wien ___ schön. (sein)', blanks: [{ answer: 'ist' }] },
            { kind: 'fill', promptMd: '___ heißt du? (adın ne)', blanks: [{ answer: 'Wie' }] },
            { kind: 'fill', promptMd: '___ kommst du? (nerelisin)', blanks: [{ answer: 'Woher' }] },
            {
              kind: 'translate',
              direction: 'de-tr',
              prompt: 'Ich komme aus Österreich.',
              answer: 'Avusturya’dan geliyorum',
              alts: ['Avusturyaliyim', 'Avusturyalıyım', 'Avusturya’danım', 'Avusturyadan geliyorum'],
            },
            {
              kind: 'mc',
              promptMd: '"Woher kommen Sie?" hangi tonda?',
              options: ['samimi (du)', 'resmî (Sie)'],
              correctIndex: 1,
              explanation: 'Sie = resmî "siz".',
            },
            {
              kind: 'order',
              promptMd: 'Doğru cümleyi kur:',
              words: ['Ich', 'komme', 'aus', 'der', 'Türkei'],
              answer: 'Ich komme aus der Türkei',
            },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya Selamlaşması',
          bodyMd:
            'Almanya’da "Hallo/Guten Tag" yaygınken Avusturya’da gündüz **"Grüß Gott"**, samimi ortamda **"Servus"** çok kullanılır. Vedalaşırken samimi: **"Servus" / "Baba" / "Pfiat di"**. Unvanlar önemlidir (Herr/Frau + soyadı; akademik unvanlar bile kullanılır).',
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Adın ne? (resmî)', back: 'Wie heißen Sie?' },
            { front: 'Nerelisin?', back: 'Woher kommst du?' },
            { front: 'Memnun oldum', back: 'Freut mich. [froyt mihş]' },
          ],
        },
        {
          type: 'task',
          instruction:
            'Kendini Almanca tanıtan 15 saniyelik bir video çek: isim + nereli olduğun + bir cümle ("Ich lerne Deutsch.").',
        },
      ],
    },
  ],
  test: {
    id: 'm01-test',
    title: 'Modül 1 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Ich ___ Studentin. (sein)', blanks: [{ answer: 'bin' }] },
      { kind: 'fill', promptMd: '___ heißen Sie? (adınız ne)', blanks: [{ answer: 'Wie' }] },
      { kind: 'match', pairs: [
        { left: 'Grüß Gott', right: 'merhaba' },
        { left: 'Tschüss', right: 'hoşça kal' },
        { left: 'der Name', right: 'isim' },
        { left: 'die Stadt', right: 'şehir' },
      ] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Türkiye’denim.', answer: 'Ich komme aus der Türkei', alts: ['Ich komme aus der Tuerkei'] },
      { kind: 'mc', promptMd: 'Samimi vedalaşma (🇦🇹):', options: ['Servus', 'Guten Tag', 'Wie heißen Sie'], correctIndex: 0 },
      { kind: 'order', words: ['Willkommen', 'in', 'Wien'], answer: 'Willkommen in Wien' },
    ],
  },
};
