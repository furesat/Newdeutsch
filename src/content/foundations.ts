import type { Module } from '@/types/content';

// Bölüm 2 — Temeller: alfabe, telaffuz, sayılar, hayatta kalma cümleleri.
export const foundations: Module = {
  id: 'm00',
  order: 0,
  title: 'Temeller',
  titleDe: 'Die Grundlagen',
  goal: 'Alfabeyi okuyabilir, sayıları kullanabilir ve ilk günden lazım olan kalıpları söyleyebilirim.',
  icon: 'Compass',
  lessons: [
    {
      id: 'm00-l1',
      order: 1,
      title: 'Alfabe ve Telaffuz',
      canDo: 'Almanca harfleri tanıyıp en kritik telaffuz kurallarını uygulayabilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'grammar',
          title: '🔊 Telaffuz: En Kritik Kurallar',
          explanationMd:
            'Almanca yazıldığı gibi okunur. Türkçe bilen biri için büyük avantaj: **ö** ve **ü** sesleri Türkçede zaten var! En kritik 3 ses: **w = v**, **z = ts**, **sch = ş**. Bunları otomatikleştirirsen okuman %80 düzelir.',
          tables: [
            {
              headers: ['Harf/grup', 'Okunuş', 'Örnek'],
              rows: [
                ['w', 'v', 'Wasser [vaser] = su'],
                ['v', 'f', 'Vater [fater] = baba'],
                ['z', 'ts', 'Zeit [tsayt] = zaman'],
                ['s (sesliden önce)', 'z', 'Sonne [zone] = güneş'],
                ['sch', 'ş', 'Schule [şuule] = okul'],
                ['ei', 'ay', 'mein [mayn] = benim'],
                ['ie', 'uzun i', 'Liebe [liibe] = sevgi'],
                ['eu / äu', 'oy', 'Deutsch [doyç] = Almanca'],
                ['ä', 'e', 'Käse [keze] = peynir'],
                ['j', 'y', 'ja [ya] = evet'],
              ],
            },
          ],
          examples: [
            { de: 'Ich spreche ein bisschen Deutsch.', tr: 'Biraz Almanca konuşuyorum.' },
            { de: 'Wie schreibt man das?', tr: 'Bu nasıl yazılıyor?' },
          ],
          pitfalls: ['ie ≠ ei: "ie" = ii, "ei" = ay. Liebe (liibe) ↔ Wein (vayn).'],
        },
        {
          type: 'vocab',
          title: 'Özel Harfler',
          items: [
            { de: 'ä', tr: 'a-umlaut (Türkçe "e")', pron: 'e', example: { de: 'Käse', tr: 'peynir' } },
            { de: 'ö', tr: 'o-umlaut (Türkçe "ö")', pron: 'ö', example: { de: 'schön', tr: 'güzel' } },
            { de: 'ü', tr: 'u-umlaut (Türkçe "ü")', pron: 'ü', example: { de: 'Tür', tr: 'kapı' } },
            { de: 'ß', tr: 'scharfes S (sert s)', pron: 'es-tset', example: { de: 'Straße', tr: 'cadde' } },
          ],
        },
        {
          type: 'exercise',
          title: 'Telaffuz Alıştırması',
          items: [
            {
              kind: 'mc',
              promptMd: '"Wasser" kelimesindeki **w** nasıl okunur?',
              options: ['v', 'w (İngilizce)', 'f'],
              correctIndex: 0,
              explanation: 'Almancada w = Türkçe v. Wasser → [vaser].',
            },
            {
              kind: 'mc',
              promptMd: '"Zeit" kelimesindeki **z** nasıl okunur?',
              options: ['z', 'ts', 's'],
              correctIndex: 1,
              explanation: 'z = ts. Zeit → [tsayt].',
            },
            {
              kind: 'tf',
              statement: '"Deutsch" kelimesi [doyç] diye okunur (eu = oy).',
              answer: true,
              explanation: 'eu/äu = oy. Deutsch → [doyç].',
            },
            {
              kind: 'mc',
              promptMd: '"Wein", "mein" kelimelerindeki **ei** nasıl okunur?',
              options: ['ay', 'ii', 'ey'],
              correctIndex: 0,
              explanation: 'ei = ay: Wein → [vayn], mein → [mayn].',
            },
            {
              kind: 'mc',
              promptMd: '"Liebe", "Bier" kelimelerindeki **ie** nasıl okunur?',
              options: ['ii (uzun i)', 'ay', 'i-e (iki ses)'],
              correctIndex: 0,
              explanation: 'ie = uzun i: Liebe → [liibe].',
            },
            { kind: 'mc', promptMd: '🎧 Dinle: Hangi kelimeyi duydun?', audioText: 'Wasser', options: ['Wasser', 'Vater', 'Fenster'], correctIndex: 0 },
            { kind: 'mc', promptMd: '🎧 Dinle: Hangi kelimeyi duydun?', audioText: 'Zeit', options: ['Seite', 'Zeit', 'Leute'], correctIndex: 1 },
            { kind: 'tf', statement: '"ß" harfi sert bir "s" sesidir (Straße → ştrase).', answer: true, explanation: 'ß = sert s, hiçbir zaman z gibi okunmaz.' },
            {
              kind: 'match',
              promptMd: 'Özel harfli kelimeyi anlamıyla eşleştir.',
              pairs: [
                { left: 'Käse', right: 'peynir' },
                { left: 'schön', right: 'güzel' },
                { left: 'Tür', right: 'kapı' },
                { left: 'Straße', right: 'cadde' },
                { left: 'Wasser', right: 'su' },
              ],
            },
          ],
        },
        {
          type: 'task',
          instruction:
            'Adını ve soyadını Almanca harf adlarıyla sesli olarak hecele. "Wie schreibt man das?" sorusuna cevap için şarttır.',
        },
      ],
    },
    {
      id: 'm00-l2',
      order: 2,
      title: 'Sayılar ve Hayatta Kalma Cümleleri',
      canDo: 'Sayıları söyleyebilir ve ilk günden lazım olan kalıpları kullanabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: '🔢 Sayılar 0–12',
          items: [
            { de: 'null', tr: 'sıfır', pron: 'nul' },
            { de: 'eins', tr: 'bir', pron: 'ayns' },
            { de: 'zwei', tr: 'iki', pron: 'tsvay' },
            { de: 'drei', tr: 'üç', pron: 'dray' },
            { de: 'vier', tr: 'dört', pron: 'fiir' },
            { de: 'fünf', tr: 'beş', pron: 'fünf' },
            { de: 'sechs', tr: 'altı', pron: 'zeks' },
            { de: 'sieben', tr: 'yedi', pron: 'ziibın' },
            { de: 'acht', tr: 'sekiz', pron: 'aht' },
            { de: 'neun', tr: 'dokuz', pron: 'noyn' },
            { de: 'zehn', tr: 'on', pron: 'tsen' },
            { de: 'elf', tr: 'on bir', pron: 'elf' },
            { de: 'zwölf', tr: 'on iki', pron: 'tsvölf' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Sayılar TERS söylenir!',
          explanationMd:
            '21–99 arası, birler **önce** söylenir ve "und" (ve) ile bağlanır. Türkçede "yirmi bir" deriz; Almancada "bir ve yirmi" (einundzwanzig) denir. A1’in en çok hata yapılan konusu — bol pratik gerekir.',
          tables: [
            {
              headers: ['Sayı', 'Almanca'],
              rows: [
                ['21', 'einundzwanzig (bir-ve-yirmi)'],
                ['34', 'vierunddreißig'],
                ['67', 'siebenundsechzig'],
                ['99', 'neunundneunzig'],
                ['100', '(ein)hundert'],
                ['1.000', '(ein)tausend'],
              ],
            },
          ],
          examples: [
            { de: 'Ich bin vierundzwanzig Jahre alt.', tr: '24 yaşındayım.' },
            { de: 'Das kostet dreißig Euro.', tr: 'Bu 30 euro tutuyor.' },
          ],
        },
        {
          type: 'vocab',
          title: '💬 Hayatta Kalma Cümleleri',
          items: [
            { de: 'Hallo! / Grüß Gott!', tr: 'Merhaba! (🇦🇹 Grüß Gott yaygın)', pron: 'halo / grüs got' },
            { de: 'Danke schön! / Bitte!', tr: 'Çok teşekkürler! / Rica ederim!', pron: 'danke şön / bite' },
            { de: 'Entschuldigung!', tr: 'Affedersiniz! / Pardon!', pron: 'entşuldigung' },
            { de: 'Wie geht’s? – Gut, danke.', tr: 'Nasılsın? – İyiyim, teşekkürler.', pron: 'vi gets' },
            { de: 'Ich verstehe nicht.', tr: 'Anlamıyorum.', pron: 'ihş feerştee niht' },
            { de: 'Langsamer, bitte.', tr: 'Daha yavaş, lütfen.', pron: 'langzama bite' },
            { de: 'Wie sagt man … auf Deutsch?', tr: '… Almanca nasıl denir?', pron: 'vi zakt man' },
            { de: 'Wo ist die Toilette?', tr: 'Tuvalet nerede?', pron: 'vo ist di tualete' },
          ],
        },
        {
          type: 'exercise',
          title: 'Sayı Alıştırması',
          items: [
            {
              kind: 'translate',
              direction: 'tr-de',
              prompt: '24 (yazıyla)',
              answer: 'vierundzwanzig',
              hint: 'birler önce: 4 + 20',
            },
            {
              kind: 'translate',
              direction: 'tr-de',
              prompt: '17 (yazıyla)',
              answer: 'siebzehn',
            },
            {
              kind: 'mc',
              promptMd: '"einundzwanzig" hangi sayıdır?',
              options: ['12', '21', '112'],
              correctIndex: 1,
              explanation: 'bir-ve-yirmi = 21.',
            },
            { kind: 'mc', promptMd: '🎧 Dinle: Hangi sayıyı duydun?', audioText: 'dreiundvierzig', options: ['34', '43', '33'], correctIndex: 1, explanation: 'drei-und-vierzig = üç-ve-kırk = 43.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Hangi sayıyı duydun?', audioText: 'zwölf', options: ['12', '20', '2'], correctIndex: 0 },
            {
              kind: 'match',
              promptMd: 'Sayıyı anlamıyla eşleştir.',
              pairs: [
                { left: 'sieben', right: 'yedi' },
                { left: 'neun', right: 'dokuz' },
                { left: 'zwölf', right: 'on iki' },
                { left: 'acht', right: 'sekiz' },
                { left: 'sechs', right: 'altı' },
              ],
            },
            {
              kind: 'mc',
              promptMd: 'Karşındaki çok hızlı konuşuyor. Ne dersin?',
              options: ['Langsamer, bitte.', 'Wo ist die Toilette?', 'Danke schön!'],
              correctIndex: 0,
            },
            { kind: 'order', promptMd: '„Bu Almanca nasıl denir?“ — kelimeleri doğru sıraya diz.', words: ['Wie', 'sagt', 'man', 'das', 'auf', 'Deutsch?'], answer: 'Wie sagt man das auf Deutsch?' },
            { kind: 'dictation', audioText: 'Entschuldigung', answer: 'Entschuldigung', tr: 'Affedersiniz' },
            {
              kind: 'translate',
              direction: 'de-tr',
              prompt: 'Ich verstehe nicht.',
              answer: 'Anlamıyorum',
              alts: ['anlamiyorum', 'Anlamıyorum.', 'Anlamadım', 'anlamadim'],
            },
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Anlamıyorum (kibarca)', back: 'Ich verstehe nicht. [ihş feerştee niht]' },
            { front: 'Daha yavaş, lütfen', back: 'Langsamer, bitte.' },
            { front: '24 (yazıyla)', back: 'vierundzwanzig' },
          ],
        },
        {
          type: 'task',
          instruction: 'Telefon numaranı, doğum yılını ve takipçi sayını Almanca yüksek sesle söyle.',
        },
      ],
    },
  ],
  test: {
    id: 'm00-test',
    title: 'Temeller Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '**sch** harfi nasıl okunur?', options: ['ş', 's', 'sk'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '34 (yazıyla)', answer: 'vierunddreißig', alts: ['vierunddreissig'] },
      { kind: 'mc', promptMd: '"zwölf" hangi sayıdır?', options: ['2', '12', '20'], correctIndex: 1 },
      {
        kind: 'translate',
        direction: 'tr-de',
        prompt: 'Affedersiniz!',
        answer: 'Entschuldigung',
        alts: ['Entschuldigung!', 'Entschuldigen Sie'],
      },
      { kind: 'tf', statement: '"v" harfi genelde Türkçe "f" gibi okunur (Vater → fater).', answer: true },
    ],
  },
};
