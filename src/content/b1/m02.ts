import type { Module } from '@/types/content';

// B1 · Modül 2 — iş hayatı ve başvuru: Infinitiv mit zu, um/ohne/statt … zu, zu’suz mastar; ilan, Anschreiben, mülakat.
// Metinler, ilanlar ve diyaloglar özgündür; konu seçimi Goethe B1 kelime listesinin tema alanlarından (yalnız referans).
export const b1m02: Module = {
  id: 'b1-m02',
  order: 2,
  title: 'İş Hayatı ve Başvuru',
  titleDe: 'Arbeitswelt & Bewerbung',
  goal: 'Bir iş ilanını anlayabilir, kısa bir başvuru yazısı yazabilir ve mülakatta kendimi zu + mastar, um … zu, ohne … zu ve statt … zu ile anlatabilirim.',
  icon: 'Award',
  lessons: [
    {
      id: 'b1-m02-l1',
      order: 1,
      title: 'İş Aramak: Infinitiv mit zu',
      canDo: 'İş ilanlarındaki koşulları anlayabilir, planlarımı ve denemelerimi zu + mastar ile anlatabilirim (versuchen, vorhaben, Es ist wichtig …).',
      estMinutes: 13,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Stellensuche',
          items: [
            { de: 'der Arbeitgeber', tr: 'işveren', pron: 'arbayt-geebır', article: 'der', plural: 'die Arbeitgeber' },
            { de: 'der Arbeitnehmer', tr: 'çalışan, işçi (işverene karşı)', pron: 'arbayt-neemır', article: 'der', plural: 'die Arbeitnehmer' },
            { de: 'die Voraussetzung', tr: 'ön koşul, şart', pron: 'for-aus-zetsung', article: 'die', plural: 'die Voraussetzungen' },
            { de: 'die Kenntnis', tr: 'bilgi (çoğu zaman çoğul: bilgi birikimi)', pron: 'kent-nis', article: 'die', plural: 'die Kenntnisse' },
            { de: 'die Teilzeit', tr: 'yarı zamanlı çalışma', pron: 'tayl-tsayt', article: 'die' },
            { de: 'die Vollzeit', tr: 'tam zamanlı çalışma', pron: 'fol-tsayt', article: 'die' },
            { de: 'der Lohn', tr: 'ücret, maaş (saatlik/haftalık)', pron: 'loon', article: 'der', plural: 'die Löhne' },
            { de: 'flexibel', tr: 'esnek', pron: 'fle-ksiibıl' },
            { de: 'versuchen', tr: 'denemek, -meye çalışmak', pron: 'fer-zuuhın' },
            { de: 'vorhaben', tr: 'niyetinde olmak, planlamak', pron: 'foor-haabın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Infinitiv mit zu: "-mek / -meyi"',
          explanationMd:
            'Bazı fiil ve ifadelerden sonra ikinci fiil **zu + mastar** olarak **cümlenin sonuna** gider: *Ich versuche, eine Stelle **zu finden**.* Sık kullanılanlar: **versuchen, vorhaben, anfangen, aufhören, vergessen, beschließen, Lust/Zeit haben, sich freuen** ve **Es ist wichtig / schwer / schön, …**. **Ayrılabilen fiillerde** *zu* ön ekle kökün **arasına** girer: *an**zu**rufen, ein**zu**reichen, vor**zu**stellen*. Virgül çoğu zaman konur (zorunlu olmasa da okunmayı kolaylaştırır).',
          tables: [
            {
              headers: ['Ana cümle', 'zu + mastar (sonda)'],
              rows: [
                ['Ich versuche,', 'eine neue Stelle zu finden.'],
                ['Wir haben vor,', 'nächstes Jahr in Vollzeit zu arbeiten.'],
                ['Es ist wichtig,', 'pünktlich zu sein.'],
                ['Vergiss nicht,', 'den Arbeitgeber anzurufen.'],
                ['Ich habe keine Zeit,', 'heute einzukaufen.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich habe vor, mich bei einem Hotel in Salzburg zu bewerben.', tr: 'Salzburg’da bir otele başvurmayı planlıyorum.' },
            { de: 'Es ist nicht leicht, eine Stelle in Teilzeit zu finden.', tr: 'Yarı zamanlı bir iş bulmak kolay değil.' },
            { de: 'Er hat aufgehört, am Wochenende zu arbeiten.', tr: 'Hafta sonları çalışmayı bıraktı.' },
          ],
          pitfalls: [
            'Modal fiillerden sonra zu yok: Ich muss arbeiten (Ich muss zu arbeiten ✗).',
            'Ayrılabilen fiil: anzurufen (zu anrufen ✗).',
            'zu + mastar her zaman en sonda: Ich versuche, heute pünktlich zu kommen.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'İki arkadaş iş ilanlarına bakıyor',
          register: 'informell',
          lines: [
            { speaker: 'Mert', de: 'Schau mal, das Hotel am See sucht Mitarbeiter für die Rezeption.', tr: 'Bak, göl kenarındaki otel resepsiyon için eleman arıyor.' },
            { speaker: 'Gülben', de: 'Klingt gut! Was sind die Voraussetzungen?', tr: 'Kulağa iyi geliyor! Şartlar neler?' },
            { speaker: 'Mert', de: 'Gute Deutschkenntnisse, Englisch und man muss flexibel sein – auch am Wochenende.', tr: 'İyi Almanca bilgisi, İngilizce ve esnek olmak gerekiyor — hafta sonları da.' },
            { speaker: 'Gülben', de: 'Ich habe sowieso vor, im Sommer mehr zu arbeiten. Ist es Vollzeit?', tr: 'Zaten yazın daha çok çalışmayı planlıyorum. Tam zamanlı mı?' },
            { speaker: 'Mert', de: 'Vollzeit oder Teilzeit, steht hier. Versuch doch, gleich morgen anzurufen!', tr: 'Tam ya da yarı zamanlı, burada yazıyor. Hemen yarın aramayı dene!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Eine Stellenanzeige',
          textDe:
            'Das Seehotel Alpenblick sucht ab Mai eine Rezeptionsmitarbeiterin oder einen Rezeptionsmitarbeiter in Vollzeit oder Teilzeit (25 Stunden). Ihre Aufgaben: Gäste begrüßen, Zimmer vergeben und Fragen am Telefon beantworten. Voraussetzungen: gute Deutsch- und Englischkenntnisse, Freude am Kontakt mit Menschen und die Bereitschaft, auch am Wochenende zu arbeiten. Erfahrung im Hotel ist schön, aber keine Bedingung – wir arbeiten Sie ein. Wir bieten einen fairen Lohn nach Kollektivvertrag, ein Zimmer im Personalhaus und ein freundliches Team. Haben Sie Lust, bei uns anzufangen? Dann schicken Sie uns Ihre Unterlagen per E-Mail.',
          textTr:
            'Seehotel Alpenblick, mayıstan itibaren tam ya da yarı zamanlı (25 saat) bir resepsiyon çalışanı arıyor. Görevleriniz: misafirleri karşılamak, oda vermek ve telefondaki soruları yanıtlamak. Şartlar: iyi Almanca ve İngilizce bilgisi, insanlarla iletişimden keyif almak ve hafta sonları da çalışmaya hazır olmak. Otel deneyimi güzel ama şart değil — sizi işe alıştırıyoruz. Toplu sözleşmeye göre adil bir ücret, personel evinde bir oda ve güler yüzlü bir ekip sunuyoruz. Bizde başlamak ister misiniz? O hâlde belgelerinizi e-postayla gönderin.',
          questions: [
            { q: 'Muss man schon im Hotel gearbeitet haben?', a: 'Nein, Erfahrung ist schön, aber keine Bedingung.' },
            { q: 'Was bietet das Hotel außer dem Lohn?', a: 'Ein Zimmer im Personalhaus und ein freundliches Team.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich versuche, eine neue Stelle zu finden.', answer: 'Ich versuche, eine neue Stelle zu finden.', tr: 'Yeni bir iş bulmaya çalışıyorum.' },
            { kind: 'fill', promptMd: '"Yarın işvereni aramayı unutma!" → Vergiss nicht, morgen den Arbeitgeber ___ . (anrufen)', blanks: [{ answer: 'anzurufen' }] },
            { kind: 'fill', promptMd: '"Dakik olmak önemli." → Es ist wichtig, pünktlich ___ sein.', blanks: [{ answer: 'zu' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Wir haben vor, im Sommer mehr zu ___ .', blanks: [{ answer: 'arbeiten' }], audioText: 'Wir haben vor, im Sommer mehr zu arbeiten.', hint: 'Yazın daha çok çalışmayı planlıyoruz.' },
            { kind: 'mc', promptMd: 'Doğru cümle hangisi?', options: ['Ich muss heute arbeiten.', 'Ich muss heute zu arbeiten.', 'Ich muss zu heute arbeiten.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(İlan) Otel deneyimi şart mı?', options: ['Hayır, güzel ama şart değil', 'Evet, en az iki yıl', 'Yalnızca tam zamanlı için'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Yarı zamanlı bir iş bulmak kolay değil."', answer: 'Es ist nicht leicht, eine Stelle in Teilzeit zu finden', alts: ['Es ist nicht einfach, eine Stelle in Teilzeit zu finden', 'Es ist nicht leicht, eine Teilzeitstelle zu finden', 'Es ist nicht leicht, einen Teilzeitjob zu finden', 'Es ist nicht einfach, eine Teilzeitstelle zu finden', 'Es ist nicht einfach, einen Teilzeitjob zu finden'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Arbeitgeber', right: 'işveren' }, { left: 'die Voraussetzung', right: 'ön koşul' }, { left: 'die Teilzeit', right: 'yarı zamanlı çalışma' }, { left: 'der Lohn', right: 'ücret' }, { left: 'flexibel', right: 'esnek' }] },
            { kind: 'order', promptMd: '„Salzburg’da bir otele başvurmayı planlıyorum.“', words: ['Ich', 'habe', 'vor,', 'mich', 'bei', 'einem', 'Hotel', 'in', 'Salzburg', 'zu', 'bewerben.'], answer: 'Ich habe vor, mich bei einem Hotel in Salzburg zu bewerben.' },
            { kind: 'mc', promptMd: '🎧 Dinle: İlan hangi bölüm için?', audioText: 'Das Hotel am See sucht Mitarbeiter für die Rezeption.', options: ['Resepsiyon', 'Mutfak', 'Temizlik'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Voraussetzungen: gute Deutsch- und Englischkenntnisse und die Bereitschaft, auch am Wochenende zu arbeiten.', statement: 'Man arbeitet in diesem Hotel nie am Wochenende.', answer: false, explanation: 'hafta sonu da çalışmaya hazır olmak gerekiyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'İş planlarını 1 dakika anlat: ne yapmayı planlıyorsun, ne yapmaya çalışıyorsun, senin için ne önemli? En az üç zu + mastar kullan.',
          modelPhrases: [
            'Ich habe vor, im Herbst eine neue Stelle zu suchen. = Sonbaharda yeni bir iş aramayı planlıyorum.',
            'Ich versuche, jeden Tag Deutsch zu sprechen. = Her gün Almanca konuşmaya çalışıyorum.',
            'Für mich ist es wichtig, flexibel zu arbeiten. = Benim için esnek çalışmak önemli.',
            'Ich habe Lust, in einem Hotel anzufangen. = Bir otelde başlamak istiyorum (hevesliyim).',
          ],
        },
        {
          type: 'task',
          instruction: 'Hayalindeki işin kısa bir ilanını yaz (5–6 cümle): görevler, şartlar (Voraussetzungen), sunulanlar; en az iki zu + mastar kullan (… die Bereitschaft, … zu …; Es ist wichtig, … zu …).',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'zu nereye gelir?',
              buckets: ['araya girer (ayrılabilen)', 'önde (zu + mastar)'],
              items: [{ text: 'anrufen → anzurufen', bucket: 0 }, { text: 'einkaufen → einzukaufen', bucket: 0 }, { text: 'aufstehen → aufzustehen', bucket: 0 }, { text: 'bewerben → zu bewerben', bucket: 1 }, { text: 'verstehen → zu verstehen', bucket: 1 }, { text: 'finden → zu finden', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Ich habe vergessen, die Unterlagen zu schicke.',
              wrongIndex: 6,
              fix: 'schicken',
              explanation: 'zu + mastar: zu schicken.',
            },
            {
              kind: 'spot',
              sentence: 'Es ist wichtig, pünktlich zu ist.',
              wrongIndex: 5,
              fix: 'sein',
              explanation: 'zu + mastar: zu sein.',
            },
            {
              kind: 'spot',
              sentence: 'Ich habe keine Lust, am Wochenende zu arbeitet.',
              wrongIndex: 7,
              fix: 'arbeiten',
              explanation: 'zu + mastar: zu arbeiten.',
            },
            {
              kind: 'speak',
              text: 'Ich versuche, eine Stelle im Hotel zu finden.',
              tr: 'Otelde bir iş bulmaya çalışıyorum.',
            },
            {
              kind: 'speak',
              text: 'Ich habe vor, mich zu bewerben.',
              tr: 'Başvurmayı planlıyorum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m02-l2',
      order: 2,
      title: 'Başvuru Yazmak: um, ohne, statt … zu',
      canDo: 'Kısa bir başvuru yazısı (Anschreiben) yazabilir, amacı um … zu, eksik kalanı ohne … zu ve alternatifi statt … zu ile anlatabilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Bewerbung',
          items: [
            { de: 'das Anschreiben', tr: 'ön yazı, başvuru mektubu', pron: 'an-şraybın', article: 'das', plural: 'die Anschreiben' },
            { de: 'der Lebenslauf', tr: 'özgeçmiş', pron: 'leebıns-lauf', article: 'der', plural: 'die Lebensläufe' },
            { de: 'die Qualifikation', tr: 'nitelik, yeterlilik', pron: 'kvali-fika-tsyoon', article: 'die', plural: 'die Qualifikationen' },
            { de: 'die Fähigkeit', tr: 'yetenek, beceri', pron: 'feeih-kayt', article: 'die', plural: 'die Fähigkeiten' },
            { de: 'teamfähig', tr: 'ekip çalışmasına yatkın', pron: 'tiim-feeih' },
            { de: 'motiviert', tr: 'istekli, motivasyonlu', pron: 'moti-viirt' },
            { de: 'die Stärke', tr: 'güçlü yön', pron: 'ştêrke', article: 'die', plural: 'die Stärken' },
            { de: 'die Schwäche', tr: 'zayıf yön', pron: 'şvêhe', article: 'die', plural: 'die Schwächen' },
            { de: 'anerkennen', tr: 'tanımak, denkliğini kabul etmek (diploma)', pron: 'an-er-kenın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 um … zu · ohne … zu · statt … zu',
          explanationMd:
            '**um … zu** = amaç ("-mek için"): *Ich lerne Deutsch, **um** in Österreich **zu arbeiten**.* **ohne … zu** = "-meden": *Er ging, **ohne** sich **zu verabschieden**.* **statt … zu** (ya da *anstatt … zu*) = "-mek yerine": ***Statt** nur E-Mails **zu schreiben**, rief sie direkt an.* Üçünde de **özne aynıdır** ve fiil en sonda *zu* ile gelir. Özneler farklıysa **damit** (amaç) kullanılır: *Ich schicke dir den Lebenslauf, **damit** du ihn liest.*',
          tables: [
            {
              headers: ['Bağlaç', 'Anlam', 'Örnek'],
              rows: [
                ['um … zu', '-mek için', 'Ich lerne, um die Prüfung zu bestehen.'],
                ['ohne … zu', '-meden', 'Sie unterschrieb, ohne den Vertrag zu lesen.'],
                ['statt … zu', '-mek yerine', 'Statt zu warten, fragte er nach.'],
                ['damit (farklı özne)', 'sın diye', 'Ich rufe an, damit sie Bescheid weiß.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich mache einen Kurs, um meine Qualifikation zu verbessern.', tr: 'Niteliğimi geliştirmek için bir kurs yapıyorum.' },
            { de: 'Schick die Bewerbung nicht ab, ohne sie noch einmal zu lesen.', tr: 'Başvuruyu bir kez daha okumadan gönderme.' },
            { de: 'Statt lange zu warten, habe ich in der Firma angerufen.', tr: 'Uzun süre beklemek yerine şirketi aradım.' },
          ],
          pitfalls: [
            'um … zu yalnızca özne aynıyken: Ich spare, um ein Auto zu kaufen. Özne farklıysa: damit.',
            'ohne … zu ile olumsuzluk zaten var: ohne zu fragen (ohne nicht zu fragen ✗).',
            'Ayrılabilen fiil yine bölünür: um mich vorzustellen.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Başvuru yazısını birlikte düzeltmek',
          register: 'informell',
          lines: [
            { speaker: 'Resi', de: 'Zeig mal dein Anschreiben. Hast du deine Stärken genannt?', tr: 'Ön yazını göster bakalım. Güçlü yönlerini yazdın mı?' },
            { speaker: 'Kilian', de: 'Ja: Ich bin teamfähig und motiviert. Aber das schreiben doch alle.', tr: 'Evet: ekip çalışmasına yatkın ve istekliyim. Ama bunu herkes yazıyor.' },
            { speaker: 'Resi', de: 'Stimmt. Statt nur Wörter aufzuzählen, schreib ein Beispiel aus deiner Arbeit.', tr: 'Doğru. Sadece kelime saymak yerine işinden bir örnek yaz.' },
            { speaker: 'Kilian', de: 'Gute Idee. Ich habe im Café gearbeitet, um mein Studium zu finanzieren – oft allein am Abend.', tr: 'İyi fikir. Okulumu finanse etmek için kafede çalıştım — çoğu zaman akşamları tek başıma.' },
            { speaker: 'Resi', de: 'Perfekt, das zeigt Verantwortung. Und schick es bitte nicht ab, ohne es noch einmal zu lesen!', tr: 'Mükemmel, bu sorumluluk gösteriyor. Ve lütfen bir kez daha okumadan gönderme!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Ein kurzes Anschreiben',
          textDe:
            'Sehr geehrte Frau Huber, mit großem Interesse habe ich Ihre Anzeige für die Stelle an der Rezeption gelesen. Seit zwei Jahren arbeite ich in einem kleinen Hotel in Linz, wo ich Gäste begrüße und Buchungen bearbeite. Um meine Sprachkenntnisse zu verbessern, besuche ich zurzeit einen Deutschkurs auf B1-Niveau; außerdem spreche ich Türkisch und Englisch. Meine Stärken sind Geduld und Freundlichkeit, auch wenn es an der Rezeption hektisch wird. Mein Diplom aus der Türkei wird gerade anerkannt. Gern stelle ich mich Ihnen persönlich vor. Mit freundlichen Grüßen, Aylin Demir',
          textTr:
            'Sayın Frau Huber, resepsiyon pozisyonu için verdiğiniz ilanı büyük bir ilgiyle okudum. İki yıldır Linz’de küçük bir otelde çalışıyorum; orada misafirleri karşılıyor ve rezervasyonları işliyorum. Dil bilgimi geliştirmek için şu anda B1 seviyesinde bir Almanca kursuna gidiyorum; ayrıca Türkçe ve İngilizce konuşuyorum. Güçlü yönlerim, resepsiyon telaşlı olduğunda bile sabır ve güler yüzdür. Türkiye’deki diplomamın denkliği şu anda tanınma sürecinde. Kendimi sizinle yüz yüze tanıştırmaktan memnuniyet duyarım. Saygılarımla, Aylin Demir',
          questions: [
            { q: 'Warum besucht Aylin einen Deutschkurs?', a: 'Um ihre Sprachkenntnisse zu verbessern.' },
            { q: 'Was sind ihre Stärken?', a: 'Geduld und Freundlichkeit.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich lerne Deutsch, um in Österreich zu arbeiten.', answer: 'Ich lerne Deutsch, um in Österreich zu arbeiten.', tr: 'Avusturya’da çalışmak için Almanca öğreniyorum.' },
            { kind: 'fill', promptMd: '"Sözleşmeyi okumadan imzaladı." → Sie unterschrieb, ___ den Vertrag zu lesen.', blanks: [{ answer: 'ohne' }] },
            { kind: 'fill', promptMd: '"Beklemek yerine şirketi aradım." → ___ zu warten, rief ich die Firma an.', blanks: [{ answer: 'Statt', alts: ['Anstatt'] }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Gern stelle ich mich Ihnen persönlich ___ .', blanks: [{ answer: 'vor' }], audioText: 'Gern stelle ich mich Ihnen persönlich vor.', hint: 'Kendimi sizinle yüz yüze tanıştırmaktan memnuniyet duyarım.' },
            { kind: 'mc', promptMd: '"Ich schicke dir den Lebenslauf, ___ du ihn korrigierst." (özne farklı)', options: ['damit', 'um', 'ohne'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Ön yazı) Aylin şu anda nerede çalışıyor?', options: ['Linz’de küçük bir otelde', 'Salzburg’da bir kafede', 'Viyana’da bir büroda'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Niteliğimi geliştirmek için bir kurs yapıyorum."', answer: 'Ich mache einen Kurs, um meine Qualifikation zu verbessern', alts: ['Ich besuche einen Kurs, um meine Qualifikation zu verbessern', 'Um meine Qualifikation zu verbessern, mache ich einen Kurs', 'Um meine Qualifikation zu verbessern, besuche ich einen Kurs'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Lebenslauf', right: 'özgeçmiş' }, { left: 'das Anschreiben', right: 'ön yazı' }, { left: 'die Stärke', right: 'güçlü yön' }, { left: 'die Schwäche', right: 'zayıf yön' }, { left: 'teamfähig', right: 'ekip çalışmasına yatkın' }] },
            { kind: 'order', promptMd: '„Okulumu finanse etmek için kafede çalıştım.“', words: ['Ich', 'habe', 'im', 'Café', 'gearbeitet,', 'um', 'mein', 'Studium', 'zu', 'finanzieren.'], answer: 'Ich habe im Café gearbeitet, um mein Studium zu finanzieren.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Resi ne öneriyor?', audioText: 'Statt nur Wörter aufzuzählen, schreib ein Beispiel aus deiner Arbeit.', options: ['İşten bir örnek yazmayı', 'Daha çok kelime yazmayı', 'Başvuruyu hemen göndermeyi'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Mein Diplom aus der Türkei wird gerade anerkannt.', statement: 'Aylins Diplom ist schon seit Jahren anerkannt.', answer: false, explanation: 'tanınma süreci şu anda devam ediyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir mülakat sorusuna 1 dakika cevap ver: "Neden Almanca öğreniyorsunuz ve neden bu işi istiyorsunuz?" um … zu, ohne … zu ve statt … zu kullan.',
          modelPhrases: [
            'Ich lerne Deutsch, um mit den Gästen gut zu sprechen. = Misafirlerle iyi konuşmak için Almanca öğreniyorum.',
            'Statt nur zu Hause zu lernen, spreche ich jeden Tag mit Kollegen. = Sadece evde öğrenmek yerine her gün iş arkadaşlarımla konuşuyorum.',
            'Ich möchte diese Stelle, um mehr Verantwortung zu übernehmen. = Daha fazla sorumluluk almak için bu işi istiyorum.',
            'Ich gehe nie nach Hause, ohne meine Aufgaben zu erledigen. = Görevlerimi bitirmeden asla eve gitmem.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da başvuru dosyası ve diploma tanınması',
          bodyMd:
            'Avusturya’da bir başvuru dosyası (*Bewerbungsunterlagen*) genelde **Anschreiben + Lebenslauf + Zeugnisse** (diploma ve iş belgeleri) içerir; özgeçmişe fotoğraf eklemek yaygındır ama zorunlu değildir. Yurt dışında alınan diplomaların tanınması (*Anerkennung*, üniversite diplomalarında *Nostrifizierung*) **mesleğe göre farklıdır**: bazı mesleklerde şarttır, bazılarında değil. Hangi belgelerin gerektiğini ve ücretleri **resmî danışma noktalarından ve resmî sayfalardan kontrol et**.',
        },
        {
          type: 'task',
          instruction: 'Ders 1’deki ilana (ya da kendi hayal ettiğin bir ilana) 8–10 cümlelik bir Anschreiben yaz: hitap, neden yazıyorsun, deneyimin, güçlü yönün (bir örnekle), en az bir um … zu ve bir statt/ohne … zu, kapanış.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Hangi anlam?',
              buckets: ['amaç (um … zu)', '-meden (ohne … zu)', 'yerine (statt … zu)'],
              items: [{ text: '…, um Erfahrung zu sammeln.', bucket: 0 }, { text: '…, um besser Deutsch zu sprechen.', bucket: 0 }, { text: '…, ohne sich zu verabschieden.', bucket: 1 }, { text: '…, ohne zu fragen.', bucket: 1 }, { text: 'Statt nur E-Mails zu schreiben, …', bucket: 2 }, { text: 'Statt zu warten, …', bucket: 2 }],
            },
            {
              kind: 'spot',
              sentence: 'Ich mache ein Praktikum, um Erfahrung zu sammle.',
              wrongIndex: 7,
              fix: 'sammeln',
              explanation: 'zu + mastar: zu sammeln.',
            },
            {
              kind: 'spot',
              sentence: 'Er ging, ohne sich zu verabschiedet.',
              wrongIndex: 5,
              fix: 'verabschieden',
              explanation: 'zu + mastar: zu verabschieden.',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Sadece e-posta yazmak yerine patronu aradı.“',
              sentence: 'Ohne nur E-Mails zu schreiben, rief sie den Chef an.',
              wrongIndex: 0,
              fix: 'Statt',
              alts: ['Anstatt'],
              explanation: '-mek yerine: statt … zu.',
            },
            {
              kind: 'speak',
              text: 'Ich mache ein Praktikum, um Erfahrung zu sammeln.',
              tr: 'Deneyim kazanmak için staj yapıyorum.',
            },
            {
              kind: 'speak',
              text: 'Statt zu warten, rief sie an.',
              tr: 'Beklemek yerine aradı.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m02-l3',
      order: 3,
      title: 'Mülakat ve İlk İş Günleri',
      canDo: 'Bir iş görüşmesinde sorulara cevap verebilir, çalışma koşullarını sorabilir ve modal fiil, lassen ve brauchen nicht zu ile kuralları anlayabilirim.',
      estMinutes: 14,
      blocks: [
        {
          type: 'vocab',
          title: 'Kelimeler: Vorstellungsgespräch',
          items: [
            { de: 'der Vorgesetzte', tr: 'amir, yönetici (bir Vorgesetzter)', pron: 'foor-ge-zetstı', article: 'der', plural: 'die Vorgesetzten' },
            { de: 'die Verantwortung', tr: 'sorumluluk', pron: 'fer-ant-vortung', article: 'die' },
            { de: 'übernehmen', tr: 'üstlenmek, devralmak', pron: 'üübır-neemın' },
            { de: 'die Zusammenarbeit', tr: 'iş birliği, birlikte çalışma', pron: 'tsu-zamın-arbayt', article: 'die' },
            { de: 'die Rückmeldung', tr: 'geri bildirim, dönüş', pron: 'rük-meldung', article: 'die', plural: 'die Rückmeldungen' },
            { de: 'erledigen', tr: 'halletmek, bitirmek (bir iş)', pron: 'er-leedigın' },
            { de: 'die Probezeit', tr: 'deneme süresi', pron: 'proobe-tsayt', article: 'die' },
            { de: 'die Arbeitsbedingungen', tr: 'çalışma koşulları (çoğul)', pron: 'arbayts-bı-dingungın', article: 'die' },
            { de: 'ablehnen', tr: 'reddetmek', pron: 'ap-leenın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 zu’lu ve zu’suz mastar · nicht brauchen zu',
          explanationMd:
            '**zu kullanılmaz:** modal fiillerden (*können, müssen, dürfen, sollen, wollen, möchten*), **werden**, **lassen** ve hareket fiilleri **gehen / kommen / bleiben** ile algı fiilleri **sehen / hören** sonrasında: *Ich **lasse** meinen Lebenslauf **prüfen**. Wir **gehen** mittags **essen**.* **nicht brauchen zu** = *nicht müssen* ("-mene gerek yok") ve **zu** ister: *Sie **brauchen** am Sonntag **nicht zu arbeiten**.* (= *Sie müssen am Sonntag nicht arbeiten.*) Görüşmede kibar soru: *Wäre es möglich, …* + zu + mastar.',
          tables: [
            {
              headers: ['zu yok', 'zu var'],
              rows: [
                ['Ich muss morgen früh anfangen.', 'Ich habe vor, morgen früh anzufangen.'],
                ['Sie lässt ihr Diplom übersetzen.', 'Sie versucht, ihr Diplom übersetzen zu lassen.'],
                ['Du musst nicht kommen.', 'Du brauchst nicht zu kommen.'],
                ['Wir gehen mittags essen.', 'Wir haben keine Zeit, mittags essen zu gehen.'],
              ],
            },
          ],
          examples: [
            { de: 'Sie brauchen keine Uniform mitzubringen, die bekommen Sie bei uns.', tr: 'Üniforma getirmenize gerek yok, onu bizde alırsınız.' },
            { de: 'Wäre es möglich, in der Probezeit nur vormittags zu arbeiten?', tr: 'Deneme süresinde yalnızca öğleden önce çalışmak mümkün olur mu?' },
            { de: 'Ich lasse mir die Arbeitsbedingungen noch einmal erklären.', tr: 'Çalışma koşullarını bana bir kez daha açıklatıyorum.' },
          ],
          pitfalls: [
            'nicht brauchen her zaman zu ile: Du brauchst nicht zu warten (Du brauchst nicht warten — konuşmada duyulur ama yazıda ✗).',
            'lassen + mastar zu almaz: Ich lasse das Auto reparieren.',
            'der Vorgesetzte sıfat gibi çekilir: ein Vorgesetzter, mit dem Vorgesetzten.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Otelde iş görüşmesi',
          register: 'formell',
          lines: [
            { speaker: 'Frau Huber', de: 'Erzählen Sie doch kurz: Warum möchten Sie bei uns arbeiten?', tr: 'Kısaca anlatın: neden bizde çalışmak istiyorsunuz?' },
            { speaker: 'Gülben', de: 'Ich arbeite gern mit Menschen und möchte mehr Verantwortung übernehmen. Ihr Haus hat einen sehr guten Ruf.', tr: 'İnsanlarla çalışmayı seviyorum ve daha fazla sorumluluk almak istiyorum. Otelinizin çok iyi bir ünü var.' },
            { speaker: 'Frau Huber', de: 'Was machen Sie, wenn ein Gast sich beschwert?', tr: 'Bir misafir şikâyet ederse ne yaparsınız?' },
            { speaker: 'Gülben', de: 'Ich höre zuerst ruhig zu, ohne ihn zu unterbrechen. Dann versuche ich, eine Lösung zu finden, oder ich frage meinen Vorgesetzten.', tr: 'Önce sözünü kesmeden sakince dinlerim. Sonra bir çözüm bulmaya çalışırım ya da amirime sorarım.' },
            { speaker: 'Frau Huber', de: 'Sehr gut. Haben Sie noch Fragen an uns?', tr: 'Çok iyi. Bize sormak istediğiniz bir şey var mı?' },
            { speaker: 'Gülben', de: 'Ja: Wie lange dauert die Probezeit, und wann bekomme ich eine Rückmeldung?', tr: 'Evet: deneme süresi ne kadar sürüyor ve ne zaman bir dönüş alırım?' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Mein erster Arbeitstag',
          textDe:
            'Am ersten Tag war ich sehr nervös. Mein Vorgesetzter, Herr Pichler, zeigte mir zuerst das ganze Hotel. „Sie brauchen sich nicht alles sofort zu merken“, sagte er, „fragen Sie einfach.“ Am Vormittag durfte ich neben einer Kollegin an der Rezeption sitzen und zusehen. Am Nachmittag sollte ich selbst Gäste begrüßen. Einmal wusste ich die Antwort nicht – statt etwas Falsches zu sagen, habe ich nachgefragt. Am Abend gab mir Herr Pichler eine Rückmeldung: Die Zusammenarbeit mit dem Team hat gut funktioniert. Ich ging müde, aber glücklich nach Hause.',
          textTr:
            'İlk gün çok gergindim. Amirim Herr Pichler önce bana bütün oteli gösterdi. "Her şeyi hemen aklınızda tutmanıza gerek yok," dedi, "sadece sorun." Öğleden önce resepsiyonda bir iş arkadaşımın yanında oturup izleyebildim. Öğleden sonra misafirleri kendim karşılamam gerekiyordu. Bir keresinde cevabı bilmiyordum — yanlış bir şey söylemek yerine sordum. Akşam Herr Pichler bana geri bildirim verdi: ekiple iş birliği iyi işledi. Eve yorgun ama mutlu gittim.',
          questions: [
            { q: 'Was hat die Person gemacht, als sie die Antwort nicht wusste?', a: 'Sie hat nachgefragt, statt etwas Falsches zu sagen.' },
            { q: 'Welche Rückmeldung gab Herr Pichler am Abend?', a: 'Die Zusammenarbeit mit dem Team hat gut funktioniert.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Sie brauchen am Sonntag nicht zu arbeiten.', answer: 'Sie brauchen am Sonntag nicht zu arbeiten.', tr: 'Pazar günü çalışmanıza gerek yok.' },
            { kind: 'fill', promptMd: '"Özgeçmişimi kontrol ettiriyorum." → Ich ___ meinen Lebenslauf prüfen.', blanks: [{ answer: 'lasse' }] },
            { kind: 'fill', promptMd: '"Beklemene gerek yok." → Du brauchst nicht ___ warten.', blanks: [{ answer: 'zu' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Ich möchte mehr Verantwortung ___ .', blanks: [{ answer: 'übernehmen' }], audioText: 'Ich möchte mehr Verantwortung übernehmen.', hint: 'Daha fazla sorumluluk almak istiyorum.' },
            { kind: 'mc', promptMd: 'Hangi cümlede zu YANLIŞ?', options: ['Wir gehen mittags zu essen.', 'Ich habe keine Zeit, mittags zu essen.', 'Es ist schön, mittags draußen zu essen.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(İlk iş günü) Kişi cevabı bilmeyince ne yaptı?', options: ['Sordu', 'Tahmin etti', 'Misafiri başka bir otele gönderdi'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Deneme süresi ne kadar sürüyor?"', answer: 'Wie lange dauert die Probezeit', alts: ['Wie lang dauert die Probezeit'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Vorgesetzte', right: 'amir' }, { left: 'die Rückmeldung', right: 'geri bildirim' }, { left: 'erledigen', right: 'halletmek' }, { left: 'ablehnen', right: 'reddetmek' }, { left: 'die Probezeit', right: 'deneme süresi' }] },
            { kind: 'order', promptMd: '„Önce sözünü kesmeden sakince dinlerim.“', words: ['Ich', 'höre', 'zuerst', 'ruhig', 'zu,', 'ohne', 'ihn', 'zu', 'unterbrechen.'], answer: 'Ich höre zuerst ruhig zu, ohne ihn zu unterbrechen.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Gülben görüşmenin sonunda ne soruyor?', audioText: 'Wie lange dauert die Probezeit, und wann bekomme ich eine Rückmeldung?', options: ['Deneme süresini ve dönüş zamanını', 'Maaşı ve tatil günlerini', 'Üniformayı ve otoparkı'], correctIndex: 0 },
            { kind: 'tf', textDe: '„Sie brauchen sich nicht alles sofort zu merken“, sagte er, „fragen Sie einfach.“', statement: 'Der Chef sagt, man muss sich am ersten Tag alles merken.', answer: false, explanation: 'her şeyi hemen hatırlamaya gerek yok → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bir iş görüşmesini canlandır (1–2 dakika): kendini kısaca tanıt, bir güçlü yönünü örnekle anlat, zor bir durumda ne yaptığını söyle ve sonunda çalışma koşulları hakkında iki soru sor.',
          modelPhrases: [
            'Eine meiner Stärken ist Geduld – auch wenn es hektisch wird. = Güçlü yönlerimden biri sabır — ortalık telaşlı olsa bile.',
            'Ich versuche immer, zuerst eine Lösung zu finden. = Her zaman önce bir çözüm bulmaya çalışırım.',
            'Wäre es möglich, am Anfang nur vormittags zu arbeiten? = Başta yalnızca öğleden önce çalışmak mümkün olur mu?',
            'Bis wann kann ich mit einer Rückmeldung rechnen? = Ne zamana kadar bir dönüş bekleyebilirim?',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Deneme süresi ve toplu sözleşme (Kollektivvertrag)',
          bodyMd:
            'Avusturya’da birçok sektörde ücret ve çalışma koşulları **Kollektivvertrag** (toplu iş sözleşmesi) ile belirlenir; ilanlarda çoğu zaman "Lohn nach Kollektivvertrag" yazar. **Probezeit** Avusturya’da genelde kısadır (çoğunlukla bir ay), Almanya’da daha uzun olabilir. Ayrıntılar sözleşmeye ve sektöre göre değişir — **kendi iş sözleşmeni ve resmî sayfaları kontrol et**.',
        },
        {
          type: 'task',
          instruction: 'İlk iş gününü (gerçek ya da hayalî) 8–10 cümleyle anlat: kim sana ne gösterdi, ne yapman gerekiyordu, neye gerek yoktu (brauchen nicht zu), zorlandığın bir an ve aldığın geri bildirim.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Bu fiilden sonra zu gelir mi?',
              buckets: ['zu + mastar', 'zu yok'],
              items: [{ text: 'versuchen', bucket: 0 }, { text: 'vorhaben', bucket: 0 }, { text: 'vergessen', bucket: 0 }, { text: 'anfangen', bucket: 0 }, { text: 'können', bucket: 1 }, { text: 'müssen', bucket: 1 }, { text: 'lassen', bucket: 1 }, { text: 'gehen', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Du brauchst morgen nicht früh zu kommst.',
              wrongIndex: 6,
              fix: 'kommen',
              explanation: 'nicht brauchen + zu + mastar: zu kommen.',
            },
            {
              kind: 'spot',
              sentence: 'Ich lasse meinen Lebenslauf prüft.',
              wrongIndex: 4,
              fix: 'prüfen',
              explanation: 'lassen + mastar (zu yok): prüfen.',
            },
            {
              kind: 'spot',
              sentence: 'Ich höre meine Kollegin am Telefon lacht.',
              wrongIndex: 6,
              fix: 'lachen',
              explanation: 'hören + mastar (zu yok): lachen.',
            },
            {
              kind: 'speak',
              text: 'Du brauchst morgen nicht früh zu kommen.',
              tr: 'Yarın erken gelmene gerek yok.',
            },
            {
              kind: 'speak',
              text: 'Ich lasse meinen Lebenslauf prüfen.',
              tr: 'Özgeçmişimi kontrol ettiriyorum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'b1-m02-test',
    title: 'Modül 2 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"Ich versuche, morgen früher ___ ." (kommen)', options: ['zu kommen', 'kommen', 'zu kommt'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"İşvereni aramayı unuttum." → Ich habe vergessen, den Arbeitgeber ___ .', blanks: [{ answer: 'anzurufen' }] },
      { kind: 'mc', promptMd: 'Doğru cümle hangisi?', options: ['Ich muss heute länger arbeiten.', 'Ich muss heute länger zu arbeiten.', 'Ich muss zu heute länger arbeiten.'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Ich lerne Deutsch, ___ in Wien zu studieren." (amaç, aynı özne)', options: ['um', 'damit', 'ohne'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Okumadan imzaladı." → Er unterschrieb, ___ zu lesen.', blanks: [{ answer: 'ohne' }] },
      { kind: 'mc', promptMd: '"___ zu warten, schrieb sie direkt eine E-Mail." (-mek yerine)', options: ['Statt', 'Um', 'Damit'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Ich gebe dir meinen Lebenslauf, ___ du ihn liest." (özne farklı)', options: ['damit', 'um', 'statt'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Pazar günü gelmenize gerek yok." → Sie brauchen am Sonntag nicht ___ kommen.', blanks: [{ answer: 'zu' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Daha fazla sorumluluk almak istiyorum."', answer: 'Ich möchte mehr Verantwortung übernehmen', alts: ['Ich will mehr Verantwortung übernehmen'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Lebenslauf', right: 'özgeçmiş' }, { left: 'die Voraussetzung', right: 'ön koşul' }, { left: 'die Probezeit', right: 'deneme süresi' }, { left: 'der Vorgesetzte', right: 'amir' }] },
      { kind: 'order', promptMd: '„Niteliğimi geliştirmek için bir kurs yapıyorum.“', words: ['Ich', 'mache', 'einen', 'Kurs,', 'um', 'meine', 'Qualifikation', 'zu', 'verbessern.'], answer: 'Ich mache einen Kurs, um meine Qualifikation zu verbessern.' },
      { kind: 'mc', promptMd: '🎧 Dinle: İş ne kadar süreli?', audioText: 'Wir suchen ab Mai eine Mitarbeiterin in Teilzeit, fünfundzwanzig Stunden pro Woche.', options: ['Yarı zamanlı, haftada 25 saat', 'Tam zamanlı, haftada 40 saat', 'Yalnızca hafta sonları'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Aday şikâyet eden misafire ne yapıyor?', audioText: 'Ich höre zuerst ruhig zu, ohne den Gast zu unterbrechen, und dann suche ich eine Lösung.', options: ['Sözünü kesmeden dinleyip çözüm arıyor', 'Hemen amirini çağırıyor', 'Misafire indirim veriyor'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Erfahrung im Hotel ist schön, aber keine Bedingung – wir arbeiten Sie ein.', statement: 'Man kann sich auch ohne Hotelerfahrung bewerben.', answer: true, explanation: 'deneyim şart değil → richtig.' },
    ],
  },
};
