import type { Module } from '@/types/content';

export const m09: Module = {
  id: 'm09',
  order: 9,
  title: 'Boş Zaman ve Hobiler',
  titleDe: 'Freizeit & Hobbys',
  goal: 'Hobilerimi anlatabilir, ne yapmaktan hoşlandığımı söyleyebilir, birini davet edebilirim.',
  icon: 'Music',
  lessons: [
    {
      id: 'm09-l1',
      order: 1,
      title: 'Kelimeler & gern',
      canDo: 'Hobi kelimelerini ve "gern" kalıbını kullanabilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Hobiler',
          items: [
            { de: 'die Freizeit', tr: 'boş zaman', pron: 'fray-tsayt', article: 'die' },
            { de: 'das Hobby', tr: 'hobi', pron: 'das hobi', article: 'das' },
            { de: 'Musik hören', tr: 'müzik dinlemek', pron: 'muzik höörın' },
            { de: 'Filme schauen', tr: 'film izlemek', pron: 'filme şauın' },
            { de: 'Sport machen', tr: 'spor yapmak', pron: 'şport mahın' },
            { de: 'lesen', tr: 'okumak', pron: 'leezın' },
            { de: 'schreiben', tr: 'yazmak', pron: 'şraybın' },
            { de: 'reisen', tr: 'seyahat etmek', pron: 'rayzın' },
            { de: 'kochen', tr: 'yemek pişirmek', pron: 'kohın' },
            { de: 'fotografieren', tr: 'fotoğraf çekmek', pron: 'foto-grafiirın' },
            { de: 'Videos machen', tr: 'video çekmek', pron: 'videos mahın' },
            { de: 'treffen', tr: 'buluşmak', pron: 'trefın' },
            { de: 'spazieren gehen', tr: 'yürüyüşe çıkmak', pron: 'şpatsiirın geen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 gern + cümle sırası',
          explanationMd:
            '**gern** = severek; fiilden sonra gelir: *Ich mache **gern** Videos.* Davet için **möchten**: *Möchtest du …?* Zaman başta gelirse fiil yine 2. sırada: *Am Wochenende mache ich Videos.*',
          examples: [
            { de: 'Ich höre gern Musik.', tr: 'Müzik dinlemeyi severim.' },
            { de: 'Möchtest du am Samstag ins Kino gehen?', tr: 'Cumartesi sinemaya gitmek ister misin?' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Hobiler ve davet',
          register: 'informell',
          lines: [
            { speaker: 'A', de: 'Was machst du gern in der Freizeit?', tr: 'Boş zamanında ne yapmayı seversin?' },
            { speaker: 'B', de: 'Ich mache gern Videos und ich fotografiere gern.', tr: 'Video çekmeyi ve fotoğraf çekmeyi severim.' },
            { speaker: 'A', de: 'Cool! Machst du auch Sport?', tr: 'Süper! Spor da yapar mısın?' },
            { speaker: 'B', de: 'Ja, manchmal. Ich gehe gern spazieren.', tr: 'Evet, bazen. Yürüyüşe çıkmayı severim.' },
            { speaker: 'A', de: 'Möchtest du am Samstag ins Kino gehen?', tr: 'Cumartesi sinemaya gitmek ister misin?' },
            { speaker: 'B', de: 'Ja, gerne!', tr: 'Evet, memnuniyetle!' },
          ],
        },
      ],
    },
    {
      id: 'm09-l2',
      order: 2,
      title: 'Pratik & Avusturya',
      canDo: 'gern ve cümle sırasını pekiştirebilirim.',
      estMinutes: 7,
      blocks: [
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: 'Müzik dinlemeyi severim.', answer: 'Ich höre gern Musik', alts: ['Ich hoere gern Musik'] },
            { kind: 'order', promptMd: 'Doğru cümle (zaman başta):', words: ['Am', 'Wochenende', 'mache', 'ich', 'Videos'], answer: 'Am Wochenende mache ich Videos' },
            { kind: 'fill', promptMd: '___ du einen Kaffee trinken? (ister misin)', blanks: [{ answer: 'Möchtest', alts: ['Moechtest'] }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Seyahat etmeyi ve yemek yapmayı severim.', answer: 'Ich reise gern und ich koche gern' },
            { kind: 'mc', promptMd: '"Gerne!" ne demek?', options: ['Memnuniyetle!', 'Hayır', 'Belki'], correctIndex: 0 },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'wandern & heuer',
          bodyMd:
            'Avusturyalılar doğayı sever: **wandern** (dağ yürüyüşü) çok yaygın bir hobidir; kışın **Ski fahren** (kayak). **"Heuer"** = bu yıl (sadece Avusturya/Güney Almanya’da). Buluşma için sıkça *"Hast du am Wochenende Zeit?"* denir.',
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Boş zamanda ne yaparsın?', back: 'Was machst du in der Freizeit?' },
            { front: 'Memnuniyetle!', back: 'Gerne!' },
            { front: 'dağ yürüyüşü (🇦🇹 popüler)', back: 'wandern' },
          ],
        },
        {
          type: 'task',
          instruction: '3 hobini "Ich … gern" kalıbıyla anlat ve bir arkadaşını cumartesi bir etkinliğe davet eden bir cümle yaz.',
        },
      ],
    },
  ],
  test: {
    id: 'm09-test',
    title: 'Modül 9 Testi',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: 'Video çekmeyi severim.', answer: 'Ich mache gern Videos' },
      { kind: 'order', words: ['Ich', 'gehe', 'gern', 'spazieren'], answer: 'Ich gehe gern spazieren' },
      { kind: 'match', pairs: [
        { left: 'reisen', right: 'seyahat etmek' },
        { left: 'kochen', right: 'yemek pişirmek' },
        { left: 'lesen', right: 'okumak' },
        { left: 'treffen', right: 'buluşmak' },
      ] },
      { kind: 'fill', promptMd: '___ du ins Kino gehen? (ister misin)', blanks: [{ answer: 'Möchtest', alts: ['Moechtest'] }] },
      { kind: 'mc', promptMd: '"heuer" (🇦🇹) ne demek?', options: ['bugün', 'bu yıl', 'yarın'], correctIndex: 1 },
      { kind: 'translate', direction: 'tr-de', prompt: 'Müzik dinlemeyi severim.', answer: 'Ich höre gern Musik', alts: ['Ich hoere gern Musik'] },
    ],
  },
};
