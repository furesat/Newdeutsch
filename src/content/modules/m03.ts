import type { Module } from '@/types/content';

export const m03: Module = {
  id: 'm03',
  order: 3,
  title: 'Aile ve İnsanlar',
  titleDe: 'Familie & Menschen',
  goal: 'Ailemi tanıtabilir, kaç kardeşim olduğunu söyleyebilir, insanları tarif edebilirim.',
  icon: 'Users',
  lessons: [
    {
      id: 'm03-l1',
      order: 1,
      title: 'Aile Kelimeleri & İyelik',
      canDo: 'Aile kelimelerini, çoğulu ve iyelik artikellerini kullanabilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Aile',
          items: [
            { de: 'die Familie', tr: 'aile', pron: 'di familye', article: 'die' },
            { de: 'die Mutter', tr: 'anne', pron: 'muta', article: 'die', plural: 'die Mütter' },
            { de: 'der Vater', tr: 'baba', pron: 'fata', article: 'der', plural: 'die Väter' },
            { de: 'die Eltern', tr: 'ebeveynler', pron: 'di eltırn', article: 'die' },
            { de: 'die Schwester', tr: 'kız kardeş', pron: 'şvesta', article: 'die', plural: 'die Schwestern' },
            { de: 'der Bruder', tr: 'erkek kardeş', pron: 'bruda', article: 'der', plural: 'die Brüder' },
            { de: 'die Geschwister', tr: 'kardeşler', pron: 'geşvista', article: 'die' },
            { de: 'die Tochter', tr: 'kız evlat', pron: 'tohta', article: 'die' },
            { de: 'der Sohn', tr: 'oğul', pron: 'zon', article: 'der' },
            { de: 'die Freundin', tr: 'kız arkadaş/sevgili', pron: 'froyndin', article: 'die' },
            { de: 'der Freund', tr: 'erkek arkadaş/sevgili', pron: 'froynt', article: 'der' },
            { de: 'das Kind', tr: 'çocuk', pron: 'kint', article: 'das', plural: 'die Kinder' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 İyelik + kein',
          explanationMd:
            'İyelik: **mein/dein/sein/ihr** … İsmin önünde "ein" gibi çekilir. Olumsuzlukta isimler için **kein** kullanılır: *Ich habe **keine** Kinder.* (çocuğum yok).',
          tables: [
            {
              headers: ['', 'mein (benim)', 'dein (senin)'],
              rows: [
                ['eril/nötr', 'mein Bruder', 'dein Vater'],
                ['dişil/çoğul', 'meine Mutter', 'deine Eltern'],
              ],
            },
          ],
          examples: [
            { de: 'Meine Eltern wohnen in Izmir.', tr: 'Ailem İzmir’de oturuyor.' },
            { de: 'Ich habe keine Kinder.', tr: 'Çocuğum yok.' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Aile hakkında sohbet',
          register: 'informell',
          lines: [
            { speaker: 'A', de: 'Hast du Geschwister?', tr: 'Kardeşin var mı?' },
            { speaker: 'B', de: 'Ja, ich habe eine Schwester und einen Bruder.', tr: 'Evet, bir kız ve bir erkek kardeşim var.' },
            { speaker: 'A', de: 'Und wo wohnt deine Familie?', tr: 'Ailen nerede oturuyor?' },
            { speaker: 'B', de: 'Meine Eltern wohnen in Izmir. Meine Schwester wohnt in Wien.', tr: 'Ailem İzmir’de, kız kardeşim Viyana’da.' },
            { speaker: 'A', de: 'Hast du Kinder?', tr: 'Çocuğun var mı?' },
            { speaker: 'B', de: 'Nein, ich habe keine Kinder.', tr: 'Hayır, çocuğum yok.' },
          ],
        },
      ],
    },
    {
      id: 'm03-l2',
      order: 2,
      title: 'Pratik & Avusturya',
      canDo: 'Çoğul ve olumsuzluğu alıştırmalarla pekiştirebilirim.',
      estMinutes: 7,
      blocks: [
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: 'das Kind → çoğul', answer: 'die Kinder' },
            { kind: 'translate', direction: 'tr-de', prompt: 'der Bruder → çoğul', answer: 'die Brüder', alts: ['die Brueder'] },
            { kind: 'fill', promptMd: '___ Mutter heißt Ayşe. (benim)', blanks: [{ answer: 'Meine' }] },
            { kind: 'fill', promptMd: 'Wo wohnen ___ Eltern? (senin)', blanks: [{ answer: 'deine' }] },
            {
              kind: 'translate',
              direction: 'tr-de',
              prompt: 'Bir erkek kardeşim yok. (kein)',
              answer: 'Ich habe keinen Bruder',
            },
            { kind: 'translate', direction: 'tr-de', prompt: 'Bu benim ailem.', answer: 'Das ist meine Familie' },
            {
              kind: 'dialogue-complete',
              promptMd: 'Boşluğu doldur:',
              lines: [
                { speaker: 'A', de: 'Hast du Geschwister?', tr: 'Kardeşin var mı?' },
                { blank: true, answer: 'Ja, ich habe eine Schwester', tr: 'Evet, bir kız kardeşim var.', alts: ['Ja, ich habe einen Bruder'] },
              ],
            },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Oma & Opa',
          bodyMd:
            '*die Oma* (anneanne/babaanne) ve *der Opa* (dede) günlük dilde Großmutter/Großvater yerine çok yaygındır. "Freund/Freundin" hem arkadaş hem sevgili olabilir; netleştirmek için *"mein fester Freund / meine feste Freundin"* denir.',
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Kardeşin var mı?', back: 'Hast du Geschwister?' },
            { front: 'Çocuğum yok', back: 'Ich habe keine Kinder.' },
            { front: 'anneanne/dede (günlük)', back: 'die Oma / der Opa' },
          ],
        },
        {
          type: 'task',
          instruction: 'Aile fotoğrafını betimleyen 3 Almanca cümle yaz: "Das ist meine Mutter. Sie heißt … Sie wohnt in …"',
        },
      ],
    },
  ],
  test: {
    id: 'm03-test',
    title: 'Modül 3 Testi',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: 'die Schwester → çoğul', answer: 'die Schwestern' },
      { kind: 'fill', promptMd: 'Ich habe ___ Kinder. (olumsuz)', blanks: [{ answer: 'keine' }] },
      { kind: 'match', pairs: [
        { left: 'die Mutter', right: 'anne' },
        { left: 'der Bruder', right: 'erkek kardeş' },
        { left: 'die Eltern', right: 'ebeveynler' },
        { left: 'das Kind', right: 'çocuk' },
      ] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Bu benim ailem.', answer: 'Das ist meine Familie' },
      { kind: 'fill', promptMd: '___ Eltern wohnen in Izmir. (benim)', blanks: [{ answer: 'Meine' }] },
      { kind: 'order', words: ['Ich', 'habe', 'einen', 'Bruder'], answer: 'Ich habe einen Bruder' },
    ],
  },
};
