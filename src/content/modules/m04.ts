import type { Module } from '@/types/content';

export const m04: Module = {
  id: 'm04',
  order: 4,
  title: 'Günlük Rutin ve Zaman',
  titleDe: 'Tagesablauf & Zeit',
  goal: 'Saat söylemek, günlük aktiviteleri (ayrılabilen fiillerle) anlatmak, ne zaman ne yaptığını belirtmek.',
  icon: 'Clock',
  lessons: [
    {
      id: 'm04-l1',
      order: 1,
      title: 'Saat',
      canDo: 'Saati hem resmî hem günlük dilde söyleyebilir, "saat kaçta?" sorusuna cevap verebilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Saat kelimeleri',
          items: [
            { de: 'die Uhr', tr: 'saat', pron: 'ur', article: 'die' },
            { de: 'die Minute', tr: 'dakika', pron: 'minute', article: 'die' },
            { de: 'die Stunde', tr: 'saat (süre)', pron: 'iştunde', article: 'die' },
            { de: 'Wie spät ist es?', tr: 'saat kaç?', pron: 'vi şpet ist es' },
            { de: 'um', tr: 'saat …’de', pron: 'um' },
            { de: 'Viertel', tr: 'çeyrek', pron: 'firtıl' },
            { de: 'halb', tr: 'yarım', pron: 'halp' },
            { de: 'vor / nach', tr: 'var / geçe', pron: 'for / nah' },
            { de: 'der Tag', tr: 'gün', pron: 'taak', article: 'der', plural: 'die Tage' },
            { de: 'die Woche', tr: 'hafta', pron: 'vohe', article: 'die', plural: 'die Wochen' },
            { de: 'der Monat', tr: 'ay', pron: 'moonat', article: 'der', plural: 'die Monate' },
            { de: 'das Jahr', tr: 'yıl', pron: 'yaar', article: 'das', plural: 'die Jahre' },
            { de: 'früh / spät', tr: 'erken / geç', pron: 'früü / şpeet' },
            { de: 'jetzt', tr: 'şimdi', pron: 'yetst' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 İki saat sistemi',
          explanationMd:
            '**Resmî (0–24):** sayı + Uhr + dakika → 14:30 = *vierzehn Uhr dreißig.*\n\n**Günlük:** 3:00 *drei Uhr* · 3:15 *Viertel nach drei* · 3:30 ***halb vier*** · 3:45 *Viertel vor vier* · 3:10 *zehn nach drei* · 3:50 *zehn vor vier*. "um" ile: *um halb neun* = 8:30’da.',
          tables: [
            {
              headers: ['Saat', 'Günlük'],
              rows: [
                ['3:00', 'drei Uhr'],
                ['3:15', 'Viertel nach drei'],
                ['3:30', 'halb vier'],
                ['3:45', 'Viertel vor vier'],
              ],
            },
          ],
          examples: [{ de: 'Der Kurs beginnt um halb neun.', tr: 'Kurs 8:30’da başlar.' }],
          pitfalls: [
            'halb bir SONRAKİ saate göre: halb vier = 3:30 (dörde yarım var), "yarım dört" değil!',
            'vor = "var" (öncesi), nach = "geçe" (sonrası).',
            'Resmî saatte "Uhr" demeyi unutma: vierzehn Uhr dreißig.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Saat sorma',
          register: 'formell',
          lines: [
            { speaker: 'Leopold', de: 'Entschuldigung, wie spät ist es?', tr: 'Affedersiniz, saat kaç?' },
            { speaker: 'Hedi', de: 'Es ist halb sechs.', tr: '5:30.' },
            { speaker: 'Leopold', de: 'Oh, danke! Und wann beginnt der Film?', tr: 'Teşekkürler! Film ne zaman başlıyor?' },
            { speaker: 'Hedi', de: 'Um Viertel vor sieben.', tr: '6:45’te.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Gülben steht um sieben Uhr auf. Um halb neun beginnt die Arbeit. Um eins macht sie Mittagspause. Am Abend, um halb acht, isst sie zu Hause.',
          textTr: 'Gülben 7’de kalkar. 8:30’da iş başlar. Saat birde öğle molası verir. Akşam 7:30’da evde yemek yer.',
          questions: [
            { q: 'Wann steht Gülben auf?', a: 'um 7 Uhr.' },
            { q: 'Wann isst sie am Abend?', a: 'um halb acht (19:30).' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar (günlük dilde yaz)',
          items: [
            { kind: 'dictation', audioText: 'Entschuldigung, wie spät ist es?', answer: 'Entschuldigung, wie spät ist es?', tr: 'Affedersiniz, saat kaç?' },
            { kind: 'fill', promptMd: '🎧 Dinle ve eksik kelimeyi yaz: Es ist halb ___.', blanks: [{ answer: 'sechs' }], audioText: 'Es ist halb sechs.', hint: '5:30.' },
            { kind: 'translate', direction: 'tr-de', prompt: '4:30 (günlük)', answer: 'halb fünf', alts: ['halb fuenf'] },
            { kind: 'translate', direction: 'tr-de', prompt: '8:15 (günlük)', answer: 'Viertel nach acht' },
            { kind: 'translate', direction: 'tr-de', prompt: '9:45 (günlük)', answer: 'Viertel vor zehn' },
            { kind: 'translate', direction: 'tr-de', prompt: '18:20 (resmî)', answer: 'achtzehn Uhr zwanzig' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Saat kaç?"', answer: 'Wie spät ist es', alts: ['Wie spät ist es?', 'Wie viel Uhr ist es', 'Wie viel Uhr ist es?'] },
            { kind: 'mc', promptMd: '"halb vier" saat kaçtır?', options: ['4:30', '3:30', '4:00'], correctIndex: 1, explanation: 'halb + sonraki saat → 3:30.' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Minute', right: 'dakika' }, { left: 'die Stunde', right: 'saat (süre)' }, { left: 'Viertel', right: 'çeyrek' }, { left: 'halb', right: 'yarım' }, { left: 'Wie spät ist es?', right: 'saat kaç?' }] },
            { kind: 'order', promptMd: '„Film ne zaman başlıyor?“ — kelimeleri doğru sıraya diz.', words: ['Wann', 'beginnt', 'der', 'Film?'], answer: 'Wann beginnt der Film?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Saat kaç?', audioText: 'Es ist Viertel nach acht.', options: ['8:15', '7:45', '8:30'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Der Film beginnt um halb sieben.', statement: 'Der Film beginnt um 6:30.', answer: true, explanation: 'halb sieben = yediye yarım var = 6:30 → richtig.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Telefonundaki saate bakıp günlük dilde söyle (her saat başı tekrar et).',
          modelPhrases: ['Es ist halb sechs. = Saat beş buçuk.', 'Es ist Viertel nach acht. = Sekizi çeyrek geçiyor.', 'Es ist Viertel vor zehn. = Ona çeyrek var.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: '3:30', back: 'halb vier' },
            { front: '3:45', back: 'Viertel vor vier' },
            { front: 'Saat kaç?', back: 'Wie spät ist es?' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Yerel saat varyantları',
          bodyMd:
            'Avusturya/Güney Almanya’da bazen "viertel vier" (=3:15) ve "drei viertel vier" (=3:45) duyulur. Sınavlar için standart **Viertel nach/vor**’a bağlı kal.',
        },
        {
          type: 'task',
          instruction: 'Bir günlük programını saatlerle yaz (kalkış, iş başı, öğle, akşam) — günlük saat ifadeleriyle.',
        },
      ],
    },
    {
      id: 'm04-l2',
      order: 2,
      title: 'Günlük ve Ayrılabilen Fiiller',
      canDo: 'Günlük aktivitelerimi ayrılabilen fiillerle doğru anlatabilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Günlük fiiller',
          items: [
            { de: 'aufstehen', tr: 'kalkmak (ayrılabilen: auf-)', pron: 'auf-şteen' },
            { de: 'frühstücken', tr: 'kahvaltı yapmak', pron: 'frü-iştükın' },
            { de: 'einkaufen', tr: 'alışveriş yapmak (ein-)', pron: 'ayn-kaufın' },
            { de: 'anrufen', tr: 'telefon etmek (an-)', pron: 'an-ruufın' },
            { de: 'fernsehen', tr: 'TV izlemek (fern-)', pron: 'fern-zeen' },
            { de: 'aufräumen', tr: 'toparlamak (auf-)', pron: 'auf-roymın' },
            { de: 'arbeiten', tr: 'çalışmak', pron: 'arbaytın' },
            { de: 'kochen', tr: 'pişirmek', pron: 'kohın' },
            { de: 'schlafen', tr: 'uyumak', pron: 'şlaafın' },
            { de: 'essen', tr: 'yemek yemek', pron: 'esın' },
            { de: 'trinken', tr: 'içmek', pron: 'trinkın' },
            { de: 'duschen', tr: 'duş almak', pron: 'duşın' },
            { de: 'beginnen', tr: 'başlamak', pron: 'bıginın' },
            { de: 'nach Hause gehen', tr: 'eve gitmek', pron: 'nah hauze geen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Ayrılabilen fiiller',
          explanationMd:
            'Ön ek cümlede ayrılır ve **sona** gider; çekilen kısım 2. sırada kalır. *Ich **stehe** um 7 Uhr **auf**.* · *Ich **kaufe** im Supermarkt **ein**.* · *Ich **rufe** dich **an**.* · *Am Abend **sehe** ich **fern**.*',
          examples: [
            { de: 'Ich stehe um sechs auf und ich frühstücke.', tr: '6’da kalkarım ve kahvaltı yaparım.' },
            { de: 'Ich möchte früh aufstehen.', tr: 'Erken kalkmak istiyorum. (modal → ayrılmaz)' },
          ],
          pitfalls: [
            'Ön eki sonda unutma: "Ich stehe um 7 Uhr" eksik → "…auf" gerekli.',
            'Modal ile ön ek ayrılmaz: Ich möchte früh aufstehen.',
            'fernsehen tek kelime; "Ich sehe fern" doğru.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Günlük program',
          register: 'informell',
          lines: [
            { speaker: 'Kilian', de: 'Was machst du am Morgen?', tr: 'Sabah ne yaparsın?' },
            { speaker: 'Roswitha', de: 'Ich stehe um sechs auf und ich frühstücke.', tr: '6’da kalkarım ve kahvaltı yaparım.' },
            { speaker: 'Kilian', de: 'Und am Abend?', tr: 'Akşam?' },
            { speaker: 'Roswitha', de: 'Ich koche und dann sehe ich fern.', tr: 'Yemek yaparım, sonra TV izlerim.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Am Wochenende steht Mert spät auf. Er kauft ein und räumt die Wohnung auf. Am Abend ruft er seine Familie an.',
          textTr: 'Hafta sonu Mert geç kalkar. Alışveriş yapar ve evi toparlar. Akşam ailesini arar.',
          questions: [
            { q: 'Was macht Mert am Wochenende zuerst?', a: 'Er steht spät auf.' },
            { q: 'Wen ruft er an?', a: 'seine Familie.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'aufstehen: Ich ___ um 7 ___ .', blanks: [{ answer: 'stehe' }, { answer: 'auf' }] },
            { kind: 'fill', promptMd: 'einkaufen: Ich ___ heute ___ .', blanks: [{ answer: 'kaufe' }, { answer: 'ein' }] },
            { kind: 'fill', promptMd: 'anrufen: Ich ___ dich morgen ___ .', blanks: [{ answer: 'rufe' }, { answer: 'an' }] },
            { kind: 'fill', promptMd: 'fernsehen: Am Abend ___ ich ___ .', blanks: [{ answer: 'sehe' }, { answer: 'fern' }] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Modal ile: "Erken kalkmak istiyorum."', answer: 'Ich möchte früh aufstehen', alts: ['Ich moechte frueh aufstehen'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich stehe um 7 Uhr.', answer: 'Ich stehe um 7 Uhr auf' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'aufstehen', right: 'kalkmak' }, { left: 'einkaufen', right: 'alışveriş yapmak' }, { left: 'anrufen', right: 'telefon etmek' }, { left: 'fernsehen', right: 'TV izlemek' }, { left: 'aufräumen', right: 'toparlamak' }] },
            { kind: 'order', promptMd: '„Sabah ne zaman kalkıyorsun?“ — kelimeleri doğru sıraya diz.', words: ['Wann', 'stehst', 'du', 'am', 'Morgen', 'auf?'], answer: 'Wann stehst du am Morgen auf?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Akşam ne yapıyor?', audioText: 'Am Abend rufe ich meine Mutter an.', options: ['Alışveriş yapıyor', 'Annesine telefon ediyor', 'Televizyon izliyor'], correctIndex: 1 },
            { kind: 'tf', textDe: 'Ich stehe um sieben auf und frühstücke um halb acht.', statement: 'Die Person steht um acht auf.', answer: false, explanation: 'um sieben = saat yedide → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Sabah rutinini ayrılabilen fiillerle anlat (einkaufen, anrufen, fernsehen, aufräumen).',
          modelPhrases: ['Ich stehe um sieben Uhr auf. = Saat yedide kalkarım.', 'Ich kaufe im Supermarkt ein. = Süpermarketten alışveriş yaparım.', 'Am Abend sehe ich fern. = Akşamları televizyon izlerim.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: '7’de kalkarım', back: 'Ich stehe um 7 Uhr auf.' },
            { front: 'Seni ararım', back: 'Ich rufe dich an.' },
            { front: 'TV izlerim', back: 'Ich sehe fern.' },
          ],
        },
        {
          type: 'task',
          instruction: '"Mein Tag" başlıklı 5 cümlelik bir metin yaz; en az 3 ayrılabilen fiil kullan.',
        },
      ],
    },
    {
      id: 'm04-l3',
      order: 3,
      title: 'Gün Bölümleri ve Sıklık',
      canDo: 'Hangi gün bölümünde, ne sıklıkla bir şey yaptığımı doğru cümle sırasıyla söyleyebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Gün bölümleri & sıklık',
          items: [
            { de: 'am Morgen / am Abend', tr: 'sabah / akşam', pron: 'am morgın / am abınt' },
            { de: 'am Vormittag / am Nachmittag', tr: 'öğleden önce / öğleden sonra', pron: 'for-/nah-mittak' },
            { de: 'in der Nacht', tr: 'gece (am değil, in der!)', pron: 'in der naht' },
            { de: 'immer', tr: 'her zaman', pron: 'ima' },
            { de: 'oft', tr: 'sık sık', pron: 'oft' },
            { de: 'manchmal', tr: 'bazen', pron: 'manhmal' },
            { de: 'selten', tr: 'nadiren', pron: 'zeltın' },
            { de: 'nie', tr: 'asla', pron: 'nii' },
            { de: 'jeden Tag', tr: 'her gün', pron: 'yedın tak' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Cümle sırası (fiil her zaman 2.)',
          explanationMd:
            'Zaman ifadesi başa gelirse fiil yine 2. sırada, özne sonra: *Am Morgen **trinke ich** Kaffee.* Sıklık zarfı genelde fiilden sonra: *Ich trinke **oft** Kaffee.*',
          examples: [
            { de: 'Jeden Tag lerne ich Deutsch.', tr: 'Her gün Almanca öğreniyorum.' },
            { de: 'Am Abend sehe ich oft fern.', tr: 'Akşam sık sık TV izlerim.' },
          ],
          pitfalls: [
            'Cümle başında zaman varsa özne fiilden sonra: Heute arbeite ich.',
            'am Morgen/Abend ama in der Nacht.',
            'nie/immer cümlede fiilden sonra: Ich frühstücke nie.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Sıklık',
          register: 'informell',
          lines: [
            { speaker: 'Vroni', de: 'Wann machst du Sport?', tr: 'Ne zaman spor yaparsın?' },
            { speaker: 'Balthasar', de: 'Am Nachmittag. Ich mache oft Sport.', tr: 'Öğleden sonra. Sık sık spor yaparım.' },
            { speaker: 'Vroni', de: 'Und am Morgen?', tr: 'Sabah?' },
            { speaker: 'Balthasar', de: 'Am Morgen trinke ich nur Kaffee. Ich frühstücke selten.', tr: 'Sabah sadece kahve içerim. Nadiren kahvaltı yaparım.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Am Vormittag arbeitet Gülben. Am Nachmittag macht sie manchmal Videos. Am Abend kocht sie immer zu Hause. In der Nacht schläft sie sieben Stunden.',
          textTr: 'Öğleden önce Gülben çalışır. Öğleden sonra bazen video çeker. Akşam hep evde yemek yapar. Gece yedi saat uyur.',
          questions: [
            { q: 'Was macht Gülben am Abend?', a: 'Sie kocht (immer) zu Hause.' },
            { q: 'Wie oft macht sie Videos?', a: 'manchmal.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Am Morgen ich trinke Kaffee.', answer: 'Am Morgen trinke ich Kaffee' },
            { kind: 'fill', promptMd: 'Doğru edat: ___ Abend / ___ Nacht / ___ Mittag.', blanks: [{ answer: 'am' }, { answer: 'in der' }, { answer: 'am' }] },
            { kind: 'order', promptMd: 'Cümle kur:', words: ['Jeden', 'Tag', 'lerne', 'ich', 'Deutsch'], answer: 'Jeden Tag lerne ich Deutsch' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Sık sık spor yaparım."', answer: 'Ich mache oft Sport' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Asla kahvaltı yapmam."', answer: 'Ich frühstücke nie', alts: ['Ich fruehstuecke nie'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Öğleden sonra bazen video çekerim."', answer: 'Am Nachmittag mache ich manchmal Videos' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'immer', right: 'her zaman' }, { left: 'oft', right: 'sık sık' }, { left: 'manchmal', right: 'bazen' }, { left: 'selten', right: 'nadiren' }, { left: 'nie', right: 'asla' }] },
            { kind: 'order', promptMd: '„Ne zaman spor yapıyorsun?“ — kelimeleri doğru sıraya diz.', words: ['Wann', 'machst', 'du', 'Sport?'], answer: 'Wann machst du Sport?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Akşam kahve içiyor mu?', audioText: 'Am Abend trinke ich nie Kaffee.', options: ['Bazen içiyor', 'Her zaman içiyor', 'Asla içmiyor'], correctIndex: 2 },
            { kind: 'tf', textDe: 'Am Nachmittag mache ich oft Sport.', statement: 'Die Person macht selten Sport.', answer: false, explanation: 'oft = sık sık, selten = nadiren → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Gününü gün bölümlerine göre anlat; her cümlede bir sıklık zarfı (oft/manchmal/immer) kullan.',
          modelPhrases: ['Am Morgen trinke ich immer Kaffee. = Sabahları hep kahve içerim.', 'Am Nachmittag mache ich oft Sport. = Öğleden sonra sık sık spor yaparım.', 'Am Abend koche ich manchmal. = Akşamları bazen yemek yaparım.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'her gün', back: 'jeden Tag' },
            { front: 'bazen', back: 'manchmal' },
            { front: 'Sabah kahve içerim', back: 'Am Morgen trinke ich Kaffee.' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Mahlzeit!',
          bodyMd:
            'Öğle yemeği genelde 12–13 arası, akşam yemeği erken (18–19) olabilir. **"Mahlzeit!"** iş yerinde öğle vakti söylenen kısa bir nezaket/selamdır.',
        },
        {
          type: 'task',
          instruction: '"Mein Tag" metnini gün bölümleri + sıklık zarflarıyla 6 cümleye genişlet.',
        },
      ],
    },
  ],
  test: {
    id: 'm04-test',
    title: 'Modül 4 Testi',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: '3:30 (günlük)', answer: 'halb vier' },
      { kind: 'translate', direction: 'tr-de', prompt: '6:45 (günlük)', answer: 'Viertel vor sieben' },
      { kind: 'translate', direction: 'tr-de', prompt: '14:20 (resmî)', answer: 'vierzehn Uhr zwanzig' },
      { kind: 'fill', promptMd: 'aufstehen: Ich ___ um 7 ___ .', blanks: [{ answer: 'stehe' }, { answer: 'auf' }] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Am Morgen ich frühstücke.', answer: 'Am Morgen frühstücke ich', alts: ['Am Morgen fruehstuecke ich'] },
      { kind: 'fill', promptMd: 'Doğru edat: ___ Abend / ___ Nacht.', blanks: [{ answer: 'am' }, { answer: 'in der' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Her gün Almanca öğreniyorum."', answer: 'Jeden Tag lerne ich Deutsch', alts: ['Ich lerne jeden Tag Deutsch'] },
      { kind: 'mc', promptMd: '"halb acht" kaçtır?', options: ['8:30', '7:30', '7:00'], correctIndex: 1 },
      { kind: 'mc', promptMd: '🎧 Dinle: Kurs saat kaçta başlıyor?', audioText: 'Der Kurs beginnt um halb zehn.', options: ['9:30', '10:30', '10:00'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Ich stehe jeden Tag um sechs auf. Am Abend sehe ich fern.', statement: 'Die Person sieht am Morgen fern.', answer: false, explanation: 'am Abend = akşam → falsch.' },
      { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'aufstehen', right: 'kalkmak' }, { left: 'schlafen', right: 'uyumak' }, { left: 'die Woche', right: 'hafta' }, { left: 'oft', right: 'sık sık' }, { left: 'jetzt', right: 'şimdi' }] },
      { kind: 'order', promptMd: '„Saat kaç?“ — kelimeleri doğru sıraya diz.', words: ['Wie', 'spät', 'ist', 'es?'], answer: 'Wie spät ist es?' },
    ],
  },
};
