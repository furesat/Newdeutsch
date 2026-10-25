import type { Module } from '@/types/content';

// A2 · Modül 7 — kelime seçimi Goethe-Zertifikat A2 kelime listesi kapsamında (+ Matura/Integrationskurs gibi Avusturya terimleri); cümleler özgün.
export const a2m07: Module = {
  id: 'a2-m07',
  order: 7,
  title: 'Eğitim ve Dil Öğrenmek',
  titleDe: 'Schule & Lernen',
  goal: 'Okul hayatımı geçmiş zamanla (konnte, musste, durfte) anlatabilir, neden Almanca öğrendiğimi "um … zu" ile söyleyebilir, öğrenme yöntemlerimi "deshalb / trotzdem" ile bağlayabilirim.',
  icon: 'GraduationCap',
  lessons: [
    {
      id: 'a2-m07-l1',
      order: 1,
      title: 'Okul Yıllarım: konnte, musste, durfte',
      canDo: 'Okul zamanımda neyi yapabildiğimi, yapmak zorunda olduğumu ve yapmama izin verilmediğini anlatabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Okul',
          items: [
            { de: 'die Grundschule', tr: 'ilkokul', pron: 'grunt-şuule', article: 'die', plural: 'die Grundschulen' },
            { de: 'das Gymnasium', tr: 'lise (üniversiteye hazırlayan)', pron: 'gümnaazium', article: 'das', plural: 'die Gymnasien' },
            { de: 'die Matura', tr: 'lise bitirme sınavı (AT, CH); DE: das Abitur', pron: 'matuura', article: 'die' },
            { de: 'das Lieblingsfach', tr: 'en sevdiğim ders', pron: 'liiblings-fah', article: 'das', plural: 'die Lieblingsfächer' },
            { de: 'das Heft', tr: 'defter', pron: 'heft', article: 'das', plural: 'die Hefte' },
            { de: 'die Ferien', tr: 'tatil (okul tatili, çoğul)', pron: 'feeriın' },
            { de: 'fleißig', tr: 'çalışkan', pron: 'flaysih' },
            { de: 'faul', tr: 'tembel', pron: 'faul' },
            { de: 'durchfallen', tr: 'sınavda kalmak', pron: 'durh-falın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Modal fiiller Präteritum’da',
          explanationMd:
            'Geçmişte modal fiiller neredeyse hep **Präteritum** ile söylenir (Perfekt yerine): *Ich **konnte** gut rechnen.* Kural: umlaut düşer, araya **-te** gelir; **ich** ve **er/sie/es** aynıdır ve sonda **-e** biter. *wollen → wollte*, *sollen → sollte*. Asıl fiil yine **sonda**, mastar: *Wir **mussten** jeden Tag eine Uniform **tragen**.*',
          tables: [
            {
              headers: ['Mastar', 'ich / er / sie', 'du', 'wir / sie / Sie'],
              rows: [
                ['können', 'konnte', 'konntest', 'konnten'],
                ['müssen', 'musste', 'musstest', 'mussten'],
                ['dürfen', 'durfte', 'durftest', 'durften'],
                ['wollen', 'wollte', 'wolltest', 'wollten'],
                ['sollen', 'sollte', 'solltest', 'sollten'],
              ],
            },
          ],
          examples: [
            { de: 'In der Grundschule konnte ich schon gut lesen.', tr: 'İlkokulda zaten iyi okuyabiliyordum.' },
            { de: 'Wir durften im Unterricht kein Handy benutzen.', tr: 'Derste telefon kullanmamıza izin verilmiyordu.' },
            { de: 'Als Kind wollte ich Pilotin werden.', tr: 'Çocukken pilot olmak istiyordum.' },
          ],
          pitfalls: [
            'Umlaut yok: konnte (könnte değil — o "-ebilirdi" anlamında, B1).',
            'ich musste / er musste: ikisinde de -t yok sonda.',
            'ihr konntet, ihr musstet: -et.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Okul anıları üzerine sohbet',
          register: 'informell',
          lines: [
            { speaker: 'Jonas', de: 'Was war dein Lieblingsfach in der Schule?', tr: 'Okulda en sevdiğin ders neydi?' },
            { speaker: 'Gülben', de: 'Englisch. Ich konnte schon mit zwölf Jahren Filme auf Englisch sehen.', tr: 'İngilizce. On iki yaşında İngilizce film izleyebiliyordum.' },
            { speaker: 'Jonas', de: 'Toll! Ich war in Mathe ganz schlecht. Ich musste im Sommer Nachhilfe nehmen.', tr: 'Harika! Ben matematikte çok kötüydüm. Yazın özel ders almak zorunda kaldım.' },
            { speaker: 'Gülben', de: 'Durftet ihr in der Pause das Schulgelände verlassen?', tr: 'Teneffüste okul bahçesinden çıkmanıza izin var mıydı?' },
            { speaker: 'Jonas', de: 'Nein, das durften wir erst im Gymnasium.', tr: 'Hayır, buna ancak lisede izin vardı.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe:
            'Liesl ist in einem kleinen Dorf in Tirol zur Schule gegangen. Die Grundschule hatte nur zwei Klassen. Im Winter mussten die Kinder oft mit dem Bus fahren, weil viel Schnee lag. Liesl war sehr fleißig, ihr Lieblingsfach war Biologie. Nach der Matura wollte sie zuerst Ärztin werden, aber dann hat sie eine Lehre als Gärtnerin gemacht.',
          textTr:
            'Liesl Tirol’de küçük bir köyde okula gitti. İlkokulda sadece iki sınıf vardı. Kışın çok kar olduğu için çocuklar sık sık otobüsle gitmek zorundaydı. Liesl çok çalışkandı, en sevdiği ders biyolojiydi. Lise bitirme sınavından sonra önce doktor olmak istedi ama sonra bahçıvanlık çıraklık eğitimi yaptı.',
          questions: [
            { q: 'Warum mussten die Kinder im Winter mit dem Bus fahren?', a: 'Weil viel Schnee lag.' },
            { q: 'Was wollte Liesl nach der Matura zuerst werden?', a: 'Ärztin.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'In der Grundschule konnte ich schon gut lesen.', answer: 'In der Grundschule konnte ich schon gut lesen.', tr: 'İlkokulda zaten iyi okuyabiliyordum.' },
            { kind: 'fill', promptMd: '"Her gün erken kalkmak zorundaydık." → Wir ___ jeden Tag früh aufstehen.', blanks: [{ answer: 'mussten' }] },
            { kind: 'fill', promptMd: '"Çocukken pilot olmak istiyordum." → Als Kind ___ ich Pilotin werden.', blanks: [{ answer: 'wollte' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Im Unterricht ___ wir kein Handy benutzen.', blanks: [{ answer: 'durften' }], audioText: 'Im Unterricht durften wir kein Handy benutzen.', hint: 'Derste telefon kullanmamıza izin yoktu.' },
            { kind: 'mc', promptMd: '"du" ile können, Präteritum:', options: ['konntest', 'konnte', 'konntet'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'Doğru cümle hangisi?', options: ['Ich musste viel lernen.', 'Ich musste viel gelernt.', 'Ich muss viel gelernt.'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Okulda iyi resim yapabiliyordum."', answer: 'In der Schule konnte ich gut zeichnen', alts: ['Ich konnte in der Schule gut zeichnen'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Grundschule', right: 'ilkokul' }, { left: 'das Lieblingsfach', right: 'en sevdiğim ders' }, { left: 'fleißig', right: 'çalışkan' }, { left: 'durchfallen', right: 'sınavda kalmak' }, { left: 'das Heft', right: 'defter' }] },
            { kind: 'order', promptMd: '„Buna ancak lisede izin vardı.“', words: ['Das', 'durften', 'wir', 'erst', 'im', 'Gymnasium.'], answer: 'Das durften wir erst im Gymnasium.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Konuşan kişi yazın ne yapmak zorundaydı?', audioText: 'Ich war in Mathe schlecht, deshalb musste ich im Sommer Nachhilfe nehmen.', options: ['Özel ders almak', 'Okulu değiştirmek', 'Tatile gitmek'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Liesl war sehr fleißig, ihr Lieblingsfach war Biologie.', statement: 'Liesl mochte Biologie nicht.', answer: false, explanation: 'Lieblingsfach = en sevdiği ders → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Okul yıllarını anlat: en sevdiğin ders, yapabildiğin, yapmak zorunda olduğun ve izin verilmeyen bir şey.',
          modelPhrases: [
            'Mein Lieblingsfach war Geschichte. = En sevdiğim ders tarihti.',
            'Ich konnte gut Fußball spielen. = İyi futbol oynayabiliyordum.',
            'Wir mussten eine Uniform tragen. = Üniforma giymek zorundaydık.',
            'Wir durften im Unterricht nicht essen. = Derste yemek yememize izin yoktu.',
          ],
        },
        {
          type: 'task',
          instruction: 'Okul zamanın hakkında 5 cümle yaz; konnte, musste, durfte ve wollte’yi en az birer kez kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Şimdiki zaman mı, geçmiş mi?',
              buckets: ['Präsens', 'Präteritum'],
              items: [{ text: 'ich kann', bucket: 0 }, { text: 'ich muss', bucket: 0 }, { text: 'ich darf', bucket: 0 }, { text: 'ich will', bucket: 0 }, { text: 'ich konnte', bucket: 1 }, { text: 'ich musste', bucket: 1 }, { text: 'ich durfte', bucket: 1 }, { text: 'ich wollte', bucket: 1 }],
              explanation: 'Präteritum: umlaut düşer, -te eklenir (können → konnte).',
            },
            {
              kind: 'spot',
              sentence: 'Früher könnte ich nicht schwimmen.',
              wrongIndex: 1,
              fix: 'konnte',
              explanation: 'Geçmiş: konnte (könnte = -abilirdim, kibar/varsayım).',
            },
            {
              kind: 'spot',
              sentence: 'Als Kind musst ich früh aufstehen.',
              wrongIndex: 2,
              fix: 'musste',
              explanation: 'Geçmiş: ich musste.',
            },
            {
              kind: 'spot',
              sentence: 'Wir dürften in der Schule keine Handys benutzen.',
              wrongIndex: 1,
              fix: 'durften',
              explanation: 'Geçmiş: wir durften (umlaut yok).',
            },
            {
              kind: 'speak',
              text: 'In der Schule musste ich jeden Tag Hausaufgaben machen.',
              tr: 'Okulda her gün ödev yapmak zorundaydım.',
            },
            {
              kind: 'speak',
              text: 'Als Kind konnte ich gut rechnen.',
              tr: 'Çocukken iyi hesap yapabiliyordum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m07-l2',
      order: 2,
      title: 'Neden Almanca? um … zu',
      canDo: 'Bir dil kursuna nasıl kaydolduğumu ve Almancayı hangi amaçla öğrendiğimi "um … zu" ile anlatabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Dil kursu',
          items: [
            { de: 'der Integrationskurs', tr: 'uyum kursu (dil + yönelim)', pron: 'integratsioons-kurs', article: 'der', plural: 'die Integrationskurse' },
            { de: 'die Volkshochschule', tr: 'halk eğitim merkezi (VHS)', pron: 'folks-hooh-şuule', article: 'die', plural: 'die Volkshochschulen' },
            { de: 'sich anmelden (für)', tr: 'kaydolmak', pron: 'zih an-meldın' },
            { de: 'die Gebühr', tr: 'ücret, harç', pron: 'gebüür', article: 'die', plural: 'die Gebühren' },
            { de: 'der Anfänger', tr: 'yeni başlayan (erkek); die Anfängerin (kadın)', pron: 'an-fengır', article: 'der', plural: 'die Anfänger' },
            { de: 'sich vorbereiten (auf)', tr: '-e hazırlanmak', pron: 'zih foor-be-raytın' },
            { de: 'mündlich', tr: 'sözlü', pron: 'münt-lih' },
            { de: 'schriftlich', tr: 'yazılı', pron: 'şrift-lih' },
            { de: 'das Zertifikat', tr: 'sertifika', pron: 'tsertifikaat', article: 'das', plural: 'die Zertifikate' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 um … zu + mastar (amaç)',
          explanationMd:
            '**um … zu** = "-mek için". Yan cümle virgülle başlar, **zu + mastar en sonda**: *Ich lerne Deutsch, **um** in Österreich **zu arbeiten**.* Ayrılabilen fiilde **zu ortaya** girer: *um früh auf**zu**stehen*. Sadece **iki cümlenin öznesi aynıysa** kullanılır. Sorusu: **Wozu?** / **Warum?**',
          tables: [
            {
              headers: ['Ana cümle', 'um … zu + mastar'],
              rows: [
                ['Ich lerne Deutsch,', 'um in Österreich zu arbeiten.'],
                ['Ich gehe in die Bibliothek,', 'um in Ruhe zu lernen.'],
                ['Sie macht einen Kurs,', 'um das Zertifikat zu bekommen.'],
                ['Ich stehe um 6 Uhr auf,', 'um vor der Arbeit zu üben.'],
              ],
            },
          ],
          examples: [
            { de: 'Wozu brauchst du das Zertifikat? – Um eine bessere Stelle zu finden.', tr: 'Sertifikaya ne için ihtiyacın var? – Daha iyi bir iş bulmak için.' },
            { de: 'Ich höre Podcasts, um die Aussprache zu trainieren.', tr: 'Telaffuzu çalıştırmak için podcast dinliyorum.' },
          ],
          pitfalls: [
            'zu en sonda: …, um Deutsch zu lernen (um zu lernen Deutsch değil).',
            'Ayrılabilen fiil: anzurufen, aufzustehen, mitzukommen.',
            'Modal fiille kullanılmaz: um Deutsch lernen zu können (B1); A2’de basit tut.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Halk eğitim merkezinde kayıt',
          register: 'formell',
          lines: [
            { speaker: 'Mert', de: 'Guten Tag, ich möchte mich für einen Deutschkurs anmelden.', tr: 'İyi günler, bir Almanca kursuna kaydolmak istiyorum.' },
            { speaker: 'Frau Yılmaz', de: 'Gern. Sind Sie Anfänger, oder haben Sie schon Deutsch gelernt?', tr: 'Memnuniyetle. Yeni mi başlıyorsunuz, yoksa daha önce Almanca öğrendiniz mi?' },
            { speaker: 'Mert', de: 'Ich habe schon A1 gemacht. Jetzt möchte ich A2 lernen, um mich auf die Prüfung vorzubereiten.', tr: 'A1’i bitirdim. Şimdi sınava hazırlanmak için A2 öğrenmek istiyorum.' },
            { speaker: 'Frau Yılmaz', de: 'Der Kurs ist am Dienstag und Donnerstag am Abend. Die Prüfung hat einen schriftlichen und einen mündlichen Teil.', tr: 'Kurs salı ve perşembe akşamları. Sınavın yazılı ve sözlü bölümü var.' },
            { speaker: 'Mert', de: 'Wie hoch ist die Gebühr?', tr: 'Ücret ne kadar?' },
            { speaker: 'Frau Yılmaz', de: 'Hier steht alles auf dem Formular. Sie können online oder hier bezahlen.', tr: 'Her şey bu formda yazıyor. İnternetten ya da burada ödeyebilirsiniz.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Warum ich Deutsch lerne',
          textDe:
            'Ich heiße Fini und komme aus Brasilien. Seit einem Jahr lebe ich in Graz. Ich lerne Deutsch, um mit meinen Nachbarn zu sprechen und um später als Krankenpflegerin zu arbeiten. Ich besuche einen Abendkurs an der Volkshochschule. Am Wochenende sehe ich deutsche Serien, um mehr Wörter zu lernen. Im Juni möchte ich das A2-Zertifikat machen.',
          textTr:
            'Benim adım Fini, Brezilyalıyım. Bir yıldır Graz’da yaşıyorum. Komşularımla konuşmak ve ileride hemşire olarak çalışmak için Almanca öğreniyorum. Halk eğitim merkezinde bir akşam kursuna gidiyorum. Daha çok kelime öğrenmek için hafta sonları Almanca diziler izliyorum. Haziranda A2 sertifikasını almak istiyorum.',
          questions: [
            { q: 'Warum lernt Fini Deutsch?', a: 'Um mit den Nachbarn zu sprechen und später als Krankenpflegerin zu arbeiten.' },
            { q: 'Was macht sie am Wochenende?', a: 'Sie sieht deutsche Serien, um mehr Wörter zu lernen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich lerne Deutsch, um in Österreich zu arbeiten.', answer: 'Ich lerne Deutsch, um in Österreich zu arbeiten.', tr: 'Avusturya’da çalışmak için Almanca öğreniyorum.' },
            { kind: 'fill', promptMd: '"Huzur içinde öğrenmek için kütüphaneye gidiyorum." → Ich gehe in die Bibliothek, um in Ruhe zu ___ .', blanks: [{ answer: 'lernen' }] },
            { kind: 'fill', promptMd: '"Erken kalkmak için" → um früh auf___stehen', blanks: [{ answer: 'zu' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Die Prüfung hat einen schriftlichen und einen ___ Teil.', blanks: [{ answer: 'mündlichen' }], audioText: 'Die Prüfung hat einen schriftlichen und einen mündlichen Teil.', hint: 'Sınavın yazılı ve sözlü bölümü var.' },
            { kind: 'mc', promptMd: 'Doğru cümle hangisi?', options: ['Ich spare Geld, um ein Auto zu kaufen.', 'Ich spare Geld, um zu kaufen ein Auto.', 'Ich spare Geld, um ein Auto kaufen.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Wozu?" sorusunun anlamı:', options: ['Ne için?', 'Nereye?', 'Ne zaman?'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Daha iyi bir iş bulmak için kurs yapıyorum."', answer: 'Ich mache einen Kurs, um eine bessere Stelle zu finden', alts: ['Ich mache einen Kurs, um eine bessere Arbeit zu finden', 'Ich mache einen Kurs, um einen besseren Job zu finden', 'Um eine bessere Stelle zu finden, mache ich einen Kurs', 'Um eine bessere Arbeit zu finden, mache ich einen Kurs', 'Um einen besseren Job zu finden, mache ich einen Kurs'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Gebühr', right: 'ücret' }, { left: 'mündlich', right: 'sözlü' }, { left: 'schriftlich', right: 'yazılı' }, { left: 'sich anmelden', right: 'kaydolmak' }, { left: 'der Anfänger', right: 'yeni başlayan' }] },
            { kind: 'order', promptMd: '„Daha çok kelime öğrenmek için diziler izliyorum.“', words: ['Ich', 'sehe', 'Serien,', 'um', 'mehr', 'Wörter', 'zu', 'lernen.'], answer: 'Ich sehe Serien, um mehr Wörter zu lernen.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kurs hangi günlerde?', audioText: 'Der Kurs ist am Dienstag und am Donnerstag von sechs bis acht Uhr.', options: ['Salı ve perşembe', 'Pazartesi ve çarşamba', 'Sadece cumartesi'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Ich besuche einen Abendkurs an der Volkshochschule. Im Juni möchte ich das A2-Zertifikat machen.', statement: 'Fini macht einen Kurs am Vormittag.', answer: false, explanation: 'Abendkurs = akşam kursu → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Neden Almanca öğrendiğini ve bunun için neler yaptığını "um … zu" ile anlat.',
          modelPhrases: [
            'Ich lerne Deutsch, um in Salzburg zu arbeiten. = Salzburg’da çalışmak için Almanca öğreniyorum.',
            'Ich höre Podcasts, um besser zu verstehen. = Daha iyi anlamak için podcast dinliyorum.',
            'Ich mache einen Kurs, um mich auf die Prüfung vorzubereiten. = Sınava hazırlanmak için kurs yapıyorum.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da dil kursu ve sınav',
          bodyMd:
            'Avusturya’da Almanca kursları **Volkshochschule (VHS)**, dil okulları ve dernekler tarafından verilir. Oturum için istenen dil belgeleri ve uyum sınavları **ÖIF** (Österreichischer Integrationsfonds) üzerinden düzenlenir; ÖSD ve Goethe sertifikaları da yaygındır. Hangi belgenin, hangi seviyede istendiği ve kurs desteği kişiye göre değişir: güncel bilgiyi resmi sayfalardan kontrol et. Okul sisteminde lise bitirme sınavı Avusturya’da **Matura**, Almanya’da **Abitur** diye geçer.',
        },
        {
          type: 'task',
          instruction: 'Almanca öğrenme amaçlarını 4 cümleyle yaz; her cümlede "um … zu" kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'um … zu doğru kurulmuş mu?',
              buckets: ['doğru', 'yanlış'],
              items: [{ text: 'um Deutsch zu lernen', bucket: 0 }, { text: 'um in Wien zu arbeiten', bucket: 0 }, { text: 'um mich anzumelden', bucket: 0 }, { text: 'um zu Deutsch lernen', bucket: 1 }, { text: 'um in Wien arbeiten zu', bucket: 1 }, { text: 'um mich zu anmelden', bucket: 1 }],
              explanation: 'zu + mastar en sonda; ayrılabilen fiilde zu araya girer: anzumelden.',
            },
            {
              kind: 'spot',
              sentence: 'Ich lerne jeden Tag, um die Prüfung zu besteht.',
              wrongIndex: 8,
              fix: 'bestehen',
              explanation: 'zu + mastar: zu bestehen.',
            },
            {
              kind: 'spot',
              sentence: 'Ich lerne Deutsch, damit in Wien zu arbeiten.',
              wrongIndex: 3,
              fix: 'um',
              explanation: 'zu + mastar ile amaç: um … zu.',
            },
            {
              kind: 'spot',
              sentence: 'Sie spart Geld, um einen Kurs zu bezahlt.',
              wrongIndex: 7,
              fix: 'bezahlen',
              explanation: 'zu + mastar: zu bezahlen.',
            },
            {
              kind: 'speak',
              text: 'Ich lerne Deutsch, um in Österreich zu arbeiten.',
              tr: 'Avusturya’da çalışmak için Almanca öğreniyorum.',
            },
            {
              kind: 'speak',
              text: 'Ich rufe an, um mich anzumelden.',
              tr: 'Kayıt olmak için arıyorum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m07-l3',
      order: 3,
      title: 'Nasıl Öğreniyorum? deshalb / trotzdem',
      canDo: 'Öğrenme yöntemlerimi ve zorluklarımı "deshalb" (bu yüzden) ve "trotzdem" (yine de) ile anlatabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Dil öğrenme',
          items: [
            { de: 'üben', tr: 'alıştırma yapmak, çalışmak', pron: 'üübın' },
            { de: 'sich merken', tr: 'aklında tutmak, ezberlemek', pron: 'zih merkın' },
            { de: 'der Wortschatz', tr: 'kelime hazinesi', pron: 'vort-şats', article: 'der' },
            { de: 'die Aussprache', tr: 'telaffuz', pron: 'aus-şpraahe', article: 'die' },
            { de: 'die Grammatik', tr: 'dil bilgisi', pron: 'gramatik', article: 'die' },
            { de: 'das Wörterbuch', tr: 'sözlük', pron: 'vörtır-buuh', article: 'das', plural: 'die Wörterbücher' },
            { de: 'die Muttersprache', tr: 'ana dil', pron: 'mutır-şpraahe', article: 'die', plural: 'die Muttersprachen' },
            { de: 'die Fremdsprache', tr: 'yabancı dil', pron: 'fremt-şpraahe', article: 'die', plural: 'die Fremdsprachen' },
            { de: 'der Unterschied', tr: 'fark', pron: 'untır-şiit', article: 'der', plural: 'die Unterschiede' },
            { de: 'die Bedeutung', tr: 'anlam', pron: 'be-doytung', article: 'die', plural: 'die Bedeutungen' },
            { de: 'sich konzentrieren (auf)', tr: '-e odaklanmak', pron: 'zih kontsentriirın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 deshalb ve trotzdem: fiil hemen arkadan',
          explanationMd:
            '**deshalb** (bu yüzden → sonuç) ve **trotzdem** (yine de → beklenmeyen sonuç) **zarf bağlaçlarıdır**: cümlenin 1. yerini alırlar, bu yüzden **fiil hemen arkalarından** gelir, özne fiilden sonra: *Ich habe wenig Zeit, **deshalb lerne ich** im Zug.* / *Die Grammatik ist schwer, **trotzdem macht** es mir Spaß.* Karşılaştır: **weil** → fiil sonda (neden), **deshalb** → fiil 2. sırada (sonuç).',
          tables: [
            {
              headers: ['Durum', 'deshalb / trotzdem + fiil + özne'],
              rows: [
                ['Ich arbeite viel,', 'deshalb lerne ich am Abend.'],
                ['Ich vergesse Wörter schnell,', 'deshalb schreibe ich Lernkarten.'],
                ['Ich war sehr müde,', 'trotzdem bin ich in den Kurs gegangen.'],
                ['Die Aussprache ist schwer,', 'trotzdem übe ich jeden Tag.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich möchte die Aussprache verbessern, deshalb spreche ich laut mit.', tr: 'Telaffuzumu geliştirmek istiyorum, bu yüzden sesli tekrar ediyorum.' },
            { de: 'Es hat geregnet. Trotzdem sind wir spazieren gegangen.', tr: 'Yağmur yağdı. Yine de yürüyüşe çıktık.' },
            { de: 'Kannst du dir die Bedeutung merken?', tr: 'Anlamını aklında tutabiliyor musun?' },
          ],
          pitfalls: [
            'deshalb → fiil 2. sırada: deshalb lerne ich (deshalb ich lerne değil).',
            'trotzdem ≠ obwohl: obwohl fiili sona atar (B1).',
            'weil = neden (fiil sonda), deshalb = sonuç (fiil hemen sonra).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Kurs arkadaşlarıyla öğrenme ipuçları',
          register: 'informell',
          lines: [
            { speaker: 'Seppi', de: 'Wie lernst du eigentlich die neuen Wörter?', tr: 'Sen yeni kelimeleri aslında nasıl öğreniyorsun?' },
            { speaker: 'Gülben', de: 'Ich vergesse sie schnell, deshalb mache ich jeden Tag zehn Minuten Lernkarten.', tr: 'Çabuk unutuyorum, bu yüzden her gün on dakika kelime kartı çalışıyorum.' },
            { speaker: 'Seppi', de: 'Und die Grammatik? Die finde ich furchtbar.', tr: 'Ya dil bilgisi? Ben onu berbat buluyorum.' },
            { speaker: 'Gülben', de: 'Ich auch. Trotzdem mache ich die Übungen, weil sie wirklich helfen.', tr: 'Ben de. Yine de alıştırmaları yapıyorum, çünkü gerçekten işe yarıyorlar.' },
            { speaker: 'Seppi', de: 'Was ist für dich der größte Unterschied zu deiner Muttersprache?', tr: 'Senin için ana dilinle en büyük fark ne?' },
            { speaker: 'Gülben', de: 'Die Artikel! Im Türkischen gibt es keine. Deshalb lerne ich jedes Wort mit der, die oder das.', tr: 'Artikeller! Türkçede hiç yok. Bu yüzden her kelimeyi der, die ya da das ile öğreniyorum.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Fünf Lerntipps',
          textDe:
            'Lernen Sie jeden Tag ein bisschen, nicht einmal pro Woche viel. Sprechen Sie laut, auch wenn niemand zuhört, deshalb wird die Aussprache besser. Lernen Sie Nomen immer mit Artikel und Plural. Schreiben Sie neue Wörter in Sätze, so können Sie sie sich leichter merken. Sie machen Fehler? Das ist normal. Sprechen Sie trotzdem, denn nur so lernen Sie.',
          textTr:
            'Haftada bir kez çok değil, her gün biraz öğrenin. Kimse dinlemese de sesli konuşun, böylece telaffuz gelişir. İsimleri her zaman artikel ve çoğuluyla öğrenin. Yeni kelimeleri cümle içinde yazın, böylece daha kolay aklınızda kalır. Hata mı yapıyorsunuz? Bu çok olağan. Yine de konuşun, çünkü ancak böyle öğrenirsiniz.',
          questions: [
            { q: 'Wie soll man Nomen lernen?', a: 'Immer mit Artikel und Plural.' },
            { q: 'Was soll man machen, wenn man Fehler macht?', a: 'Trotzdem sprechen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich habe wenig Zeit, deshalb lerne ich im Zug.', answer: 'Ich habe wenig Zeit, deshalb lerne ich im Zug.', tr: 'Az vaktim var, bu yüzden trende çalışıyorum.' },
            { kind: 'fill', promptMd: '"Çok yorgundum, yine de kursa gittim." → Ich war sehr müde, ___ bin ich in den Kurs gegangen.', blanks: [{ answer: 'trotzdem' }] },
            { kind: 'fill', promptMd: '"Kelimeleri çabuk unutuyorum, bu yüzden kart yazıyorum." → Ich vergesse Wörter schnell, deshalb ___ ich Lernkarten.', blanks: [{ answer: 'schreibe' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Die ___ ist schwer, trotzdem übe ich jeden Tag.', blanks: [{ answer: 'Aussprache' }], audioText: 'Die Aussprache ist schwer, trotzdem übe ich jeden Tag.', hint: 'Telaffuz zor, yine de her gün çalışıyorum.' },
            { kind: 'mc', promptMd: 'Doğru sıra hangisi?', options: ['Es regnet, deshalb nehme ich den Bus.', 'Es regnet, deshalb ich nehme den Bus.', 'Es regnet, deshalb den Bus ich nehme.'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"Kurs pahalı, ___ yapıyorum." (beklenmeyen sonuç)', options: ['trotzdem', 'deshalb', 'weil'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Hata yapıyorum, yine de konuşuyorum."', answer: 'Ich mache Fehler, trotzdem spreche ich', alts: ['Ich mache Fehler, aber ich spreche trotzdem', 'Ich mache Fehler, trotzdem rede ich', 'Ich mache Fehler, aber ich rede trotzdem'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Aussprache', right: 'telaffuz' }, { left: 'der Wortschatz', right: 'kelime hazinesi' }, { left: 'die Muttersprache', right: 'ana dil' }, { left: 'sich merken', right: 'aklında tutmak' }, { left: 'der Unterschied', right: 'fark' }] },
            { kind: 'order', promptMd: '„Bu yüzden her kelimeyi artikeliyle öğreniyorum.“', words: ['Deshalb', 'lerne', 'ich', 'jedes', 'Wort', 'mit', 'Artikel.'], answer: 'Deshalb lerne ich jedes Wort mit Artikel.' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişi neden her gün kart çalışıyor?', audioText: 'Ich vergesse neue Wörter sehr schnell, deshalb lerne ich jeden Tag mit Karten.', options: ['Kelimeleri çabuk unuttuğu için', 'Sınavı yarın olduğu için', 'Öğretmeni istediği için'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Lernen Sie jeden Tag ein bisschen, nicht einmal pro Woche viel.', statement: 'Man soll nur einmal pro Woche lernen.', answer: false, explanation: 'her gün biraz → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Almancayı nasıl öğrendiğini anlat: bir zorluk + "deshalb" ile çözümün, bir zorluk + "trotzdem".',
          modelPhrases: [
            'Ich arbeite viel, deshalb lerne ich im Bus. = Çok çalışıyorum, bu yüzden otobüste öğreniyorum.',
            'Die Artikel sind schwer, trotzdem lerne ich sie. = Artikeller zor, yine de öğreniyorum.',
            'Ich spreche laut mit, um die Aussprache zu üben. = Telaffuzu çalışmak için sesli tekrar ediyorum.',
          ],
        },
        {
          type: 'task',
          instruction: 'Kendin için 4 öğrenme ipucu yaz: 2 cümlede "deshalb", 2 cümlede "trotzdem" kullan.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'deshalb mı, trotzdem mi?',
              buckets: ['deshalb', 'trotzdem'],
              items: [{ text: 'Ich lerne jeden Tag, ___ spreche ich schon gut.', bucket: 0 }, { text: 'Ich höre deutsche Podcasts, ___ verstehe ich mehr.', bucket: 0 }, { text: 'Die Prüfung ist bald, ___ lerne ich viel.', bucket: 0 }, { text: 'Der Kurs ist teuer, ___ mache ich ihn.', bucket: 1 }, { text: 'Ich war müde, ___ habe ich gelernt.', bucket: 1 }, { text: 'Ich habe wenig Zeit, ___ lerne ich jeden Tag.', bucket: 1 }],
              explanation: 'deshalb = bu yüzden (beklenen sonuç); trotzdem = yine de (beklenmeyen sonuç).',
            },
            {
              kind: 'spot',
              sentence: 'Ich bin müde, trotzdem lernt ich weiter.',
              wrongIndex: 4,
              fix: 'lerne',
              explanation: 'ich lerne; trotzdem’den sonra fiil hemen gelir.',
            },
            {
              kind: 'spot',
              sentence: 'Der Kurs war schwer, deshalb habe ich ihn bestanden.',
              wrongIndex: 4,
              fix: 'trotzdem',
              explanation: 'Zor olmasına rağmen geçtim → trotzdem.',
            },
            {
              kind: 'spot',
              promptMd: 'Anlam: „Her gün çalışıyorum, bu yüzden büyük ilerleme kaydediyorum.“',
              sentence: 'Ich übe jeden Tag, deshalb mache ich wenig Fortschritte.',
              wrongIndex: 7,
              fix: 'große',
              alts: ['viele', 'gute'],
              explanation: 'Her gün çalışmanın beklenen sonucu: große Fortschritte.',
            },
            {
              kind: 'speak',
              text: 'Ich habe wenig Zeit, trotzdem lerne ich jeden Tag.',
              tr: 'Az vaktim var, yine de her gün öğreniyorum.',
            },
            {
              kind: 'speak',
              text: 'Deshalb lerne ich jeden Tag.',
              tr: 'Bu yüzden her gün öğreniyorum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'a2-m07-test',
    title: 'A2 Modül 7 Testi',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: '"İyi yüzebiliyordum." → Ich ___ gut schwimmen.', blanks: [{ answer: 'konnte' }] },
      { kind: 'mc', promptMd: '"wir" ile müssen, Präteritum:', options: ['mussten', 'müssten', 'musstet'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Derste yemek yememize izin yoktu." → Wir ___ im Unterricht nicht essen.', blanks: [{ answer: 'durften' }] },
      { kind: 'mc', promptMd: 'Doğru cümle?', options: ['Ich lerne Deutsch, um in Wien zu studieren.', 'Ich lerne Deutsch, um zu studieren in Wien.', 'Ich lerne Deutsch, um in Wien studieren.'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Erken kalkmak için" → um früh ___ (aufstehen)', blanks: [{ answer: 'aufzustehen' }] },
      { kind: 'mc', promptMd: '"Ich habe keine Zeit, ___ lerne ich am Wochenende." (sonuç)', options: ['deshalb', 'trotzdem', 'weil'], correctIndex: 0 },
      { kind: 'mc', promptMd: 'Doğru sıra hangisi?', options: ['Es ist kalt, trotzdem gehe ich schwimmen.', 'Es ist kalt, trotzdem ich gehe schwimmen.', 'Es ist kalt, trotzdem schwimmen ich gehe.'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"Sınava hazırlanmak için kurs yapıyorum."', answer: 'Ich mache einen Kurs, um mich auf die Prüfung vorzubereiten', alts: ['Um mich auf die Prüfung vorzubereiten, mache ich einen Kurs'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Aussprache', right: 'telaffuz' }, { left: 'mündlich', right: 'sözlü' }, { left: 'die Gebühr', right: 'ücret' }, { left: 'fleißig', right: 'çalışkan' }] },
      { kind: 'order', promptMd: '„Kar yağıyordu, bu yüzden otobüsle gitmek zorundaydık.“', words: ['Es', 'hat', 'geschneit,', 'deshalb', 'mussten', 'wir', 'mit', 'dem', 'Bus', 'fahren.'], answer: 'Es hat geschneit, deshalb mussten wir mit dem Bus fahren.' },
      { kind: 'mc', promptMd: '🎧 Dinle: Kişi neden Almanca öğreniyor?', audioText: 'Ich lerne Deutsch, um mit meinen Kollegen besser zu sprechen.', options: ['İş arkadaşlarıyla daha iyi konuşmak için', 'Üniversiteye gitmek için', 'Tatile gitmek için'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Die Grammatik finde ich furchtbar. Trotzdem mache ich die Übungen.', statement: 'Die Person macht die Übungen nicht.', answer: false, explanation: 'trotzdem mache ich die Übungen → falsch.' },
    ],
  },
};
