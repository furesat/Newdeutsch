import type { Module } from '@/types/content';

export const m12: Module = {
  id: 'm12',
  order: 12,
  title: 'Hava, Mevsimler ve Giyim',
  titleDe: 'Wetter, Jahreszeiten & Kleidung',
  goal: 'Hava durumunu anlatabilir, mevsimlerden ve kıyafetlerden bahsedebilirim.',
  icon: 'CloudSun',
  lessons: [
    {
      id: 'm12-l1',
      order: 1,
      title: 'Hava & Giyim Kelimeleri',
      canDo: 'Hava ve giyim kelimelerini "Es ist…" kalıbıyla kullanabilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Hava & Mevsim',
          items: [
            { de: 'das Wetter', tr: 'hava durumu', pron: 'das veta', article: 'das' },
            { de: 'die Sonne', tr: 'güneş', pron: 'di zone', article: 'die' },
            { de: 'der Regen', tr: 'yağmur', pron: 'reegın', article: 'der' },
            { de: 'der Schnee', tr: 'kar', pron: 'şnee', article: 'der' },
            { de: 'der Wind', tr: 'rüzgâr', pron: 'vint', article: 'der' },
            { de: 'warm', tr: 'ılık', pron: 'varm' },
            { de: 'kalt', tr: 'soğuk', pron: 'kalt' },
            { de: 'heiß', tr: 'sıcak', pron: 'hays' },
            { de: 'der Frühling', tr: 'ilkbahar', pron: 'früling', article: 'der' },
            { de: 'der Sommer', tr: 'yaz', pron: 'zoma', article: 'der' },
            { de: 'der Herbst', tr: 'sonbahar', pron: 'herpst', article: 'der' },
            { de: 'der Winter', tr: 'kış', pron: 'vinta', article: 'der' },
          ],
        },
        {
          type: 'vocab',
          title: 'Giyim',
          items: [
            { de: 'die Kleidung', tr: 'giysi (genel)', pron: 'klaydung', article: 'die' },
            { de: 'die Jacke', tr: 'ceket', pron: 'yake', article: 'die' },
            { de: 'der Mantel', tr: 'palto', pron: 'mantıl', article: 'der' },
            { de: 'die Hose', tr: 'pantolon', pron: 'hoze', article: 'die' },
            { de: 'das Kleid', tr: 'elbise', pron: 'klayt', article: 'das' },
            { de: 'der Pullover', tr: 'kazak', pron: 'pullova', article: 'der' },
            { de: 'die Schuhe', tr: 'ayakkabılar', pron: 'şue', article: 'die' },
            { de: 'die Mütze', tr: 'bere', pron: 'mütse', article: 'die' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "Es ist…" + im + mevsim',
          explanationMd:
            'Hava kalıbı: **Es ist** sonnig/regnerisch/windig. Fiil kalıbı: **Es regnet / Es schneit.** Mevsimde **im**: *im Sommer, im Winter.* Giysi almak Akkusativ ister: *Ich kaufe **eine** Jacke.*',
          examples: [
            { de: 'Wie ist das Wetter heute?', tr: 'Bugün hava nasıl?' },
            { de: 'Es ist kalt und es regnet.', tr: 'Soğuk ve yağmur yağıyor.' },
            { de: 'Im Winter brauche ich einen Mantel.', tr: 'Kışın bir paltoya ihtiyacım var.' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Hava durumu',
          register: 'informell',
          lines: [
            { speaker: 'A', de: 'Wie ist das Wetter heute in Wien?', tr: 'Bugün Viyana’da hava nasıl?' },
            { speaker: 'B', de: 'Es ist kalt und es regnet.', tr: 'Soğuk ve yağmur yağıyor.' },
            { speaker: 'A', de: 'Brrr! Dann brauche ich eine Jacke.', tr: 'Brr! O zaman bir cekete ihtiyacım var.' },
            { speaker: 'B', de: 'Ja, und im Winter brauchst du auch einen Mantel und eine Mütze.', tr: 'Evet, kışın bir palto ve bere de gerek.' },
          ],
        },
      ],
    },
    {
      id: 'm12-l2',
      order: 2,
      title: 'Pratik & Avusturya',
      canDo: 'Hava kalıpları ve Akkusativ’i pekiştirebilirim.',
      estMinutes: 7,
      blocks: [
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: 'Güneşli ve sıcak.', answer: 'Es ist sonnig und warm' },
            { kind: 'fill', promptMd: '___ Sommer ist es warm. (mevsim edatı)', blanks: [{ answer: 'Im' }] },
            { kind: 'fill', promptMd: '___ Winter schneit es. (mevsim edatı)', blanks: [{ answer: 'Im' }] },
            { kind: 'fill', promptMd: 'Ich kaufe ___ Jacke. (dişil)', blanks: [{ answer: 'eine' }] },
            { kind: 'fill', promptMd: '… und ___ Mantel. (eril)', blanks: [{ answer: 'einen' }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Bugün hava nasıl?', answer: 'Wie ist das Wetter heute' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Jänner, Feber & heuer',
          bodyMd:
            'Avusturya’da kışlar soğuk/karlı olabilir (Tirol/Salzburg). Ocak için resmî takvimde sıkça **"Jänner"** (Almanya: Januar); Şubat bazen **"Feber"**. *Heuer ist der Winter kalt* = bu yıl kış soğuk. Sınavlarda Januar da geçerlidir.',
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Yağmur yağıyor', back: 'Es regnet.' },
            { front: 'kışın', back: 'im Winter' },
            { front: 'bu yıl (🇦🇹)', back: 'heuer' },
          ],
        },
        {
          type: 'task',
          instruction: 'Bu haftanın hava durumunu 3 günlük yaz (Montag: …, Dienstag: …).',
        },
      ],
    },
  ],
  test: {
    id: 'm12-test',
    title: 'Modül 12 Testi',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: 'Yağmur yağıyor.', answer: 'Es regnet' },
      { kind: 'fill', promptMd: '___ Winter ist es kalt. (mevsim edatı)', blanks: [{ answer: 'Im' }] },
      { kind: 'match', pairs: [
        { left: 'die Sonne', right: 'güneş' },
        { left: 'der Schnee', right: 'kar' },
        { left: 'die Jacke', right: 'ceket' },
        { left: 'kalt', right: 'soğuk' },
      ] },
      { kind: 'fill', promptMd: 'Ich kaufe ___ Mantel. (eril)', blanks: [{ answer: 'einen' }] },
      { kind: 'mc', promptMd: 'Ocak ayı (🇦🇹 resmî):', options: ['Jänner', 'Juli', 'Juni'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: 'Güneşli ve sıcak.', answer: 'Es ist sonnig und warm' },
    ],
  },
};
