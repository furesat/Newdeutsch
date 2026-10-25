import type { Module } from '@/types/content';

// A2 · Modül 1 — kelime seçimi Goethe-Zertifikat A2 kelime listesi kapsamında; cümleler ve açıklamalar özgün.
export const a2m01: Module = {
  id: 'a2-m01',
  order: 1,
  title: 'Geçmişimi Anlatıyorum',
  titleDe: 'Von früher erzählen',
  goal: 'Hafta sonumu, çocukluğumu ve hayat hikâyemi geçmiş zamanla (Perfekt + war/hatte/konnte) sırasıyla anlatabilirim.',
  icon: 'Calendar',
  lessons: [
    {
      id: 'a2-m01-l1',
      order: 1,
      title: 'Hafta Sonu: Perfekt Pekiştirme',
      canDo: 'Geçmişte yaptığım şeyleri sırayla (zuerst, dann, danach) Perfekt ile anlatabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Sıralama ve olaylar',
          items: [
            { de: 'zuerst', tr: 'önce, ilk olarak', pron: 'tsu-eerst' },
            { de: 'dann', tr: 'sonra', pron: 'dan' },
            { de: 'danach', tr: 'ondan sonra', pron: 'da-naah' },
            { de: 'später', tr: 'daha sonra', pron: 'şpeetır' },
            { de: 'endlich', tr: 'nihayet, sonunda', pron: 'entlih' },
            { de: 'plötzlich', tr: 'aniden', pron: 'plötslih' },
            { de: 'passieren', tr: 'olmak, başına gelmek (Was ist passiert?)', pron: 'pasiirın' },
            { de: 'vergessen', tr: 'unutmak', pron: 'fer-gesın' },
            { de: 'der Unfall', tr: 'kaza', pron: 'unfal', article: 'der', plural: 'die Unfälle' },
            { de: 'die Geschichte', tr: 'hikâye; tarih', pron: 'geşihte', article: 'die', plural: 'die Geschichten' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Perfekt: ayrılabilen ve düzensiz fiiller',
          explanationMd:
            'Perfekt = *haben/sein* (2. sırada) + **Partizip II** (sonda). Ayrılabilen fiillerde **ge** ortaya girer: ein**ge**kauft, auf**ge**standen, an**ge**rufen. Düzensiz fiillerin Partizip’i **-en** ile biter ve kökü değişebilir: schreiben → **geschrieben**, finden → **gefunden**, vergessen → **vergessen**. Yer değiştirme ve durum değişimi **sein** alır: aufstehen → *ich bin aufgestanden*, passieren → *es ist passiert*.',
          tables: [
            {
              headers: ['Mastar', 'Partizip II', 'Yardımcı fiil'],
              rows: [
                ['einkaufen', 'eingekauft', 'haben'],
                ['anrufen', 'angerufen', 'haben'],
                ['aufstehen', 'aufgestanden', 'sein'],
                ['schreiben', 'geschrieben', 'haben'],
                ['finden', 'gefunden', 'haben'],
                ['passieren', 'passiert', 'sein'],
              ],
            },
          ],
          examples: [
            { de: 'Zuerst habe ich eingekauft, dann habe ich meine Mutter angerufen.', tr: 'Önce alışveriş yaptım, sonra annemi aradım.' },
            { de: 'Am Sonntag bin ich spät aufgestanden.', tr: 'Pazar günü geç kalktım.' },
            { de: 'Was ist passiert?', tr: 'Ne oldu?' },
          ],
          pitfalls: [
            '"ge" ayrılabilen ekin arkasına gelir: eingekauft (gekeinkauft değil).',
            'passieren, aufstehen, einschlafen → sein.',
            'Sıralama kelimesi başa gelirse fiil yine 2. sırada: Dann habe ich …',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Pazartesi sabahı iş yerinde',
          register: 'informell',
          lines: [
            { speaker: 'Jonas', de: 'Na, wie war dein Wochenende?', tr: 'Eee, hafta sonun nasıldı?' },
            { speaker: 'Gülben', de: 'Gut! Am Samstag habe ich zuerst eingekauft und dann gekocht.', tr: 'İyi! Cumartesi önce alışveriş yaptım, sonra yemek pişirdim.' },
            { speaker: 'Jonas', de: 'Und am Sonntag?', tr: 'Ya pazar?' },
            { speaker: 'Gülben', de: 'Da bin ich spät aufgestanden. Danach sind wir an den See gefahren.', tr: 'O gün geç kalktım. Ondan sonra göle gittik.' },
            { speaker: 'Jonas', de: 'Schön. Bei mir ist leider etwas passiert: Ich habe meinen Schlüssel vergessen!', tr: 'Güzel. Bende maalesef bir şey oldu: Anahtarımı unuttum!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Am Freitag hat Mert lange gearbeitet. Am Samstag ist er früh aufgestanden und hat zuerst eingekauft. Dann hat er seine Schwester angerufen. Am Abend sind sie zusammen ins Kino gegangen. Plötzlich hat Mert gemerkt: Er hat sein Handy im Kino vergessen! Zum Glück hat er es am Sonntag wiedergefunden.',
          textTr:
            'Cuma günü Mert uzun süre çalıştı. Cumartesi erken kalktı ve önce alışveriş yaptı. Sonra kız kardeşini aradı. Akşam birlikte sinemaya gittiler. Aniden Mert fark etti: Telefonunu sinemada unutmuştu! Neyse ki pazar günü onu yeniden buldu.',
          questions: [
            { q: 'Was hat Mert am Samstag zuerst gemacht?', a: 'Er hat eingekauft.' },
            { q: 'Was hat er im Kino vergessen?', a: 'Sein Handy.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Zuerst habe ich eingekauft.', answer: 'Zuerst habe ich eingekauft.', tr: 'Önce alışveriş yaptım.' },
            { kind: 'fill', promptMd: '🎧 Dinle ve eksik kelimeyi yaz: Am Sonntag bin ich spät ___ .', blanks: [{ answer: 'aufgestanden' }], audioText: 'Am Sonntag bin ich spät aufgestanden.', hint: 'Pazar günü geç kalktım.' },
            { kind: 'fill', promptMd: '"Annemi aradım." → Ich habe meine Mutter ___ . (anrufen)', blanks: [{ answer: 'angerufen' }] },
            { kind: 'fill', promptMd: '"Ne oldu?" → Was ___ ___ ? (passieren)', blanks: [{ answer: 'ist' }, { answer: 'passiert' }] },
            { kind: 'mc', promptMd: '"Ich ___ meinen Schlüssel vergessen." — doğru yardımcı fiil?', options: ['habe', 'bin', 'hat'], correctIndex: 0, explanation: 'vergessen → haben: Ich habe … vergessen.' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Ondan sonra göle gittik."', answer: 'Danach sind wir an den See gefahren', alts: ['Danach sind wir zum See gefahren', 'Dann sind wir an den See gefahren', 'Dann sind wir zum See gefahren'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich habe gekeinkauft.', answer: 'Ich habe eingekauft' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'zuerst', right: 'önce' }, { left: 'danach', right: 'ondan sonra' }, { left: 'plötzlich', right: 'aniden' }, { left: 'endlich', right: 'nihayet' }, { left: 'vergessen', right: 'unutmak' }] },
            { kind: 'order', promptMd: '„Sonra kız kardeşimi aradım.“ — kelimeleri sıraya diz.', words: ['Dann', 'habe', 'ich', 'meine', 'Schwester', 'angerufen.'], answer: 'Dann habe ich meine Schwester angerufen.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi cumartesi akşamı ne yaptı?', audioText: 'Am Samstagabend sind wir ins Kino gegangen.', options: ['Sinemaya gitti', 'Alışveriş yaptı', 'Evde kaldı'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Am Samstag ist Mert früh aufgestanden und hat zuerst eingekauft.', statement: 'Mert ist am Samstag spät aufgestanden.', answer: false, explanation: 'früh = erken → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Geçen hafta sonunu sırayla anlat: zuerst … / dann … / danach …',
          modelPhrases: [
            'Zuerst habe ich eingekauft. = Önce alışveriş yaptım.',
            'Dann habe ich gekocht. = Sonra yemek pişirdim.',
            'Danach bin ich spazieren gegangen. = Ondan sonra yürüyüşe çıktım.',
          ],
        },
        {
          type: 'task',
          instruction: 'Dünü 5 cümleyle yaz: en az 2 ayrılabilen fiil (eingekauft, angerufen …) ve zuerst/dann/danach kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla',
          items: [
            {
              kind: 'sort',
              promptMd: 'Perfekt’te haben mı, sein mi?',
              buckets: ['haben', 'sein'],
              items: [{ text: 'einkaufen', bucket: 0 }, { text: 'anrufen', bucket: 0 }, { text: 'schreiben', bucket: 0 }, { text: 'finden', bucket: 0 }, { text: 'aufstehen', bucket: 1 }, { text: 'fahren', bucket: 1 }, { text: 'passieren', bucket: 1 }, { text: 'ankommen', bucket: 1 }],
              explanation: 'Yer değiştirme ve durum değişimi sein alır (aufstehen, fahren, ankommen, passieren); diğerleri haben.',
            },
            {
              kind: 'spot',
              sentence: 'Ich habe heute um sechs Uhr aufgestanden.',
              wrongIndex: 1,
              fix: 'bin',
              explanation: 'aufstehen → ich bin aufgestanden (durum değişimi).',
            },
            {
              kind: 'spot',
              sentence: 'Wir haben im Supermarkt geeinkauft.',
              wrongIndex: 4,
              fix: 'eingekauft',
              explanation: 'Ayrılabilen fiil: ein + ge + kauft → eingekauft.',
            },
            {
              kind: 'spot',
              sentence: 'Hast du die E-Mail schon geschreibt?',
              wrongIndex: 5,
              fix: 'geschrieben',
              explanation: 'schreiben düzensiz: geschrieben.',
            },
            {
              kind: 'spot',
              sentence: 'Ich habe meinen Schlüssel gevergessen.',
              wrongIndex: 4,
              fix: 'vergessen',
              explanation: 'ver- ile başlayan fiiller ge- almaz: vergessen.',
            },
            {
              kind: 'order',
              promptMd: '„Annemi aradım.“ — kelimeleri sıraya diz.',
              words: ['Ich', 'habe', 'meine', 'Mutter', 'angerufen.'],
              answer: 'Ich habe meine Mutter angerufen.',
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m01-l2',
      order: 2,
      title: 'Eskiden: war, hatte, konnte, musste',
      canDo: 'Çocukluğumu ve eskiden nasıl olduğunu war / hatte / konnte / musste / wollte ile anlatabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Eskiden ve şimdi',
          items: [
            { de: 'damals', tr: 'o zamanlar', pron: 'daamals' },
            { de: 'früher', tr: 'eskiden', pron: 'früır' },
            { de: 'als Kind', tr: 'çocukken', pron: 'als kint' },
            { de: 'die Jugend', tr: 'gençlik', pron: 'yuugınt', article: 'die' },
            { de: 'sich erinnern (an)', tr: 'hatırlamak', pron: 'zih er-inırn' },
            { de: 'vorher', tr: 'daha önce', pron: 'foor-heer' },
            { de: 'das Dorf', tr: 'köy', pron: 'dorf', article: 'das', plural: 'die Dörfer' },
            { de: 'streng', tr: 'katı, sert', pron: 'ştreng' },
            { de: 'die Erfahrung', tr: 'deneyim', pron: 'er-faarung', article: 'die', plural: 'die Erfahrungen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Präteritum: sein, haben ve modal fiiller',
          explanationMd:
            'Konuşmada geçmiş çoğunlukla **Perfekt**’tir; ama *sein*, *haben* ve modal fiiller neredeyse hep **Präteritum** kullanılır. Präteritum’da **ich** ve **er/sie/es** aynıdır ve sonunda **-t / -e** eki yoktur: *ich war, er war*. Modal fiillerde **umlaut düşer**: können → **konnte**, müssen → **musste**, dürfen → **durfte**; wollen → **wollte**.',
          tables: [
            {
              headers: ['Kişi', 'sein', 'haben'],
              rows: [
                ['ich', 'war', 'hatte'],
                ['du', 'warst', 'hattest'],
                ['er / sie / es', 'war', 'hatte'],
                ['wir', 'waren', 'hatten'],
                ['ihr', 'wart', 'hattet'],
                ['sie / Sie', 'waren', 'hatten'],
              ],
            },
            {
              headers: ['Kişi', 'können', 'müssen', 'wollen'],
              rows: [
                ['ich', 'konnte', 'musste', 'wollte'],
                ['du', 'konntest', 'musstest', 'wolltest'],
                ['er / sie / es', 'konnte', 'musste', 'wollte'],
                ['wir', 'konnten', 'mussten', 'wollten'],
                ['ihr', 'konntet', 'musstet', 'wolltet'],
                ['sie / Sie', 'konnten', 'mussten', 'wollten'],
              ],
            },
          ],
          examples: [
            { de: 'Als Kind war ich sehr schüchtern.', tr: 'Çocukken çok utangaçtım.' },
            { de: 'Wir hatten damals keinen Fernseher.', tr: 'O zamanlar televizyonumuz yoktu.' },
            { de: 'Ich musste jeden Tag zu Fuß zur Schule gehen.', tr: 'Her gün okula yürüyerek gitmek zorundaydım.' },
            { de: 'Früher konnte ich kein Deutsch.', tr: 'Eskiden hiç Almanca bilmiyordum.' },
          ],
          pitfalls: [
            'ich war / er war — ikisi de aynı (ich ware değil).',
            'Modal fiil Präteritum’da umlaut yok: ich konnte (könnte = -ebilirdim, başka anlam!).',
            'Modal + mastar sonda: Ich musste früh aufstehen.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Kahve molasında çocukluk anıları',
          register: 'informell',
          lines: [
            { speaker: 'Liesl', de: 'Wo hast du als Kind gewohnt?', tr: 'Çocukken nerede oturuyordun?' },
            { speaker: 'Mert', de: 'In einem kleinen Dorf in der Türkei. Wir hatten einen großen Garten.', tr: 'Türkiye’de küçük bir köyde. Büyük bir bahçemiz vardı.' },
            { speaker: 'Liesl', de: 'Und die Schule? Musstest du weit gehen?', tr: 'Ya okul? Uzağa yürümek zorunda mıydın?' },
            { speaker: 'Mert', de: 'Ja, ich musste jeden Tag zwanzig Minuten laufen. Aber das war schön.', tr: 'Evet, her gün yirmi dakika yürümek zorundaydım. Ama güzeldi.' },
            { speaker: 'Liesl', de: 'Ich erinnere mich gern an meine Kindheit. Ich wollte damals Tierärztin werden!', tr: 'Çocukluğumu severek hatırlıyorum. O zamanlar veteriner olmak istiyordum!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Früher war Gülbens Leben ganz anders. Sie hatte noch kein Auto und musste jeden Morgen mit dem Bus fahren. Sie konnte nur ein bisschen Englisch und kein Deutsch. Damals wollte sie Lehrerin werden. Heute arbeitet sie in einem Hotel in Salzburg und spricht jeden Tag Deutsch.',
          textTr:
            'Eskiden Gülben’in hayatı bambaşkaydı. Henüz arabası yoktu ve her sabah otobüsle gitmek zorundaydı. Sadece biraz İngilizce biliyordu, Almanca hiç bilmiyordu. O zamanlar öğretmen olmak istiyordu. Bugün Salzburg’da bir otelde çalışıyor ve her gün Almanca konuşuyor.',
          questions: [
            { q: 'Wie ist Gülben früher gefahren?', a: 'Mit dem Bus.' },
            { q: 'Was wollte sie damals werden?', a: 'Lehrerin.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Als Kind war ich oft im Garten.', answer: 'Als Kind war ich oft im Garten.', tr: 'Çocukken sık sık bahçedeydim.' },
            { kind: 'fill', promptMd: '"O zamanlar arabamız yoktu." → Wir ___ damals kein Auto.', blanks: [{ answer: 'hatten' }] },
            { kind: 'fill', promptMd: '"Erken kalkmak zorundaydım." → Ich ___ früh aufstehen.', blanks: [{ answer: 'musste' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Früher ___ ich kein Deutsch.', blanks: [{ answer: 'konnte' }], audioText: 'Früher konnte ich kein Deutsch.', hint: 'Eskiden hiç Almanca bilmiyordum.' },
            { kind: 'mc', promptMd: '"Du ___ gestern nicht da." — doğru biçim?', options: ['warst', 'war', 'wart'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'Hangisi "-ebiliyordum" (geçmiş) demek?', options: ['ich konnte', 'ich könnte', 'ich kann'], correctIndex: 0, explanation: 'könnte = -ebilirdim (kibar/varsayım); geçmiş = konnte.' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Çocukken çok utangaçtım."', answer: 'Als Kind war ich sehr schüchtern', alts: ['Ich war als Kind sehr schüchtern', 'Als ich ein Kind war, war ich sehr schüchtern', 'Als ich klein war, war ich sehr schüchtern'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"O zamanlar öğretmen olmak istiyordum."', answer: 'Damals wollte ich Lehrer werden', alts: ['Damals wollte ich Lehrerin werden', 'Ich wollte damals Lehrer werden', 'Ich wollte damals Lehrerin werden'] },
            { kind: 'match', promptMd: 'Mastarı Präteritum biçimiyle eşleştir.', pairs: [{ left: 'sein', right: 'war' }, { left: 'haben', right: 'hatte' }, { left: 'können', right: 'konnte' }, { left: 'müssen', right: 'musste' }, { left: 'wollen', right: 'wollte' }] },
            { kind: 'order', promptMd: '„Her gün okula yürümek zorundaydım.“', words: ['Ich', 'musste', 'jeden', 'Tag', 'zur', 'Schule', 'laufen.'], answer: 'Ich musste jeden Tag zur Schule laufen.' },
            { kind: 'tf', textDe: 'Früher hatte Gülben noch kein Auto und musste mit dem Bus fahren.', statement: 'Gülben ist früher mit dem eigenen Auto gefahren.', answer: false, explanation: 'kein Auto → otobüsle gitti → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Çocukluğunu 3 cümleyle anlat: Als Kind war ich … / Wir hatten … / Ich musste/wollte …',
          modelPhrases: [
            'Als Kind war ich sehr neugierig. = Çocukken çok meraklıydım.',
            'Wir hatten einen kleinen Hund. = Küçük bir köpeğimiz vardı.',
            'Ich wollte Pilot werden. = Pilot olmak istiyordum.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da konuşma dili',
          bodyMd:
            'Güney Almanca ve Avusturya’da konuşurken *sein* fiilinin de Perfekt’i sık duyulur: **Ich bin krank gewesen.** (= Ich war krank.) İkisi de doğru; yazıda ve sınavda **war** daha yaygındır.',
        },
        {
          type: 'task',
          instruction: 'Eskiden ve bugün: "Früher war/hatte/konnte ich …, heute …" kalıbıyla 4 karşılaştırma cümlesi yaz.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla',
          items: [
            {
              kind: 'sort',
              promptMd: 'Präteritum mu, Perfekt mi?',
              buckets: ['Präteritum', 'Perfekt'],
              items: [{ text: 'ich war', bucket: 0 }, { text: 'wir hatten', bucket: 0 }, { text: 'sie konnte', bucket: 0 }, { text: 'er musste', bucket: 0 }, { text: 'ich bin gefahren', bucket: 1 }, { text: 'wir haben gegessen', bucket: 1 }, { text: 'sie hat angerufen', bucket: 1 }],
              explanation: 'sein, haben ve modal fiiller konuşmada da çoğunlukla Präteritum; diğer fiiller Perfekt.',
            },
            {
              kind: 'spot',
              sentence: 'Als Kind konnt ich gut schwimmen.',
              wrongIndex: 2,
              fix: 'konnte',
              explanation: 'können → ich konnte (umlaut düşer, -te eklenir).',
            },
            {
              kind: 'spot',
              sentence: 'Früher müsste ich jeden Tag früh aufstehen.',
              wrongIndex: 1,
              fix: 'musste',
              explanation: 'Geçmiş: musste. müsste farklı anlamdadır (… gerekirdi).',
            },
            {
              kind: 'spot',
              sentence: 'Letztes Jahr hattet ich wenig Zeit.',
              wrongIndex: 2,
              fix: 'hatte',
              explanation: 'ich hatte; hattet ihr içindir.',
            },
            {
              kind: 'spot',
              sentence: 'Er durften nicht mitkommen.',
              wrongIndex: 1,
              fix: 'durfte',
              explanation: 'er durfte (ich ve er/sie/es aynı, sonda ek yok).',
            },
            {
              kind: 'fill',
              promptMd: 'Gestern ___ ich müde und ___ keine Lust. (sein, haben)',
              blanks: [{ answer: 'war' }, { answer: 'hatte' }],
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m01-l3',
      order: 3,
      title: 'Hayat Hikâyem: Okul, Eğitim, İş',
      canDo: 'Kısa özgeçmişimi tarihlerle (2015 / vor fünf Jahren / seit 2022) anlatabilirim.',
      estMinutes: 11,
      blocks: [
        {
          type: 'vocab',
          title: 'Okul, eğitim ve iş hayatı',
          items: [
            { de: 'die Ausbildung', tr: 'meslek eğitimi', pron: 'aus-bildung', article: 'die', plural: 'die Ausbildungen' },
            { de: 'das Studium', tr: 'üniversite öğrenimi', pron: 'ştuudium', article: 'das' },
            { de: 'das Abitur', tr: 'lise bitirme sınavı/diploması', pron: 'abituur', article: 'das' },
            { de: 'das Zeugnis', tr: 'karne; diploma; iş belgesi', pron: 'tsoyknis', article: 'das', plural: 'die Zeugnisse' },
            { de: 'die Prüfung', tr: 'sınav', pron: 'prüüfung', article: 'die', plural: 'die Prüfungen' },
            { de: 'eine Prüfung bestehen', tr: 'sınavı geçmek', pron: 'ayne prüüfung beşteeın' },
            { de: 'beenden', tr: 'bitirmek, tamamlamak', pron: 'be-endın' },
            { de: 'die Firma', tr: 'şirket, firma', pron: 'firma', article: 'die', plural: 'die Firmen' },
            { de: 'sich bewerben (um)', tr: '(bir işe) başvurmak', pron: 'zih beverbın' },
            { de: 'die Bewerbung', tr: 'iş başvurusu', pron: 'beverbung', article: 'die', plural: 'die Bewerbungen' },
            { de: 'kennenlernen', tr: 'tanışmak', pron: 'kenın-lernın' },
            { de: 'die Geburt', tr: 'doğum', pron: 'geburt', article: 'die' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Zaman ifadeleri: vor, seit, nach, im Jahr',
          explanationMd:
            '**vor** + Dativ = "… önce": *vor zwei Jahren* (iki yıl önce). **seit** + Dativ = "-den beri" ve hâlâ sürüyor → fiil **şimdiki zaman**: *Ich wohne seit 2022 in Salzburg.* **nach** + Dativ = "-den sonra": *nach der Schule*. Yıllar ya yalın (*2015*) ya da **im Jahr 2015** şeklinde söylenir — *in 2015* Almanca değildir.',
          tables: [
            {
              headers: ['Almanca', 'Türkçe'],
              rows: [
                ['vor fünf Jahren', 'beş yıl önce'],
                ['seit drei Monaten', 'üç aydır'],
                ['nach dem Studium', 'üniversiteden sonra'],
                ['im Jahr 2015 / 2015', '2015’te'],
              ],
            },
          ],
          examples: [
            { de: 'Ich habe 2015 das Abitur gemacht.', tr: '2015’te liseyi bitirdim.' },
            { de: 'Vor drei Jahren habe ich meine Ausbildung beendet.', tr: 'Üç yıl önce meslek eğitimimi bitirdim.' },
            { de: 'Seit 2022 arbeite ich in einer Firma in Wien.', tr: '2022’den beri Viyana’da bir firmada çalışıyorum.' },
          ],
          pitfalls: [
            'seit + şimdiki zaman: Ich lerne seit einem Jahr Deutsch (habe gelernt değil).',
            'vor + Dativ çoğul -n: vor zwei Jahren.',
            '"in 2015" deme: 2015 ya da im Jahr 2015.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'İş görüşmesinde kısa özgeçmiş',
          register: 'formell',
          lines: [
            { speaker: 'Herr Pichler', de: 'Erzählen Sie bitte kurz etwas über sich.', tr: 'Lütfen kısaca kendinizden bahsedin.' },
            { speaker: 'Gülben', de: 'Gern. Ich bin 1996 in Izmir geboren. 2014 habe ich das Abitur gemacht.', tr: 'Memnuniyetle. 1996’da İzmir’de doğdum. 2014’te liseyi bitirdim.' },
            { speaker: 'Herr Pichler', de: 'Und danach?', tr: 'Ya sonra?' },
            { speaker: 'Gülben', de: 'Danach habe ich Tourismus studiert. Vor drei Jahren bin ich nach Österreich gekommen.', tr: 'Sonra turizm okudum. Üç yıl önce Avusturya’ya geldim.' },
            { speaker: 'Herr Pichler', de: 'Seit wann arbeiten Sie im Hotel?', tr: 'Ne zamandan beri otelde çalışıyorsunuz?' },
            { speaker: 'Gülben', de: 'Seit zwei Jahren. Ich habe dort schon viel Erfahrung gesammelt.', tr: 'İki yıldır. Orada şimdiden çok deneyim kazandım.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Ein Lebenslauf',
          textDe:
            'Mert ist 1993 in Bursa geboren. Nach der Schule hat er eine Ausbildung als Koch gemacht. 2017 hat er seine Prüfung bestanden. Danach hat er fünf Jahre in einem Restaurant in Istanbul gearbeitet. Vor zwei Jahren hat er sich bei einer Firma in Salzburg beworben. Seit Januar lebt er in Österreich und lernt jeden Abend Deutsch.',
          textTr:
            'Mert 1993’te Bursa’da doğdu. Okuldan sonra aşçılık eğitimi aldı. 2017’de sınavını geçti. Ondan sonra beş yıl İstanbul’da bir restoranda çalıştı. İki yıl önce Salzburg’da bir firmaya başvurdu. Ocak ayından beri Avusturya’da yaşıyor ve her akşam Almanca öğreniyor.',
          questions: [
            { q: 'Was hat Mert nach der Schule gemacht?', a: 'Eine Ausbildung als Koch.' },
            { q: 'Seit wann lebt er in Österreich?', a: 'Seit Januar.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich habe meine Prüfung bestanden.', answer: 'Ich habe meine Prüfung bestanden.', tr: 'Sınavımı geçtim.' },
            { kind: 'fill', promptMd: '"İki yıl önce" → ___ zwei ___', blanks: [{ answer: 'vor' }, { answer: 'Jahren' }] },
            { kind: 'fill', promptMd: '"2022’den beri Viyana’da yaşıyorum." → Ich ___ seit 2022 in Wien.', blanks: [{ answer: 'wohne', alts: ['lebe'] }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Nach dem ___ habe ich in einer Firma gearbeitet.', blanks: [{ answer: 'Studium' }], audioText: 'Nach dem Studium habe ich in einer Firma gearbeitet.', hint: 'Üniversiteden sonra bir firmada çalıştım.' },
            { kind: 'mc', promptMd: '"Ich lerne ___ einem Jahr Deutsch." (bir yıldır)', options: ['seit', 'vor', 'nach'], correctIndex: 0 },
            { kind: 'mc', promptMd: '2015’te liseyi bitirdim — hangisi doğru?', options: ['2015 habe ich das Abitur gemacht.', 'In 2015 habe ich das Abitur gemacht.', 'Seit 2015 habe ich das Abitur gemacht.'], correctIndex: 0, explanation: 'Yıl yalın söylenir ya da "im Jahr 2015".' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Üç yıl önce Avusturya’ya geldim."', answer: 'Vor drei Jahren bin ich nach Österreich gekommen', alts: ['Ich bin vor drei Jahren nach Österreich gekommen'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Ausbildung', right: 'meslek eğitimi' }, { left: 'das Zeugnis', right: 'diploma, karne' }, { left: 'die Bewerbung', right: 'iş başvurusu' }, { left: 'beenden', right: 'bitirmek' }, { left: 'die Firma', right: 'şirket' }] },
            { kind: 'order', promptMd: '„1996’da İzmir’de doğdum.“', words: ['Ich', 'bin', '1996', 'in', 'Izmir', 'geboren.'], answer: 'Ich bin 1996 in Izmir geboren.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi ne zamandan beri otelde çalışıyor?', audioText: 'Ich arbeite seit zwei Jahren in einem Hotel.', options: ['İki yıldır', 'İki yıl önce bıraktı', 'İki aydır'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Mert hat eine Ausbildung als Koch gemacht und 2017 seine Prüfung bestanden.', statement: 'Mert hat Medizin studiert.', answer: false, explanation: 'Ausbildung als Koch = aşçılık eğitimi → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Kısa özgeçmişini 4 cümlede anlat: doğum yılı/yeri, okul, eğitim/iş, şimdi (seit).',
          modelPhrases: [
            'Ich bin 1995 in Ankara geboren. = 1995’te Ankara’da doğdum.',
            'Nach der Schule habe ich eine Ausbildung gemacht. = Okuldan sonra meslek eğitimi aldım.',
            'Vor zwei Jahren bin ich nach Österreich gekommen. = İki yıl önce Avusturya’ya geldim.',
            'Seit einem Jahr arbeite ich in Salzburg. = Bir yıldır Salzburg’da çalışıyorum.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Lebenslauf (özgeçmiş)',
          bodyMd:
            'Almanca konuşulan ülkelerde özgeçmiş (**Lebenslauf**) genellikle tablo şeklindedir: en yeni deneyim en üstte, tarihler solda (ör. *09/2022 – heute*). İş görüşmesinde ise hayat hikâyeni **eskiden yeniye** doğru anlatırsın.',
        },
        {
          type: 'task',
          instruction: 'Kendi Lebenslauf’unu 6 satırda yaz: yıl + ne yaptın (Perfekt). Son satır: "Seit … arbeite/lerne/wohne ich …".',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla',
          items: [
            {
              kind: 'sort',
              promptMd: 'Türkçe ifade hangi edatla söylenir?',
              buckets: ['vor', 'seit', 'nach'],
              items: [{ text: 'iki yıl önce', bucket: 0 }, { text: 'bir hafta önce', bucket: 0 }, { text: 'üç aydır', bucket: 1 }, { text: '2020’den beri', bucket: 1 }, { text: 'dersten sonra', bucket: 2 }, { text: 'işten sonra', bucket: 2 }],
              explanation: 'vor = … önce · seit = -den beri / -dir (hâlâ sürüyor) · nach = -den sonra.',
            },
            {
              kind: 'spot',
              sentence: 'Ich lerne seit zwei Jahre Deutsch.',
              wrongIndex: 4,
              fix: 'Jahren',
              explanation: 'seit + Dativ çoğul: seit zwei Jahren.',
            },
            {
              kind: 'spot',
              sentence: 'Ich arbeite vor 2023 in diesem Hotel.',
              wrongIndex: 2,
              fix: 'seit',
              explanation: 'Hâlâ sürüyor ve fiil şimdiki zaman → seit 2023.',
            },
            {
              kind: 'spot',
              sentence: 'Ich bin in 2015 nach Österreich gekommen.',
              wrongIndex: 2,
              fix: 'im Jahr',
              explanation: 'Almancada „in 2015“ denmez: im Jahr 2015 ya da sadece 2015.',
            },
            {
              kind: 'fill',
              promptMd: 'Ich wohne ___ drei Jahren in Salzburg. ___ der Arbeit gehe ich oft spazieren.',
              blanks: [{ answer: 'seit' }, { answer: 'Nach' }],
            },
            {
              kind: 'mc',
              promptMd: '🎧 Dinle: Konuşmacı ne zamandan beri Viyana’da?',
              audioText: 'Ich bin vor fünf Jahren nach Wien gekommen und wohne seitdem hier.',
              options: ['Beş yıldır', 'Beş yıl önce gitti, artık orada değil', 'Beş ay sonra gidecek'],
              correctIndex: 0,
              explanation: 'vor fünf Jahren gekommen + seitdem hier → beş yıldır orada.',
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'a2-m01-test',
    title: 'A2 Modül 1 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: '"Annemi aradım." → Ich habe meine Mutter ___ .', blanks: [{ answer: 'angerufen' }] },
      { kind: 'fill', promptMd: '"Pazar günü geç kalktım." → Am Sonntag ___ ich spät ___ .', blanks: [{ answer: 'bin' }, { answer: 'aufgestanden' }] },
      { kind: 'mc', promptMd: '"Was ___ passiert?"', options: ['ist', 'hat', 'war'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"O zamanlar küçük bir evimiz vardı." → Damals ___ wir ein kleines Haus.', blanks: [{ answer: 'hatten' }] },
      { kind: 'mc', promptMd: '"Ich ___ gestern sehr müde." (geçmiş)', options: ['war', 'bin', 'wäre'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Çalışmak zorundaydık." → Wir ___ arbeiten.', blanks: [{ answer: 'mussten' }] },
      { kind: 'mc', promptMd: '"Ich wohne ___ drei Jahren in Graz." (üç yıldır)', options: ['seit', 'vor', 'im'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"İki yıl önce sınavımı geçtim."', answer: 'Vor zwei Jahren habe ich meine Prüfung bestanden', alts: ['Ich habe vor zwei Jahren meine Prüfung bestanden'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'damals', right: 'o zamanlar' }, { left: 'die Erfahrung', right: 'deneyim' }, { left: 'sich bewerben', right: 'başvurmak' }, { left: 'plötzlich', right: 'aniden' }] },
      { kind: 'order', promptMd: '„Önce alışveriş yaptım.“', words: ['Zuerst', 'habe', 'ich', 'eingekauft.'], answer: 'Zuerst habe ich eingekauft.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Kişi eskiden ne olmak istiyordu?', audioText: 'Als Kind wollte ich Ärztin werden.', options: ['Doktor', 'Öğretmen', 'Aşçı'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Ich bin 2019 nach Wien gekommen. Seit 2021 arbeite ich in einer Firma.', statement: 'Die Person arbeitet heute nicht mehr in der Firma.', answer: false, explanation: 'seit 2021 arbeite ich = hâlâ çalışıyor → falsch.' },
    ],
  },
};
