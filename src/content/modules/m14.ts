import type { Module } from '@/types/content';

export const m14: Module = {
  id: 'm14',
  order: 14,
  title: 'Genel Tekrar ve Sınav Provası',
  titleDe: 'Wiederholung & Prüfungssimulation',
  goal: 'Tüm A1 bilgisini birleştirmek ve gerçek bir A1 sınavının dört bölümünü prova etmek. Bitirme (capstone) modülü.',
  icon: 'Award',
  lessons: [
    {
      id: 'm14-l1',
      order: 1,
      title: 'Dilbilgisi ve Kelime Karma Tekrar',
      canDo: 'Öğrendiğim tüm dilbilgisini karışık alıştırmalarda doğru uygulayabilirim.',
      estMinutes: 12,
      blocks: [
        {
          type: 'reading',
          title: 'A1 Dilbilgisi Kontrol Listesi',
          textDe:
            'Fiil çekimi · sein/haben · sesli değişen fiiller · Artikeller (der/die/das, ein, kein) · Akkusativ · Modalverben · trennbare Verben · Wortstellung · W-Fragen · Präpositionen · Perfekt (haben/sein).',
          textTr:
            'Fiil çekimi, sein/haben, sesli değişen fiiller, artikeller (der/die/das + ein + kein), Akkusativ (sadece eril değişir), modal fiiller (+mastar sonda), ayrılabilen fiiller, cümle sırası (fiil 2.), W-soruları, edatlar (mit dem/der, im/in der, am/um/im), Perfekt (haben/sein + Partizip; hareket=sein).',
          questions: [
            { q: 'Çekimli fiil cümlede kaçıncı sırada?', a: 'Her zaman 2. sırada.' },
            { q: 'Akkusativde hangi cinsiyet değişir?', a: 'Sadece eril (der→den, ein→einen, kein→keinen).' },
            { q: 'Perfekt’te hareket fiilleri hangi yardımcıyı alır?', a: 'sein (Ich bin gefahren).' },
          ],
        },
        {
          type: 'exercise',
          title: 'Karma Alıştırmalar (tüm konular)',
          items: [
            { kind: 'fill', promptMd: '(sein/haben) Ich ___ Studentin und ich ___ einen Bruder.', blanks: [{ answer: 'bin' }, { answer: 'habe' }] },
            { kind: 'fill', promptMd: '(Akkusativ) Ich möchte ___ Kaffee (eril) und ___ Suppe (dişil).', blanks: [{ answer: 'einen' }, { answer: 'eine' }] },
            { kind: 'fill', promptMd: '(sesli değişen) du (fahren) ___ , du (essen) ___ .', blanks: [{ answer: 'fährst', alts: ['faehrst'] }, { answer: 'isst' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '(modal) "Bugün çalışmam gerek."', answer: 'Ich muss heute arbeiten' },
            { kind: 'fill', promptMd: '(ayrılabilen) aufstehen: Ich ___ um 7 ___ .', blanks: [{ answer: 'stehe' }, { answer: 'auf' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '(cümle sırası) Düzelt → Am Morgen ich trinke Kaffee.', answer: 'Am Morgen trinke ich Kaffee' },
            { kind: 'translate', direction: 'tr-de', prompt: '(kein) "Param yok."', answer: 'Ich habe kein Geld' },
            { kind: 'translate', direction: 'tr-de', prompt: '(Perfekt-haben) "Çok fotoğraf çektim."', answer: 'Ich habe viele Fotos gemacht' },
            { kind: 'translate', direction: 'tr-de', prompt: '(Perfekt-sein) "Viyana’ya gittim."', answer: 'Ich bin nach Wien gefahren' },
            { kind: 'translate', direction: 'tr-de', prompt: '(saat) 3:30 günlük dilde', answer: 'halb vier' },
            { kind: 'translate', direction: 'tr-de', prompt: '(W-soru) "Nerede çalışıyorsun?"', answer: 'Wo arbeitest du', alts: ['Wo arbeitest du?'] },
            { kind: 'fill', promptMd: '(edat) Ich fahre ___ U-Bahn und wohne ___ Wien.', blanks: [{ answer: 'mit der' }, { answer: 'in' }] },
            { kind: 'fill', promptMd: '(Dativ) Ich fahre mit ___ Bus zur Arbeit.', blanks: [{ answer: 'dem' }], explanation: 'mit + Dativ: der Bus → mit dem Bus.' },
            { kind: 'fill', promptMd: '(Dativ) Ich gehe heute ___ Arzt. (zu + dem)', blanks: [{ answer: 'zum' }], explanation: 'zu dem = zum.' },
            { kind: 'fill', promptMd: '(Wo?) Das Handy liegt auf ___ Tisch.', blanks: [{ answer: 'dem' }], explanation: 'Wo? sorusunda auf + Dativ: der Tisch → auf dem Tisch.' },
            { kind: 'fill', promptMd: '(Dativ zamiri) Schmeckt ___ die Suppe? (du)', blanks: [{ answer: 'dir' }], explanation: 'schmecken + Dativ: du → dir.' },
            { kind: 'fill', promptMd: '(Präteritum) Gestern ___ ich krank. (sein)', blanks: [{ answer: 'war' }], explanation: 'sein geçmişte: ich war.' },
            { kind: 'fill', promptMd: '(Präteritum) Wir ___ keine Zeit. (haben)', blanks: [{ answer: 'hatten' }], explanation: 'haben geçmişte: wir hatten.' },
            { kind: 'mc', promptMd: '(artikel) Doğru sıra: ___ Tisch, ___ Lampe, ___ Fenster', options: ['der – die – das', 'die – der – das', 'das – die – der'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(cümle sırası) Hangisi doğru?', options: ['Morgen ich gehe ins Kino.', 'Morgen gehe ich ins Kino.', 'Morgen ich ins Kino gehe.'], correctIndex: 1, explanation: 'Fiil her zaman 2. sırada.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Randevu ne zaman?', audioText: 'Ich habe am Montag um halb neun einen Termin beim Arzt.', options: ['Pazartesi 8:30', 'Pazartesi 9:30', 'Pazar 8:30'], correctIndex: 0, explanation: 'halb neun = dokuza yarım var = 8:30.' },
            { kind: 'tf', textDe: 'Ich bin gestern nach Wien gefahren.', statement: 'Die Person fährt morgen nach Wien.', answer: false, explanation: 'gestern … gefahren = dün gitti (Perfekt).' },
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'eril Akkusativ belirsiz', back: 'einen' },
            { front: 'hareket Perfekt yardımcı fiili', back: 'sein' },
            { front: 'modal + fiil yeri', back: 'mastar sonda' },
          ],
        },
        {
          type: 'task',
          instruction: 'Kendini anlatan 8 cümlelik bir metin yaz; içinde en az 1 modal, 1 ayrılabilen fiil, 1 Akkusativ ve 1 Perfekt cümlesi olsun.',
        },
      ],
    },
    {
      id: 'm14-l2',
      order: 2,
      title: 'Sınava Hazırlık',
      canDo: 'Gerçek A1 sınav formatını dört bölümde tanıyabilir, hazır kalıpları kullanabilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'grammar',
          title: '📝 ÖSD / Goethe A1 — Dört Bölüm',
          explanationMd:
            'Sınav 4 bölümden oluşur, toplam ~100 puan; geçmek için ~%60 gerekir. Tam bir prova için uygulamadaki **Sınav** sekmesini kullan: script’i 🔊 ile dinle, soruları cevapla, yazma görevini öz-değerlendir, konuşmayı mikrofonla/sesli pratik et.',
          tables: [
            {
              headers: ['Bölüm', 'Almanca', 'Ne ölçer'],
              rows: [
                ['Dinleme', 'Hören', 'Anons, telefon mesajı, kısa diyalog'],
                ['Okuma', 'Lesen', 'İlan, e-posta, kısa metin (richtig/falsch + mc)'],
                ['Yazma', 'Schreiben', 'Form + ~30 kelimelik kısa mesaj'],
                ['Konuşma', 'Sprechen', 'Tanışma, soru-cevap, rica'],
              ],
            },
          ],
          examples: [
            { de: 'Ich möchte einen Termin vereinbaren.', tr: 'Bir randevu ayarlamak istiyorum.' },
            { de: 'Können Sie das wiederholen?', tr: 'Tekrar eder misiniz?' },
            { de: 'Wie bitte?', tr: 'Efendim? / Anlamadım?' },
          ],
        },
        {
          type: 'reading',
          title: 'Schreiben — Model Cevap',
          textDe:
            'Hallo Lena, am Samstag möchte ich ins Kino gehen. Hast du Lust mitzukommen? Wir können uns um 18 Uhr vor dem Kino treffen. Bitte antworte mir! Liebe Grüße, Gülben',
          textTr: 'Kısa mesaj (~30 kelime): 3 içerik noktasının hepsini yaz, selam + kapanış ekle.',
          questions: [
            { q: 'Yazma kontrol listesi neleri içerir?', a: 'İçerik (3 nokta), selam+kapanış, dilbilgisi (fiil 2., modal+mastar sonda), kelime/yazım (isimler büyük harf). 7+/10 = yeterli.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Sprechen Teil 1 — Kendini tanıt (Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby).',
          modelPhrases: [
            'Ich heiße Gülben. Ich bin 24 Jahre alt und komme aus der Türkei. = Benim adım Gülben. 24 yaşındayım ve Türkiye’denim.',
            'Ich wohne in Wien. Ich spreche Türkisch und ein bisschen Deutsch. = Viyana’da oturuyorum. Türkçe ve biraz Almanca konuşuyorum.',
            'Ich arbeite in der IT und mache gern Videos. = Bilişim alanında çalışıyorum ve video çekmeyi severim.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'ÖIF Integrationsprüfung',
          bodyMd:
            'Oturum/vatandaşlık için **ÖIF A1** sınavı, dile ek olarak **Avusturya değerleri ve toplum bilgisi** (Werte- und Orientierungswissen) içerir. ÖIF resmî hazırlık materyalleri ücretsizdir; hedefin oturumsa bu sürüme çalış.',
        },
        {
          type: 'exercise',
          title: 'Sınav Tarzı Mini Prova',
          items: [
            { kind: 'mc', promptMd: '🎧 Dinle: Tren hangi perondan kalkıyor?', audioText: 'Achtung! Der Zug nach Salzburg fährt heute von Gleis sieben ab.', options: ['Gleis 1', 'Gleis 7', 'Gleis 17'], correctIndex: 1 },
            { kind: 'mc', promptMd: '🎧 Dinle: Muayenehane ne zaman açık?', audioText: 'Die Praxis ist heute bis zwölf Uhr geöffnet. Am Nachmittag ist sie geschlossen.', options: ['Sadece öğleden önce', 'Sadece öğleden sonra', 'Bütün gün'], correctIndex: 0 },
            { kind: 'mc', promptMd: '🎧 Dinle: Paul nerede bekliyor?', audioText: 'Hallo Anna, hier ist Paul. Ich warte vor dem Kino, nicht im Café. Bis gleich!', options: ['Kafede', 'Sinemanın önünde', 'Evde'], correctIndex: 1 },
            { kind: 'tf', textDe: 'Öffnungszeiten: Montag bis Freitag 8–18 Uhr, Samstag 9–13 Uhr, Sonntag geschlossen.', statement: 'Das Geschäft ist am Sonntag offen.', answer: false, explanation: 'Sonntag geschlossen = pazar kapalı.' },
            { kind: 'tf', textDe: 'Der Deutschkurs beginnt am Montag um 18 Uhr in Raum 4.', statement: 'Der Kurs ist am Abend.', answer: true, explanation: '18 Uhr = akşam 6.' },
            {
              kind: 'match',
              promptMd: 'Kalıbı anlamıyla eşleştir.',
              pairs: [
                { left: 'Wie viel kostet das?', right: 'Bu ne kadar?' },
                { left: 'Ich hätte gern einen Kaffee.', right: 'Bir kahve rica ediyorum.' },
                { left: 'Wo ist der Bahnhof?', right: 'Tren istasyonu nerede?' },
                { left: 'Können Sie das wiederholen?', right: 'Tekrar edebilir misiniz?' },
                { left: 'Ich habe einen Termin.', right: 'Randevum var.' },
              ],
            },
            { kind: 'order', promptMd: '„Pencereyi açabilir misiniz?“ — kelimeleri doğru sıraya diz.', words: ['Können', 'Sie', 'das', 'Fenster', 'öffnen?'], answer: 'Können Sie das Fenster öffnen?' },
            { kind: 'mc', promptMd: 'Formda „Familienstand“ yazıyor. Ne yazarsın?', options: ['ledig / verheiratet', 'Türkei', 'Deutsch'], correctIndex: 0, explanation: 'Familienstand = medeni hâl.' },
            { kind: 'mc', promptMd: 'Sınavda soruyu anlamadın. Ne dersin?', options: ['Können Sie die Frage bitte wiederholen?', 'Ich bin müde.', 'Das ist teuer.'], correctIndex: 0 },
          ],
        },
        {
          type: 'task',
          instruction: 'Sınav sekmesinde tam bir A1 provası yap; zayıf çıktığın bölümün modülüne dönüp tekrar et. Sonra Profil’deki ⭐ Can-Do listesini işaretle.',
        },
      ],
    },
  ],
  test: {
    id: 'm14-test',
    title: 'Final Test — A1 Genel',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: '"Adım Gülben, Türkiye’denim ve Viyana’da yaşıyorum."', answer: 'Ich heiße Gülben, ich komme aus der Türkei und ich wohne in Wien', alts: ['Ich heiße Gülben ich komme aus der Türkei und ich wohne in Wien', 'Ich heisse Gülben, ich komme aus der Tuerkei und ich wohne in Wien'] },
      { kind: 'translate', direction: 'tr-de', prompt: '(Akkusativ) "Bir kahve ve bir su istiyorum."', answer: 'Ich möchte einen Kaffee und ein Wasser', alts: ['Ich moechte einen Kaffee und ein Wasser'] },
      { kind: 'translate', direction: 'tr-de', prompt: '(modal) "Avusturya’da okumak istiyorum."', answer: 'Ich möchte in Österreich studieren', alts: ['Ich moechte in Oesterreich studieren'] },
      { kind: 'translate', direction: 'tr-de', prompt: '(ayrılabilen) "7’de kalkarım."', answer: 'Ich stehe um 7 Uhr auf' },
      { kind: 'translate', direction: 'tr-de', prompt: '(Perfekt) "Hafta sonu Salzburg’a gittim ve fotoğraf çektim."', answer: 'Am Wochenende bin ich nach Salzburg gefahren und ich habe Fotos gemacht', alts: ['Am Wochenende bin ich nach Salzburg gefahren und habe Fotos gemacht'] },
      { kind: 'translate', direction: 'tr-de', prompt: '(saat) "Kurs 8:30’da başlıyor."', answer: 'Der Kurs beginnt um halb neun' },
      { kind: 'translate', direction: 'tr-de', prompt: '(yön) "Düz gidin, sonra sağa dönün."', answer: 'Gehen Sie geradeaus, dann biegen Sie rechts ab', alts: ['Gehen Sie geradeaus dann biegen Sie rechts ab'] },
      { kind: 'translate', direction: 'tr-de', prompt: '(sağlık) "Hastayım, ateşim var."', answer: 'Ich bin krank, ich habe Fieber', alts: ['Ich bin krank ich habe Fieber'] },
      { kind: 'translate', direction: 'tr-de', prompt: '(randevu) "Bir randevu ayarlamak istiyorum."', answer: 'Ich möchte einen Termin vereinbaren', alts: ['Ich moechte einen Termin vereinbaren'] },
      { kind: 'mc', promptMd: '🇦🇹 "Ocak / merhaba (günlük) / poşet":', options: ['Jänner / Servus / das Sackerl', 'Januar / Hallo / die Tüte', 'Feber / Grüß Gott / der Beutel'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Dinle: Elif şimdi nerede oturuyor?', audioText: 'Ich heiße Elif, ich komme aus Ankara und wohne jetzt in Linz.', options: ['Ankara', 'Linz', 'Viyana'], correctIndex: 1 },
      { kind: 'mc', promptMd: '🎧 Dinle: Randevu ne zaman?', audioText: 'Ich möchte einen Termin am Dienstag um halb drei.', options: ['Salı 15:30', 'Perşembe 14:30', 'Salı 14:30'], correctIndex: 2 },
      { kind: 'tf', textDe: 'Gestern bin ich zum Arzt gegangen. Ich habe eine Erkältung.', statement: 'Die Person war gestern beim Arzt.', answer: true, explanation: 'Gestern … zum Arzt gegangen = dün doktora gitti → richtig.' },
      { kind: 'tf', textDe: 'Die Wohnung hat zwei Zimmer und kostet 650 Euro pro Monat.', statement: 'Die Wohnung hat drei Zimmer.', answer: false, explanation: 'zwei Zimmer = iki oda → falsch.' },
      { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'die Rechnung', right: 'hesap' }, { left: 'die Haltestelle', right: 'durak' }, { left: 'der Termin', right: 'randevu' }, { left: 'die Miete', right: 'kira' }, { left: 'das Wetter', right: 'hava durumu' }] },
      { kind: 'order', promptMd: '„Almanca kursu ne zaman başlıyor?“ — kelimeleri doğru sıraya diz.', words: ['Wann', 'beginnt', 'der', 'Deutschkurs?'], answer: 'Wann beginnt der Deutschkurs?' },
    ],
  },
};
