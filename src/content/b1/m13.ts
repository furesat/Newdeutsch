import type { Module } from '@/types/content';

// B1 · Modül 13 — genel tekrar ve sınav provası. Sınav bölümlerinin genel yapısı (Lesen/Hören/Schreiben/Sprechen,
// üç yazma görevi, üç konuşma bölümü) B1 sınavlarından yalnız biçim olarak alındı; tüm sorular, metinler ve diyaloglar özgündür.
export const b1m13: Module = {
  id: 'b1-m13',
  order: 13,
  title: 'Genel Tekrar ve B1 Sınav Provası',
  titleDe: 'Wiederholung & Prüfungstraining',
  goal: 'B1’in temel dil bilgisini tekrar edip sınavın dört bölümünü (Lesen, Hören, Schreiben, Sprechen) tanıyabilir, her bölüm için strateji kullanabilir, bir e-posta, bir görüş yazısı ve kısa bir sunum hazırlayabilirim.',
  icon: 'Award',
  lessons: [
    {
      id: 'b1-m13-l1',
      order: 1,
      title: 'Tekrar 1 + Lesen: Geçmiş, Relativsatz, Passiv, Genitiv',
      canDo: 'Präteritum, Plusquamperfekt, Relativsatz, Passiv ve Genitiv’i tekrar edip uzun bir metni önce göz gezdirerek, sonra ayrıntılara bakarak okuyabilirim.',
      estMinutes: 15,
      blocks: [
        {
          type: 'vocab',
          title: 'Sınav kelimeleri 1',
          items: [
            { de: 'die Aufgabenstellung', tr: 'görev yönergesi, sorunun ne istediği', pron: 'auf-gaabın-ştelung', article: 'die', plural: 'die Aufgabenstellungen' },
            { de: 'überfliegen', tr: '(metne) göz gezdirmek, hızlıca okumak', pron: 'üübır-fliigın' },
            { de: 'die Hauptaussage', tr: 'ana fikir, temel mesaj', pron: 'haupt-aus-zaage', article: 'die', plural: 'die Hauptaussagen' },
            { de: 'die Einzelheit', tr: 'ayrıntı', pron: 'ayntsıl-hayt', article: 'die', plural: 'die Einzelheiten' },
            { de: 'das Stichwort', tr: 'anahtar kelime, not kelimesi', pron: 'ştih-vort', article: 'das', plural: 'die Stichwörter' },
            { de: 'die Strategie', tr: 'strateji', pron: 'ştra-te-gii', article: 'die', plural: 'die Strategien' },
            { de: 'der Zeitdruck', tr: 'zaman baskısı', pron: 'tsayt-druk', article: 'der' },
            { de: 'nachschlagen', tr: '(sözlükte) bakmak, araştırmak', pron: 'naah-şlaagın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Tekrar: geçmiş zamanlar, Relativsatz, Passiv, Genitiv',
          explanationMd:
            '**Präteritum / Plusquamperfekt** (Modül 1): yazılı anlatımda *ging, kam, war*; daha önceki olay için *hatte / war + Partizip II*: ***Nachdem** ich die Prüfung **bestanden hatte**, feierte ich.* **Relativsatz** (Modül 3): zamir isme göre, hâli yan cümledeki göreve göre; fiil sonda: *der Kurs, **den** ich besuche · die Leute, **denen** ich helfe · die Firma, **deren** Chef …* **Passiv** (Modül 4): *werden + Partizip II*; geçmişte *wurde … / ist … worden*; modal fiille *muss … eingereicht werden*. **Genitiv** (Modül 5): *des Kurses, der Prüfung*; *wegen / trotz / während + Genitiv*.',
          tables: [
            {
              headers: ['Konu', 'Örnek', 'Dikkat'],
              rows: [
                ['Plusquamperfekt', 'Nachdem er gelernt hatte, schlief er ein.', 'nachdem → bir zaman geride'],
                ['Relativsatz Dativ', 'die Kollegen, denen ich vertraue', 'çoğul Dativ = denen'],
                ['Passiv Präteritum', 'Das Museum wurde 2020 renoviert.', 'wurde + Partizip II'],
                ['Passiv + Modal', 'Das Formular muss unterschrieben werden.', 'Partizip II + werden sonda'],
                ['Genitiv', 'wegen des Regens / trotz der Kosten', 'eril/nötr -(e)s'],
              ],
            },
          ],
          examples: [
            { de: 'Die Prüfung, auf die ich mich lange vorbereitet hatte, wurde wegen eines Streiks verschoben.', tr: 'Uzun süre hazırlandığım sınav bir grev yüzünden ertelendi.' },
            { de: 'Nachdem die Ergebnisse veröffentlicht worden waren, rief ich sofort meine Mutter an.', tr: 'Sonuçlar açıklandıktan sonra hemen annemi aradım.' },
            { de: 'Während der Prüfung dürfen keine Wörterbücher benutzt werden.', tr: 'Sınav sırasında sözlük kullanılamaz.' },
          ],
          pitfalls: [
            'nachdem + Plusquamperfekt: Nachdem ich gegessen hatte (Nachdem ich gegessen habe ✗ — anlatıda).',
            'Relativsatz’ta fiil sonda: der Kurs, den ich besuche (den besuche ich ✗).',
            'Passiv: von + Dativ ile yapan kişi: Der Brief wurde von der Chefin geschrieben (durch die Chefin — süreç/araç için).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Sınavdan bir hafta önce: çalışma grubu',
          register: 'informell',
          lines: [
            { speaker: 'Frieda', de: 'Beim Lesen habe ich immer Zeitdruck. Ich lese jeden Text Wort für Wort.', tr: 'Okumada hep zaman baskısı yaşıyorum. Her metni kelime kelime okuyorum.' },
            { speaker: 'Benedikt', de: 'Das habe ich früher auch gemacht. Jetzt lese ich zuerst die Aufgabenstellung und die Fragen.', tr: 'Ben de eskiden öyle yapıyordum. Artık önce yönergeyi ve soruları okuyorum.' },
            { speaker: 'Frieda', de: 'Und dann? Liest du den Text danach ganz genau?', tr: 'Sonra? Metni ondan sonra baştan sona dikkatle mi okuyorsun?' },
            { speaker: 'Benedikt', de: 'Nein, ich überfliege ihn erst und suche die Hauptaussage. Die Einzelheiten suche ich nur, wenn eine Frage danach fragt.', tr: 'Hayır, önce göz gezdirip ana fikri arıyorum. Ayrıntılara sadece bir soru onları sorduğunda bakıyorum.' },
            { speaker: 'Frieda', de: 'Und wenn ich ein Wort nicht kenne? Nachschlagen darf man ja nicht.', tr: 'Peki bir kelimeyi bilmezsem? Sözlüğe bakmak yasak sonuçta.' },
            { speaker: 'Benedikt', de: 'Genau. Dann rate ich aus dem Kontext. Meistens braucht man das Wort gar nicht für die Antwort.', tr: 'Aynen. O zaman bağlamdan tahmin ediyorum. Çoğu zaman cevap için o kelimeye hiç gerek olmuyor.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni (sınav tarzı): Ein Zeitungsartikel',
          textDe:
            'Immer mehr Menschen in Österreich arbeiten nicht mehr fünf Tage pro Woche im Büro. Nachdem viele Firmen während der Pandemie Homeoffice eingeführt hatten, wollten zahlreiche Mitarbeiterinnen und Mitarbeiter nicht mehr zurück. Heute wird oft ein Mittelweg gewählt: zwei oder drei Tage zu Hause, der Rest im Büro. Eine Umfrage, die im Frühling veröffentlicht wurde, zeigt die Vorteile: weniger Zeit im Verkehr, mehr Ruhe für konzentrierte Arbeit. Trotz dieser Vorteile gibt es auch Kritik. Manche Beschäftigte fühlen sich zu Hause einsam, und für Teams, deren Mitglieder sich selten sehen, ist die Zusammenarbeit schwieriger. Experten empfehlen deshalb feste Bürotage, an denen das ganze Team anwesend ist.',
          textTr:
            'Avusturya’da giderek daha fazla insan artık haftada beş gün ofiste çalışmıyor. Birçok şirket pandemi sırasında evden çalışmayı başlattıktan sonra çok sayıda çalışan artık geri dönmek istemedi. Bugün çoğunlukla bir orta yol seçiliyor: iki ya da üç gün evde, geri kalanı ofiste. İlkbaharda yayımlanan bir anket avantajları gösteriyor: trafikte daha az zaman, odaklı çalışma için daha fazla sakinlik. Bu avantajlara rağmen eleştiriler de var. Bazı çalışanlar evde kendini yalnız hissediyor ve üyeleri birbirini nadiren gören ekipler için iş birliği daha zor. Bu yüzden uzmanlar tüm ekibin hazır bulunduğu sabit ofis günleri öneriyor.',
          questions: [
            { q: 'Was ist die Hauptaussage des Textes?', a: 'Viele arbeiten heute teils zu Hause, teils im Büro – mit Vorteilen und Nachteilen.' },
            { q: 'Was empfehlen Experten?', a: 'Feste Bürotage, an denen das ganze Team da ist.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Zuerst lese ich die Aufgabenstellung genau.', answer: 'Zuerst lese ich die Aufgabenstellung genau.', tr: 'Önce yönergeyi dikkatle okuyorum.' },
            { kind: 'fill', promptMd: '"Yemek yedikten sonra yürüyüşe çıktık." → Nachdem wir gegessen ___, gingen wir spazieren.', blanks: [{ answer: 'hatten' }] },
            { kind: 'fill', promptMd: '"Müze 2020’de yenilendi." → Das Museum ___ 2020 renoviert.', blanks: [{ answer: 'wurde' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Ich überfliege den Text und suche die ___ .', blanks: [{ answer: 'Hauptaussage' }], audioText: 'Ich überfliege den Text und suche die Hauptaussage.', hint: 'Metne göz gezdirip ana fikri arıyorum.' },
            { kind: 'mc', promptMd: '"Das sind die Kollegen, ___ ich am meisten vertraue."', options: ['denen', 'die', 'deren'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"___ des Streiks fiel der Zug aus."', options: ['Wegen', 'Obwohl', 'Weil'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Uzmanlar ne öneriyor?', options: ['Tüm ekibin geldiği sabit ofis günleri', 'Sadece evden çalışmayı', 'Haftada beş gün ofisi'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Form imzalanmalı."', answer: 'Das Formular muss unterschrieben werden', alts: ['Das Formular muss unterzeichnet werden'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'überfliegen', right: 'göz gezdirmek' }, { left: 'die Hauptaussage', right: 'ana fikir' }, { left: 'die Einzelheit', right: 'ayrıntı' }, { left: 'das Stichwort', right: 'anahtar kelime' }, { left: 'der Zeitdruck', right: 'zaman baskısı' }] },
            { kind: 'order', promptMd: '„Sınav bir grev yüzünden ertelendi.“', words: ['Die', 'Prüfung', 'wurde', 'wegen', 'eines', 'Streiks', 'verschoben.'], answer: 'Die Prüfung wurde wegen eines Streiks verschoben.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Benedikt bilmediği bir kelimede ne yapıyor?', audioText: 'Dann rate ich aus dem Kontext. Meistens braucht man das Wort gar nicht für die Antwort.', options: ['Bağlamdan tahmin ediyor', 'Sözlüğe bakıyor', 'Soruyu atlıyor'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Trotz dieser Vorteile gibt es auch Kritik. Manche Beschäftigte fühlen sich zu Hause einsam.', statement: 'Laut dem Text sind alle Beschäftigten im Homeoffice glücklich.', answer: false, explanation: 'bazıları evde kendini yalnız hissediyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Okuma bölümü için kendi stratejini 1 dakika anlat: önce ne yapıyorsun, bilinmeyen kelimede ne yapıyorsun, zamanı nasıl kullanıyorsun? En az bir Passiv, bir Relativsatz ve bir nachdem cümlesi kullan.',
          modelPhrases: [
            'Zuerst lese ich die Aufgabenstellung und die Fragen. = Önce yönergeyi ve soruları okurum.',
            'Danach überfliege ich den Text, der zur Aufgabe gehört. = Sonra göreve ait metne göz gezdiririm.',
            'Unbekannte Wörter werden aus dem Kontext erraten. = Bilinmeyen kelimeler bağlamdan tahmin edilir.',
            'Nachdem ich alle Fragen beantwortet habe, kontrolliere ich die Zeit. = Tüm soruları cevapladıktan sonra zamanı kontrol ederim.',
          ],
        },
        {
          type: 'task',
          instruction: 'Okuma metnini 5–6 cümleyle Almanca özetle: ana fikir, iki avantaj, iki eleştiri ve uzmanların önerisi. En az bir Relativsatz, bir Passiv cümlesi ve trotz / wegen + Genitiv kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Hangi yapı?',
              buckets: ['Plusquamperfekt', 'Passiv', 'Relativsatz'],
              items: [{ text: 'Nachdem er gegessen hatte, ging er.', bucket: 0 }, { text: 'Sie war schon weggefahren.', bucket: 0 }, { text: 'Das Haus wurde 1990 gebaut.', bucket: 1 }, { text: 'Der Brief wird morgen geschickt.', bucket: 1 }, { text: 'Der Mann, der dort steht, ist mein Chef.', bucket: 2 }, { text: 'Das ist die Frau, deren Sohn hier arbeitet.', bucket: 2 }],
            },
            {
              kind: 'spot',
              sentence: 'Nachdem er gegessen hat, ging er spazieren.',
              wrongIndex: 3,
              fix: 'hatte',
              explanation: 'nachdem + ana cümlede Präteritum → Plusquamperfekt: hatte.',
            },
            {
              kind: 'spot',
              sentence: 'Die Kinder, den wir helfen, sind sehr nett.',
              wrongIndex: 2,
              fix: 'denen',
              explanation: 'helfen + Dativ, çoğul: denen.',
            },
            {
              kind: 'spot',
              sentence: 'Das ist das Auto meine Schwester.',
              wrongIndex: 4,
              fix: 'meiner',
              explanation: 'Genitiv, dişil: meiner Schwester.',
            },
            {
              kind: 'speak',
              text: 'Das Rathaus wurde im Jahr 1900 gebaut.',
              tr: 'Belediye binası 1900 yılında inşa edildi.',
            },
            {
              kind: 'speak',
              text: 'Nachdem ich gegessen hatte, bin ich spazieren gegangen.',
              tr: 'Yemek yedikten sonra yürüyüşe çıktım.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m13-l2',
      order: 2,
      title: 'Tekrar 2 + Hören & Schreiben: Bağlaçlar, Konjunktiv II, Görüş',
      canDo: 'Bağlaçları ve Konjunktiv II’yi tekrar edip bir dinleme görevinde anahtar bilgileri yakalayabilir, B1 tarzında bir e-posta ve bir görüş yazısı yazabilirim.',
      estMinutes: 16,
      blocks: [
        {
          type: 'vocab',
          title: 'Sınav kelimeleri 2',
          items: [
            { de: 'die Radiosendung', tr: 'radyo programı', pron: 'raa-dio-zendung', article: 'die', plural: 'die Radiosendungen' },
            { de: 'die Wortzahl', tr: 'kelime sayısı', pron: 'vort-tsaal', article: 'die' },
            { de: 'der Forumsbeitrag', tr: 'forum yazısı, foruma yazılan görüş', pron: 'foorums-bay-traag', article: 'der', plural: 'die Forumsbeiträge' },
            { de: 'die Stellungnahme', tr: 'görüş bildirme, görüş yazısı', pron: 'ştelungs-naame', article: 'die', plural: 'die Stellungnahmen' },
            { de: 'der Standpunkt', tr: 'bakış açısı, tutum', pron: 'ştant-punkt', article: 'der', plural: 'die Standpunkte' },
            { de: 'die Einleitung', tr: 'giriş (metin)', pron: 'ayn-laytung', article: 'die', plural: 'die Einleitungen' },
            { de: 'der Schluss', tr: 'sonuç, bitiş (metin)', pron: 'şlus', article: 'der' },
            { de: 'die Grußformel', tr: 'selamlama/kapanış kalıbı (mektupta)', pron: 'gruus-formıl', article: 'die', plural: 'die Grußformeln' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Tekrar: bağlaçlar ve Konjunktiv II',
          explanationMd:
            '**Fiil konumu** her şeydir. **Fiil sonda** (yan cümle): *weil, dass, ob, obwohl, wenn, als, nachdem, damit, sodass* — *…, **obwohl** ich wenig Zeit **habe**.* **Fiil 2. konumda** (zarf başta): *deshalb, trotzdem, außerdem, danach* — ***Deshalb habe** ich …* **Fiil değişmez** (0. konum): *und, aber, oder, denn, sondern*. **İki parçalı** (Modül 8): *sowohl … als auch, weder … noch, nicht nur … sondern auch, je … desto*. **um … zu / damit** (Modül 2): aynı özne → *um … zu*, farklı özne → *damit*. **Konjunktiv II** (Modül 7): şimdi *würde / hätte / wäre / könnte*; geçmiş *hätte / wäre + Partizip II*: *Wenn ich früher angefangen **hätte**, **wäre** ich jetzt fertig.* Görüş (Modül 9): *Meiner Meinung nach …, Einerseits … andererseits …*',
          tables: [
            {
              headers: ['Grup', 'Bağlaç / zarf', 'Örnek'],
              rows: [
                ['fiil sonda', 'weil, obwohl, sodass, damit', '…, weil ich lernen muss.'],
                ['fiil 2. konumda', 'deshalb, trotzdem, außerdem', 'Deshalb muss ich lernen.'],
                ['0. konum', 'und, aber, denn, sondern', '…, denn ich muss lernen.'],
                ['iki parçalı', 'nicht nur … sondern auch', 'Er ist nicht nur nett, sondern auch klug.'],
                ['Konj. II geçmiş', 'hätte / wäre + P II', 'Ich hätte mehr üben sollen.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich lerne jeden Tag eine halbe Stunde, damit ich im Hören sicherer werde.', tr: 'Dinlemede daha emin olmak için her gün yarım saat çalışıyorum.' },
            { de: 'Je öfter du Radio hörst, desto schneller verstehst du die Leute.', tr: 'Ne kadar sık radyo dinlersen insanları o kadar hızlı anlarsın.' },
            { de: 'Wenn ich das gewusst hätte, wäre ich früher gekommen.', tr: 'Bunu bilseydim daha erken gelirdim.' },
          ],
          pitfalls: [
            'denn ↔ weil: …, denn ich bin müde (fiil 2.) / …, weil ich müde bin (fiil sonda).',
            'um … zu yalnız aynı özneyle: Ich lerne, um die Prüfung zu bestehen; özne farklıysa damit: Ich spreche langsam, damit du mich verstehst.',
            'Konj. II geçmişte modal: hätte … sollen / müssen (çift mastar sonda): Ich hätte früher anfangen sollen.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Kursta: yazma bölümü hakkında konuşmak',
          register: 'informell',
          lines: [
            { speaker: 'Hannelore', de: 'Im Schreiben gibt es drei Aufgaben, oder? Eine E-Mail an einen Freund, einen Forumsbeitrag und eine kurze formelle Nachricht.', tr: 'Yazmada üç görev var, değil mi? Bir arkadaşa e-posta, bir forum yazısı ve kısa resmî bir mesaj.' },
            { speaker: 'Lorenz', de: 'Genau. Und man muss auf alle Punkte der Aufgabe eingehen, sonst verliert man Punkte.', tr: 'Aynen. Görevdeki tüm maddelere değinmek gerekiyor, yoksa puan kaybediliyor.' },
            { speaker: 'Hannelore', de: 'Beim Forumsbeitrag weiß ich nie, wie ich anfangen soll.', tr: 'Forum yazısında nasıl başlayacağımı hiç bilmiyorum.' },
            { speaker: 'Lorenz', de: 'Ich schreibe zuerst meinen Standpunkt: „Meiner Meinung nach …“. Dann ein Argument mit Beispiel, dann „Einerseits … andererseits …“.', tr: 'Önce tutumumu yazıyorum: "Bana göre …". Sonra örnekli bir argüman, sonra "Bir yandan … öte yandan …".' },
            { speaker: 'Hannelore', de: 'Und am Schluss? Ich hätte letztes Mal fast den Schluss vergessen.', tr: 'Peki sonda? Geçen sefer sonucu neredeyse unutuyordum.' },
            { speaker: 'Lorenz', de: '„Alles in allem …“ – und bei der formellen Nachricht die richtige Grußformel: „Mit freundlichen Grüßen“.', tr: '"Sonuç olarak …" — resmî mesajda da doğru kapanış kalıbı: "Saygılarımla".' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Ein Beispiel-Forumsbeitrag',
          textDe:
            'Thema: Sollten Kinder schon in der Volksschule ein eigenes Handy haben? – Meiner Meinung nach ist das zu früh. Einerseits kann ein Handy praktisch sein, denn Eltern können ihre Kinder jederzeit erreichen. Andererseits verbringen viele Kinder schon jetzt zu viel Zeit vor Bildschirmen, sodass sie weniger draußen spielen. Außerdem gibt es im Internet Inhalte, die für Kinder nicht geeignet sind. Ein einfaches Handy nur zum Telefonieren wäre ein guter Kompromiss. Alles in allem finde ich, dass ein Smartphone erst ab etwa zwölf Jahren sinnvoll ist. (83 Wörter)',
          textTr:
            'Konu: Çocukların ilkokulda kendi telefonu olmalı mı? — Bana göre bu çok erken. Bir yandan telefon pratik olabilir, çünkü ebeveynler çocuklarına her an ulaşabilir. Öte yandan birçok çocuk şimdiden ekran başında çok fazla zaman geçiriyor, bu yüzden dışarıda daha az oynuyor. Ayrıca internette çocuklara uygun olmayan içerikler var. Sadece konuşmaya yarayan basit bir telefon iyi bir orta yol olurdu. Sonuç olarak akıllı telefonun ancak on iki yaş civarından itibaren anlamlı olduğunu düşünüyorum. (83 kelime)',
          questions: [
            { q: 'Welchen Kompromiss schlägt der Autor vor?', a: 'Ein einfaches Handy nur zum Telefonieren.' },
            { q: 'Mit welchem Ausdruck beginnt der Schluss?', a: 'Mit „Alles in allem“.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Meiner Meinung nach ist das zu früh.', answer: 'Meiner Meinung nach ist das zu früh.', tr: 'Bana göre bu çok erken.' },
            { kind: 'fill', promptMd: '"Bunu bilseydim daha erken gelirdim." → Wenn ich das gewusst ___, wäre ich früher gekommen.', blanks: [{ answer: 'hätte' }] },
            { kind: 'fill', promptMd: '"Ne kadar çok pratik yaparsan o kadar emin olursun." → Je mehr du übst, ___ sicherer wirst du.', blanks: [{ answer: 'desto', alts: ['umso'] }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Man muss auf alle ___ der Aufgabe eingehen.', blanks: [{ answer: 'Punkte' }], audioText: 'Man muss auf alle Punkte der Aufgabe eingehen, sonst verliert man Punkte.', hint: 'Görevdeki tüm maddelere değinmek gerekiyor.' },
            { kind: 'mc', promptMd: '"Ich bleibe zu Hause, ___ ich bin krank."', options: ['denn', 'weil', 'deshalb'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Ich lerne viel, ___ die Prüfung zu bestehen."', options: ['um', 'damit', 'dass'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Yazar akıllı telefonu hangi yaştan itibaren anlamlı buluyor?', options: ['Yaklaşık 12 yaş', '6 yaş', '18 yaş'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Daha erken başlamalıydım."', answer: 'Ich hätte früher anfangen sollen', alts: ['Ich hätte früher beginnen sollen', 'Ich hätte eher anfangen sollen'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Einleitung', right: 'giriş' }, { left: 'der Schluss', right: 'sonuç' }, { left: 'der Standpunkt', right: 'tutum' }, { left: 'die Wortzahl', right: 'kelime sayısı' }, { left: 'die Grußformel', right: 'kapanış kalıbı' }] },
            { kind: 'order', promptMd: '„Sonuç olarak bunun çok erken olduğunu düşünüyorum.“', words: ['Alles', 'in', 'allem', 'finde', 'ich,', 'dass', 'das', 'zu', 'früh', 'ist.'], answer: 'Alles in allem finde ich, dass das zu früh ist.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Lorenz forum yazısına nasıl başlıyor?', audioText: 'Ich schreibe zuerst meinen Standpunkt: Meiner Meinung nach …', options: ['Önce kendi tutumunu yazarak', 'Bir soruyla', 'Bir selamlamayla'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Ein einfaches Handy nur zum Telefonieren wäre ein guter Kompromiss.', statement: 'Der Autor ist gegen jedes Handy für Kinder.', answer: false, explanation: 'basit bir telefonu iyi bir orta yol olarak görüyor → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: '"Herkes en az bir yabancı dil öğrenmeli mi?" konusunda 1–2 dakika görüşünü söyle: tutumun, iki argüman (bir yandan / öte yandan), bir örnek ve sonuç. En az bir weil, bir sodass ve bir Konjunktiv II kullan.',
          modelPhrases: [
            'Meiner Meinung nach sollte jeder eine Fremdsprache lernen. = Bana göre herkes bir yabancı dil öğrenmeli.',
            'Einerseits findet man leichter Arbeit, andererseits kostet es viel Zeit. = Bir yandan daha kolay iş bulunur, öte yandan çok zaman alır.',
            'Ich lerne Deutsch, sodass ich mich jetzt besser im Alltag zurechtfinde. = Almanca öğreniyorum, böylece artık günlük hayatta daha iyi idare ediyorum.',
            'Alles in allem wäre das Leben ohne Sprachen ärmer. = Sonuç olarak dilsiz hayat daha fakir olurdu.',
          ],
        },
        {
          type: 'task',
          instruction: 'Sınav provası (yaklaşık 80 kelime): Bir arkadaşın yakında senin şehrine taşınıyor. Ona bir e-posta yaz: sevindiğini söyle, şehrinde neyi beğendiğini anlat, ilk haftalar için iki öneri ver ve bir buluşma öner. Sonra kelimelerini say: tüm maddeler var mı, giriş ve kapanış kalıbı doğru mu?',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Fiil nereye gider?',
              buckets: ['fiil sonda (yan cümle)', 'fiil hemen sonra (ana cümle)'],
              items: [{ text: 'weil', bucket: 0 }, { text: 'obwohl', bucket: 0 }, { text: 'dass', bucket: 0 }, { text: 'deshalb', bucket: 1 }, { text: 'trotzdem', bucket: 1 }, { text: 'danach', bucket: 1 }],
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Daha çok zamanım olsaydı daha çok seyahat ederdim.“',
              sentence: 'Wenn ich mehr Zeit habe, würde ich mehr reisen.',
              wrongIndex: 4,
              fix: 'hätte',
              explanation: 'Gerçek dışı koşul: hätte … würde.',
            },
            {
              kind: 'spot',
              sentence: 'Ich lerne Deutsch, denn ich in Wien arbeiten möchte.',
              wrongIndex: 3,
              fix: 'weil',
              alts: ['da'],
              explanation: 'Fiil sonda → weil (veya da); denn ile normal sıra gelir.',
            },
            {
              kind: 'spot',
              promptMd: 'Kibar istek.',
              sentence: 'Ich wurde gern ein Zimmer reservieren.',
              wrongIndex: 1,
              fix: 'würde',
              explanation: 'Kibar istek: würde; wurde geçmiş zamandır.',
            },
            {
              kind: 'speak',
              text: 'Wenn ich mehr Zeit hätte, würde ich mehr reisen.',
              tr: 'Daha çok zamanım olsaydı daha çok seyahat ederdim.',
            },
            {
              kind: 'speak',
              text: 'Könnten Sie mir bitte helfen?',
              tr: 'Bana yardım edebilir misiniz lütfen?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'b1-m13-l3',
      order: 3,
      title: 'Tekrar 3 + Sprechen: Birlikte Plan, Sunum, Geri Bildirim',
      canDo: 'Edatlı fiilleri, lassen’ı, Partizip sıfatlarını ve dönüşlü fiilleri tekrar edip bir partnerle birlikte plan yapabilir, kısa bir sunum yapabilir ve bir sunuma soru sorup geri bildirim verebilirim.',
      estMinutes: 16,
      blocks: [
        {
          type: 'vocab',
          title: 'Sınav kelimeleri 3',
          items: [
            { de: 'die Präsentation', tr: 'sunum', pron: 'pre-zen-ta-tsyoon', article: 'die', plural: 'die Präsentationen' },
            { de: 'die Folie', tr: 'slayt', pron: 'foolye', article: 'die', plural: 'die Folien' },
            { de: 'die Gliederung', tr: 'ana hatlar, bölüm planı', pron: 'gliidırung', article: 'die', plural: 'die Gliederungen' },
            { de: 'der Gesprächspartner', tr: 'konuşma partneri (erkek)', pron: 'gı-şpreehs-partnır', article: 'der', plural: 'die Gesprächspartner' },
            { de: 'die Gesprächspartnerin', tr: 'konuşma partneri (kadın)', pron: 'gı-şpreehs-partnırin', article: 'die', plural: 'die Gesprächspartnerinnen' },
            { de: 'nachfragen', tr: '(anlamadığını) tekrar sormak', pron: 'naah-fraagın' },
            { de: 'unterbrechen', tr: 'sözünü kesmek, ara vermek', pron: 'untır-brehın' },
            { de: 'zusammenfassen', tr: 'özetlemek', pron: 'tsu-zamın-fasın' },
            { de: 'abwägen', tr: 'tartmak, artıyı eksiyi karşılaştırmak', pron: 'ap-veegın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Tekrar: edatlı fiiller, lassen, Partizip, dönüşlü fiiller',
          explanationMd:
            '**Edatlı fiiller** (Modül 6): *sprechen über, sich interessieren für, warten auf* — şey için **da(r)- / wo(r)-**: *Darüber möchte ich sprechen. Worüber?* · kişi için edat + zamir: *mit ihr, auf ihn*. **lassen** (Modül 10): yaptırmak / izin vermek: *Ich **lasse** mein Fahrrad **reparieren**.* · Perfekt’te çift mastar: *Ich habe es reparieren **lassen**.* **Partizip sıfat** (Modül 11): *das **lachende** Publikum* (Partizip I, süren) · *das **renovierte** Museum* (Partizip II, bitmiş). **Dönüşlü fiil + edat** (Modül 12): *sich freuen **auf / über**, sich ärgern **über***, başka Akk nesne varsa *mir / dir*. Konuşmada kalıplar: *Was hältst du davon, wenn …? · Wollen wir lieber …? · Darf ich kurz unterbrechen? · Habe ich dich richtig verstanden, dass …?*',
          tables: [
            {
              headers: ['Görev', 'Kalıp', 'Türkçe'],
              rows: [
                ['öneri', 'Was hältst du davon, wenn wir …?', '… yapsak ne dersin?'],
                ['karşı öneri', 'Ich hätte eine andere Idee: …', 'Başka bir fikrim var: …'],
                ['uzlaşma', 'Gut, dann machen wir es so.', 'Tamam, öyle yapalım.'],
                ['sunum girişi', 'In meiner Präsentation geht es um …', 'Sunumum … hakkında'],
                ['soru / geri bildirim', 'Mich würde interessieren, ob …', '… merak ediyorum'],
              ],
            },
          ],
          examples: [
            { de: 'Darüber habe ich mich auch schon oft geärgert.', tr: 'Ben de buna sık sık kızdım.' },
            { de: 'Wir könnten die Torte beim Bäcker machen lassen.', tr: 'Pastayı fırına yaptırabiliriz.' },
            { de: 'Auf der letzten Folie sehen Sie die wichtigsten Ergebnisse zusammengefasst.', tr: 'Son slaytta en önemli sonuçları özetlenmiş olarak görüyorsunuz.' },
          ],
          pitfalls: [
            'Şey → darüber/worauf, kişi → über ihn/auf wen: Ich warte auf ihn (darauf ✗, kişi için).',
            'lassen Perfekt: Ich habe das Auto reparieren lassen (… reparieren gelassen ✗).',
            'Sunumda dinleyicilere Sie ya da ihr — sınavda partnerinle konuşurken genelde du; tutarlı ol.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Sınav provası, Teil 1: birlikte bir veda partisi planlamak',
          register: 'informell',
          lines: [
            { speaker: 'Hedwig', de: 'Unsere Kursleiterin geht in Pension. Was hältst du davon, wenn wir eine kleine Abschiedsfeier im Kursraum machen?', tr: 'Kurs hocamız emekli oluyor. Kurs odasında küçük bir veda partisi yapsak ne dersin?' },
            { speaker: 'Alois', de: 'Gute Idee! Wann passt es dir? Ich hätte am Freitag nach dem Unterricht Zeit.', tr: 'İyi fikir! Ne zaman uygun? Ben cuma dersten sonra müsaitim.' },
            { speaker: 'Hedwig', de: 'Freitag ist gut. Sollen wir selbst kochen oder lieber etwas bestellen?', tr: 'Cuma iyi. Kendimiz mi yemek yapalım yoksa bir şey mi sipariş edelim?' },
            { speaker: 'Alois', de: 'Jeder bringt etwas mit, und die Torte lassen wir beim Bäcker machen. Darf ich kurz etwas fragen – weiß sie schon davon?', tr: 'Herkes bir şey getirsin, pastayı da fırına yaptıralım. Kısaca bir şey sorabilir miyim — onun bundan haberi var mı?' },
            { speaker: 'Hedwig', de: 'Nein, es soll eine Überraschung sein. Habe ich dich richtig verstanden: Du kümmerst dich um die Torte?', tr: 'Hayır, sürpriz olsun. Seni doğru anladım mı: Pastayla sen ilgileniyorsun?' },
            { speaker: 'Alois', de: 'Genau. Und du schreibst die Einladung an die anderen. Dann machen wir es so!', tr: 'Aynen. Sen de diğerlerine daveti yazıyorsun. O zaman öyle yapalım!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Eine Beispiel-Präsentation (Gliederung)',
          textDe:
            'Thema: „Ehrenamt – Zeit für andere?“ Folie 1, Einleitung: „In meiner Präsentation geht es um das Ehrenamt. Zuerst erzähle ich von meinen Erfahrungen, dann spreche ich über die Situation in meinem Heimatland, danach über Vor- und Nachteile, und am Ende sage ich meine Meinung.“ Folie 2: Seit einem Jahr helfe ich einmal pro Woche in einer Lernhilfe für Kinder. Folie 3: In meinem Heimatland engagieren sich viele Menschen eher in der Familie als in Vereinen. Folie 4: Einerseits lernt man neue Leute kennen, andererseits bleibt weniger Freizeit. Folie 5, Schluss: „Ich finde, dass sich jede Stunde lohnt. Vielen Dank fürs Zuhören! Haben Sie noch Fragen?“',
          textTr:
            'Konu: "Gönüllülük — başkalarına zaman ayırmak mı?" Slayt 1, giriş: "Sunumum gönüllülük hakkında. Önce kendi deneyimlerimi anlatacağım, sonra memleketimdeki durumdan, ardından avantaj ve dezavantajlardan bahsedeceğim ve sonunda görüşümü söyleyeceğim." Slayt 2: Bir yıldır haftada bir kez çocuklar için bir ders destek grubunda yardım ediyorum. Slayt 3: Memleketimde birçok insan derneklerden çok ailede gönüllü katkı veriyor. Slayt 4: Bir yandan yeni insanlarla tanışılıyor, öte yandan daha az boş zaman kalıyor. Slayt 5, sonuç: "Bence her saat buna değer. Dinlediğiniz için teşekkürler! Sorunuz var mı?"',
          questions: [
            { q: 'Wie viele Teile hat die Präsentation?', a: 'Fünf Folien: Einleitung, Erfahrung, Heimatland, Vor- und Nachteile, Schluss.' },
            { q: 'Wie endet die Präsentation?', a: 'Mit der Meinung, einem Dank und der Frage nach Fragen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'In meiner Präsentation geht es um das Ehrenamt.', answer: 'In meiner Präsentation geht es um das Ehrenamt.', tr: 'Sunumum gönüllülük hakkında.' },
            { kind: 'fill', promptMd: '"Bisikletimi tamir ettiriyorum." → Ich ___ mein Fahrrad reparieren.', blanks: [{ answer: 'lasse' }] },
            { kind: 'fill', promptMd: '"Bunun hakkında konuşmak istiyorum." → ___ möchte ich sprechen.', blanks: [{ answer: 'Darüber' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Darf ich kurz ___ ?', blanks: [{ answer: 'unterbrechen' }], audioText: 'Darf ich kurz unterbrechen?', hint: 'Kısaca araya girebilir miyim?' },
            { kind: 'mc', promptMd: '"Ich habe das Auto reparieren ___ ."', options: ['lassen', 'gelassen', 'lässt'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Ich warte schon lange auf ___ ." (kişi: Paul)', options: ['ihn', 'darauf', 'worauf'], correctIndex: 0 },
            { kind: 'mc', promptMd: '(Okuma) Sunumun 4. slaytında ne var?', options: ['Avantajlar ve dezavantajlar', 'Kişisel deneyim', 'Teşekkür'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Cuma günü bir parti yapsak ne dersin?"', answer: 'Was hältst du davon, wenn wir am Freitag eine Party machen', alts: ['Was hältst du davon, wenn wir am Freitag eine Feier machen', 'Was hältst du davon, am Freitag eine Party zu machen', 'Wie wäre es, wenn wir am Freitag eine Party machen'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Präsentation', right: 'sunum' }, { left: 'die Folie', right: 'slayt' }, { left: 'die Gliederung', right: 'ana hatlar' }, { left: 'nachfragen', right: 'tekrar sormak' }, { left: 'zusammenfassen', right: 'özetlemek' }] },
            { kind: 'order', promptMd: '„Seni doğru anladım mı?“', words: ['Habe', 'ich', 'dich', 'richtig', 'verstanden?'], answer: 'Habe ich dich richtig verstanden?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Pastayı kim ayarlıyor?', audioText: 'Jeder bringt etwas mit, und die Torte lassen wir beim Bäcker machen.', options: ['Fırına yaptırıyorlar', 'Hedwig kendisi yapıyor', 'Kurs hocası getiriyor'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Nein, es soll eine Überraschung sein.', statement: 'Die Kursleiterin weiß schon von der Feier.', answer: false, explanation: 'sürpriz olacak, haberi yok → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Sınav provası: "Boş zaman — daha fazla mı spor, daha fazla mı dinlenme?" konusunda 3 dakikalık kısa bir sunum yap: giriş + plan, kendi deneyimin, memleketindeki durum, avantaj/dezavantaj, görüşün ve teşekkür. Sonra kendi sunumuna bir soru yaz ve cevapla.',
          modelPhrases: [
            'In meiner Präsentation geht es um Freizeit. = Sunumum boş zaman hakkında.',
            'Zuerst erzähle ich von meinen Erfahrungen, danach spreche ich über Vor- und Nachteile. = Önce deneyimlerimi anlatacağım, ardından avantaj ve dezavantajlardan bahsedeceğim.',
            'In meinem Heimatland treffen sich viele Leute am Wochenende mit der Familie. = Memleketimde birçok insan hafta sonu aileyle buluşur.',
            'Vielen Dank fürs Zuhören! Haben Sie noch Fragen? = Dinlediğiniz için teşekkürler! Sorunuz var mı?',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'B1 sınavları hakkında',
          bodyMd:
            'Avusturya’da B1 seviyesini belgeleyen yaygın sınavlar arasında **ÖSD Zertifikat B1**, **Goethe-Zertifikat B1** ve **ÖIF Integrationsprüfung B1** bulunur. B1 sınavları genellikle **Lesen, Hören, Schreiben** ve **Sprechen** bölümlerinden oluşur; konuşma bölümü çoğu zaman bir partnerle yapılır (birlikte plan yapmak, kısa sunum, sorular). B1 belgesi, örneğin **Integrationsvereinbarung** ya da **vatandaşlık** gibi resmî süreçlerde istenebilir — ancak hangi sınavın hangi süreç için kabul edildiği, bölümlerin ayrı ayrı alınıp alınamayacağı, puanlama ve ücretler değişebilir. Bu uygulamadaki sınav provaları özgün alıştırmalardır, resmî sınav değildir; güncel bilgi için her zaman sınav kurumlarının ve ilgili makamların resmî sayfalarına bakın.',
        },
        {
          type: 'task',
          instruction: 'Sınav provası (yaklaşık 40 kelime): Kursundaki bir gezi için kurs yöneticisine (Frau Berger) resmî bir mesaj yaz: geziye katılamayacağını bildir, nedenini söyle ve özür dile. Doğru hitap (Sehr geehrte Frau Berger,) ve kapanış kalıbı (Mit freundlichen Grüßen) kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Hangi edat?',
              buckets: ['auf', 'über', 'an'],
              items: [{ text: 'warten ___', bucket: 0 }, { text: 'sich freuen ___ (gelecek)', bucket: 0 }, { text: 'sich ärgern ___', bucket: 1 }, { text: 'sprechen ___ (konu)', bucket: 1 }, { text: 'denken ___', bucket: 2 }, { text: 'teilnehmen ___', bucket: 2 }],
            },
            {
              kind: 'spot',
              sentence: 'Ich warte schon lange für den Bus.',
              wrongIndex: 4,
              fix: 'auf',
              explanation: 'warten auf + Akkusativ.',
            },
            {
              kind: 'spot',
              sentence: 'Wir haben das Dach reparieren gelassen.',
              wrongIndex: 5,
              fix: 'lassen',
              explanation: 'Perfekt: haben … reparieren lassen (çift mastar).',
            },
            {
              kind: 'spot',
              sentence: 'Ich denke oft an meinem Urlaub.',
              wrongIndex: 4,
              fix: 'meinen',
              explanation: 'denken an + Akkusativ: an meinen Urlaub.',
            },
            {
              kind: 'speak',
              text: 'Ich interessiere mich für Musik.',
              tr: 'Müzikle ilgileniyorum.',
            },
            {
              kind: 'speak',
              text: 'Ich warte schon lange auf dich.',
              tr: 'Uzun zamandır seni bekliyorum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'b1-m13-test',
    title: 'B1 Final Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"Nachdem er die E-Mail geschrieben ___, ging er nach Hause."', options: ['hatte', 'hat', 'wird'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Die Frau, ___ Sohn in meiner Klasse ist, arbeitet im Spital."', options: ['deren', 'dessen', 'die'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Köprü 1950’de inşa edildi." → Die Brücke ___ 1950 gebaut.', blanks: [{ answer: 'wurde' }] },
      { kind: 'mc', promptMd: '"___ des schlechten Wetters fand das Fest statt."', options: ['Trotz', 'Obwohl', 'Trotzdem'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Ich spare Geld, ___ ich mir ein Auto kaufen kann."', options: ['damit', 'um', 'denn'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Ne kadar erken başlarsan o kadar rahat olursun." → Je früher du anfängst, ___ entspannter bist du.', blanks: [{ answer: 'desto', alts: ['umso'] }] },
      { kind: 'mc', promptMd: '"Wenn ich mehr Zeit gehabt ___, wäre ich mitgekommen."', options: ['hätte', 'würde', 'wäre'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Er spricht ___ Deutsch ___ Englisch." (hem … hem de)', options: ['sowohl … als auch', 'weder … noch', 'entweder … oder'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Neyi bekliyorsun?" → ___ wartest du?', blanks: [{ answer: 'Worauf' }] },
      { kind: 'mc', promptMd: '"Ich habe meine Haare schneiden ___ ."', options: ['lassen', 'gelassen', 'zu lassen'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Das ___ Kind lachte laut." (spielen, Partizip I)', options: ['spielende', 'gespielte', 'spielte'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"Hafta sonunu dört gözle bekliyorum."', answer: 'Ich freue mich auf das Wochenende', alts: ['Ich freue mich aufs Wochenende', 'Ich freue mich schon auf das Wochenende', 'Ich freue mich schon aufs Wochenende'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'überfliegen', right: 'göz gezdirmek' }, { left: 'die Einleitung', right: 'giriş' }, { left: 'die Folie', right: 'slayt' }, { left: 'zusammenfassen', right: 'özetlemek' }] },
      { kind: 'order', promptMd: '„Daha erken başlamalıydım.“', words: ['Ich', 'hätte', 'früher', 'anfangen', 'sollen.'], answer: 'Ich hätte früher anfangen sollen.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Alois ne zaman müsait?', audioText: 'Ich hätte am Freitag nach dem Unterricht Zeit.', options: ['Cuma dersten sonra', 'Cumartesi sabah', 'Pazartesi akşam'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Experten empfehlen deshalb feste Bürotage, an denen das ganze Team anwesend ist.', statement: 'Experten empfehlen, nie ins Büro zu gehen.', answer: false, explanation: 'tüm ekibin geldiği sabit ofis günleri öneriliyor → falsch.' },
    ],
  },
};
