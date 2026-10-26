import type { Module } from '@/types/content';

// A2 · Modül 13 — genel tekrar ve sınav provası. Sınav bölümlerinin yapısı (Lesen/Hören/Schreiben/Sprechen, süre, kelime sayısı)
// Goethe-Zertifikat A2 Modellsatz'tan yalnız biçim olarak alındı; tüm sorular, metinler ve diyaloglar özgündür.
export const a2m13: Module = {
  id: 'a2-m13',
  order: 13,
  title: 'Genel Tekrar ve A2 Sınav Provası',
  titleDe: 'Wiederholung & Prüfungstraining',
  goal: 'A2’nin temel dil bilgisini tekrar edip sınavın dört bölümünü (Lesen, Hören, Schreiben, Sprechen) tanıyabilir, her bölüm için strateji kullanabilirim.',
  icon: 'Award',
  lessons: [
    {
      id: 'a2-m13-l1',
      order: 1,
      title: 'Tekrar 1 + Lesen: Geçmiş, Dativ, Sıfatlar',
      canDo: 'Perfekt, Dativ ve sıfat eklerini tekrar edip bir okuma görevinde anahtar kelimeleri bularak doğru cevabı seçebilirim.',
      estMinutes: 12,
      blocks: [
        {
          type: 'vocab',
          title: 'Sınav kelimeleri 1',
          items: [
            { de: 'der Prüfungsteil', tr: 'sınav bölümü', pron: 'prüüfungs-tayl', article: 'der', plural: 'die Prüfungsteile' },
            { de: 'der Lesetext', tr: 'okuma metni', pron: 'leeze-tekst', article: 'der', plural: 'die Lesetexte' },
            { de: 'die Überschrift', tr: 'başlık', pron: 'über-şrift', article: 'die', plural: 'die Überschriften' },
            { de: 'markieren', tr: 'işaretlemek', pron: 'markiirın' },
            { de: 'zuordnen', tr: 'eşleştirmek', pron: 'tsuu-ordnın' },
            { de: 'ergänzen', tr: 'tamamlamak (boşluğu)', pron: 'er-gentsın' },
            { de: 'die Lücke', tr: 'boşluk', pron: 'lüke', article: 'die', plural: 'die Lücken' },
            { de: 'die Reihenfolge', tr: 'sıra, sıralama', pron: 'rayın-folge', article: 'die' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Tekrar: Perfekt, Dativ, sıfat ekleri',
          explanationMd:
            '**Perfekt** (Modül 1, 8): hareket → **sein**, diğerleri → **haben**; ayrılabilen fiilde **-ge-** ortada (*angekommen*), *-ieren / be- / ver-* fiillerinde ge- yok. **Dativ** (Modül 2): kime? → *dem / der / dem / den …n*; *mit, bei, nach, seit, von, zu, aus* hep Dativ. **Wo? / Wohin?** (Modül 3): yer → Dativ (*im Zimmer*), yön → Akkusativ (*ins Zimmer*). **Sıfat ekleri** (Modül 4): *der neue Job / ein neuer Job / mit dem neuen Job*.',
          tables: [
            {
              headers: ['Konu', 'Örnek'],
              rows: [
                ['Perfekt sein', 'Wir sind um acht Uhr angekommen.'],
                ['Perfekt haben (ge- yok)', 'Ich habe ein Zimmer reserviert.'],
                ['Dativ', 'Ich helfe meiner Nachbarin mit dem Einkauf.'],
                ['Wo? / Wohin?', 'Das Buch liegt auf dem Tisch. Ich lege es auf den Tisch.'],
                ['Sıfat', 'Sie hat eine schöne Wohnung mit einem großen Balkon.'],
              ],
            },
          ],
          examples: [
            { de: 'Seit einem Jahr wohne ich in einer kleinen Wohnung.', tr: 'Bir yıldır küçük bir dairede oturuyorum.' },
            { de: 'Lesen Sie zuerst die Aufgabe, dann den Text.', tr: 'Önce görevi, sonra metni okuyun.' },
          ],
          pitfalls: [
            'seit + Dativ: seit einem Jahr (seit ein Jahr ✗).',
            'Perfekt: Ich bin geblieben (bleiben de sein alır).',
            'Okumada: soruda geçen kelime metinde aynen geçmeyebilir — eş anlamlısını ara.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Sınavdan önce kurs arkadaşlarıyla',
          register: 'informell',
          lines: [
            { speaker: 'Sofia', de: 'Wie lange dauert der Teil Lesen?', tr: 'Okuma bölümü ne kadar sürüyor?' },
            { speaker: 'Gülben', de: 'Dreißig Minuten für vier Teile. Ich lese immer zuerst die Aufgaben und markiere wichtige Wörter.', tr: 'Dört bölüm için otuz dakika. Ben hep önce görevleri okuyup önemli kelimeleri işaretliyorum.' },
            { speaker: 'Sofia', de: 'Und wenn ich ein Wort nicht verstehe?', tr: 'Ya bir kelimeyi anlamazsam?' },
            { speaker: 'Gülben', de: 'Dann liest du einfach weiter. Oft hilft der Satz danach. Und kreuz am Ende bei jeder Aufgabe etwas an!', tr: 'O zaman okumaya devam et. Çoğu zaman sonraki cümle yardımcı olur. Bir de sonunda her soruda bir şey işaretle!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni (sınav tarzı): Eine E-Mail',
          textDe:
            'Liebe Rosl, danke für deine Nachricht! Leider kann ich am Freitag nicht zu deinem Fest kommen, weil meine Schwester aus Linz zu Besuch ist. Wir haben sie seit einem halben Jahr nicht gesehen. Aber am Sonntag habe ich Zeit. Wollen wir zusammen frühstücken? Ich kenne ein neues Café am Fluss mit einer großen Terrasse. Schreib mir bitte bis Samstag. Liebe Grüße, Liesl',
          textTr:
            'Sevgili Rosl, mesajın için teşekkürler! Maalesef cuma günü partine gelemiyorum, çünkü kız kardeşim Linz’den ziyarete geliyor. Onu altı aydır görmedik. Ama pazar günü vaktim var. Birlikte kahvaltı yapalım mı? Nehir kenarında büyük terası olan yeni bir kafe biliyorum. Lütfen cumartesiye kadar yaz. Sevgiler, Liesl',
          questions: [
            { q: 'Warum kommt Liesl nicht zum Fest?', a: 'Weil ihre Schwester zu Besuch ist.' },
            { q: 'Was schlägt Liesl vor?', a: 'Am Sonntag zusammen frühstücken.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Wir sind um acht Uhr angekommen.', answer: 'Wir sind um acht Uhr angekommen.', tr: 'Saat sekizde vardık.' },
            { kind: 'fill', promptMd: '"Bir yıldır burada oturuyorum." → Seit ___ Jahr wohne ich hier.', blanks: [{ answer: 'einem' }] },
            { kind: 'fill', promptMd: '"Büyük balkonlu bir daire" → eine Wohnung mit einem ___ Balkon', blanks: [{ answer: 'großen' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Ich ___ ein Zimmer reserviert.', blanks: [{ answer: 'habe' }], audioText: 'Ich habe ein Zimmer reserviert.', hint: 'Bir oda ayırttım.' },
            { kind: 'mc', promptMd: '(E-posta) Liesl cuma neden gelemiyor?', options: ['Kız kardeşi ziyarete geliyor.', 'Çalışması gerekiyor.', 'Hasta.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Ich lege das Buch auf ___ Tisch." (Wohin?)', options: ['den', 'dem', 'der'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Komşuma alışverişte yardım ediyorum."', answer: 'Ich helfe meiner Nachbarin beim Einkaufen', alts: ['Ich helfe meinem Nachbarn beim Einkaufen', 'Ich helfe meiner Nachbarin mit dem Einkauf'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Überschrift', right: 'başlık' }, { left: 'markieren', right: 'işaretlemek' }, { left: 'zuordnen', right: 'eşleştirmek' }, { left: 'die Lücke', right: 'boşluk' }, { left: 'die Reihenfolge', right: 'sıra' }] },
            { kind: 'order', promptMd: '„Önce görevi, sonra metni okuyun.“', words: ['Lesen', 'Sie', 'zuerst', 'die', 'Aufgabe,', 'dann', 'den', 'Text.'], answer: 'Lesen Sie zuerst die Aufgabe, dann den Text.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kafe nerede?', audioText: 'Ich kenne ein neues Café am Fluss mit einer großen Terrasse.', options: ['Nehir kenarında', 'İstasyonda', 'Dağda'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Aber am Sonntag habe ich Zeit. Wollen wir zusammen frühstücken? Schreib mir bitte bis Samstag.', statement: 'Rosl soll bis Sonntag antworten.', answer: false, explanation: 'cumartesiye kadar → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Sınav Sprechen Teil 1 tarzı: bir partnere kendin hakkında 4 soru sor ve cevapla (ad, nereden, iş/okul, hobi).',
          modelPhrases: [
            'Wie heißt du und woher kommst du? = Adın ne, nerelisin?',
            'Was machst du beruflich? = Ne iş yapıyorsun?',
            'Seit wann lernst du Deutsch? = Ne zamandan beri Almanca öğreniyorsun?',
            'Was machst du gern in deiner Freizeit? = Boş zamanında ne yapmayı seversin?',
          ],
        },
        {
          type: 'task',
          instruction: 'Liesl’in e-postasına 4–5 cümleyle cevap yaz: pazar kahvaltısını kabul et, saat ve buluşma yeri öner.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Edat hangi hâli ister?',
              buckets: ['+ Dativ', '+ Akkusativ'],
              items: [{ text: 'mit', bucket: 0 }, { text: 'bei', bucket: 0 }, { text: 'seit', bucket: 0 }, { text: 'zu', bucket: 0 }, { text: 'für', bucket: 1 }, { text: 'ohne', bucket: 1 }, { text: 'durch', bucket: 1 }, { text: 'gegen', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Ich fahre mit meinem neue Fahrrad.',
              wrongIndex: 4,
              fix: 'neuen',
              explanation: 'Dativ’de sıfat -en: mit meinem neuen Fahrrad.',
            },
            {
              kind: 'spot',
              sentence: 'Ich wohne seit drei Jahre in Wien.',
              wrongIndex: 4,
              fix: 'Jahren',
              explanation: 'seit + Dativ çoğul: seit drei Jahren.',
            },
            {
              kind: 'spot',
              sentence: 'Wir sind ein schönes Hotel gebucht.',
              wrongIndex: 1,
              fix: 'haben',
              explanation: 'buchen → haben gebucht.',
            },
            {
              kind: 'speak',
              text: 'Ich wohne seit zwei Jahren in Österreich.',
              tr: 'İki yıldır Avusturya’da yaşıyorum.',
            },
            {
              kind: 'speak',
              text: 'Mit wem bist du gefahren?',
              tr: 'Kiminle gittin?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m13-l2',
      order: 2,
      title: 'Tekrar 2 + Hören: Yan Cümleler ve Bağlaçlar',
      canDo: 'weil / dass / wenn / als / ob ve deshalb / trotzdem’i tekrar edip bir anons ya da telesekreter mesajında önemli bilgiyi (saat, yer, sayı) not alabilirim.',
      estMinutes: 12,
      blocks: [
        {
          type: 'vocab',
          title: 'Sınav kelimeleri 2',
          items: [
            { de: 'der Hörtext', tr: 'dinleme metni', pron: 'höör-tekst', article: 'der', plural: 'die Hörtexte' },
            { de: 'der Anrufbeantworter', tr: 'telesekreter', pron: 'anruuf-be-antvortır', article: 'der', plural: 'die Anrufbeantworter' },
            { de: 'das Interview', tr: 'röportaj', pron: 'intırvyuu', article: 'das', plural: 'die Interviews' },
            { de: 'notieren', tr: 'not almak', pron: 'notiirın' },
            { de: 'die Notiz', tr: 'not', pron: 'notiits', article: 'die', plural: 'die Notizen' },
            { de: 'die Mitteilung', tr: 'bildirim, duyuru', pron: 'mit-taylung', article: 'die', plural: 'die Mitteilungen' },
            { de: 'die Uhrzeit', tr: 'saat (zaman)', pron: 'uur-tsayt', article: 'die', plural: 'die Uhrzeiten' },
            { de: 'der Treffpunkt', tr: 'buluşma yeri', pron: 'tref-punkt', article: 'der', plural: 'die Treffpunkte' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Tekrar: fiil nereye gider?',
          explanationMd:
            'A2’nin en önemli kuralı: bağlaçtan sonra fiilin yeri. **Yan cümle** (*weil, dass, wenn, als, ob*, dolaylı soru *wo/wann…*, Relativsatz *der/die/das*) → **fiil sonda**. **Zarf bağlaçları** (*deshalb, trotzdem, dann, danach, sonst*) → **fiil hemen arkadan**. **und, aber, oder, denn, sondern** → sıra değişmez. Yan cümle başa gelirse ana cümle **fiille** başlar: *Wenn es regnet, **bleibe** ich zu Hause.*',
          tables: [
            {
              headers: ['Bağlaç', 'Örnek'],
              rows: [
                ['weil (sonda)', 'Ich lerne viel, weil ich die Prüfung bestehen will.'],
                ['als (sonda)', 'Als ich nach Österreich kam, konnte ich kein Deutsch.'],
                ['ob (sonda)', 'Ich weiß nicht, ob der Kurs morgen stattfindet.'],
                ['deshalb (hemen arkadan)', 'Ich bin müde, deshalb gehe ich früh schlafen.'],
                ['aber (sıra aynı)', 'Die Prüfung ist schwer, aber ich bin gut vorbereitet.'],
              ],
            },
          ],
          examples: [
            { de: 'Hören Sie genau: Wann und wo ist der Treffpunkt?', tr: 'Dikkatle dinleyin: Buluşma yeri ne zaman ve nerede?' },
            { de: 'Notieren Sie beim Hören nur Zahlen und Namen.', tr: 'Dinlerken sadece sayıları ve isimleri not alın.' },
          ],
          pitfalls: [
            'weil ich will … ✗ → weil ich … will ✓',
            'Dinlemede ilk duyduğun saat çoğu zaman tuzaktır: "…nicht um acht, sondern um halb neun".',
            'denn = weil anlamında ama fiil 2. sırada.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Telesekreter mesajı',
          register: 'informell',
          lines: [
            { speaker: 'Jonas', de: 'Hallo Mert, hier spricht Jonas. Wegen morgen: Wir treffen uns nicht um acht, sondern um halb neun, weil der Bus später fährt.', tr: 'Merhaba Mert, ben Jonas. Yarınla ilgili: Sekizde değil, sekiz buçukta buluşuyoruz, çünkü otobüs daha geç kalkıyor.' },
            { speaker: 'Jonas', de: 'Treffpunkt ist wie immer vor dem Bahnhof, beim Kiosk. Wenn es regnet, warten wir in der Halle.', tr: 'Buluşma yeri her zamanki gibi istasyonun önünde, büfenin yanında. Yağmur yağarsa salonda bekleriz.' },
            { speaker: 'Jonas', de: 'Kannst du mir bitte noch sagen, ob deine Schwester auch mitkommt? Ruf mich einfach zurück. Bis morgen!', tr: 'Bir de kız kardeşinin de gelip gelmeyeceğini söyleyebilir misin? Beni geri ara yeter. Yarın görüşürüz!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Tipps für den Prüfungsteil Hören',
          textDe:
            'Der Teil Hören dauert etwa 30 Minuten und hat vier Teile: kurze Ansagen und Nachrichten, ein Gespräch, mehrere kurze Gespräche und ein Interview. Lesen Sie vor jedem Text die Aufgaben. Achten Sie auf Zahlen, Uhrzeiten und Wörter wie „nicht“ und „sondern“. Wenn Sie eine Antwort nicht wissen, raten Sie und gehen Sie weiter. Am Ende übertragen Sie Ihre Lösungen auf den Antwortbogen.',
          textTr:
            'Dinleme bölümü yaklaşık 30 dakika sürer ve dört bölümden oluşur: kısa anonslar ve mesajlar, bir konuşma, birkaç kısa konuşma ve bir röportaj. Her metinden önce görevleri okuyun. Sayılara, saatlere ve "nicht", "sondern" gibi kelimelere dikkat edin. Bir cevabı bilmiyorsanız tahmin edin ve devam edin. En sonunda cevaplarınızı cevap kâğıdına aktarın.',
          questions: [
            { q: 'Wie viele Teile hat der Prüfungsteil Hören?', a: 'Vier.' },
            { q: 'Was soll man machen, wenn man eine Antwort nicht weiß?', a: 'Raten und weitergehen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Wir treffen uns nicht um acht, sondern um halb neun.', answer: 'Wir treffen uns nicht um acht, sondern um halb neun.', tr: 'Sekizde değil, sekiz buçukta buluşuyoruz.' },
            { kind: 'fill', promptMd: '"Sınavı geçmek istediğim için çok çalışıyorum." → …, weil ich die Prüfung bestehen ___ .', blanks: [{ answer: 'will', alts: ['möchte'] }] },
            { kind: 'fill', promptMd: '"Yorgunum, bu yüzden erken yatıyorum." → Ich bin müde, deshalb ___ ich früh schlafen.', blanks: [{ answer: 'gehe' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Der Treffpunkt ist vor dem ___ .', blanks: [{ answer: 'Bahnhof' }], audioText: 'Der Treffpunkt ist vor dem Bahnhof.', hint: 'Buluşma yeri istasyonun önü.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Saat kaçta buluşuyorlar?', audioText: 'Wir treffen uns nicht um acht, sondern um halb neun, weil der Bus später fährt.', options: ['8:30', '8:00', '9:30'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"___ ich nach Österreich kam, konnte ich kein Deutsch."', options: ['Als', 'Wenn', 'Ob'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Kursun yarın yapılıp yapılmayacağını bilmiyorum."', answer: 'Ich weiß nicht, ob der Kurs morgen stattfindet' },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Anrufbeantworter', right: 'telesekreter' }, { left: 'notieren', right: 'not almak' }, { left: 'der Treffpunkt', right: 'buluşma yeri' }, { left: 'die Mitteilung', right: 'duyuru' }, { left: 'das Interview', right: 'röportaj' }] },
            { kind: 'order', promptMd: '„Yağmur yağarsa salonda bekleriz.“', words: ['Wenn', 'es', 'regnet,', 'warten', 'wir', 'in', 'der', 'Halle.'], answer: 'Wenn es regnet, warten wir in der Halle.' },
            { kind: 'mc', promptMd: '🎧 Dinle (anons): Hangi peronda?', audioText: 'Achtung, Gleisänderung: Der Zug nach Linz fährt heute von Gleis sieben, nicht von Gleis drei.', options: ['7. peron', '3. peron', '17. peron'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Wenn Sie eine Antwort nicht wissen, raten Sie und gehen Sie weiter.', statement: 'Man soll leere Antworten lassen.', answer: false, explanation: 'tahmin edin → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Sınav Sprechen Teil 2 tarzı: kendi hayatından bir konuyu (ör. "Wohnen" ya da "Freizeit") 1 dakika anlat; weil, wenn, als ve deshalb kullan.',
          modelPhrases: [
            'Ich wohne seit zwei Jahren in Salzburg. = İki yıldır Salzburg’da oturuyorum.',
            'Als ich hierher kam, war alles neu für mich. = Buraya geldiğimde her şey benim için yeniydi.',
            'Meine Wohnung ist klein, aber sie ist sehr hell. = Dairem küçük ama çok aydınlık.',
            'Ich arbeite viel, deshalb bin ich abends oft zu Hause. = Çok çalışıyorum, bu yüzden akşamları sık sık evdeyim.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir arkadaşının telesekreterine bırakacağın mesajı yaz: neden arıyorsun, saat ve yer değişikliği, bir "ob" sorusu.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Bağlaçtan sonra fiil nerede?',
              buckets: ['özne + fiil', 'fiil hemen', 'fiil sonda'],
              items: [{ text: 'oder', bucket: 0 }, { text: 'sondern', bucket: 0 }, { text: 'und', bucket: 0 }, { text: 'dann', bucket: 1 }, { text: 'danach', bucket: 1 }, { text: 'deshalb', bucket: 1 }, { text: 'als', bucket: 2 }, { text: 'ob', bucket: 2 }, { text: 'weil', bucket: 2 }],
            },
            {
              kind: 'spot',
              sentence: 'Ich weiß nicht, ob der Zug pünktlich kommen.',
              wrongIndex: 7,
              fix: 'kommt',
              explanation: 'der Zug → kommt (sonda).',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Tren gecikti, bu yüzden geç kaldım.“',
              sentence: 'Der Zug hatte Verspätung, trotzdem bin ich zu spät gekommen.',
              wrongIndex: 4,
              fix: 'deshalb',
              explanation: 'Beklenen sonuç: deshalb.',
            },
            {
              kind: 'spot',
              sentence: 'Wenn ich gestern in Wien ankam, hat es geregnet.',
              wrongIndex: 0,
              fix: 'Als',
              explanation: 'Geçmişte bir kez: als.',
            },
            {
              kind: 'speak',
              text: 'Ich weiß nicht, ob der Zug pünktlich kommt.',
              tr: 'Trenin zamanında gelip gelmeyeceğini bilmiyorum.',
            },
            {
              kind: 'speak',
              text: 'Der Zug hat Verspätung, deshalb nehme ich den Bus.',
              tr: 'Tren gecikmeli, bu yüzden otobüse biniyorum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m13-l3',
      order: 3,
      title: 'Tekrar 3 + Schreiben & Sprechen: Kibarlık, Karşılaştırma, Plan Yapmak',
      canDo: 'Kısa bir kişisel mesaj (20–30 kelime) ve yarı resmi bir e-posta (30–40 kelime) yazabilir, bir partnerle ortak bir plan yapabilirim.',
      estMinutes: 13,
      blocks: [
        {
          type: 'vocab',
          title: 'Sınav kelimeleri 3',
          items: [
            { de: 'die Kurznachricht', tr: 'kısa mesaj (SMS)', pron: 'kurts-naah-riht', article: 'die', plural: 'die Kurznachrichten' },
            { de: 'die Bitte', tr: 'rica', pron: 'bite', article: 'die', plural: 'die Bitten' },
            { de: 'die Zusage', tr: 'olumlu cevap, katılım onayı', pron: 'tsuu-zaage', article: 'die', plural: 'die Zusagen' },
            { de: 'die Absage', tr: 'olumsuz cevap, iptal', pron: 'ap-zaage', article: 'die', plural: 'die Absagen' },
            { de: 'der Vorschlag', tr: 'öneri', pron: 'foor-şlaak', article: 'der', plural: 'die Vorschläge' },
            { de: 'vorschlagen', tr: 'önermek', pron: 'foor-şlaagın' },
            { de: 'einverstanden', tr: 'kabul, anlaştık', pron: 'ayn-fer-ştandın' },
            { de: 'sich einigen', tr: 'anlaşmak, uzlaşmak', pron: 'zih aynigın' },
            { de: 'begründen', tr: 'gerekçelendirmek', pron: 'be-gründın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Tekrar: kibar rica, karşılaştırma, öneri',
          explanationMd:
            '**Konjunktiv II** (Modül 10, 12): *Könnten Sie …? / Würden Sie …? / Ich hätte gern … / Es wäre schön, wenn …* **Karşılaştırma** (Modül 9): *besser als, so gut wie, am liebsten*. **Öneri ve plan** (Sprechen Teil 3): *Wollen wir …? / Wie wäre es mit …? / Ich schlage vor, dass … / Das passt mir gut. / Da kann ich leider nicht.* Yazmada her görev maddesine **en az bir cümle** yaz ve hitap + selamlamayı unutma.',
          tables: [
            {
              headers: ['Durum', 'Kalıp'],
              rows: [
                ['Öneri', 'Wollen wir am Samstag ins Kino gehen?'],
                ['Karşı öneri', 'Samstag passt mir nicht. Wie wäre es mit Sonntag?'],
                ['Kabul', 'Gute Idee, einverstanden!'],
                ['Resmi rica', 'Könnten Sie mir bitte mitteilen, ob der Kurs stattfindet?'],
                ['Selamlama', 'Liebe/Lieber … / Sehr geehrte Damen und Herren … Viele Grüße / Mit freundlichen Grüßen'],
              ],
            },
          ],
          examples: [
            { de: 'Ich schlage vor, dass wir uns um drei vor dem Kino treffen.', tr: 'Saat üçte sinemanın önünde buluşmamızı öneriyorum.' },
            { de: 'Der Sonntag wäre besser als der Samstag, weil ich da frei habe.', tr: 'Pazar cumartesiden daha iyi olur, çünkü o gün boşum.' },
          ],
          pitfalls: [
            'Kişisel mesaj (du) → Liebe/Lieber + Viele Grüße; yarı resmi (Sie) → Sehr geehrte … + Mit freundlichen Grüßen.',
            'Kelime sayısına dikkat: Teil 1 ≈ 20–30, Teil 2 ≈ 30–40 kelime.',
            'Sprechen Teil 3’te hemen kabul etme; bir karşı öneri yap, sonra anlaş.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Ortak bir plan yapmak (Sprechen Teil 3 tarzı)',
          register: 'informell',
          lines: [
            { speaker: 'Resi', de: 'Wir wollen am Samstag zusammen einen Ausflug machen. Wann hast du Zeit?', tr: 'Cumartesi birlikte bir gezi yapmak istiyoruz. Ne zaman vaktin var?' },
            { speaker: 'Mert', de: 'Am Vormittag habe ich leider einen Termin. Wie wäre es mit dem Nachmittag, so um zwei?', tr: 'Öğleden önce maalesef randevum var. Öğleden sonraya ne dersin, saat iki gibi?' },
            { speaker: 'Resi', de: 'Um zwei passt mir gut. Wohin wollen wir fahren? An den See oder in die Stadt?', tr: 'İki bana uyar. Nereye gidelim? Göle mi, şehre mi?' },
            { speaker: 'Mert', de: 'Ich würde lieber an den See fahren, das ist ruhiger als die Stadt. Ich schlage vor, dass ich eine Jause mitbringe.', tr: 'Göle gitmeyi tercih ederim, şehirden daha sakin. Ben bir şeyler atıştırmalık getireyim derim.' },
            { speaker: 'Resi', de: 'Super, einverstanden! Dann kaufe ich die Fahrkarten.', tr: 'Süper, anlaştık! O zaman ben biletleri alırım.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Zwei Beispieltexte',
          textDe:
            'Teil 1 (Kurznachricht): Liebe Fini, ich komme heute etwas später, weil mein Bus Verspätung hat. Kannst du bitte schon Kaffee bestellen? Ich bin in 15 Minuten da. Bis gleich, Gülben. — Teil 2 (E-Mail): Sehr geehrte Frau Huber, leider kann ich am Montag nicht zum Kurs kommen, weil ich einen Arzttermin habe. Könnten Sie mir bitte die Hausaufgaben per E-Mail schicken? Vielen Dank. Mit freundlichen Grüßen, Mert Demir',
          textTr:
            'Bölüm 1 (Kısa mesaj): Sevgili Fini, bugün biraz geç geleceğim, çünkü otobüsüm gecikti. Lütfen şimdiden kahve sipariş eder misin? 15 dakikaya oradayım. Görüşürüz, Gülben. — Bölüm 2 (E-posta): Sayın Bayan Huber, maalesef pazartesi kursa gelemiyorum, çünkü doktor randevum var. Ödevleri bana e-postayla gönderebilir misiniz? Çok teşekkürler. Saygılarımla, Mert Demir',
          questions: [
            { q: 'Warum kommt Gülben später?', a: 'Weil ihr Bus Verspätung hat.' },
            { q: 'Worum bittet Mert Frau Huber?', a: 'Die Hausaufgaben per E-Mail zu schicken.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Wie wäre es mit Sonntag um zwei?', answer: 'Wie wäre es mit Sonntag um zwei?', tr: 'Pazar saat ikiye ne dersin?' },
            { kind: 'fill', promptMd: '"Ödevleri gönderebilir miydiniz?" → ___ Sie mir bitte die Hausaufgaben schicken?', blanks: [{ answer: 'Könnten' }] },
            { kind: 'fill', promptMd: '"Göl şehirden daha sakin." → Der See ist ___ als die Stadt.', blanks: [{ answer: 'ruhiger' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Gute Idee, ___ !', blanks: [{ answer: 'einverstanden' }], audioText: 'Gute Idee, einverstanden!', hint: 'İyi fikir, anlaştık!' },
            { kind: 'mc', promptMd: 'Yarı resmi bir e-postanın sonu hangisi?', options: ['Mit freundlichen Grüßen', 'Hab dich lieb', 'Tschüss!'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Ich schlage vor, dass wir um drei ___ ."', options: ['gehen', 'gehen wir', 'zu gehen'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Cumartesi bana uymuyor. Pazara ne dersin?"', answer: 'Samstag passt mir nicht. Wie wäre es mit Sonntag', alts: ['Der Samstag passt mir nicht. Wie wäre es mit Sonntag'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Vorschlag', right: 'öneri' }, { left: 'einverstanden', right: 'anlaştık' }, { left: 'die Absage', right: 'olumsuz cevap' }, { left: 'die Bitte', right: 'rica' }, { left: 'begründen', right: 'gerekçelendirmek' }] },
            { kind: 'order', promptMd: '„Ben bir atıştırmalık getirmeyi öneriyorum.“', words: ['Ich', 'schlage', 'vor,', 'dass', 'ich', 'eine', 'Jause', 'mitbringe.'], answer: 'Ich schlage vor, dass ich eine Jause mitbringe.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi neden geç kalıyor?', audioText: 'Ich komme heute etwas später, weil mein Bus Verspätung hat.', options: ['Otobüsü gecikti', 'Hasta', 'Uyuyakaldı'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Leider kann ich am Montag nicht zum Kurs kommen, weil ich einen Arzttermin habe.', statement: 'Mert kommt am Montag zum Kurs.', answer: false, explanation: 'nicht kommen → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Sprechen Teil 3 tarzı: bir partnerle hafta sonu için bir plan yap — gün, saat, yer, kim ne getirir; en az bir karşı öneri yap.',
          modelPhrases: [
            'Wollen wir am Wochenende zusammen kochen? = Hafta sonu birlikte yemek yapalım mı?',
            'Freitag passt mir nicht. Wie wäre es mit Samstag? = Cuma bana uymuyor. Cumartesiye ne dersin?',
            'Ich schlage vor, dass du den Salat mitbringst. = Salatayı senin getirmeni öneriyorum.',
            'Gut, dann sind wir uns einig! = Tamam, o zaman anlaştık!',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'A2 sınavları hakkında',
          bodyMd:
            'A2 seviyesi için birkaç sınav vardır: **Goethe-Zertifikat A2**, **ÖSD Zertifikat A2** ve Avusturya’da oturum süreçlerinde kullanılan **ÖIF Integrationsprüfung** (dil + değerler bölümü). Goethe A2’de **Lesen** (yaklaşık 30 dk, 4 bölüm), **Hören** (yaklaşık 30 dk, 4 bölüm), **Schreiben** (30 dk: kişisel mesaj ≈ 20–30 kelime ve yarı resmi mesaj ≈ 30–40 kelime) ve iki kişiyle yapılan **Sprechen** (yaklaşık 15 dk, 3 bölüm) vardır. Hangi sınavın kabul edildiği, puanlama ve ücretler kuruma göre değişir: resmi sınav sayfasını ve başvurduğun kurumu kontrol et.',
        },
        {
          type: 'task',
          instruction: 'İki metin yaz: (1) Bir arkadaşa 20–30 kelimelik kısa mesaj: buluşmaya geç kalıyorsun, neden ve ne zaman geleceksin. (2) Kurs öğretmenine 30–40 kelimelik e-posta: gelemeyeceksin, neden, bir rica.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Bu cümle ne yapıyor?',
              buckets: ['kibar rica', 'karşılaştırma', 'öneri / plan'],
              items: [{ text: 'Könnten Sie mir helfen?', bucket: 0 }, { text: 'Ich hätte gern einen Termin.', bucket: 0 }, { text: 'Der Zug ist schneller als der Bus.', bucket: 1 }, { text: 'Ich fahre am liebsten mit dem Rad.', bucket: 1 }, { text: 'Wollen wir zusammen kochen?', bucket: 2 }, { text: 'Wie wäre es mit Samstag?', bucket: 2 }],
            },
            {
              kind: 'spot',
              sentence: 'Der Zug ist schnell als der Bus.',
              wrongIndex: 3,
              fix: 'schneller',
              explanation: 'Karşılaştırma: schneller als.',
            },
            {
              kind: 'spot',
              sentence: 'Ich fahre am liebste mit dem Rad.',
              wrongIndex: 3,
              fix: 'liebsten',
              explanation: 'am liebsten.',
            },
            {
              kind: 'spot',
              sentence: 'Wie wäre es mit ein Picknick?',
              wrongIndex: 4,
              fix: 'einem',
              explanation: 'mit + Dativ: mit einem Picknick.',
            },
            {
              kind: 'speak',
              text: 'Wie wäre es mit Samstag um zehn?',
              tr: 'Cumartesi saat ona ne dersin?',
            },
            {
              kind: 'speak',
              text: 'Wollen wir zusammen kochen?',
              tr: 'Birlikte yemek yapalım mı?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'a2-m13-test',
    title: 'A2 Final Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"Wir ___ gestern nach Graz gefahren."', options: ['sind', 'haben', 'werden'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Annemle konuşuyorum." → Ich spreche mit ___ Mutter.', blanks: [{ answer: 'meiner' }] },
      { kind: 'mc', promptMd: '"Ich stelle die Vase auf ___ Tisch." (Wohin?)', options: ['den', 'dem', 'der'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Yeni ceketi beğeniyorum." → Mir gefällt die ___ Jacke.', blanks: [{ answer: 'neue' }] },
      { kind: 'mc', promptMd: 'Doğru cümle hangisi?', options: ['Ich bleibe zu Hause, weil ich krank bin.', 'Ich bleibe zu Hause, weil bin ich krank.', 'Ich bleibe zu Hause, deshalb ich krank bin.'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"___ ich ein Kind war, wohnten wir auf dem Land."', options: ['Als', 'Wenn', 'Ob'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Bu yüzden bugün geliyorum." → Deshalb ___ ich heute.', blanks: [{ answer: 'komme' }] },
      { kind: 'mc', promptMd: '"Können Sie mir sagen, wo der Bahnhof ___ ?"', options: ['ist', 'ist er', 'sein'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Kitap filmden daha iyi." → Das Buch ist ___ als der Film.', blanks: [{ answer: 'besser' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Yardım edebilir miydiniz lütfen?"', answer: 'Könnten Sie mir bitte helfen' },
      { kind: 'mc', promptMd: '"der Topf, ___ ich gekauft habe"', options: ['den', 'der', 'dem'], correctIndex: 0 },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Überweisung', right: 'havale' }, { left: 'das Vorstellungsgespräch', right: 'iş görüşmesi' }, { left: 'die Fahrkarte', right: 'bilet' }, { left: 'die Umwelt', right: 'çevre' }] },
      { kind: 'order', promptMd: '„Kursun yarın yapılıp yapılmayacağını bilmiyorum.“', words: ['Ich', 'weiß', 'nicht,', 'ob', 'der', 'Kurs', 'morgen', 'stattfindet.'], answer: 'Ich weiß nicht, ob der Kurs morgen stattfindet.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Buluşma saat kaçta?', audioText: 'Wir treffen uns nicht um drei, sondern um Viertel nach drei vor dem Kino.', options: ['15:15', '15:00', '14:45'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Kişi ne istiyor?', audioText: 'Könnten Sie mir bitte die Unterlagen per E-Mail schicken?', options: ['Belgelerin e-postayla gönderilmesini', 'Bir randevu', 'Bir bilet'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Ich würde lieber an den See fahren, das ist ruhiger als die Stadt.', statement: 'Die Person möchte lieber in die Stadt.', answer: false, explanation: 'göle gitmeyi tercih ediyor → falsch.' },
    ],
  },
};
