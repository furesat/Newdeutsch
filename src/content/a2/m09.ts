import type { Module } from '@/types/content';

// A2 · Modül 9 — kelime seçimi Goethe-Zertifikat A2 kelime listesi kapsamında; cümleler özgün.
export const a2m09: Module = {
  id: 'a2-m09',
  order: 9,
  title: 'Boş Zaman, Medya ve Kültür',
  titleDe: 'Freizeit & Medien',
  goal: 'Boş zaman etkinliklerini ve medyayı karşılaştırabilir (besser als, so gut wie), en sevdiklerimi Superlativ ile söyleyebilir ve bir film ya da konser hakkında fikrimi anlatabilirim.',
  icon: 'Music',
  lessons: [
    {
      id: 'a2-m09-l1',
      order: 1,
      title: 'Karşılaştırma: lieber, besser als, so … wie',
      canDo: 'İki etkinliği ya da şeyi karşılaştırabilir, neyi daha çok sevdiğimi söyleyebilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Boş zaman',
          items: [
            { de: 'das Theater', tr: 'tiyatro', pron: 'teaatır', article: 'das', plural: 'die Theater' },
            { de: 'das Konzert', tr: 'konser', pron: 'kontsert', article: 'das', plural: 'die Konzerte' },
            { de: 'die Ausstellung', tr: 'sergi', pron: 'aus-ştelung', article: 'die', plural: 'die Ausstellungen' },
            { de: 'der Spaziergang', tr: 'yürüyüş, gezinti', pron: 'şpatsiir-gang', article: 'der', plural: 'die Spaziergänge' },
            { de: 'zeichnen', tr: 'resim çizmek', pron: 'tsayhnın' },
            { de: 'basteln', tr: 'el işi yapmak', pron: 'bastıln' },
            { de: 'backen', tr: '(fırında) pişirmek, kek/ekmek yapmak', pron: 'bakın' },
            { de: 'spannend', tr: 'heyecanlı, sürükleyici', pron: 'şpanınt' },
            { de: 'beliebt', tr: 'sevilen, popüler', pron: 'be-liipt' },
            { de: 'das Mitglied', tr: 'üye', pron: 'mit-gliit', article: 'das', plural: 'die Mitglieder' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Komparativ: -er + als / so … wie',
          explanationMd:
            'Karşılaştırmada sıfata **-er** eklenir, ardından **als** gelir: *Kino ist **teurer als** Fernsehen.* Tek heceli sıfatlarda çoğu zaman **umlaut**: *alt → älter, groß → größer, jung → jünger*. Eşitlik için **so … wie**: *Lesen ist **so schön wie** Wandern.* Düzensizler: **gut → besser**, **viel → mehr**, **gern → lieber**. *Ich wandere gern, aber ich schwimme **lieber**.*',
          tables: [
            {
              headers: ['Sıfat', 'Komparativ', 'Örnek'],
              rows: [
                ['schnell', 'schneller', 'Das Rad ist schneller als der Bus.'],
                ['alt', 'älter', 'Mein Bruder ist älter als ich.'],
                ['teuer', 'teurer', 'Das Konzert ist teurer als das Kino.'],
                ['gut', 'besser', 'Der Film war besser als das Buch.'],
                ['gern', 'lieber', 'Ich trinke lieber Tee als Kaffee.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich gehe lieber ins Theater als ins Kino.', tr: 'Tiyatroya gitmeyi sinemaya gitmekten daha çok severim.' },
            { de: 'Die Ausstellung war nicht so spannend wie das Konzert.', tr: 'Sergi konser kadar heyecanlı değildi.' },
            { de: 'Heute habe ich mehr Zeit als gestern.', tr: 'Bugün dünden daha çok vaktim var.' },
          ],
          pitfalls: [
            'als ile wie karışmasın: besser als ✓, so gut wie ✓ (besser wie ✗).',
            'mehr çekim almaz: mehr Zeit, mehr Bücher.',
            'teuer → teurer, dunkel → dunkler (e düşer).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Hafta sonu planı',
          register: 'informell',
          lines: [
            { speaker: 'Jonas', de: 'Gehen wir am Samstag ins Kino oder ins Theater?', tr: 'Cumartesi sinemaya mı gidelim, tiyatroya mı?' },
            { speaker: 'Gülben', de: 'Ins Kino, das ist billiger als das Theater. Und die Filme sind oft spannender.', tr: 'Sinemaya, tiyatrodan daha ucuz. Hem filmler çoğu zaman daha sürükleyici.' },
            { speaker: 'Jonas', de: 'Stimmt. Aber ein Konzert finde ich noch besser.', tr: 'Doğru. Ama ben konseri daha da iyi buluyorum.' },
            { speaker: 'Gülben', de: 'Ich auch, aber Konzerte sind so teuer wie ein Wochenende in Wien!', tr: 'Ben de, ama konserler Viyana’da bir hafta sonu kadar pahalı!' },
            { speaker: 'Jonas', de: 'Dann machen wir am Sonntag einen Spaziergang. Das ist am billigsten.', tr: 'O zaman pazar günü yürüyüş yapalım. En ucuzu o.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Seppi und seine Schwester Liesl sind sehr verschieden. Seppi ist zwei Jahre älter und viel aktiver. Er ist Mitglied in einem Fußballverein und fährt lieber Rad als Bus. Liesl ist ruhiger. Sie zeichnet und bastelt gern, und am Wochenende backt sie Kuchen für die ganze Familie. Aber in einem Punkt sind sie gleich: Beide schauen so gern Serien wie ihre Eltern.',
          textTr:
            'Seppi ve kız kardeşi Liesl çok farklı. Seppi iki yaş büyük ve çok daha hareketli. Bir futbol kulübünün üyesi ve bisiklete binmeyi otobüse binmekten daha çok seviyor. Liesl daha sakin. Resim çizmeyi ve el işi yapmayı seviyor, hafta sonları bütün aile için kek yapıyor. Ama bir konuda aynılar: İkisi de anne babaları kadar dizi izlemeyi seviyor.',
          questions: [
            { q: 'Wer ist älter?', a: 'Seppi (zwei Jahre).' },
            { q: 'Was macht Liesl am Wochenende?', a: 'Sie backt Kuchen für die Familie.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich gehe lieber ins Theater als ins Kino.', answer: 'Ich gehe lieber ins Theater als ins Kino.', tr: 'Tiyatroya gitmeyi sinemaya gitmekten daha çok severim.' },
            { kind: 'fill', promptMd: '"Bisiklet otobüsten daha hızlı." → Das Rad ist ___ als der Bus.', blanks: [{ answer: 'schneller' }] },
            { kind: 'fill', promptMd: '"Film kitaptan daha iyiydi." → Der Film war ___ als das Buch.', blanks: [{ answer: 'besser' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Das Konzert ist ___ als das Kino.', blanks: [{ answer: 'teurer' }], audioText: 'Das Konzert ist teurer als das Kino.', hint: 'Konser sinemadan daha pahalı.' },
            { kind: 'mc', promptMd: '"Lesen ist so schön ___ Wandern."', options: ['wie', 'als', 'dann'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"alt" Komparativ:', options: ['älter', 'alter', 'mehr alt'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bugün dünden daha çok vaktim var."', answer: 'Heute habe ich mehr Zeit als gestern', alts: ['Ich habe heute mehr Zeit als gestern'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Ausstellung', right: 'sergi' }, { left: 'spannend', right: 'heyecanlı' }, { left: 'basteln', right: 'el işi yapmak' }, { left: 'das Mitglied', right: 'üye' }, { left: 'beliebt', right: 'sevilen' }] },
            { kind: 'order', promptMd: '„Sergi konser kadar heyecanlı değildi.“', words: ['Die', 'Ausstellung', 'war', 'nicht', 'so', 'spannend', 'wie', 'das', 'Konzert.'], answer: 'Die Ausstellung war nicht so spannend wie das Konzert.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi neyi daha çok seviyor?', audioText: 'Ich wandere gern, aber ich schwimme noch lieber.', options: ['Yüzmeyi', 'Yürüyüşü', 'İkisini eşit'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Seppi ist zwei Jahre älter und viel aktiver. Liesl ist ruhiger.', statement: 'Liesl ist älter als Seppi.', answer: false, explanation: 'Seppi iki yaş büyük → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'İki boş zaman etkinliğini karşılaştır: hangisi daha ucuz, daha eğlenceli, hangisini daha çok seviyorsun?',
          modelPhrases: [
            'Kino ist billiger als ein Konzert. = Sinema konserden daha ucuz.',
            'Wandern ist gesünder als Fernsehen. = Yürüyüş televizyon izlemekten daha sağlıklı.',
            'Ich lese gern, aber ich koche lieber. = Okumayı seviyorum ama yemek yapmayı daha çok seviyorum.',
          ],
        },
        {
          type: 'task',
          instruction: 'Kendini bir aile üyesi ya da arkadaşınla 5 cümleyle karşılaştır (älter, größer, lieber, so … wie).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Komparativ’de umlaut var mı?',
              buckets: ['umlaut yok', 'umlaut var'],
              items: [{ text: 'schnell → schneller', bucket: 0 }, { text: 'billig → billiger', bucket: 0 }, { text: 'langsam → langsamer', bucket: 0 }, { text: 'alt → älter', bucket: 1 }, { text: 'groß → größer', bucket: 1 }, { text: 'jung → jünger', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Kino ist teurer wie Fernsehen.',
              wrongIndex: 3,
              fix: 'als',
              explanation: 'Komparativ + als: teurer als.',
            },
            {
              kind: 'spot',
              sentence: 'Mein Bruder ist alter als ich.',
              wrongIndex: 3,
              fix: 'älter',
              explanation: 'alt → älter (umlaut).',
            },
            {
              kind: 'spot',
              sentence: 'Lesen ist so spannend als ein Film.',
              wrongIndex: 4,
              fix: 'wie',
              explanation: 'Eşitlik: so … wie.',
            },
            {
              kind: 'speak',
              text: 'Ich finde Bücher spannender als Filme.',
              tr: 'Kitapları filmlerden daha heyecanlı buluyorum.',
            },
            {
              kind: 'speak',
              text: 'Was machst du lieber: lesen oder fernsehen?',
              tr: 'Neyi daha çok seversin: okumayı mı, televizyon izlemeyi mi?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m09-l2',
      order: 2,
      title: 'Medya ve En Sevdiklerim: Superlativ',
      canDo: 'En sevdiğim diziyi, filmi ve haber kaynağımı "am liebsten / der beste" ile anlatabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Medya',
          items: [
            { de: 'die Serie', tr: 'dizi', pron: 'zeerie', article: 'die', plural: 'die Serien' },
            { de: 'die Sendung', tr: 'yayın, program (TV/radyo)', pron: 'zendung', article: 'die', plural: 'die Sendungen' },
            { de: 'die Nachrichten', tr: 'haberler (çoğul)', pron: 'naah-rihtın' },
            { de: 'die Zeitschrift', tr: 'dergi', pron: 'tsayt-şrift', article: 'die', plural: 'die Zeitschriften' },
            { de: 'der Roman', tr: 'roman (kitap)', pron: 'romaan', article: 'der', plural: 'die Romane' },
            { de: 'der Schauspieler', tr: 'oyuncu (erkek); die Schauspielerin (kadın)', pron: 'şau-şpiilır', article: 'der', plural: 'die Schauspieler' },
            { de: 'die Werbung', tr: 'reklam', pron: 'verbung', article: 'die' },
            { de: 'der Bildschirm', tr: 'ekran', pron: 'bilt-şirm', article: 'der', plural: 'die Bildschirme' },
            { de: 'herunterladen', tr: 'indirmek (dosya, uygulama)', pron: 'herun-tır-laadın' },
            { de: 'berühmt', tr: 'ünlü', pron: 'be-rüümt' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Superlativ: am …sten / der …ste',
          explanationMd:
            'En üstün derece iki biçimde: Fiille ya da sıfat tek başına → **am + -sten**: *Diese Serie ist **am spannendsten**.* İsimden önce → artikel + **-ste** + normal sıfat eki: *Das ist **die beste** Serie.* / *Ich sehe **den lustigsten** Film.* **-d, -t, -s, -ß, -z** ile biten sıfatlarda araya **e**: *am ältesten, am heißesten*. Düzensizler: **gut → am besten**, **viel → am meisten**, **gern → am liebsten**, **hoch → am höchsten**, **nah → am nächsten**.',
          tables: [
            {
              headers: ['Sıfat', 'Komparativ', 'Superlativ'],
              rows: [
                ['gut', 'besser', 'am besten / der beste'],
                ['viel', 'mehr', 'am meisten'],
                ['gern', 'lieber', 'am liebsten'],
                ['alt', 'älter', 'am ältesten'],
                ['interessant', 'interessanter', 'am interessantesten'],
              ],
            },
          ],
          examples: [
            { de: 'Am liebsten sehe ich Krimiserien.', tr: 'En çok polisiye dizi izlemeyi severim.' },
            { de: 'Welcher Schauspieler ist in Österreich am berühmtesten?', tr: 'Avusturya’da hangi oyuncu en ünlü?' },
            { de: 'Das ist der beste Roman, den ich kenne.', tr: 'Bu bildiğim en iyi roman.' },
          ],
          pitfalls: [
            'am besten ✓ (am gutesten ✗)',
            'Ich sehe am liebsten Filme — "am liebsten" fiille birlikte.',
            'İsimden önce: die beste Serie, ein besseres Handy (Komparativ de çekim alır).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Medya alışkanlıkları üzerine',
          register: 'informell',
          lines: [
            { speaker: 'Resi', de: 'Wie informierst du dich? Liest du Zeitung?', tr: 'Nasıl haber alıyorsun? Gazete okuyor musun?' },
            { speaker: 'Mert', de: 'Kaum. Am meisten lese ich die Nachrichten auf dem Handy. Die App habe ich gleich heruntergeladen.', tr: 'Pek değil. En çok haberleri telefondan okuyorum. Uygulamayı hemen indirdim.' },
            { speaker: 'Resi', de: 'Und am Abend? Fernsehen oder Streaming?', tr: 'Ya akşamları? Televizyon mu, yayın platformu mu?' },
            { speaker: 'Mert', de: 'Am liebsten Serien ohne Werbung. Gerade sehe ich eine österreichische Krimiserie, die beste seit Jahren!', tr: 'En çok reklamsız dizileri seviyorum. Şu sıralar bir Avusturya polisiye dizisi izliyorum; yıllardır izlediğim en iyisi!' },
            { speaker: 'Resi', de: 'Auf Deutsch? Das ist auch am besten für dein Deutsch.', tr: 'Almanca mı? Bu senin Almancan için de en iyisi.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Eine kleine Umfrage',
          textDe:
            'Wir haben 50 Kursteilnehmer gefragt: Welches Medium nutzt ihr am meisten? Das Ergebnis: Das Handy ist am beliebtesten, 40 Personen lesen die Nachrichten dort. Nur 6 Personen lesen noch eine gedruckte Zeitung. Zum Deutschlernen finden die meisten Serien mit Untertiteln am besten. Romane sind schwieriger, aber für manche am interessantesten.',
          textTr:
            '50 kurs katılımcısına sorduk: En çok hangi medyayı kullanıyorsunuz? Sonuç: Cep telefonu en sevileni; 40 kişi haberleri orada okuyor. Sadece 6 kişi hâlâ basılı gazete okuyor. Almanca öğrenmek için çoğu kişi altyazılı dizileri en iyi buluyor. Romanlar daha zor ama bazıları için en ilginçleri.',
          questions: [
            { q: 'Welches Medium ist am beliebtesten?', a: 'Das Handy.' },
            { q: 'Was finden die meisten zum Deutschlernen am besten?', a: 'Serien mit Untertiteln.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Am liebsten sehe ich Serien ohne Werbung.', answer: 'Am liebsten sehe ich Serien ohne Werbung.', tr: 'En çok reklamsız dizi izlemeyi severim.' },
            { kind: 'fill', promptMd: '"Bu en iyi dizi." → Das ist die ___ Serie.', blanks: [{ answer: 'beste' }] },
            { kind: 'fill', promptMd: '"En çok haberleri telefondan okuyorum." → Am ___ lese ich die Nachrichten auf dem Handy.', blanks: [{ answer: 'meisten' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Dieser Schauspieler ist am ___ .', blanks: [{ answer: 'berühmtesten' }], audioText: 'Dieser Schauspieler ist am berühmtesten.', hint: 'Bu oyuncu en ünlüsü.' },
            { kind: 'mc', promptMd: '"gut" Superlativ:', options: ['am besten', 'am gutesten', 'am bessersten'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"alt" Superlativ:', options: ['am ältesten', 'am ältsten', 'am altesten'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"En çok polisiye dizi izlemeyi severim."', answer: 'Am liebsten sehe ich Krimiserien', alts: ['Am liebsten schaue ich Krimiserien', 'Ich sehe am liebsten Krimiserien', 'Am liebsten sehe ich Krimis', 'Am liebsten schaue ich Krimis', 'Ich sehe am liebsten Krimis', 'Ich schaue am liebsten Krimiserien', 'Ich schaue am liebsten Krimis'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Zeitschrift', right: 'dergi' }, { left: 'die Werbung', right: 'reklam' }, { left: 'der Bildschirm', right: 'ekran' }, { left: 'herunterladen', right: 'indirmek' }, { left: 'berühmt', right: 'ünlü' }] },
            { kind: 'order', promptMd: '„Bu yıllardır izlediğim en iyi dizi.“', words: ['Das', 'ist', 'die', 'beste', 'Serie', 'seit', 'Jahren.'], answer: 'Das ist die beste Serie seit Jahren.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi haberleri en çok nereden takip ediyor?', audioText: 'Zeitung lese ich kaum, die Nachrichten höre ich am meisten im Radio.', options: ['Radyodan', 'Gazeteden', 'Televizyondan'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Das Handy ist am beliebtesten, 40 Personen lesen die Nachrichten dort. Nur 6 Personen lesen noch eine gedruckte Zeitung.', statement: 'Die meisten lesen eine gedruckte Zeitung.', answer: false, explanation: 'sadece 6 kişi → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Medya alışkanlıklarını anlat: en çok neyi, en sevdiğin dizi/film/kitap ne ve neden?',
          modelPhrases: [
            'Am meisten nutze ich das Handy. = En çok cep telefonunu kullanıyorum.',
            'Meine Lieblingsserie ist eine Krimiserie. = En sevdiğim dizi bir polisiye.',
            'Das ist der lustigste Film, den ich kenne. = Bu bildiğim en komik film.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da yayın ve medya',
          bodyMd:
            'Avusturya’nın kamu yayıncısı **ORF**’tur (ORF 1, ORF 2, radyo Ö1 ve Ö3 gibi). 2024’ten beri hane başına **ORF-Beitrag** ödenir; Almanya’daki karşılığı **Rundfunkbeitrag**. Tutar ve muafiyet koşulları için resmi sayfayı kontrol et. Dil öğrenirken **Almanca altyazılı** izlemek, sesi ve yazıyı aynı anda gördüğün için iyi bir yöntemdir.',
        },
        {
          type: 'task',
          instruction: 'Küçük bir anket yaz: 4 soru (Was liest du am liebsten? …) ve kendi cevapların (Superlativ ile).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Superlativ: hangi biçim?',
              buckets: ['am …sten', 'der/die/das …ste'],
              items: [{ text: 'Diese Serie ist am spannendsten.', bucket: 0 }, { text: 'Am liebsten sehe ich Krimis.', bucket: 0 }, { text: 'Der Film war am lustigsten.', bucket: 0 }, { text: 'Das ist die beste Serie.', bucket: 1 }, { text: 'Ich sehe den lustigsten Film.', bucket: 1 }, { text: 'Das ist das schönste Lied.', bucket: 1 }],
              explanation: 'Yalnız / fiille → am …sten; isimden önce → artikel + …ste(n).',
            },
            {
              kind: 'spot',
              sentence: 'Diese Serie ist am spannendste.',
              wrongIndex: 4,
              fix: 'spannendsten',
              explanation: 'am + -sten: am spannendsten.',
            },
            {
              kind: 'spot',
              sentence: 'Das ist der beste Serie.',
              wrongIndex: 2,
              fix: 'die',
              explanation: 'die Serie → die beste Serie.',
            },
            {
              kind: 'spot',
              sentence: 'Das ist das guteste Buch.',
              wrongIndex: 3,
              fix: 'beste',
              explanation: 'gut düzensiz: besser, am besten, das beste.',
            },
            {
              kind: 'speak',
              text: 'Am liebsten sehe ich Krimis.',
              tr: 'En çok polisiye izlerim.',
            },
            {
              kind: 'speak',
              text: 'Was ist deine Lieblingsserie?',
              tr: 'En sevdiğin dizi ne?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m09-l3',
      order: 3,
      title: 'Etkinliğe Gitmek ve Fikir Söylemek',
      canDo: 'Bir konser ya da sergi için bilet alabilir, sonra beğenip beğenmediğimi gerekçesiyle söyleyebilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Kültür etkinliği',
          items: [
            { de: 'die Eintrittskarte', tr: 'giriş bileti', pron: 'ayntrits-karte', article: 'die', plural: 'die Eintrittskarten' },
            { de: 'die Vorstellung', tr: 'gösteri, seans', pron: 'foor-ştelung', article: 'die', plural: 'die Vorstellungen' },
            { de: 'die Kunst', tr: 'sanat', pron: 'kunst', article: 'die' },
            { de: 'der Künstler', tr: 'sanatçı (erkek); die Künstlerin (kadın)', pron: 'künstlır', article: 'der', plural: 'die Künstler' },
            { de: 'der Sänger', tr: 'şarkıcı (erkek); die Sängerin (kadın)', pron: 'zengır', article: 'der', plural: 'die Sänger' },
            { de: 'die Meinung', tr: 'fikir, görüş', pron: 'maynung', article: 'die', plural: 'die Meinungen' },
            { de: 'der Geschmack', tr: 'zevk; tat', pron: 'geşmak', article: 'der' },
            { de: 'der Kommentar', tr: 'yorum', pron: 'komentaar', article: 'der', plural: 'die Kommentare' },
            { de: 'teilen', tr: 'paylaşmak', pron: 'taylın' },
            { de: 'toll', tr: 'harika, süper', pron: 'tol' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Fikir bildirmek ve karşılaştırarak değerlendirmek',
          explanationMd:
            '**Meiner Meinung nach** cümlenin 1. yerini alır → **fiil hemen arkadan**: *Meiner Meinung nach **war** das Konzert zu laut.* Diğer kalıplar: *Ich finde, …* / *Mir hat … (sehr / nicht so) gut gefallen.* / *… war besser / schlechter als …* / *Am besten hat mir … gefallen.* Fikre katılmak: *Da hast du recht.* Katılmamak: *Das sehe ich anders.*',
          tables: [
            {
              headers: ['Amaç', 'Kalıp'],
              rows: [
                ['Fikir', 'Meiner Meinung nach war die Vorstellung zu lang.'],
                ['Beğeni', 'Mir hat die Sängerin am besten gefallen.'],
                ['Karşılaştırma', 'Das Konzert war besser als letztes Jahr.'],
                ['Katılmamak', 'Das sehe ich anders. Ich fand es toll.'],
              ],
            },
          ],
          examples: [
            { de: 'Zwei Eintrittskarten für die Vorstellung um 20 Uhr, bitte.', tr: 'Saat 20’deki gösteri için iki bilet, lütfen.' },
            { de: 'Über Geschmack kann man nicht streiten.', tr: 'Zevkler ve renkler tartışılmaz.' },
          ],
          pitfalls: [
            'Meiner Meinung nach ich finde ✗ → Meiner Meinung nach ist … ✓',
            'gefallen + Dativ: Mir hat es gefallen (Ich habe gefallen ✗).',
            'Ich finde, dass … → fiil sonda: Ich finde, dass der Film zu lang war.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Konserden sonra',
          register: 'informell',
          lines: [
            { speaker: 'Fini', de: 'Und, wie hat dir das Konzert gefallen?', tr: 'Eee, konser nasıldı, beğendin mi?' },
            { speaker: 'Vinzenz', de: 'Mir hat die Sängerin am besten gefallen. Sie singt live noch besser als im Radio.', tr: 'En çok şarkıcıyı beğendim. Canlıda radyodakinden bile iyi söylüyor.' },
            { speaker: 'Fini', de: 'Meiner Meinung nach war es aber zu laut, und die Karten waren teurer als letztes Jahr.', tr: 'Bence ama çok yüksek sesliydi ve biletler geçen yıldan pahalıydı.' },
            { speaker: 'Vinzenz', de: 'Das sehe ich anders. So ein Konzert erlebt man nicht jeden Tag!', tr: 'Ben öyle düşünmüyorum. Böyle bir konser her gün yaşanmaz!' },
            { speaker: 'Fini', de: 'Na gut, über Geschmack kann man nicht streiten. Teilst du die Fotos mit mir?', tr: 'Peki, zevkler tartışılmaz. Fotoğrafları benimle paylaşır mısın?' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Ein Kommentar',
          textDe:
            'Gestern war ich in einer neuen Ausstellung in einem kleinen Museum in Salzburg. Die Künstlerin kommt aus Linz und malt große, bunte Bilder. Meiner Meinung nach sind die alten Bilder schöner als die neuen. Am besten hat mir ein kleines Bild vom Mönchsberg gefallen. Der Eintritt war für Studierende günstiger. Mein Tipp: Geht am Vormittag, dann ist es am ruhigsten!',
          textTr:
            'Dün Salzburg’da küçük bir müzedeki yeni bir sergideydim. Sanatçı Linzli ve büyük, renkli tablolar yapıyor. Bence eski tabloları yenilerinden daha güzel. En çok Mönchsberg’i gösteren küçük bir tabloyu beğendim. Giriş öğrenciler için daha ucuzdu. Tavsiyem: Öğleden önce gidin, o zaman en sakin vakit!',
          questions: [
            { q: 'Welche Bilder findet die Person schöner?', a: 'Die alten Bilder.' },
            { q: 'Wann ist es im Museum am ruhigsten?', a: 'Am Vormittag.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Mir hat die Sängerin am besten gefallen.', answer: 'Mir hat die Sängerin am besten gefallen.', tr: 'En çok şarkıcıyı beğendim.' },
            { kind: 'fill', promptMd: '"Bence konser çok yüksek sesliydi." → Meiner Meinung nach ___ das Konzert zu laut.', blanks: [{ answer: 'war' }] },
            { kind: 'fill', promptMd: '"Saat 20’deki gösteri için iki bilet." → Zwei ___ für die Vorstellung um 20 Uhr.', blanks: [{ answer: 'Eintrittskarten', alts: ['Karten', 'Tickets'] }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Das sehe ich ___ .', blanks: [{ answer: 'anders' }], audioText: 'Das sehe ich anders.', hint: 'Ben öyle düşünmüyorum.' },
            { kind: 'mc', promptMd: '"Filmi beğendim." doğru cümle?', options: ['Mir hat der Film gefallen.', 'Ich habe der Film gefallen.', 'Mich hat der Film gefallen.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Über Geschmack kann man nicht streiten." anlamı:', options: ['Zevkler tartışılmaz.', 'Yemek tartışılmaz.', 'Fikir söylemek yasak.'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bence eski tablolar yenilerinden daha güzel."', answer: 'Meiner Meinung nach sind die alten Bilder schöner als die neuen', alts: ['Ich finde die alten Bilder schöner als die neuen', 'Ich finde, die alten Bilder sind schöner als die neuen'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Vorstellung', right: 'gösteri' }, { left: 'die Kunst', right: 'sanat' }, { left: 'die Meinung', right: 'fikir' }, { left: 'teilen', right: 'paylaşmak' }, { left: 'der Geschmack', right: 'zevk' }] },
            { kind: 'order', promptMd: '„Biletler geçen yıldan daha pahalıydı.“', words: ['Die', 'Karten', 'waren', 'teurer', 'als', 'letztes', 'Jahr.'], answer: 'Die Karten waren teurer als letztes Jahr.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi gösteri hakkında ne düşünüyor?', audioText: 'Meiner Meinung nach war die Vorstellung zu lang, aber die Musik war toll.', options: ['Çok uzundu ama müzik harikaydı', 'Kısa ve sıkıcıydı', 'Her şey mükemmeldi'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Am besten hat mir ein kleines Bild vom Mönchsberg gefallen. Der Eintritt war für Studierende günstiger.', statement: 'Für Studierende war der Eintritt teurer.', answer: false, explanation: 'günstiger = daha ucuz → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Son gittiğin bir etkinliği (film, konser, maç, sergi) değerlendir: ne beğendin, ne beğenmedin, öncekiyle karşılaştır.',
          modelPhrases: [
            'Letzte Woche war ich im Kino. = Geçen hafta sinemadaydım.',
            'Mir hat die Musik am besten gefallen. = En çok müziği beğendim.',
            'Meiner Meinung nach war der Film zu lang. = Bence film çok uzundu.',
            'Das Buch war besser als der Film. = Kitap filmden daha iyiydi.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir film ya da konser için 5–6 cümlelik kısa bir yorum (Kommentar) yaz: Meiner Meinung nach …, am besten …, besser als …',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Olumlu mu, olumsuz mu?',
              buckets: ['olumlu', 'olumsuz'],
              items: [{ text: 'Das Konzert hat mir sehr gut gefallen.', bucket: 0 }, { text: 'Die Musik war super.', bucket: 0 }, { text: 'Meiner Meinung nach war es toll.', bucket: 0 }, { text: 'Es war mir zu laut.', bucket: 1 }, { text: 'Die Ausstellung hat mir nicht so gut gefallen.', bucket: 1 }, { text: 'Die Karten waren zu teuer.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Mir haben das Konzert gut gefallen.',
              wrongIndex: 1,
              fix: 'hat',
              explanation: 'das Konzert tekil → hat … gefallen.',
            },
            {
              kind: 'spot',
              sentence: 'Ich hat der Film gut gefallen.',
              wrongIndex: 0,
              fix: 'Mir',
              explanation: 'gefallen + Dativ: Mir hat der Film gefallen.',
            },
            {
              kind: 'spot',
              sentence: 'Das sehe ich anderes.',
              wrongIndex: 3,
              fix: 'anders',
              explanation: 'Kalıp: Das sehe ich anders.',
            },
            {
              kind: 'speak',
              text: 'Meiner Meinung nach war das Konzert zu laut.',
              tr: 'Bence konser fazla gürültülüydü.',
            },
            {
              kind: 'speak',
              text: 'Wie hat dir der Film gefallen?',
              tr: 'Filmi beğendin mi?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'a2-m09-test',
    title: 'A2 Modül 9 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: '"Kardeşim benden büyük." → Mein Bruder ist ___ als ich.', blanks: [{ answer: 'älter' }] },
      { kind: 'mc', promptMd: '"Kitap film kadar iyi."', options: ['Das Buch ist so gut wie der Film.', 'Das Buch ist so gut als der Film.', 'Das Buch ist besser wie der Film.'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"gern" Komparativ:', options: ['lieber', 'gerner', 'mehr gern'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"En çok yemek yapmayı severim." → Am ___ koche ich.', blanks: [{ answer: 'liebsten' }] },
      { kind: 'mc', promptMd: '"Das ist ___ Film." (en iyi)', options: ['der beste', 'der besser', 'am besten'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Bugün daha çok vaktim var." → Heute habe ich ___ Zeit.', blanks: [{ answer: 'mehr' }] },
      { kind: 'mc', promptMd: 'Doğru sıra?', options: ['Meiner Meinung nach ist das Konzert zu teuer.', 'Meiner Meinung nach das Konzert ist zu teuer.', 'Meiner Meinung nach zu teuer das Konzert ist.'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"En çok şarkıcıyı beğendim."', answer: 'Mir hat die Sängerin am besten gefallen', alts: ['Mir hat der Sänger am besten gefallen', 'Die Sängerin hat mir am besten gefallen', 'Der Sänger hat mir am besten gefallen'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Serie', right: 'dizi' }, { left: 'die Eintrittskarte', right: 'giriş bileti' }, { left: 'spannend', right: 'heyecanlı' }, { left: 'berühmt', right: 'ünlü' }] },
      { kind: 'order', promptMd: '„Tiyatroya gitmeyi sinemadan daha çok severim.“', words: ['Ich', 'gehe', 'lieber', 'ins', 'Theater', 'als', 'ins', 'Kino.'], answer: 'Ich gehe lieber ins Theater als ins Kino.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Hangisi daha ucuz?', audioText: 'Das Kino kostet zwölf Euro, das Konzert kostet fünfzig Euro.', options: ['Sinema', 'Konser', 'İkisi aynı'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Zum Deutschlernen finden die meisten Serien mit Untertiteln am besten.', statement: 'Die meisten lernen am liebsten mit Romanen.', answer: false, explanation: 'altyazılı diziler → falsch.' },
    ],
  },
};
