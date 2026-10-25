import type { Module } from '@/types/content';

// A2 · Modül 5 — kelime seçimi Goethe-Zertifikat A2 kelime listesi kapsamında; sağlık bilgileri genel dil eğitimi içindir, tıbbi tavsiye değildir.
export const a2m05: Module = {
  id: 'a2-m05',
  order: 5,
  title: 'Sağlık, Vücut ve Spor',
  titleDe: 'Gesundheit & Sport',
  goal: 'Nasıl hissettiğimi dönüşlü fiillerle anlatabilir, doktorun söylediklerini (sollen, emir kipi) aktarabilir ve sağlıklı yaşam için tavsiye verebilirim.',
  icon: 'Stethoscope',
  lessons: [
    {
      id: 'a2-m05-l1',
      order: 1,
      title: 'Nasıl Hissediyorsun? (sich fühlen, wehtun)',
      canDo: '"Ich fühle mich nicht gut. Mir tut der Rücken weh." gibi cümlelerle durumumu anlatabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Sağlık ve his',
          items: [
            { de: 'die Gesundheit', tr: 'sağlık', pron: 'gezunt-hayt', article: 'die' },
            { de: 'gesund', tr: 'sağlıklı', pron: 'gezunt' },
            { de: 'die Krankheit', tr: 'hastalık', pron: 'krank-hayt', article: 'die', plural: 'die Krankheiten' },
            { de: 'sich fühlen', tr: 'kendini hissetmek', pron: 'zih füülın' },
            { de: 'wehtun', tr: 'acımak, ağrımak (weh-)', pron: 'vee-tuun' },
            { de: 'der Zahn', tr: 'diş', pron: 'tsaan', article: 'der', plural: 'die Zähne' },
            { de: 'das Herz', tr: 'kalp', pron: 'herts', article: 'das', plural: 'die Herzen' },
            { de: 'sich verletzen', tr: 'yaralanmak, sakatlanmak', pron: 'zih fer-letsın' },
            { de: 'schwach', tr: 'güçsüz, halsiz', pron: 'şvah' },
            { de: 'sich erkälten', tr: 'üşütmek, soğuk almak', pron: 'zih er-keltın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Dönüşlü fiiller ve "Mir tut … weh"',
          explanationMd:
            'Dönüşlü fiiller (**sich fühlen, sich verletzen, sich erkälten, sich ausruhen**) kişiye göre zamir alır: **mich, dich, sich, uns, euch, sich**. Ağrı söylemek için **wehtun + Dativ**: *Mir tut der Kopf weh.* (Başım ağrıyor.) Çoğulda fiil çoğul olur: *Mir tun die Füße weh.* Perfekt’te dönüşlü fiiller **haben** alır: *Ich habe mich erkältet.*',
          tables: [
            {
              headers: ['Kişi', 'sich fühlen', 'wehtun (Dativ)'],
              rows: [
                ['ich', 'ich fühle mich', 'mir tut … weh'],
                ['du', 'du fühlst dich', 'dir tut … weh'],
                ['er / sie', 'er / sie fühlt sich', 'ihm / ihr tut … weh'],
                ['wir', 'wir fühlen uns', 'uns tut … weh'],
                ['ihr', 'ihr fühlt euch', 'euch tut … weh'],
                ['sie / Sie', 'sie / Sie fühlen sich', 'ihnen / Ihnen tut … weh'],
              ],
            },
          ],
          examples: [
            { de: 'Ich fühle mich heute nicht so gut.', tr: 'Bugün kendimi pek iyi hissetmiyorum.' },
            { de: 'Mir tut seit gestern der Zahn weh.', tr: 'Dünden beri dişim ağrıyor.' },
            { de: 'Er hat sich beim Fußball verletzt.', tr: 'Futbol oynarken sakatlandı.' },
            { de: 'Ich habe mich erkältet.', tr: 'Üşüttüm.' },
          ],
          pitfalls: [
            'Ağrı için "haben" ya da "wehtun": Ich habe Kopfschmerzen / Mir tut der Kopf weh.',
            'wehtun ayrılır: Der Bauch tut weh.',
            'Dönüşlü fiil Perfekt’te haben: Ich habe mich verletzt.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'İş yerinde, sabah',
          register: 'informell',
          lines: [
            { speaker: 'Jonas', de: 'Du siehst müde aus. Wie fühlst du dich?', tr: 'Yorgun görünüyorsun. Kendini nasıl hissediyorsun?' },
            { speaker: 'Gülben', de: 'Nicht so gut. Ich glaube, ich habe mich erkältet. Mir tut der Hals weh.', tr: 'Pek iyi değil. Sanırım üşüttüm. Boğazım ağrıyor.' },
            { speaker: 'Jonas', de: 'Hast du Fieber?', tr: 'Ateşin var mı?' },
            { speaker: 'Gülben', de: 'Ein bisschen. Ich fühle mich auch sehr schwach.', tr: 'Biraz. Kendimi çok halsiz de hissediyorum.' },
            { speaker: 'Jonas', de: 'Dann geh lieber nach Hause und ruh dich aus!', tr: 'O zaman eve git ve dinlen bence!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Am Samstag hat Mert mit Freunden Fußball gespielt. Nach zwanzig Minuten ist er gefallen und hat sich am Knie verletzt. Jetzt tut ihm das Knie weh, und er kann nicht gut laufen. Er fühlt sich nicht krank, aber er muss sich ein paar Tage ausruhen. Nächste Woche möchte er wieder trainieren.',
          textTr:
            'Cumartesi Mert arkadaşlarıyla futbol oynadı. Yirmi dakika sonra düştü ve dizini incitti. Şimdi dizi ağrıyor ve iyi yürüyemiyor. Kendini hasta hissetmiyor ama birkaç gün dinlenmesi gerekiyor. Gelecek hafta yeniden antrenman yapmak istiyor.',
          questions: [
            { q: 'Was tut Mert weh?', a: 'Das Knie.' },
            { q: 'Was muss er jetzt machen?', a: 'Er muss sich ein paar Tage ausruhen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Mir tut der Rücken weh.', answer: 'Mir tut der Rücken weh.', tr: 'Sırtım ağrıyor.' },
            { kind: 'fill', promptMd: '"Kendimi iyi hissediyorum." → Ich fühle ___ gut.', blanks: [{ answer: 'mich' }] },
            { kind: 'fill', promptMd: '"Kendini nasıl hissediyorsun?" → Wie fühlst du ___ ?', blanks: [{ answer: 'dich' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Ich habe mich ___ .', blanks: [{ answer: 'erkältet' }], audioText: 'Ich habe mich erkältet.', hint: 'Üşüttüm.' },
            { kind: 'mc', promptMd: '"___ tut der Kopf weh." (Başım ağrıyor.)', options: ['Mir', 'Mich', 'Ich'], correctIndex: 0, explanation: 'wehtun + Dativ → mir.' },
            { kind: 'mc', promptMd: '"Mir ___ die Füße weh."', options: ['tun', 'tut', 'tust'], correctIndex: 0, explanation: 'die Füße çoğul → tun.' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Dünden beri dişim ağrıyor."', answer: 'Mir tut seit gestern der Zahn weh', alts: ['Seit gestern tut mir der Zahn weh', 'Ich habe seit gestern Zahnschmerzen', 'Seit gestern habe ich Zahnschmerzen', 'Der Zahn tut mir seit gestern weh'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich habe Kopf weh.', answer: 'Mir tut der Kopf weh', alts: ['Ich habe Kopfschmerzen'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Gesundheit', right: 'sağlık' }, { left: 'der Zahn', right: 'diş' }, { left: 'das Herz', right: 'kalp' }, { left: 'schwach', right: 'halsiz' }, { left: 'sich verletzen', right: 'yaralanmak' }] },
            { kind: 'order', promptMd: '„Futbol oynarken sakatlandı.“', words: ['Er', 'hat', 'sich', 'beim', 'Fußball', 'verletzt.'], answer: 'Er hat sich beim Fußball verletzt.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişinin neresi ağrıyor?', audioText: 'Seit heute Morgen tut mir der Bauch weh.', options: ['Karnı', 'Başı', 'Dişi'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Er fühlt sich nicht krank, aber er muss sich ein paar Tage ausruhen.', statement: 'Mert fühlt sich sehr krank.', answer: false, explanation: 'nicht krank → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Kendini nasıl hissettiğini ve neren ağrıdığını 3 cümleyle söyle.',
          modelPhrases: [
            'Ich fühle mich heute müde. = Bugün kendimi yorgun hissediyorum.',
            'Mir tut der Kopf weh. = Başım ağrıyor.',
            'Ich glaube, ich habe mich erkältet. = Sanırım üşüttüm.',
          ],
        },
        {
          type: 'task',
          instruction: 'Geçen sefer hasta olduğunda ne oldu? 4 cümle yaz: Ich habe mich … / Mir hat … wehgetan / Ich musste …',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'mich mi, mir mi?',
              buckets: ['mich', 'mir'],
              items: [{ text: 'Ich fühle ___ nicht gut.', bucket: 0 }, { text: 'Ich habe ___ erkältet.', bucket: 0 }, { text: 'Ich ruhe ___ aus.', bucket: 0 }, { text: '___ tut der Kopf weh.', bucket: 1 }, { text: '___ ist kalt.', bucket: 1 }, { text: 'Kannst du ___ helfen?', bucket: 1 }],
              explanation: 'Dönüşlü fiillerin çoğu Akkusativ (mich); wehtun, kalt sein, helfen Dativ (mir).',
            },
            {
              kind: 'spot',
              sentence: 'Ich fühle mir nicht gut.',
              wrongIndex: 2,
              fix: 'mich',
              explanation: 'sich fühlen → ich fühle mich.',
            },
            {
              kind: 'spot',
              sentence: 'Mir tut die Füße weh.',
              wrongIndex: 1,
              fix: 'tun',
              explanation: 'Çoğul (die Füße) → tun … weh.',
            },
            {
              kind: 'spot',
              sentence: 'Ich bin mich erkältet.',
              wrongIndex: 1,
              fix: 'habe',
              explanation: 'Dönüşlü fiiller Perfekt’te haben alır: Ich habe mich erkältet.',
            },
            {
              kind: 'speak',
              text: 'Mir tut der Rücken weh.',
              tr: 'Sırtım ağrıyor.',
            },
            {
              kind: 'speak',
              text: 'Ich fühle mich nicht gut.',
              tr: 'Kendimi iyi hissetmiyorum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m05-l2',
      order: 2,
      title: 'Doktorda: Imperativ ve sollen',
      canDo: 'Muayenehanede randevu alabilir, doktorun önerilerini anlayıp "Ich soll …" ile başkasına aktarabilirim.',
      estMinutes: 11,
      blocks: [
        {
          type: 'vocab',
          title: 'Doktor ve sigorta',
          items: [
            { de: 'die Sprechstunde', tr: 'muayene saati', pron: 'şpreh-ştunde', article: 'die', plural: 'die Sprechstunden' },
            { de: 'der Zahnarzt', tr: 'diş hekimi; die Zahnärztin (kadın)', pron: 'tsaan-artst', article: 'der', plural: 'die Zahnärzte' },
            { de: 'die Krankenkasse', tr: 'sağlık sigortası (kurum)', pron: 'krankın-kase', article: 'die', plural: 'die Krankenkassen' },
            { de: 'der Notfall', tr: 'acil durum', pron: 'noot-fal', article: 'der', plural: 'die Notfälle' },
            { de: 'die Krankmeldung', tr: 'hastalık bildirimi / raporu (AT: Krankenstand)', pron: 'krank-meldung', article: 'die' },
            { de: 'dreimal täglich', tr: 'günde üç kez', pron: 'dray-maal teeklih' },
            { de: 'nach dem Essen', tr: 'yemekten sonra', pron: 'naah deem esın' },
            { de: 'viel trinken', tr: 'bol sıvı içmek', pron: 'fiil trinkın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Emir kipi (Sie / du / ihr) ve sollen',
          explanationMd:
            'Emir kipi: **Sie**-formu = fiil + Sie (*Nehmen Sie …!*), **du**-formu = kök (*Nimm …! Trink …! Ruh dich aus!*), **ihr**-formu = ihr-çekimi, zamirsiz (*Trinkt viel!*). Birinin önerisini/talimatını aktarırken **sollen**: *Der Arzt sagt, ich **soll** viel trinken.* Soru: *Soll ich morgen wiederkommen?* (Yarın tekrar geleyim mi?)',
          tables: [
            {
              headers: ['Doktor söylüyor', 'Sen aktarıyorsun'],
              rows: [
                ['Nehmen Sie die Tabletten dreimal täglich!', 'Ich soll die Tabletten dreimal täglich nehmen.'],
                ['Bleiben Sie zwei Tage im Bett!', 'Ich soll zwei Tage im Bett bleiben.'],
                ['Trinken Sie viel Tee!', 'Ich soll viel Tee trinken.'],
                ['Kommen Sie nächste Woche wieder!', 'Ich soll nächste Woche wiederkommen.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich möchte einen Termin. Ich habe starke Zahnschmerzen.', tr: 'Randevu istiyorum. Dişim çok ağrıyor.' },
            { de: 'Die Ärztin sagt, ich soll nicht rauchen.', tr: 'Doktor sigara içmememi söylüyor.' },
            { de: 'Nimm die Tablette nach dem Essen!', tr: 'Hapı yemekten sonra al!' },
          ],
          pitfalls: [
            'du-emir: nehmen → nimm, essen → iss, sprechen → sprich (e → i).',
            'sollen: ich soll / er soll (ek yok).',
            'Dönüşlü emir: Ruh dich aus! / Ruhen Sie sich aus!',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Muayenehanede',
          register: 'formell',
          lines: [
            { speaker: 'Frau Dr. Huber', de: 'Guten Tag, was fehlt Ihnen denn?', tr: 'İyi günler, neyiniz var?' },
            { speaker: 'Mert', de: 'Ich habe seit drei Tagen Husten und Halsschmerzen.', tr: 'Üç gündür öksürüğüm ve boğaz ağrım var.' },
            { speaker: 'Frau Dr. Huber', de: 'Haben Sie auch Fieber?', tr: 'Ateşiniz de var mı?' },
            { speaker: 'Mert', de: 'Gestern Abend hatte ich 38,5.', tr: 'Dün akşam 38,5’ti.' },
            { speaker: 'Frau Dr. Huber', de: 'Sie haben eine Grippe. Bleiben Sie zwei Tage zu Hause und trinken Sie viel. Hier ist ein Rezept.', tr: 'Gribiniz var. İki gün evde kalın ve bol sıvı için. İşte bir reçete.' },
            { speaker: 'Mert', de: 'Brauche ich auch eine Krankmeldung für die Arbeit?', tr: 'İş için hastalık raporu da gerekiyor mu?' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Ein Zettel aus der Praxis',
          textDe:
            'Praxis Dr. Huber – Sprechstunden: Montag bis Freitag 8–12 Uhr, Dienstag und Donnerstag auch 15–18 Uhr. Bitte bringen Sie Ihre Versicherungskarte mit. Termine nur nach telefonischer Anmeldung. Im Notfall außerhalb der Sprechstunden rufen Sie bitte den Notruf an.',
          textTr:
            'Dr. Huber Muayenehanesi – Muayene saatleri: Pazartesi–cuma 8–12, salı ve perşembe ayrıca 15–18. Lütfen sigorta kartınızı getirin. Randevular yalnızca telefonla. Muayene saatleri dışında acil durumda lütfen acil hattı arayın.',
          questions: [
            { q: 'Wann hat die Praxis am Nachmittag geöffnet?', a: 'Dienstag und Donnerstag von 15 bis 18 Uhr.' },
            { q: 'Was soll man mitbringen?', a: 'Die Versicherungskarte.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich soll viel Tee trinken.', answer: 'Ich soll viel Tee trinken.', tr: 'Bol çay içmem gerekiyor.' },
            { kind: 'fill', promptMd: '"Tabletleri günde üç kez alın!" → ___ Sie die Tabletten dreimal täglich!', blanks: [{ answer: 'Nehmen' }] },
            { kind: 'fill', promptMd: '"Doktor, evde kalmam gerektiğini söylüyor." → Der Arzt sagt, ich ___ zu Hause bleiben.', blanks: [{ answer: 'soll' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: ___ die Tablette nach dem Essen!', blanks: [{ answer: 'Nimm' }], audioText: 'Nimm die Tablette nach dem Essen!', hint: 'Hapı yemekten sonra al!' },
            { kind: 'mc', promptMd: '"essen" fiilinin du-emir biçimi?', options: ['Iss!', 'Esse!', 'Isst!'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'Doktor "Was fehlt Ihnen?" diye soruyor. Ne demek?', options: ['Neyiniz var?', 'Neyi unuttunuz?', 'Ne eksik?'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Yarın tekrar geleyim mi?"', answer: 'Soll ich morgen wiederkommen', alts: ['Soll ich morgen noch einmal kommen', 'Soll ich morgen nochmal kommen'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Dinlen!" (du, sich ausruhen)', answer: 'Ruh dich aus', alts: ['Ruhe dich aus'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Sprechstunde', right: 'muayene saati' }, { left: 'der Notfall', right: 'acil durum' }, { left: 'die Krankenkasse', right: 'sağlık sigortası' }, { left: 'dreimal täglich', right: 'günde üç kez' }, { left: 'das Rezept', right: 'reçete' }] },
            { kind: 'order', promptMd: '„İki gün evde kalmam gerekiyor.“', words: ['Ich', 'soll', 'zwei', 'Tage', 'zu', 'Hause', 'bleiben.'], answer: 'Ich soll zwei Tage zu Hause bleiben.' },
            { kind: 'mc', promptMd: '🎧 Dinle: İlaç ne zaman alınmalı?', audioText: 'Nehmen Sie die Tabletten zweimal täglich nach dem Essen.', options: ['Günde iki kez, yemekten sonra', 'Günde üç kez, yemekten önce', 'Sadece akşam'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Termine nur nach telefonischer Anmeldung. Bitte bringen Sie Ihre Versicherungskarte mit.', statement: 'Man kann ohne Anruf einen Termin bekommen.', answer: false, explanation: 'nur nach telefonischer Anmeldung → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Telefonda doktordan randevu al: sorunun ne, ne zamandan beri, ne zaman gelebilirsin.',
          modelPhrases: [
            'Ich möchte bitte einen Termin. = Bir randevu almak istiyorum lütfen.',
            'Ich habe seit zwei Tagen Fieber. = İki gündür ateşim var.',
            'Geht es morgen Vormittag? = Yarın öğleden önce olur mu?',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'e-card, 1450 ve acil numaralar',
          bodyMd:
            'Avusturya’da sigorta kartının adı **e-card**’dır; Almanya’da **Gesundheitskarte**. Avusturya’da gece veya hafta sonu "doktora gitmeli miyim?" diye emin değilsen sağlık danışma hattı **1450**’yi arayabilirsin. Hayati acil durumda Avrupa genelinde **112**; Avusturya’da ambulans ayrıca **144**. Bu bilgiler dil öğrenimi içindir; sağlık kararları için doktora danış.',
        },
        {
          type: 'task',
          instruction: 'Doktorun sana söylediği 3 öneriyi bir arkadaşına aktar: "Die Ärztin sagt, ich soll …".',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Emir kipi: hangi biçim?',
              buckets: ['Sie', 'du', 'ihr'],
              items: [{ text: 'Nehmen Sie die Tabletten!', bucket: 0 }, { text: 'Bleiben Sie im Bett!', bucket: 0 }, { text: 'Trink viel Wasser!', bucket: 1 }, { text: 'Ruh dich aus!', bucket: 1 }, { text: 'Trinkt viel Tee!', bucket: 2 }, { text: 'Geht früh schlafen!', bucket: 2 }],
            },
            {
              kind: 'spot',
              sentence: 'Der Arzt sagt, ich sollen viel trinken.',
              wrongIndex: 4,
              fix: 'soll',
              explanation: 'ich soll (er soll).',
            },
            {
              kind: 'spot',
              sentence: 'Nimmst die Tabletten dreimal täglich!',
              wrongIndex: 0,
              fix: 'Nimm',
              explanation: 'du-emri: Nimm! (zamir ve -st yok).',
            },
            {
              kind: 'spot',
              sentence: 'Ruh mich aus!',
              wrongIndex: 1,
              fix: 'dich',
              explanation: 'du-emri: Ruh dich aus!',
            },
            {
              kind: 'speak',
              text: 'Ich möchte bitte einen Termin für morgen.',
              tr: 'Yarın için bir randevu istiyorum lütfen.',
            },
            {
              kind: 'speak',
              text: 'Soll ich morgen wiederkommen?',
              tr: 'Yarın tekrar geleyim mi?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m05-l3',
      order: 3,
      title: 'Spor ve Sağlıklı Yaşam: Tavsiye Vermek',
      canDo: 'Spor alışkanlıklarımı anlatabilir ve "Du solltest …" ile kibarca tavsiye verebilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Spor',
          items: [
            { de: 'der Sport', tr: 'spor', pron: 'şport', article: 'der' },
            { de: 'trainieren', tr: 'antrenman yapmak', pron: 'treniirın' },
            { de: 'das Training', tr: 'antrenman', pron: 'treening', article: 'das' },
            { de: 'die Mannschaft', tr: 'takım', pron: 'man-şaft', article: 'die', plural: 'die Mannschaften' },
            { de: 'das Spiel', tr: 'maç, oyun', pron: 'şpiil', article: 'das', plural: 'die Spiele' },
            { de: 'verlieren', tr: 'kaybetmek', pron: 'fer-liirın' },
            { de: 'das Tor', tr: 'gol; kale', pron: 'toor', article: 'das', plural: 'die Tore' },
            { de: 'der Ball', tr: 'top', pron: 'bal', article: 'der', plural: 'die Bälle' },
            { de: 'joggen', tr: 'koşu yapmak (jogging)', pron: 'coogın' },
            { de: 'fit', tr: 'formda, zinde', pron: 'fit' },
            { de: 'stark', tr: 'güçlü', pron: 'ştark' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Tavsiye vermek: Du solltest … / Am besten …',
          explanationMd:
            'Kibar tavsiye için **sollte** (sollen’in Konjunktiv II biçimi) kullanılır: *Du **solltest** mehr schlafen.* Çekim: ich sollte, du solltest, er/sie sollte, wir sollten, ihr solltet, sie/Sie sollten. Başka kalıplar: **Am besten** gehst du früh ins Bett. · **Wie wäre es mit** einem Spaziergang? · **Warum** machst du **nicht** Yoga?',
          tables: [
            {
              headers: ['Sorun', 'Tavsiye'],
              rows: [
                ['Ich bin immer müde.', 'Du solltest früher ins Bett gehen.'],
                ['Mir tut der Rücken weh.', 'Sie sollten mehr Sport machen.'],
                ['Ich habe Stress.', 'Wie wäre es mit einem Spaziergang?'],
                ['Ich esse zu viel Süßes.', 'Am besten isst du mehr Obst.'],
              ],
            },
          ],
          examples: [
            { de: 'Du solltest nicht so viel Kaffee trinken.', tr: 'Bu kadar çok kahve içmemelisin.' },
            { de: 'Warum gehst du nicht mit uns joggen?', tr: 'Neden bizimle koşuya gelmiyorsun?' },
            { de: 'Ich trainiere zweimal pro Woche im Verein.', tr: 'Haftada iki kez kulüpte antrenman yapıyorum.' },
          ],
          pitfalls: [
            'sollte + mastar sonda: Du solltest mehr Wasser trinken.',
            'soll = talimat/aktarım; sollte = tavsiye (daha yumuşak).',
            'pro Woche / zweimal pro Woche: haftada iki kez.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Arkadaşlar arasında',
          register: 'informell',
          lines: [
            { speaker: 'Liesl', de: 'Ich bin in letzter Zeit so müde und habe oft Rückenschmerzen.', tr: 'Son zamanlarda çok yorgunum ve sık sık sırtım ağrıyor.' },
            { speaker: 'Mert', de: 'Du sitzt zu viel am Computer. Du solltest mehr Sport machen.', tr: 'Bilgisayar başında çok oturuyorsun. Daha çok spor yapmalısın.' },
            { speaker: 'Liesl', de: 'Ich habe keine Zeit für ein Fitnessstudio.', tr: 'Spor salonuna vaktim yok.' },
            { speaker: 'Mert', de: 'Wie wäre es mit Joggen am Morgen? Nur zwanzig Minuten.', tr: 'Sabahları koşuya ne dersin? Sadece yirmi dakika.' },
            { speaker: 'Liesl', de: 'Gute Idee! Kommst du am Samstag mit?', tr: 'İyi fikir! Cumartesi sen de geliyor musun?' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Jonas spielt seit zehn Jahren Fußball in einem Verein. Seine Mannschaft trainiert dienstags und donnerstags. Am Wochenende sind die Spiele. Letzten Sonntag haben sie leider 1:2 verloren, aber Jonas hat ein Tor geschossen. Er sagt: „Sport ist gut für die Gesundheit, und in der Mannschaft habe ich viele Freunde gefunden.“',
          textTr:
            'Jonas on yıldır bir kulüpte futbol oynuyor. Takımı salı ve perşembe günleri antrenman yapıyor. Maçlar hafta sonu. Geçen pazar maalesef 1-2 kaybettiler ama Jonas bir gol attı. Şöyle diyor: "Spor sağlığa iyi geliyor ve takımda birçok arkadaş edindim."',
          questions: [
            { q: 'Wann trainiert die Mannschaft?', a: 'Dienstags und donnerstags.' },
            { q: 'Wie ist das Spiel am Sonntag ausgegangen?', a: 'Sie haben 1:2 verloren.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Du solltest mehr schlafen.', answer: 'Du solltest mehr schlafen.', tr: 'Daha çok uyumalısın.' },
            { kind: 'fill', promptMd: '"Daha çok su içmelisin." → Du ___ mehr Wasser trinken.', blanks: [{ answer: 'solltest' }] },
            { kind: 'fill', promptMd: '"Haftada iki kez antrenman yapıyorum." → Ich trainiere zweimal ___ Woche.', blanks: [{ answer: 'pro' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Wie wäre es mit einem ___ ?', blanks: [{ answer: 'Spaziergang' }], audioText: 'Wie wäre es mit einem Spaziergang?', hint: 'Bir yürüyüşe ne dersin?' },
            { kind: 'mc', promptMd: 'Kibar tavsiye hangisi?', options: ['Sie sollten mehr Obst essen.', 'Sie müssen Obst!', 'Obst essen Sie.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Wir ___ früher aufstehen." (tavsiye)', options: ['sollten', 'solltest', 'sollte'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bu kadar çok kahve içmemelisin."', answer: 'Du solltest nicht so viel Kaffee trinken' },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Mannschaft', right: 'takım' }, { left: 'verlieren', right: 'kaybetmek' }, { left: 'das Tor', right: 'gol' }, { left: 'trainieren', right: 'antrenman yapmak' }, { left: 'fit', right: 'formda' }] },
            { kind: 'order', promptMd: '„Neden bizimle koşuya gelmiyorsun?“', words: ['Warum', 'gehst', 'du', 'nicht', 'mit', 'uns', 'joggen?'], answer: 'Warum gehst du nicht mit uns joggen?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Maç nasıl bitti?', audioText: 'Leider haben wir das Spiel zwei zu drei verloren.', options: ['2-3 kaybettiler', '3-2 kazandılar', 'Berabere'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Letzten Sonntag haben sie leider 1:2 verloren, aber Jonas hat ein Tor geschossen.', statement: 'Jonas hat kein Tor geschossen.', answer: false, explanation: 'ein Tor geschossen → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir arkadaşın stresli ve yorgun. Ona 3 farklı kalıpla tavsiye ver.',
          modelPhrases: [
            'Du solltest früher ins Bett gehen. = Daha erken yatmalısın.',
            'Wie wäre es mit Yoga? = Yogaya ne dersin?',
            'Am besten machst du jeden Tag einen Spaziergang. = En iyisi her gün yürüyüşe çık.',
          ],
        },
        {
          type: 'task',
          instruction: 'Kendi haftalık spor/sağlık planını yaz (4 cümle) ve kendine bir tavsiye ekle: "Ich sollte …".',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Tavsiye mi, zorunluluk mu?',
              buckets: ['tavsiye', 'zorunluluk'],
              items: [{ text: 'Du solltest mehr schlafen.', bucket: 0 }, { text: 'Wie wäre es mit Yoga?', bucket: 0 }, { text: 'Am besten gehst du spazieren.', bucket: 0 }, { text: 'Du musst die Tabletten nehmen.', bucket: 1 }, { text: 'Im Kurs muss man pünktlich sein.', bucket: 1 }, { text: 'Ihr müsst morgen arbeiten.', bucket: 1 }],
            },
            {
              kind: 'spot',
              promptMd: 'Arkadaşına kibarca tavsiye ver.',
              sentence: 'Du sollst mehr Sport machen.',
              wrongIndex: 1,
              fix: 'solltest',
              explanation: 'Kibar tavsiye: Du solltest …',
            },
            {
              kind: 'spot',
              sentence: 'Wie wäre es mit ein Spaziergang?',
              wrongIndex: 4,
              fix: 'einem',
              explanation: 'mit + Dativ: mit einem Spaziergang.',
            },
            {
              kind: 'spot',
              sentence: 'Ihr solltet mehr Wasser trinkt.',
              wrongIndex: 4,
              fix: 'trinken',
              explanation: 'Modal fiilden sonra mastar: trinken.',
            },
            {
              kind: 'speak',
              text: 'Du solltest früher ins Bett gehen.',
              tr: 'Daha erken yatmalısın.',
            },
            {
              kind: 'speak',
              text: 'Wie wäre es mit einem Spaziergang?',
              tr: 'Bir yürüyüşe ne dersin?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'a2-m05-test',
    title: 'A2 Modül 5 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: '"Kendimi yorgun hissediyorum." → Ich fühle ___ müde.', blanks: [{ answer: 'mich' }] },
      { kind: 'mc', promptMd: '"___ tut das Knie weh." (Onun dizi – erkek)', options: ['Ihm', 'Ihn', 'Er'], correctIndex: 0 },
      { kind: 'mc', promptMd: 'Perfekt: "Ich ___ mich erkältet."', options: ['habe', 'bin', 'hat'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Bol sıvı için!" (Sie) → ___ Sie viel!', blanks: [{ answer: 'Trinken' }] },
      { kind: 'fill', promptMd: '"Doktor dinlenmem gerektiğini söylüyor." → Die Ärztin sagt, ich ___ mich ausruhen.', blanks: [{ answer: 'soll' }] },
      { kind: 'mc', promptMd: '"nehmen" du-emir?', options: ['Nimm!', 'Nehm!', 'Nehmst!'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Daha çok spor yapmalısın." → Du ___ mehr Sport machen.', blanks: [{ answer: 'solltest' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Üç gündür öksürüğüm var."', answer: 'Ich habe seit drei Tagen Husten', alts: ['Seit drei Tagen habe ich Husten'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Krankheit', right: 'hastalık' }, { left: 'die Sprechstunde', right: 'muayene saati' }, { left: 'die Mannschaft', right: 'takım' }, { left: 'schwach', right: 'halsiz' }] },
      { kind: 'order', promptMd: '„Yarın tekrar geleyim mi?“', words: ['Soll', 'ich', 'morgen', 'wiederkommen?'], answer: 'Soll ich morgen wiederkommen?' },
      { kind: 'mc', promptMd: '🎧 Dinle: Hasta ne yapmalı?', audioText: 'Bleiben Sie drei Tage im Bett und trinken Sie viel Tee.', options: ['3 gün yatakta kalıp bol çay içmeli', '3 gün spor yapmalı', 'Hemen işe dönmeli'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Jonas spielt seit zehn Jahren Fußball. Seine Mannschaft trainiert dienstags und donnerstags.', statement: 'Die Mannschaft trainiert am Wochenende.', answer: false, explanation: 'dienstags und donnerstags → falsch.' },
    ],
  },
};
