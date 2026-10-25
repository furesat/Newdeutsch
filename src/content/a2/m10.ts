import type { Module } from '@/types/content';

// A2 · Modül 10 — kelime seçimi Goethe-Zertifikat A2 kelime listesi kapsamında (+ Bankomatkarte gibi Avusturya terimleri); cümleler özgün.
export const a2m10: Module = {
  id: 'a2-m10',
  order: 10,
  title: 'Resmi İşler: Banka, Daire, Servis',
  titleDe: 'Behörden & Dienstleistungen',
  goal: 'Bankada, resmi dairede ve telefonda dolaylı soru (Können Sie mir sagen, wo …? / ob …) ve kibar rica (Könnten Sie …? Ich hätte gern …) ile işimi halledebilirim.',
  icon: 'CreditCard',
  lessons: [
    {
      id: 'a2-m10-l1',
      order: 1,
      title: 'Bankada: Können Sie mir sagen, wo …?',
      canDo: 'Bankada hesap, kart ve havale hakkında kibar dolaylı sorular sorabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Banka',
          items: [
            { de: 'das Girokonto', tr: 'vadesiz hesap (maaş hesabı)', pron: 'jiiro-konto', article: 'das', plural: 'die Girokonten' },
            { de: 'die Bankomatkarte', tr: 'banka kartı (AT); DE: Girocard', pron: 'bankomaat-karte', article: 'die', plural: 'die Bankomatkarten' },
            { de: 'der Geldautomat', tr: 'ATM, bankamatik', pron: 'gelt-automaat', article: 'der', plural: 'die Geldautomaten' },
            { de: 'die Überweisung', tr: 'havale', pron: 'über-vayzung', article: 'die', plural: 'die Überweisungen' },
            { de: 'abheben', tr: '(para) çekmek', pron: 'ap-heebın' },
            { de: 'einzahlen', tr: '(para) yatırmak', pron: 'ayn-tsaalın' },
            { de: 'sperren', tr: 'bloke etmek, kapatmak (kartı)', pron: 'şperın' },
            { de: 'das Passwort', tr: 'şifre, parola', pron: 'pas-vort', article: 'das', plural: 'die Passwörter' },
            { de: 'erreichen', tr: 'ulaşmak (birine), yetişmek', pron: 'er-rayhın' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Dolaylı W-soruları: fiil SONA',
          explanationMd:
            'Doğrudan soru biraz sert durabilir: *Wo ist der Geldautomat?* Kibar hâli bir giriş + soru kelimesi + **fiil sonda**: *Können Sie mir sagen, wo der Geldautomat **ist**?* Girişler: **Können Sie mir sagen, …** / **Wissen Sie, …** / **Ich möchte wissen, …** / **Ich weiß nicht, …** Soru kelimesi aynı kalır (wo, wann, wie, was, wie viel, warum).',
          tables: [
            {
              headers: ['Doğrudan soru', 'Dolaylı soru'],
              rows: [
                ['Wo ist der Geldautomat?', 'Können Sie mir sagen, wo der Geldautomat ist?'],
                ['Wann öffnet die Bank?', 'Wissen Sie, wann die Bank öffnet?'],
                ['Wie viel kostet das Konto?', 'Ich möchte wissen, wie viel das Konto kostet.'],
                ['Wie lange dauert eine Überweisung?', 'Können Sie mir sagen, wie lange eine Überweisung dauert?'],
              ],
            },
          ],
          examples: [
            { de: 'Können Sie mir sagen, was ich für ein Girokonto brauche?', tr: 'Vadesiz hesap için neye ihtiyacım olduğunu söyleyebilir misiniz?' },
            { de: 'Ich weiß nicht, wie ich das Passwort ändern kann.', tr: 'Şifreyi nasıl değiştirebileceğimi bilmiyorum.' },
          ],
          pitfalls: [
            'Wissen Sie, wo ist die Post? ✗ → Wissen Sie, wo die Post ist? ✓',
            'Modal varsa o en sona: …, wie ich das Passwort ändern kann.',
            'Ich möchte wissen, … ile biterse soru işareti değil nokta.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Bankada hesap açma',
          register: 'formell',
          lines: [
            { speaker: 'Mert', de: 'Guten Tag. Ich möchte ein Girokonto eröffnen. Können Sie mir sagen, welche Unterlagen ich brauche?', tr: 'İyi günler. Vadesiz hesap açmak istiyorum. Hangi belgelere ihtiyacım olduğunu söyleyebilir misiniz?' },
            { speaker: 'Frau Huber', de: 'Gern. Wir brauchen Ihren Reisepass oder Ausweis und Ihre Meldebestätigung.', tr: 'Memnuniyetle. Pasaportunuz ya da kimliğiniz ve ikamet belgeniz gerekiyor.' },
            { speaker: 'Mert', de: 'Und wissen Sie, wie lange es dauert, bis ich die Bankomatkarte bekomme?', tr: 'Peki banka kartını almamın ne kadar süreceğini biliyor musunuz?' },
            { speaker: 'Frau Huber', de: 'Ungefähr eine Woche. Die Karte und die PIN kommen getrennt mit der Post.', tr: 'Yaklaşık bir hafta. Kart ve PIN posta ile ayrı ayrı gelir.' },
            { speaker: 'Mert', de: 'Und was mache ich, wenn ich die Karte verliere?', tr: 'Kartı kaybedersem ne yapacağım?' },
            { speaker: 'Frau Huber', de: 'Dann lassen Sie die Karte sofort sperren. Die Nummer steht hier auf dem Zettel.', tr: 'O zaman kartı hemen bloke ettirin. Numara bu kâğıtta yazıyor.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Online-Banking-Tipps',
          textDe:
            'Geben Sie Ihr Passwort und Ihre PIN nie am Telefon oder per E-Mail weiter. Ihre Bank fragt nie danach. Wenn Sie nicht wissen, ob eine E-Mail wirklich von der Bank kommt, rufen Sie die Bank direkt an. Heben Sie am Geldautomaten Geld ab, schauen Sie, ob jemand hinter Ihnen steht. Wenn die Karte weg ist, sperren Sie sie sofort.',
          textTr:
            'Şifrenizi ve PIN’inizi asla telefonda ya da e-postayla paylaşmayın. Bankanız bunları asla sormaz. Bir e-postanın gerçekten bankadan gelip gelmediğini bilmiyorsanız bankayı doğrudan arayın. ATM’den para çekerken arkanızda birinin durup durmadığına bakın. Kart kaybolduysa hemen bloke ettirin.',
          questions: [
            { q: 'Fragt die Bank nach dem Passwort?', a: 'Nein, nie.' },
            { q: 'Was macht man, wenn die Karte weg ist?', a: 'Man sperrt sie sofort.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Können Sie mir sagen, wo der Geldautomat ist?', answer: 'Können Sie mir sagen, wo der Geldautomat ist?', tr: 'ATM’nin nerede olduğunu söyleyebilir misiniz?' },
            { kind: 'fill', promptMd: '"Bankanın ne zaman açıldığını biliyor musunuz?" → Wissen Sie, wann die Bank ___ ?', blanks: [{ answer: 'öffnet', alts: ['aufmacht'] }] },
            { kind: 'fill', promptMd: '"Şifreyi nasıl değiştirebileceğimi bilmiyorum." → Ich weiß nicht, wie ich das Passwort ändern ___ .', blanks: [{ answer: 'kann' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Ich möchte 200 Euro ___ .', blanks: [{ answer: 'abheben' }], audioText: 'Ich möchte 200 Euro abheben.', hint: '200 euro çekmek istiyorum.' },
            { kind: 'mc', promptMd: 'Doğru dolaylı soru hangisi?', options: ['Wissen Sie, wo die Post ist?', 'Wissen Sie, wo ist die Post?', 'Wissen Sie, die Post wo ist?'], correctIndex: 0 },
            { kind: 'mc', promptMd: '"einzahlen" ne demek?', options: ['para yatırmak', 'para çekmek', 'havale yapmak'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Havalenin ne kadar sürdüğünü bilmek istiyorum."', answer: 'Ich möchte wissen, wie lange eine Überweisung dauert', alts: ['Ich möchte wissen, wie lange die Überweisung dauert'] },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'das Girokonto', right: 'vadesiz hesap' }, { left: 'die Überweisung', right: 'havale' }, { left: 'der Geldautomat', right: 'ATM' }, { left: 'sperren', right: 'bloke etmek' }, { left: 'das Passwort', right: 'şifre' }] },
            { kind: 'order', promptMd: '„Hangi belgelere ihtiyacım olduğunu söyleyebilir misiniz?“', words: ['Können', 'Sie', 'mir', 'sagen,', 'welche', 'Unterlagen', 'ich', 'brauche?'], answer: 'Können Sie mir sagen, welche Unterlagen ich brauche?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kart ne zaman gelir?', audioText: 'Die neue Karte kommt in ungefähr einer Woche mit der Post.', options: ['Yaklaşık bir hafta sonra', 'Yarın', 'Bir ay sonra'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Geben Sie Ihr Passwort und Ihre PIN nie am Telefon oder per E-Mail weiter. Ihre Bank fragt nie danach.', statement: 'Die Bank fragt manchmal am Telefon nach der PIN.', answer: false, explanation: 'nie = asla → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Bankada 3 dolaylı soru sor (hesap, kart, havale).',
          modelPhrases: [
            'Können Sie mir sagen, was ein Girokonto kostet? = Vadesiz hesabın ne kadar tuttuğunu söyleyebilir misiniz?',
            'Wissen Sie, wann ich die Karte bekomme? = Kartı ne zaman alacağımı biliyor musunuz?',
            'Ich möchte wissen, wie ich online überweisen kann. = İnternetten nasıl havale yapabileceğimi öğrenmek istiyorum.',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir bankaya gitmeden önce sormak istediğin 4 soruyu dolaylı soru olarak yaz.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Dolaylı soruda fiil sonda mı?',
              buckets: ['doğru', 'yanlış'],
              items: [{ text: 'Können Sie mir sagen, wo der Geldautomat ist?', bucket: 0 }, { text: 'Wissen Sie, wann die Bank öffnet?', bucket: 0 }, { text: 'Ich möchte wissen, wie viel die Karte kostet.', bucket: 0 }, { text: 'Können Sie mir sagen, wo ist der Geldautomat?', bucket: 1 }, { text: 'Wissen Sie, wann öffnet die Bank?', bucket: 1 }, { text: 'Ich möchte wissen, wie viel kostet die Karte.', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Können Sie mir sagen, wo die Bank sind?',
              wrongIndex: 7,
              fix: 'ist',
              explanation: 'die Bank tekil → ist (sonda).',
            },
            {
              kind: 'spot',
              sentence: 'Wissen Sie, wann der Schalter öffnen?',
              wrongIndex: 5,
              fix: 'öffnet',
              explanation: 'der Schalter → öffnet (sonda).',
            },
            {
              kind: 'spot',
              sentence: 'Ich möchte wissen, was ein Konto kostest.',
              wrongIndex: 6,
              fix: 'kostet',
              explanation: 'ein Konto → kostet.',
            },
            {
              kind: 'speak',
              text: 'Können Sie mir sagen, wo der Geldautomat ist?',
              tr: 'Bankamatiğin nerede olduğunu söyleyebilir misiniz?',
            },
            {
              kind: 'speak',
              text: 'Wissen Sie, wann die Bank öffnet?',
              tr: 'Bankanın ne zaman açıldığını biliyor musunuz?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m10-l2',
      order: 2,
      title: 'Resmi Dairede: Könnten Sie …? Ich hätte gern …',
      canDo: 'Bir başvuruda kibar rica edebilir, eksik belgeyi sorabilir ve süre (Frist) bilgisini anlayabilirim.',
      estMinutes: 11,
      blocks: [
        {
          type: 'vocab',
          title: 'Resmi işler',
          items: [
            { de: 'die Behörde', tr: 'resmi kurum, daire', pron: 'be-höörde', article: 'die', plural: 'die Behörden' },
            { de: 'das Amt', tr: 'resmi daire, müdürlük', pron: 'amt', article: 'das', plural: 'die Ämter' },
            { de: 'der Antrag', tr: 'başvuru (formu)', pron: 'an-traak', article: 'der', plural: 'die Anträge' },
            { de: 'beantragen', tr: 'başvurmak, talep etmek', pron: 'be-an-traagın' },
            { de: 'die Unterlagen', tr: 'belgeler, evrak (çoğul)', pron: 'untır-laagın' },
            { de: 'die Kopie', tr: 'fotokopi, kopya', pron: 'kopii', article: 'die', plural: 'die Kopien' },
            { de: 'das Passfoto', tr: 'vesikalık fotoğraf', pron: 'pas-foto', article: 'das', plural: 'die Passfotos' },
            { de: 'die Frist', tr: 'süre, son tarih', pron: 'frist', article: 'die', plural: 'die Fristen' },
            { de: 'verlängern', tr: 'uzatmak (süreyi)', pron: 'fer-lengırn' },
            { de: 'abgelaufen', tr: 'süresi dolmuş', pron: 'ap-ge-laufın' },
            { de: 'die Wartenummer', tr: 'sıra numarası', pron: 'varte-numır', article: 'die', plural: 'die Wartenummern' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Kibar rica: Konjunktiv II (könnte, würde, hätte, wäre)',
          explanationMd:
            'Resmi yerlerde **Konjunktiv II** ile çok daha kibar konuşulur. **Könnten Sie** mir helfen? (yardım edebilir miydiniz?) · **Würden Sie** das bitte wiederholen? · **Ich hätte gern** einen Termin. · **Wäre** es möglich, dass …? Yapı modal gibi: Konjunktiv fiil 2. sırada, asıl fiil sonda mastar.',
          tables: [
            {
              headers: ['Mastar', 'ich', 'Sie / wir', 'Kullanım'],
              rows: [
                ['können', 'könnte', 'könnten', 'Könnten Sie mir helfen?'],
                ['werden', 'würde', 'würden', 'Würden Sie langsamer sprechen?'],
                ['haben', 'hätte', 'hätten', 'Ich hätte gern ein Formular.'],
                ['sein', 'wäre', 'wären', 'Wäre es möglich, heute zu kommen?'],
              ],
            },
          ],
          examples: [
            { de: 'Könnten Sie mir sagen, welche Unterlagen fehlen?', tr: 'Hangi belgelerin eksik olduğunu söyleyebilir miydiniz?' },
            { de: 'Mein Pass ist abgelaufen. Ich hätte gern einen neuen.', tr: 'Pasaportumun süresi doldu. Yenisini istiyorum.' },
            { de: 'Wäre es möglich, die Frist zu verlängern?', tr: 'Süreyi uzatmak mümkün olur muydu?' },
          ],
          pitfalls: [
            'können → könnte (umlaut!), konnte = geçmiş (Modül 7).',
            'Ich hätte gern + Akkusativ: einen Termin, ein Formular.',
            'Würden Sie … wiederholen? → mastar sonda.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Resmi dairede başvuru',
          register: 'formell',
          lines: [
            { speaker: 'Gülben', de: 'Grüß Gott. Ich hätte gern einen neuen Reisepass. Mein alter ist abgelaufen.', tr: 'Merhaba. Yeni bir pasaport istiyorum. Eskisinin süresi doldu.' },
            { speaker: 'Frau Huber', de: 'Haben Sie den Antrag schon ausgefüllt und ein Passfoto dabei?', tr: 'Başvuru formunu doldurdunuz mu, yanınızda vesikalık fotoğraf var mı?' },
            { speaker: 'Gülben', de: 'Das Formular ja, aber das Foto habe ich vergessen. Könnten Sie mir sagen, wo man hier Fotos machen kann?', tr: 'Formu evet, ama fotoğrafı unuttum. Burada nerede fotoğraf çektirilebileceğini söyleyebilir misiniz?' },
            { speaker: 'Frau Huber', de: 'Im Erdgeschoss gibt es einen Automaten. Ziehen Sie danach bitte eine neue Wartenummer.', tr: 'Zemin katta bir otomat var. Sonra lütfen yeni bir sıra numarası alın.' },
            { speaker: 'Gülben', de: 'Würden Sie das bitte noch einmal langsamer sagen?', tr: 'Bunu bir kez daha, daha yavaş söyler miydiniz?' },
            { speaker: 'Frau Huber', de: 'Natürlich: Foto im Erdgeschoss, dann eine neue Nummer ziehen und hier warten.', tr: 'Tabii: Fotoğraf zemin katta, sonra yeni numara alıp burada bekleyin.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Ein Brief vom Amt',
          textDe:
            'Sehr geehrte Frau Demir, für Ihren Antrag fehlen noch folgende Unterlagen: eine Kopie Ihres Arbeitsvertrags und eine Meldebestätigung. Bitte schicken Sie die Unterlagen bis zum 15. November. Wenn Sie die Frist nicht einhalten können, melden Sie sich bitte rechtzeitig bei uns. Mit freundlichen Grüßen, Ihr Bürgerservice',
          textTr:
            'Sayın Bayan Demir, başvurunuz için şu belgeler hâlâ eksik: iş sözleşmenizin bir kopyası ve bir ikamet belgesi. Lütfen belgeleri 15 Kasım’a kadar gönderin. Bu süreye uyamayacaksanız lütfen zamanında bize başvurun. Saygılarımızla, Vatandaş Hizmetleri',
          questions: [
            { q: 'Welche Unterlagen fehlen?', a: 'Eine Kopie des Arbeitsvertrags und eine Meldebestätigung.' },
            { q: 'Bis wann soll Frau Demir sie schicken?', a: 'Bis zum 15. November.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Könnten Sie mir bitte helfen?', answer: 'Könnten Sie mir bitte helfen?', tr: 'Bana yardım edebilir miydiniz lütfen?' },
            { kind: 'fill', promptMd: '"Bir randevu rica ediyorum." → Ich ___ gern einen Termin.', blanks: [{ answer: 'hätte', alts: ['möchte'] }] },
            { kind: 'fill', promptMd: '"Bunu tekrar eder miydiniz?" → ___ Sie das bitte wiederholen?', blanks: [{ answer: 'Würden' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Mein Reisepass ist ___ .', blanks: [{ answer: 'abgelaufen' }], audioText: 'Mein Reisepass ist abgelaufen.', hint: 'Pasaportumun süresi doldu.' },
            { kind: 'mc', promptMd: '"Wäre es möglich, …?" ne anlama gelir?', options: ['… mümkün olur muydu?', '… mümkün müydü?', '… mümkün olacak mı?'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'En kibar rica hangisi?', options: ['Könnten Sie mir das Formular geben?', 'Geben Sie mir das Formular!', 'Ich will das Formular.'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Süreyi uzatmak mümkün olur muydu?"', answer: 'Wäre es möglich, die Frist zu verlängern' },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'der Antrag', right: 'başvuru' }, { left: 'die Frist', right: 'son tarih' }, { left: 'die Unterlagen', right: 'belgeler' }, { left: 'das Passfoto', right: 'vesikalık fotoğraf' }, { left: 'die Behörde', right: 'resmi kurum' }] },
            { kind: 'order', promptMd: '„Bunu bir kez daha, daha yavaş söyler miydiniz?“', words: ['Würden', 'Sie', 'das', 'bitte', 'noch', 'einmal', 'langsamer', 'sagen?'], answer: 'Würden Sie das bitte noch einmal langsamer sagen?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Belgeler ne zamana kadar gönderilmeli?', audioText: 'Bitte schicken Sie die Unterlagen bis zum dreißigsten April.', options: ['30 Nisan', '13 Nisan', '30 Ağustos'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Für Ihren Antrag fehlen noch folgende Unterlagen: eine Kopie Ihres Arbeitsvertrags und eine Meldebestätigung.', statement: 'Alle Unterlagen sind schon da.', answer: false, explanation: 'fehlen = eksik → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Resmi dairede kibarca 3 rica yap: form iste, tekrar ettir, süre uzatma sor.',
          modelPhrases: [
            'Ich hätte gern ein Antragsformular. = Bir başvuru formu rica ediyorum.',
            'Könnten Sie mir sagen, welche Unterlagen fehlen? = Hangi belgelerin eksik olduğunu söyleyebilir miydiniz?',
            'Würden Sie bitte langsamer sprechen? = Lütfen daha yavaş konuşur muydunuz?',
            'Wäre es möglich, die Frist zu verlängern? = Süreyi uzatmak mümkün olur muydu?',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Avusturya’da resmi işler',
          bodyMd:
            'Avusturya’da birçok resmi işlem için resmi portal **oesterreich.gv.at**’tir; şehirlerde belediye (**Magistrat**), kırsalda **Bezirkshauptmannschaft** yetkilidir. Almanya’da benzer işler genelde **Bürgeramt**’ta yapılır. Çoğu yerde randevu internetten alınır. Hangi belgelerin istendiği, süreler ve ücretler işleme göre değişir: her zaman resmi sayfayı kontrol et. Resmi mektuplarda **Frist** (son tarih) kısmını mutlaka oku.',
        },
        {
          type: 'task',
          instruction: 'Bir resmi daireye kısa bir e-posta yaz (Sehr geehrte Damen und Herren, …): randevu iste ve hangi belgelerin gerektiğini dolaylı soruyla sor.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'Kibar mı, doğrudan mı?',
              buckets: ['kibar', 'doğrudan'],
              items: [{ text: 'Könnten Sie mir helfen?', bucket: 0 }, { text: 'Ich hätte gern einen Termin.', bucket: 0 }, { text: 'Würden Sie das bitte wiederholen?', bucket: 0 }, { text: 'Helfen Sie mir!', bucket: 1 }, { text: 'Ich will einen Termin.', bucket: 1 }, { text: 'Wiederholen Sie das!', bucket: 1 }],
            },
            {
              kind: 'spot',
              sentence: 'Könntest Sie mir bitte helfen?',
              wrongIndex: 0,
              fix: 'Könnten',
              explanation: 'Sie → Könnten Sie …?',
            },
            {
              kind: 'spot',
              sentence: 'Ich hätte gern ein Termin.',
              wrongIndex: 3,
              fix: 'einen',
              explanation: 'der Termin → einen Termin.',
            },
            {
              kind: 'spot',
              sentence: 'Wäre es möglich, dass ich das Formular morgen bringen?',
              wrongIndex: 8,
              fix: 'bringe',
              explanation: 'ich bringe; dass-cümlesinde fiil sonda.',
            },
            {
              kind: 'speak',
              text: 'Könnten Sie mir bitte helfen?',
              tr: 'Bana yardım edebilir miydiniz?',
            },
            {
              kind: 'speak',
              text: 'Ich hätte gern einen Termin.',
              tr: 'Bir randevu almak istiyorum.',
              fromMemory: true,
            },
          ],
        },
      ],
    },
    {
      id: 'a2-m10-l3',
      order: 3,
      title: 'Telefonda Servis ve Sorunlar: ob …',
      canDo: 'Telefonda bir sorunu anlatabilir, "ob" ile evet/hayır sorusu sorabilir ve kayıp eşyamı sorabilirim.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Servis ve sorunlar',
          items: [
            { de: 'der Kundenservice', tr: 'müşteri hizmetleri', pron: 'kundın-zörvis', article: 'der' },
            { de: 'zurückrufen', tr: 'geri aramak', pron: 'tsurük-ruufın' },
            { de: 'der Handyvertrag', tr: 'cep telefonu sözleşmesi (hat)', pron: 'hendi-fer-traak', article: 'der', plural: 'die Handyverträge' },
            { de: 'das Fundbüro', tr: 'kayıp eşya bürosu', pron: 'funt-büroo', article: 'das', plural: 'die Fundbüros' },
            { de: 'die Geldbörse', tr: 'cüzdan (AT: auch Geldtasche)', pron: 'gelt-börze', article: 'die', plural: 'die Geldbörsen' },
            { de: 'verloren', tr: 'kayıp, kaybolmuş (verlieren → verloren)', pron: 'fer-looren' },
            { de: 'der Handwerker', tr: 'usta, tamirci', pron: 'hant-verkır', article: 'der', plural: 'die Handwerker' },
            { de: 'die Reinigung', tr: 'kuru temizleme; temizlik', pron: 'raynigung', article: 'die', plural: 'die Reinigungen' },
            { de: 'die Bestätigung', tr: 'onay, teyit (belgesi)', pron: 'be-şteetigung', article: 'die', plural: 'die Bestätigungen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 ob: evet/hayır sorusunun dolaylı hâli',
          explanationMd:
            'Soru kelimesi olmayan sorular (Ja/Nein-Fragen) dolaylı olunca **ob** (… -ip -mediğini) gelir, fiil yine **sonda**: *Ist meine Geldbörse hier?* → *Ich möchte wissen, **ob** meine Geldbörse hier **ist**.* / *Können Sie mir sagen, **ob** der Techniker heute **kommt**?* **ob** ≠ **wenn**: *ob* = -ip -mediği, *wenn* = -se/-dığında.',
          tables: [
            {
              headers: ['Doğrudan', 'Dolaylı (ob)'],
              rows: [
                ['Kommt der Handwerker heute?', 'Wissen Sie, ob der Handwerker heute kommt?'],
                ['Hat jemand meine Geldbörse gefunden?', 'Ich möchte wissen, ob jemand meine Geldbörse gefunden hat.'],
                ['Kann ich den Vertrag kündigen?', 'Können Sie mir sagen, ob ich den Vertrag kündigen kann?'],
              ],
            },
          ],
          examples: [
            { de: 'Ich weiß nicht, ob die Reinigung am Samstag offen hat.', tr: 'Kuru temizlemecinin cumartesi açık olup olmadığını bilmiyorum.' },
            { de: 'Könnten Sie mich bitte zurückrufen? Meine Nummer ist 0664 123 45 67.', tr: 'Beni geri arayabilir miydiniz lütfen? Numaram 0664 123 45 67.' },
          ],
          pitfalls: [
            'Ich frage, ob … ✓ / Ich frage, wenn … ✗ (soru için ob).',
            'Perfekt: …, ob jemand die Geldbörse gefunden hat (hat sonda).',
            'Kendi numaranı söylerken rakamları ikişer ikişer söylemek yaygındır.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Kayıp eşya bürosunu aramak',
          register: 'formell',
          lines: [
            { speaker: 'Frau Huber', de: 'Fundbüro, guten Tag. Was kann ich für Sie tun?', tr: 'Kayıp eşya bürosu, iyi günler. Sizin için ne yapabilirim?' },
            { speaker: 'Mert', de: 'Guten Tag, ich habe gestern im Bus meine Geldbörse verloren. Ich möchte wissen, ob jemand sie abgegeben hat.', tr: 'İyi günler, dün otobüste cüzdanımı kaybettim. Birinin teslim edip etmediğini öğrenmek istiyorum.' },
            { speaker: 'Frau Huber', de: 'Wie sieht die Geldbörse aus?', tr: 'Cüzdan nasıl bir şey?' },
            { speaker: 'Mert', de: 'Sie ist braun, aus Leder, und meine Bankomatkarte ist drin.', tr: 'Kahverengi, deri ve içinde banka kartım var.' },
            { speaker: 'Frau Huber', de: 'Moment … Nein, leider noch nicht. Ich rufe Sie zurück, wenn wir sie finden. Und lassen Sie die Karte sperren!', tr: 'Bir dakika … Hayır, maalesef henüz yok. Bulursak sizi geri ararım. Bir de kartı bloke ettirin!' },
            { speaker: 'Mert', de: 'Das habe ich schon gemacht. Vielen Dank!', tr: 'Onu zaten yaptım. Çok teşekkürler!' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni: Eine Beschwerde per E-Mail',
          textDe:
            'Sehr geehrte Damen und Herren, seit drei Tagen funktioniert mein Internet nicht. Ich habe schon zweimal beim Kundenservice angerufen, aber niemand hat mich zurückgerufen. Können Sie mir bitte mitteilen, ob ein Techniker kommt und wann? Ich arbeite von zu Hause und brauche das Internet dringend. Bitte schicken Sie mir eine Bestätigung. Mit freundlichen Grüßen, Gülben Demir',
          textTr:
            'Sayın yetkililer, üç gündür internetim çalışmıyor. Müşteri hizmetlerini zaten iki kez aradım ama kimse beni geri aramadı. Bir teknisyenin gelip gelmeyeceğini ve ne zaman geleceğini lütfen bildirebilir misiniz? Evden çalışıyorum ve internete acilen ihtiyacım var. Lütfen bana bir onay gönderin. Saygılarımla, Gülben Demir',
          questions: [
            { q: 'Seit wann funktioniert das Internet nicht?', a: 'Seit drei Tagen.' },
            { q: 'Was möchte Gülben wissen?', a: 'Ob ein Techniker kommt und wann.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'dictation', audioText: 'Ich möchte wissen, ob jemand meine Geldbörse gefunden hat.', answer: 'Ich möchte wissen, ob jemand meine Geldbörse gefunden hat.', tr: 'Birinin cüzdanımı bulup bulmadığını öğrenmek istiyorum.' },
            { kind: 'fill', promptMd: '"Ustanın bugün gelip gelmediğini biliyor musunuz?" → Wissen Sie, ___ der Handwerker heute kommt?', blanks: [{ answer: 'ob' }] },
            { kind: 'fill', promptMd: '"Beni geri arayabilir miydiniz?" → Könnten Sie mich bitte ___ ?', blanks: [{ answer: 'zurückrufen' }] },
            { kind: 'fill', promptMd: '🎧 Dinle ve yaz: Ich habe im Bus meine ___ verloren.', blanks: [{ answer: 'Geldbörse' }], audioText: 'Ich habe im Bus meine Geldbörse verloren.', hint: 'Otobüste cüzdanımı kaybettim.' },
            { kind: 'mc', promptMd: '"Ich weiß nicht, ___ die Reinigung heute offen hat."', options: ['ob', 'wenn', 'dass'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'Doğru cümle hangisi?', options: ['Können Sie mir sagen, ob ich den Vertrag kündigen kann?', 'Können Sie mir sagen, ob kann ich den Vertrag kündigen?', 'Können Sie mir sagen, kann ich ob den Vertrag kündigen?'], correctIndex: 0 },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bir teknisyenin gelip gelmediğini bilmek istiyorum."', answer: 'Ich möchte wissen, ob ein Techniker kommt' },
            { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'das Fundbüro', right: 'kayıp eşya bürosu' }, { left: 'zurückrufen', right: 'geri aramak' }, { left: 'der Handwerker', right: 'usta' }, { left: 'die Bestätigung', right: 'onay' }, { left: 'die Geldbörse', right: 'cüzdan' }] },
            { kind: 'order', promptMd: '„Bulursak sizi geri ararım.“', words: ['Ich', 'rufe', 'Sie', 'zurück,', 'wenn', 'wir', 'sie', 'finden.'], answer: 'Ich rufe Sie zurück, wenn wir sie finden.' },
            { kind: 'mc', promptMd: '🎧 Dinle (telesekreter): Ne yapmalısın?', audioText: 'Unser Kundenservice ist gerade nicht erreichbar. Bitte rufen Sie ab acht Uhr wieder an.', options: ['Saat sekizden sonra tekrar aramak', 'E-posta yazmak', 'Mağazaya gitmek'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Ich habe schon zweimal beim Kundenservice angerufen, aber niemand hat mich zurückgerufen.', statement: 'Der Kundenservice hat schon zurückgerufen.', answer: false, explanation: 'niemand = kimse → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Telefonda bir sorunu anlat (internet, kayıp eşya ya da tamir) ve "ob" ile 2 soru sor.',
          modelPhrases: [
            'Mein Internet funktioniert seit gestern nicht. = İnternetim dünden beri çalışmıyor.',
            'Können Sie mir sagen, ob heute noch ein Techniker kommt? = Bugün bir teknisyenin gelip gelmeyeceğini söyleyebilir misiniz?',
            'Ich möchte wissen, ob ich eine Bestätigung bekomme. = Bir onay alıp almayacağımı öğrenmek istiyorum.',
            'Könnten Sie mich bitte zurückrufen? = Beni geri arayabilir miydiniz lütfen?',
          ],
        },
        {
          type: 'task',
          instruction: 'Bir servise (internet, telefon ya da ev sahibi) 5–6 cümlelik kibar bir şikâyet e-postası yaz: sorun, ne zamandan beri, bir "ob" sorusu, bir "Könnten Sie …?" ricası.',
        },
        {
          type: 'exercise',
          title: 'Pekiştirme: hatayı bul, grupla, söyle',
          items: [
            {
              kind: 'sort',
              promptMd: 'ob mu, soru kelimesi mi?',
              buckets: ['ob', 'wo / wann / was'],
              items: [{ text: 'Ich möchte wissen, ___ meine Geldbörse hier ist. (evet/hayır)', bucket: 0 }, { text: 'Können Sie mir sagen, ___ der Techniker heute kommt? (evet/hayır)', bucket: 0 }, { text: 'Ich weiß nicht, ___ das Paket schon da ist. (evet/hayır)', bucket: 0 }, { text: 'Ich möchte wissen, ___ ich sie abholen kann. (nerede)', bucket: 1 }, { text: 'Wissen Sie, ___ der Techniker kommt? (saat kaçta)', bucket: 1 }, { text: 'Ich weiß nicht, ___ das kostet. (ne)', bucket: 1 }],
              explanation: 'Evet/hayır sorusu dolaylı olunca ob; diğerlerinde soru kelimesi kalır.',
            },
            {
              kind: 'spot',
              sentence: 'Ich möchte wissen, wenn meine Geldbörse hier ist.',
              wrongIndex: 3,
              fix: 'ob',
              explanation: 'Evet/hayır sorusu: ob.',
            },
            {
              kind: 'spot',
              sentence: 'Können Sie mir sagen, ob der Techniker heute kommen?',
              wrongIndex: 8,
              fix: 'kommt',
              explanation: 'der Techniker → kommt (sonda).',
            },
            {
              kind: 'spot',
              sentence: 'Ich weiß nicht, ob das Paket schon da sind.',
              wrongIndex: 8,
              fix: 'ist',
              explanation: 'das Paket → ist.',
            },
            {
              kind: 'speak',
              text: 'Ich möchte wissen, ob meine Geldbörse hier ist.',
              tr: 'Cüzdanımın burada olup olmadığını öğrenmek istiyorum.',
            },
            {
              kind: 'speak',
              text: 'Können Sie mir sagen, ob der Techniker heute kommt?',
              tr: 'Teknisyenin bugün gelip gelmeyeceğini söyleyebilir misiniz?',
              fromMemory: true,
            },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'a2-m10-test',
    title: 'A2 Modül 10 Testi',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: 'Doğru dolaylı soru?', options: ['Können Sie mir sagen, wann der Zug fährt?', 'Können Sie mir sagen, wann fährt der Zug?', 'Können Sie mir sagen, fährt wann der Zug?'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Postanenin nerede olduğunu biliyor musunuz?" → Wissen Sie, wo die Post ___ ?', blanks: [{ answer: 'ist' }] },
      { kind: 'fill', promptMd: '"Kartın gelip gelmediğini bilmiyorum." → Ich weiß nicht, ___ die Karte schon da ist.', blanks: [{ answer: 'ob' }] },
      { kind: 'mc', promptMd: '"Ich ___ gern einen Termin." (kibar)', options: ['hätte', 'habe', 'hatte'], correctIndex: 0 },
      { kind: 'fill', promptMd: '"Yardım edebilir miydiniz?" → ___ Sie mir helfen?', blanks: [{ answer: 'Könnten' }] },
      { kind: 'mc', promptMd: '"abheben" ne demek?', options: ['para çekmek', 'para yatırmak', 'kartı bloke etmek'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"Die Frist ist der 15. Mai." → Frist =', options: ['son tarih', 'ücret', 'sıra numarası'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"Birinin cüzdanımı bulup bulmadığını öğrenmek istiyorum."', answer: 'Ich möchte wissen, ob jemand meine Geldbörse gefunden hat', alts: ['Ich möchte wissen, ob jemand meine Geldtasche gefunden hat'] },
      { kind: 'match', promptMd: 'Eşleştir.', pairs: [{ left: 'die Überweisung', right: 'havale' }, { left: 'der Antrag', right: 'başvuru' }, { left: 'abgelaufen', right: 'süresi dolmuş' }, { left: 'das Fundbüro', right: 'kayıp eşya bürosu' }] },
      { kind: 'order', promptMd: '„Süreyi uzatmak mümkün olur muydu?“', words: ['Wäre', 'es', 'möglich,', 'die', 'Frist', 'zu', 'verlängern?'], answer: 'Wäre es möglich, die Frist zu verlängern?' },
      { kind: 'mc', promptMd: '🎧 Dinle: Hangi belge eksik?', audioText: 'Für Ihren Antrag fehlt noch ein Passfoto.', options: ['Vesikalık fotoğraf', 'Pasaport', 'İş sözleşmesi'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Die Karte und die PIN kommen getrennt mit der Post.', statement: 'Karte und PIN kommen im selben Brief.', answer: false, explanation: 'getrennt = ayrı ayrı → falsch.' },
    ],
  },
};
