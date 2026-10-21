import type { Module } from '@/types/content';

export const m13: Module = {
  id: 'm13',
  order: 13,
  title: 'Seyahat ve Randevular',
  titleDe: 'Reisen & Termine',
  goal: 'Geçmiş bir geziyi anlatmak (Perfekt), randevu/buluşma ayarlamak, tarih-gün söylemek.',
  icon: 'Plane',
  lessons: [
    {
      id: 'm13-l1',
      order: 1,
      title: 'Seyahat ve Perfekt (haben)',
      canDo: 'Geçmişte ne yaptığımı "haben + Partizip" ile anlatabilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Seyahat',
          items: [
            { de: 'die Reise', tr: 'seyahat', pron: 'rayze', article: 'die' },
            { de: 'der Urlaub', tr: 'tatil', pron: 'urlaup', article: 'der' },
            { de: 'das Hotel', tr: 'otel', pron: 'hotel', article: 'das' },
            { de: 'der Koffer', tr: 'bavul', pron: 'kofa', article: 'der' },
            { de: 'die Karte / das Ticket', tr: 'bilet', pron: 'karte / tiket' },
            { de: 'das Foto', tr: 'fotoğraf', pron: 'foto', article: 'das' },
            { de: 'besuchen', tr: 'ziyaret etmek', pron: 'bezuhın' },
            { de: 'buchen', tr: 'rezervasyon yapmak', pron: 'buhın' },
            { de: 'packen', tr: 'bavul hazırlamak', pron: 'pakın' },
          ],
        },
        {
          type: 'vocab',
          title: 'A1 sınav kelimeleri',
          items: [
            { de: 'übernachten', tr: 'gecelemek, konaklamak', pron: 'über-nahtın' },
            { de: 'das Einzelzimmer', tr: 'tek kişilik oda', pron: 'ayntsıl-tsimır', article: 'das', plural: 'die Einzelzimmer' },
            { de: 'das Doppelzimmer', tr: 'çift kişilik oda', pron: 'dopıl-tsimır', article: 'das', plural: 'die Doppelzimmer' },
            { de: 'die Halbpension', tr: 'yarım pansiyon', pron: 'halp-pansyoon', article: 'die' },
            { de: 'die Rezeption', tr: 'resepsiyon', pron: 'retseptsyoon', article: 'die', plural: 'die Rezeptionen' },
            { de: 'der Reiseführer', tr: 'tur rehberi; rehber kitap', pron: 'rayze-füürır', article: 'der', plural: 'die Reiseführer' },
            { de: 'der Zoll', tr: 'gümrük', pron: 'tsol', article: 'der' },
            { de: 'der Blick', tr: 'manzara; bakış', pron: 'blik', article: 'der', plural: 'die Blicke' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Perfekt (geçmiş) "haben" ile',
          explanationMd:
            'Yapı: *haben* (çekimli, 2. sırada) + **Partizip II** (SONDA). Düzenli (ge…t): machen → **gemacht**, buchen → **gebucht**, besuchen → **besucht** (be- ile başlayan: ge- YOK!). Düzensiz: essen → **gegessen**, trinken → **getrunken**, sehen → **gesehen**. -ieren: fotografieren → **fotografiert** (ge- yok).',
          examples: [
            { de: 'Ich habe viele Fotos gemacht.', tr: 'Çok fotoğraf çektim.' },
            { de: 'Wir haben ein Hotel gebucht.', tr: 'Bir otel rezerve ettik.' },
          ],
          pitfalls: [
            'Partizip sonda: Ich habe ein Foto gemacht.',
            'be-/ver-/-ieren fiillerde ge- yok: besucht, fotografiert.',
            'Çoğu fiil "haben" alır; hareket "sein" (sonraki ders).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Tatil',
          register: 'informell',
          lines: [
            { speaker: 'Rosl', de: 'Was hast du im Urlaub gemacht?', tr: 'Tatilde ne yaptın?' },
            { speaker: 'Gülben', de: 'Ich habe ein Museum besucht und viele Fotos gemacht.', tr: 'Bir müze gezdim ve çok fotoğraf çektim.' },
            { speaker: 'Rosl', de: 'Und das Essen?', tr: 'Yemekler?' },
            { speaker: 'Gülben', de: 'Ich habe viel gegessen!', tr: 'Çok yedim!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Letztes Wochenende hat Gülben eine kleine Reise gemacht. Sie hat ein Hotel gebucht und einen Koffer gepackt. Im Urlaub hat sie viele Fotos gemacht und gut gegessen.',
          textTr: 'Geçen hafta sonu Gülben küçük bir gezi yaptı. Bir otel rezerve etti ve bavul hazırladı. Tatilde çok fotoğraf çekti ve güzel yedi.',
          questions: [
            { q: 'Was hat Gülben gebucht?', a: 'ein Hotel.' },
            { q: 'Was hat sie im Urlaub gemacht?', a: 'Fotos gemacht, gut gegessen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar (Perfekt yap)',
          items: [
            { kind: 'dictation', audioText: 'Was hast du im Urlaub gemacht?', answer: 'Was hast du im Urlaub gemacht?', tr: 'Tatilde ne yaptın?' },
            { kind: 'fill', promptMd: '🎧 Dinle ve eksik kelimeyi yaz: Ich habe ein Museum ___ und viele Fotos gemacht.', blanks: [{ answer: 'besucht' }], audioText: 'Ich habe ein Museum besucht und viele Fotos gemacht.', hint: 'Bir müze gezdim ve çok fotoğraf çektim.' },
            { kind: 'fill', promptMd: '"Çok fotoğraf çektim." → Ich ___ viele Fotos ___ .', blanks: [{ answer: 'habe' }, { answer: 'gemacht' }] },
            { kind: 'fill', promptMd: '"Bir otel rezerve ettik." → Wir ___ ein Hotel ___ .', blanks: [{ answer: 'haben' }, { answer: 'gebucht' }] },
            { kind: 'fill', promptMd: '"Bir müze gezdim." → Ich ___ ein Museum ___ . (besuchen)', blanks: [{ answer: 'habe' }, { answer: 'besucht' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Çok yedim."', answer: 'Ich habe viel gegessen' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kahve içtim."', answer: 'Ich habe Kaffee getrunken', alts: ['Ich habe einen Kaffee getrunken'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich habe gemacht ein Foto.', answer: 'Ich habe ein Foto gemacht' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Koffer', right: 'bavul' }, { left: 'der Urlaub', right: 'tatil' }, { left: 'besuchen', right: 'ziyaret etmek' }, { left: 'buchen', right: 'rezervasyon yapmak' }, { left: 'packen', right: 'bavul hazırlamak' }] },
            { kind: 'order', promptMd: '„Tatilde ne yaptın?“ — kelimeleri doğru sıraya diz.', words: ['Was', 'hast', 'du', 'im', 'Urlaub', 'gemacht?'], answer: 'Was hast du im Urlaub gemacht?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Ne yapmışlar?', audioText: 'Wir haben ein Hotel in Salzburg gebucht.', options: ['Otel rezervasyonu yapmışlar', 'Bavul hazırlamışlar', 'Müze ziyaret etmişler'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Ich habe im Urlaub viele Fotos gemacht.', statement: 'Die Person hat keine Fotos gemacht.', answer: false, explanation: 'viele Fotos = çok fotoğraf → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Dünü 3 cümleyle anlat (haben + Partizip: gemacht / gegessen / getrunken).',
          modelPhrases: ['Ich habe viele Fotos gemacht. = Çok fotoğraf çektim.', 'Ich habe gut gegessen. = İyi yemek yedim.', 'Ich habe Kaffee getrunken. = Kahve içtim.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Çok fotoğraf çektim', back: 'Ich habe viele Fotos gemacht' },
            { front: 'Kahve içtim', back: 'Ich habe Kaffee getrunken' },
            { front: 'Bir müze gezdim', back: 'Ich habe ein Museum besucht' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'ÖBB & gezi yerleri',
          bodyMd:
            'Tren seyahati = **ÖBB**; ucuz biletler için **Sparschiene** ve tüm ülke için **Klimaticket**. Popüler gezi yerleri: **Salzburg, Innsbruck, Graz, Hallstatt**.',
        },
        {
          type: 'task',
          instruction: 'Geçen hafta sonunu Perfekt’le (sadece "haben" fiilleriyle) 4 cümlede anlat.',
        },
      ],
    },
    {
      id: 'm13-l2',
      order: 2,
      title: 'Perfekt (sein) ve Hareket',
      canDo: 'Bir yere gittiğimi/geldiğimi "sein + Partizip" ile anlatabilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Hareket fiilleri',
          items: [
            { de: 'gehen', tr: 'gitmek/yürümek', pron: 'geen' },
            { de: 'fahren', tr: 'araçla gitmek', pron: 'faarın' },
            { de: 'kommen', tr: 'gelmek', pron: 'komın' },
            { de: 'fliegen', tr: 'uçmak', pron: 'fliigın' },
            { de: 'reisen', tr: 'seyahat etmek', pron: 'rayzın' },
            { de: 'bleiben', tr: 'kalmak', pron: 'blaybın' },
            { de: 'ankommen', tr: 'varmak', pron: 'an-komın' },
            { de: 'abfahren', tr: 'hareket etmek', pron: 'ap-faarın' },
            { de: 'zurückkommen', tr: 'geri dönmek', pron: 'tsurük-komın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Perfekt "sein" ile',
          explanationMd:
            '**Hareket / yer değiştirme / durum değişimi** fiilleri **sein** alır. gehen → **ist gegangen**, fahren → **ist gefahren**, kommen → **ist gekommen**, fliegen → **ist geflogen**, bleiben → **ist geblieben**, sein → **ist gewesen**. Ayrılabilen: ankommen → **ist angekommen**.',
          examples: [
            { de: 'Ich bin nach Wien gefahren.', tr: 'Viyana’ya gittim.' },
            { de: 'Ich bin zu Hause geblieben.', tr: 'Evde kaldım.' },
          ],
          pitfalls: [
            'Hareket = sein: Ich bin gegangen ("ich habe gegangen" YANLIŞ).',
            'bleiben ve sein de "sein" alır: ist geblieben, ist gewesen.',
            'Partizip yine sonda: Ich bin nach Wien gefahren.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Hafta sonu',
          register: 'informell',
          lines: [
            { speaker: 'Maxl', de: 'Wo warst du am Wochenende?', tr: 'Hafta sonu neredeydin?' },
            { speaker: 'Gülben', de: 'Ich bin nach Salzburg gefahren.', tr: 'Salzburg’a gittim.' },
            { speaker: 'Maxl', de: 'Wie bist du gefahren?', tr: 'Nasıl gittin?' },
            { speaker: 'Gülben', de: 'Mit dem Zug. Ich bin am Sonntag zurückgekommen.', tr: 'Trenle. Pazar günü döndüm.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Letzten Sommer ist Mert nach Italien gereist. Er ist mit dem Auto gefahren. Er ist eine Woche geblieben und ist dann nach Wien zurückgekommen. Die Reise war super!',
          textTr: 'Geçen yaz Mert İtalya’ya seyahat etti. Arabayla gitti. Bir hafta kaldı ve sonra Viyana’ya döndü. Gezi süperdi!',
          questions: [
            { q: 'Wohin ist Mert gereist?', a: 'nach Italien.' },
            { q: 'Wie ist er gefahren?', a: 'mit dem Auto.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar (haben mi sein mi?)',
          items: [
            { kind: 'fill', promptMd: '"Viyana’ya gittim." → Ich ___ nach Wien ___ . (fahren)', blanks: [{ answer: 'bin' }, { answer: 'gefahren' }] },
            { kind: 'fill', promptMd: '"Evde kaldım." → Ich ___ zu Hause ___ . (bleiben)', blanks: [{ answer: 'bin' }, { answer: 'geblieben' }] },
            { kind: 'fill', promptMd: '"Çok fotoğraf çektim." → Ich ___ viele Fotos ___ . (machen)', blanks: [{ answer: 'habe' }, { answer: 'gemacht' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Pazar günü döndüm." (zurückkommen)', answer: 'Ich bin am Sonntag zurückgekommen', alts: ['Ich bin am Sonntag zurueckgekommen', 'Am Sonntag bin ich zurückgekommen'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Salzburg’a uçtuk."', answer: 'Wir sind nach Salzburg geflogen' },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich habe nach Wien gefahren.', answer: 'Ich bin nach Wien gefahren' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'fliegen', right: 'uçmak' }, { left: 'bleiben', right: 'kalmak' }, { left: 'ankommen', right: 'varmak' }, { left: 'abfahren', right: 'hareket etmek' }, { left: 'zurückkommen', right: 'geri dönmek' }] },
            { kind: 'order', promptMd: '„Ne zaman vardın?“ — kelimeleri doğru sıraya diz.', words: ['Wann', 'bist', 'du', 'angekommen?'], answer: 'Wann bist du angekommen?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Nasıl geri dönmüş?', audioText: 'Ich bin nach Wien geflogen und mit dem Zug zurückgekommen.', options: ['Uçakla', 'Trenle', 'Arabayla'], correctIndex: 1 },
            { kind: 'tf', textDe: 'Wir sind am Freitag angekommen und drei Tage geblieben.', statement: 'Sie sind eine Woche geblieben.', answer: false, explanation: 'drei Tage = üç gün → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Son seyahatini anlat: nereye gittin (sein) + ne yaptın (haben) + ne zaman döndün (sein).',
          modelPhrases: ['Ich bin nach Salzburg gefahren. = Salzburg’a gittim.', 'Ich habe viele Fotos gemacht. = Çok fotoğraf çektim.', 'Ich bin am Sonntag zurückgekommen. = Pazar günü geri döndüm.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Viyana’ya gittim', back: 'Ich bin nach Wien gefahren' },
            { front: 'Evde kaldım', back: 'Ich bin zu Hause geblieben' },
            { front: 'Pazar döndüm', back: 'Ich bin am Sonntag zurückgekommen' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'war & hatte',
          bodyMd:
            'Konuşmada geçmiş için neredeyse her zaman **Perfekt** kullanılır. İstisna: *sein* ve *haben* sözlü dilde de sıkça Präteritum: **war** (idi), **hatte** (vardı). *Ich war in Salzburg.* = Salzburg’daydım.',
        },
        {
          type: 'task',
          instruction: 'Bir geziyi 5 cümlede anlat; en az 2 "sein" ve 2 "haben" Perfekt cümlesi kur.',
        },
      ],
    },
    {
      id: 'm13-l3',
      order: 3,
      title: 'Randevu, Gün ve Tarih',
      canDo: 'Randevu/buluşma ayarlayabilir, gün ve tarih söyleyebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Günler & randevu',
          items: [
            { de: 'Montag / Dienstag / Mittwoch', tr: 'Pazartesi / Salı / Çarşamba', pron: 'montak / diinstak / mitvoh' },
            { de: 'Donnerstag / Freitag', tr: 'Perşembe / Cuma', pron: 'donnerstak / fraytak' },
            { de: 'Samstag / Sonntag', tr: 'Cumartesi / Pazar', pron: 'zamstak / zontak' },
            { de: 'der Termin / das Treffen', tr: 'randevu / buluşma', pron: 'termin / trefın' },
            { de: 'heute / morgen / gestern', tr: 'bugün / yarın / dün', pron: 'hoyte / morgın / gestırn' },
            { de: 'nächste / letzte Woche', tr: 'gelecek / geçen hafta', pron: 'nehste / letste voohe' },
            { de: 'pünktlich', tr: 'dakik', pron: 'pünktlih' },
            { de: 'absagen / verschieben', tr: 'iptal etmek / ertelemek', pron: 'ap-zaagın / fer-şiibın' },
            { de: 'das Datum', tr: 'tarih', pron: 'daatum', article: 'das' },
            { de: 'der erste / der zweite', tr: 'birinci / ikinci (tarihte)', pron: 'eerste / tsvayte' },
            { de: 'frei / besetzt', tr: 'boş / dolu', pron: 'fray / bızetst' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 gün/tarih edatları + randevu',
          explanationMd:
            'Gün için **am**: *am Montag, am Wochenende.* Saat için **um**: *um 15 Uhr.* Tarih (sıra sayısı): *am **dritten** Mai.* Randevu: *Ich möchte **einen Termin vereinbaren**.* *Wann **passt** es dir?* → *Am Freitag um 10 Uhr **passt** mir.* İptal: *Ich muss den Termin **absagen/verschieben**.*',
          examples: [{ de: 'Ich möchte einen Termin vereinbaren.', tr: 'Bir randevu ayarlamak istiyorum.' }],
          pitfalls: [
            'Gün → am; saat → um; ay → im.',
            'Tarihte sıra sayısı + -ten: am dritten Mai.',
            'vereinbaren (ayarlamak), absagen (iptal), verschieben (ertelemek).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Randevu ayarlama',
          register: 'formell',
          lines: [
            { speaker: 'Sen', de: 'Ich möchte einen Termin vereinbaren.', tr: 'Bir randevu ayarlamak istiyorum.' },
            { speaker: 'Görevli', de: 'Gern. Wann passt es Ihnen?', tr: 'Tabii. Size ne zaman uyar?' },
            { speaker: 'Sen', de: 'Am Donnerstag um 14 Uhr?', tr: 'Perşembe 14’te?' },
            { speaker: 'Görevli', de: 'Donnerstag ist leider voll. Geht Freitag?', tr: 'Perşembe maalesef dolu. Cuma olur mu?' },
            { speaker: 'Sen', de: 'Ja, Freitag um 14 Uhr passt mir.', tr: 'Evet, cuma 14 bana uyar.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Gülben hat am Mittwoch einen Termin beim Arzt. Aber sie ist krank und muss den Termin verschieben. Sie ruft an und vereinbart einen neuen Termin: am Freitag um 10 Uhr.',
          textTr: 'Gülben’in çarşamba doktorda randevusu var. Ama hasta ve randevuyu ertelemek zorunda. Arar ve yeni bir randevu ayarlar: cuma saat 10’da.',
          questions: [
            { q: 'Wann war der erste Termin?', a: 'am Mittwoch.' },
            { q: 'Wann ist der neue Termin?', a: 'am Freitag um 10 Uhr.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'am/um/im: ___ Montag / ___ 9 Uhr / ___ Mai.', blanks: [{ answer: 'am' }, { answer: 'um' }, { answer: 'im' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bir randevu ayarlamak istiyorum."', answer: 'Ich möchte einen Termin vereinbaren', alts: ['Ich moechte einen Termin vereinbaren', 'Ich möchte einen Termin ausmachen', 'Ich möchte einen Termin machen'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Sana ne zaman uyar?"', answer: 'Wann passt es dir', alts: ['Wann passt es dir?'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Tarih: "3 Mayıs’ta"', answer: 'am dritten Mai' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Randevuyu ertelemem gerek."', answer: 'Ich muss den Termin verschieben', alts: ['Ich muss den Termin verlegen'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Cuma 14’te bana uyar."', answer: 'Freitag um 14 Uhr passt mir', alts: ['Am Freitag um 14 Uhr passt mir', 'Am Freitag um 14 Uhr passt es mir', 'Freitag um 14 Uhr passt es mir', 'Freitag um vierzehn Uhr passt mir', 'Mir passt Freitag um 14 Uhr', 'Mir passt am Freitag um 14 Uhr', 'Am Freitag um vierzehn Uhr passt mir', 'Am Freitag um vierzehn Uhr passt es mir', 'Mir passt am Freitag um vierzehn Uhr', 'Freitag um vierzehn Uhr passt es mir', 'Mir passt Freitag um vierzehn Uhr'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'pünktlich', right: 'dakik' }, { left: 'absagen', right: 'iptal etmek' }, { left: 'verschieben', right: 'ertelemek' }, { left: 'gestern', right: 'dün' }, { left: 'morgen', right: 'yarın' }] },
            { kind: 'order', promptMd: '„Size ne zaman uyar?“ — kelimeleri doğru sıraya diz.', words: ['Wann', 'passt', 'es', 'Ihnen?'], answer: 'Wann passt es Ihnen?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Ne istiyor?', audioText: 'Können wir den Termin auf Donnerstag verschieben?', options: ['Randevuyu iptal etmek', 'Cuma için yeni randevu', 'Randevuyu perşembeye ertelemek'], correctIndex: 2 },
            { kind: 'tf', textDe: 'Ich muss den Termin leider absagen.', statement: 'Die Person kommt zum Termin.', answer: false, explanation: 'absagen = iptal etmek → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Telefonla randevu ayarladığın bir diyaloğu canlandır (vereinbaren → gün/saat öner → passt).',
          modelPhrases: ['Ich möchte einen Termin vereinbaren. = Bir randevu almak istiyorum.', 'Wann passt es Ihnen? = Size ne zaman uygun?', 'Am Freitag um 10 Uhr passt mir. = Cuma saat 10 bana uygun.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Randevu ayarlamak istiyorum', back: 'Ich möchte einen Termin vereinbaren' },
            { front: 'Sana ne zaman uyar?', back: 'Wann passt es dir?' },
            { front: 'ertelemek', back: 'verschieben' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Pünktlichkeit',
          bodyMd:
            'Avusturya’da dakiklik (**Pünktlichkeit**) çok önemlidir — randevuya tam zamanında git. Resmî kurumlar randevuyla çalışır; çoğu için önceden **Termin** almak gerekir. İptal gerekiyorsa mutlaka önceden haber ver.',
        },
        {
          type: 'task',
          instruction: 'Gelecek hafta için bir randevu/buluşma ayarladığın 6 satırlık bir yazışma yaz.',
        },
      ],
    },
  ],
  test: {
    id: 'm13-test',
    title: 'Modül 13 Testi',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: 'Perfekt: "Çok fotoğraf çektim."', answer: 'Ich habe viele Fotos gemacht', alts: ['Ich habe viel fotografiert'] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Perfekt: "Viyana’ya gittim."', answer: 'Ich bin nach Wien gefahren', alts: ['Ich bin nach Wien gereist'] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Perfekt: "Evde kaldım."', answer: 'Ich bin zu Hause geblieben', alts: ['Ich bin daheim geblieben', 'Ich bin zuhause geblieben'] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich habe nach Wien gefahren.', answer: 'Ich bin nach Wien gefahren' },
      { kind: 'translate', direction: 'tr-de', prompt: '"Bir müze gezdim." (besuchen)', answer: 'Ich habe ein Museum besucht' },
      { kind: 'fill', promptMd: 'am/um/im: ___ Montag / ___ 9 Uhr / ___ Mai.', blanks: [{ answer: 'am' }, { answer: 'um' }, { answer: 'im' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Bir randevu ayarlamak istiyorum."', answer: 'Ich möchte einen Termin vereinbaren', alts: ['Ich moechte einen Termin vereinbaren', 'Ich möchte einen Termin ausmachen', 'Ich möchte einen Termin machen'] },
      { kind: 'translate', direction: 'tr-de', prompt: '🇦🇹 "Salzburg’daydım." (war ile)', answer: 'Ich war in Salzburg' },
      { kind: 'mc', promptMd: '🎧 Dinle: Tren saat kaçta varıyor?', audioText: 'Der Zug fährt um acht Uhr ab und kommt um zehn an.', options: ['10:00', '8:00', '18:00'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Wir sind nach Graz gefahren und haben ein Museum besucht.', statement: 'Sie haben ein Museum besucht.', answer: true, explanation: 'ein Museum besucht = bir müze ziyaret ettiler → richtig.' },
      { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Koffer', right: 'bavul' }, { left: 'das Hotel', right: 'otel' }, { left: 'gestern', right: 'dün' }, { left: 'pünktlich', right: 'dakik' }, { left: 'absagen', right: 'iptal etmek' }] },
      { kind: 'order', promptMd: '„Ne zaman geri döndün?“ — kelimeleri doğru sıraya diz.', words: ['Wann', 'bist', 'du', 'zurückgekommen?'], answer: 'Wann bist du zurückgekommen?' },
    ],
  },
};
