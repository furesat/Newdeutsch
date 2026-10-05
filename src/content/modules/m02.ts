import type { Module } from '@/types/content';

export const m02: Module = {
  id: 'm02',
  order: 2,
  title: 'Kişisel Bilgiler ve Sayılar',
  titleDe: 'Persönliche Daten & Zahlen',
  goal: 'Sayıları akıcı kullanmak; yaş, meslek, iletişim bilgisi vermek; bir form doldurmak.',
  icon: 'CreditCard',
  lessons: [
    {
      id: 'm02-l1',
      order: 1,
      title: 'Sayılar Derinlemesine',
      canDo: '0–1000 arası sayıları okuyabilir, telefon numarası ve fiyat söyleyebilirim.',
      estMinutes: 9,
      blocks: [
        {
          type: 'vocab',
          title: 'Sayılar 0–20',
          items: [
            { de: 'null', tr: 'sıfır', pron: 'nul' },
            { de: 'eins', tr: 'bir', pron: 'ayns' },
            { de: 'zwei', tr: 'iki', pron: 'tsvay' },
            { de: 'drei', tr: 'üç', pron: 'dray' },
            { de: 'vier', tr: 'dört', pron: 'fiir' },
            { de: 'fünf', tr: 'beş', pron: 'fünf' },
            { de: 'sechs', tr: 'altı', pron: 'zeks' },
            { de: 'sieben', tr: 'yedi', pron: 'ziibın' },
            { de: 'acht', tr: 'sekiz', pron: 'aht' },
            { de: 'neun', tr: 'dokuz', pron: 'noyn' },
            { de: 'zehn', tr: 'on', pron: 'tsen' },
            { de: 'sechzehn', tr: 'on altı (dikkat: sech-zehn)', pron: 'zehtsen' },
            { de: 'siebzehn', tr: 'on yedi (sieb-zehn)', pron: 'ziptsen' },
            { de: 'zwanzig', tr: 'yirmi', pron: 'tsvantsih' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Ters sayılar (21–99)',
          explanationMd:
            'Birler **önce**, "und" ile bağlanır: **birler + und + onluk.** 21 = ein**und**zwanzig (1+20). Onluklar: 30 dreißig (**-ßig!**), 40 vierzig, 50 fünfzig, 60 sechzig, 70 siebzig, 80 achtzig, 90 neunzig. Yüzler/binler: 100 (ein)hundert, 1000 (ein)tausend.',
          tables: [
            {
              headers: ['Sayı', 'Almanca'],
              rows: [
                ['21', 'einundzwanzig'],
                ['35', 'fünfunddreißig'],
                ['48', 'achtundvierzig'],
                ['99', 'neunundneunzig'],
                ['234', 'zweihundertvierunddreißig'],
              ],
            },
          ],
          examples: [
            { de: 'Das kostet einundzwanzig Euro.', tr: 'Bu 21 euro tutuyor.' },
          ],
          pitfalls: [
            '"zwanzigeins" YANLIŞ → einundzwanzig (birler önce!).',
            '30 = dreißig (sondaki ß); 16/17 = sechzehn/siebzehn (sechs/sieben kısalır).',
            'Telefon numaraları tek tek veya ikişerli söylenir, "und" kullanılmaz.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Telefon numarası',
          register: 'informell',
          lines: [
            { speaker: 'Traudl', de: 'Wie ist deine Handynummer?', tr: 'Cep numaran ne?' },
            { speaker: 'Korbinian', de: 'Null sechs sechs vier – drei zwei eins – fünf fünf.', tr: '0664 321 55.' },
            { speaker: 'Traudl', de: 'Langsamer, bitte!', tr: 'Daha yavaş, lütfen!' },
            { speaker: 'Korbinian', de: 'Klar: 0664 / 321 / 55.', tr: 'Tabii: 0664 / 321 / 55.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar (yazıyla yaz)',
          items: [
            { kind: 'dictation', audioText: 'Wie ist deine Handynummer?', answer: 'Wie ist deine Handynummer?', tr: 'Cep numaran ne?' },
            { kind: 'fill', promptMd: '🎧 Dinle ve eksik kelimeyi yaz: Null ___ sechs vier – drei zwei eins – fünf fünf.', blanks: [{ answer: 'sechs' }], audioText: 'Null sechs sechs vier – drei zwei eins – fünf fünf.', hint: '0664 321 55.' },
            { kind: 'translate', direction: 'tr-de', prompt: '21', answer: 'einundzwanzig' },
            { kind: 'translate', direction: 'tr-de', prompt: '47', answer: 'siebenundvierzig' },
            { kind: 'translate', direction: 'tr-de', prompt: '88', answer: 'achtundachtzig' },
            { kind: 'translate', direction: 'tr-de', prompt: '30', answer: 'dreißig', alts: ['dreissig'] },
            { kind: 'translate', direction: 'tr-de', prompt: '100', answer: 'hundert', alts: ['einhundert'] },
            { kind: 'translate', direction: 'tr-de', prompt: '365', answer: 'dreihundertfünfundsechzig', alts: ['dreihundertfuenfundsechzig'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → "zwanzigfünf"', answer: 'fünfundzwanzig', alts: ['fuenfundzwanzig'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'sechzehn', right: 'on altı' }, { left: 'siebzehn', right: 'on yedi' }, { left: 'zwanzig', right: 'yirmi' }, { left: 'acht', right: 'sekiz' }, { left: 'null', right: 'sıfır' }] },
            { kind: 'order', promptMd: '„Cep telefonu numaran ne?“ — kelimeleri doğru sıraya diz.', words: ['Wie', 'ist', 'deine', 'Handynummer?'], answer: 'Wie ist deine Handynummer?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Hangi numarayı duydun?', audioText: 'Meine Nummer ist null sechs sechs vier, drei zwei eins.', options: ['0664 321', '0646 321', '0664 312'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Die Hausnummer ist siebzehn.', statement: 'Die Hausnummer ist 70.', answer: false, explanation: 'siebzehn = 17, siebzig = 70 → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Doğum yılını, yaşını, ev numaranı ve takipçi sayını yüksek sesle söyle.',
          modelPhrases: ['Ich bin vierundzwanzig. = Yirmi dört yaşındayım.', 'Meine Nummer ist null sechs sechs vier … = Numaram sıfır altı altı dört …', 'Ich habe zweitausend Follower. = İki bin takipçim var.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: '21', back: 'einundzwanzig' },
            { front: '47', back: 'siebenundvierzig' },
            { front: '30', back: 'dreißig' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Numaralar & ayraçlar',
          bodyMd:
            'Avusturya cep numaraları **0660/0664/0699/0676** ile başlar, ülke kodu **+43**. Resmî yazıda büyük sayılarda binlik ayıracı **nokta**, ondalıkta **virgül** (1.000,50).',
        },
        {
          type: 'task',
          instruction: '5 farklı sayıyı (yaş, fiyat, yıl, telefon, posta kodu) içeren kısa bir paragraf yaz.',
        },
      ],
    },
    {
      id: 'm02-l2',
      order: 2,
      title: 'Yaş ve Meslek',
      canDo: 'Kaç yaşında olduğumu ve ne iş yaptığımı söyleyebilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Meslekler (kadın -in ile)',
          items: [
            { de: 'der Student / die Studentin', tr: 'öğrenci', pron: 'iştudent(in)' },
            { de: 'der Lehrer / die Lehrerin', tr: 'öğretmen', pron: 'leera(in)' },
            { de: 'der Designer / die Designerin', tr: 'tasarımcı', pron: 'dizayna(in)' },
            { de: 'der Ingenieur / die Ingenieurin', tr: 'mühendis', pron: 'injenyör(in)' },
            { de: 'der Arzt / die Ärztin', tr: 'doktor', pron: 'artst / ertstin' },
            { de: 'der Verkäufer / die Verkäuferin', tr: 'satıcı', pron: 'ferkoyfa(in)' },
            { de: 'die Content Creatorin / Influencerin', tr: 'içerik üreticisi', pron: 'kontent krieytörin' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Yaş & meslek kalıpları + haben',
          explanationMd:
            'Yaş: **Wie alt bist du? / Wie alt sind Sie?** → **Ich bin 24 (Jahre alt).** Meslek: **Was bist du von Beruf? / Was machst du beruflich?** Cevap: **Ich bin Studentin.** (artikelsiz!) veya **Ich arbeite als Designerin.**\n\nhaben: ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.',
          examples: [
            { de: 'Ich bin vierundzwanzig.', tr: '24 yaşındayım.' },
            { de: 'Ich arbeite in der IT und ich bin Content Creatorin.', tr: 'BT’de çalışıyorum ve içerik üreticisiyim.' },
          ],
          pitfalls: [
            '"Ich bin eine Studentin" → meslekte artikel KULLANILMAZ: Ich bin Studentin.',
            'Kadın meslek -in ile: erkek "Lehrer", kadın "Lehrerin".',
            '"Ich bin 24 Jahre alt" tam; kısaca "Ich bin 24" da olur.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Yaş & meslek',
          register: 'informell',
          lines: [
            { speaker: 'Wendelin', de: 'Wie alt bist du, Gülben?', tr: 'Kaç yaşındasın, Gülben?' },
            { speaker: 'Gülben', de: 'Ich bin vierundzwanzig.', tr: '24 yaşındayım.' },
            { speaker: 'Wendelin', de: 'Und was machst du beruflich?', tr: 'Ne iş yapıyorsun?' },
            { speaker: 'Gülben', de: 'Ich arbeite in der IT und ich bin Content Creatorin.', tr: 'BT’de çalışıyorum ve içerik üreticisiyim.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma Metni',
          textDe: 'Das ist Mert. Er ist 29 Jahre alt und er ist Ingenieur. Er arbeitet bei einer Firma in Wien.',
          textTr: 'Bu Mert. 29 yaşında ve mühendis. Viyana’da bir şirkette çalışıyor.',
          questions: [
            { q: 'Wie alt ist Mert?', a: '29.' },
            { q: 'Was ist er von Beruf?', a: 'Ingenieur.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'fill', promptMd: 'haben: Ich ___ , du ___ , Sie ___', blanks: [{ answer: 'habe' }, { answer: 'hast' }, { answer: 'haben' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"24 yaşındayım."', answer: 'Ich bin 24 Jahre alt', alts: ['Ich bin 24', 'Ich bin vierundzwanzig', 'Ich bin vierundzwanzig Jahre alt'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Tasarımcıyım." (kadın)', answer: 'Ich bin Designerin' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Mesleğin ne?"', answer: 'Was bist du von Beruf', alts: ['Was bist du von Beruf?', 'Was machst du beruflich', 'Was machst du beruflich?'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich bin eine Lehrerin.', answer: 'Ich bin Lehrerin' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Bir şirkette çalışıyorum."', answer: 'Ich arbeite bei einer Firma' },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'der Lehrer', right: 'öğretmen' }, { left: 'die Ärztin', right: 'doktor (kadın)' }, { left: 'der Ingenieur', right: 'mühendis' }, { left: 'die Verkäuferin', right: 'satıcı (kadın)' }, { left: 'der Student', right: 'öğrenci (erkek)' }] },
            { kind: 'order', promptMd: '„Mesleğin ne?“ — kelimeleri doğru sıraya diz.', words: ['Was', 'machst', 'du', 'beruflich?'], answer: 'Was machst du beruflich?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Kişinin mesleği ne?', audioText: 'Ich bin dreiundzwanzig und ich arbeite als Lehrerin.', options: ['Doktor', 'Öğretmen', 'Satıcı'], correctIndex: 1 },
            { kind: 'tf', textDe: 'Jonas ist Arzt. Er ist vierzig Jahre alt.', statement: 'Jonas ist vierzehn.', answer: false, explanation: 'vierzig = 40, vierzehn = 14 → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: '"Ich bin … Jahre alt und ich bin … von Beruf." cümlesini kendinle doldur.',
          modelPhrases: ['Ich bin 24 Jahre alt. = 24 yaşındayım.', 'Ich bin Content Creatorin von Beruf. = Mesleğim içerik üreticiliği.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Kaç yaşındasın?', back: 'Wie alt bist du?' },
            { front: 'İçerik üreticisiyim', back: 'Ich bin Content Creatorin.' },
          ],
        },
        {
          type: 'task',
          instruction: 'Üç farklı kişiyi tanıt (ad + yaş + meslek): "Das ist … . Er/Sie ist … Jahre alt und … ."',
        },
      ],
    },
    {
      id: 'm02-l3',
      order: 3,
      title: 'İletişim Bilgileri ve Form',
      canDo: 'Adres/telefon/e-posta verebilir, bir kayıt formunu doldurabilirim.',
      estMinutes: 8,
      blocks: [
        {
          type: 'vocab',
          title: 'Form alanları',
          items: [
            { de: 'der Vorname / der Nachname', tr: 'ad / soyad', pron: 'for-name / nah-name' },
            { de: 'das Geburtsdatum', tr: 'doğum tarihi', pron: 'geburts-datum', article: 'das' },
            { de: 'die Staatsangehörigkeit', tr: 'uyruk', pron: 'iştats-angehörihkayt', article: 'die' },
            { de: 'die Adresse', tr: 'adres', pron: 'adrese', article: 'die' },
            { de: 'die Straße / die Hausnummer', tr: 'sokak / kapı no', pron: 'iştrase / haus-numa' },
            { de: 'die PLZ (Postleitzahl)', tr: 'posta kodu', pron: 'pe-el-tset', article: 'die' },
            { de: 'die Telefonnummer / die E-Mail', tr: 'telefon / e-posta', pron: 'telefon-numa / i-meyl' },
            { de: 'die Unterschrift', tr: 'imza', pron: 'unterşrift', article: 'die' },
            { de: 'ledig / verheiratet', tr: 'bekâr / evli', pron: 'ledih / ferhayratet' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Bilgi sorma kalıpları',
          explanationMd:
            '**Wie ist deine Adresse?** = Adresin ne? **Wie ist Ihre Telefonnummer?** = Telefon numaranız ne? E-posta okunuşu: **@ = "at"**, **. = "Punkt"** → *elif@mail.com* = "elif at mail Punkt com". **Wo wohnst du?** → *Ich wohne in der Hauptstraße 5.*',
          examples: [
            { de: 'Wie ist Ihr Nachname? – Yılmaz. Y-I-L-M-A-Z.', tr: 'Soyadınız ne? – Yılmaz. Y-I-L-M-A-Z.' },
            { de: 'Hauptstraße 5, 1010 Wien.', tr: 'Hauptstraße 5, 1010 Viyana.' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Kayıt masası',
          register: 'formell',
          lines: [
            { speaker: 'Memur', de: 'Wie ist Ihr Nachname?', tr: 'Soyadınız ne?' },
            { speaker: 'Sen', de: 'Yılmaz. Y-I-L-M-A-Z.', tr: 'Yılmaz. Y-I-L-M-A-Z.' },
            { speaker: 'Memur', de: 'Und Ihre Adresse?', tr: 'Adresiniz?' },
            { speaker: 'Sen', de: 'Hauptstraße 5, 1010 Wien.', tr: 'Hauptstraße 5, 1010 Viyana.' },
            { speaker: 'Memur', de: 'Ihre Telefonnummer?', tr: 'Telefon numaranız?' },
            { speaker: 'Sen', de: '0664 321 55 67.', tr: '0664 321 55 67.' },
          ],
        },
        {
          type: 'reading',
          title: 'Okuma (form)',
          textDe:
            'Vorname: Gülben · Nachname: Yılmaz · Geburtsdatum: 12.05.2001 · Staatsangehörigkeit: türkisch · Adresse: Hauptstraße 5, 1010 Wien · E-Mail: elif@mail.com',
          textTr: 'Ad: Gülben · Soyad: Yılmaz · Doğum tarihi: 12.05.2001 · Uyruk: Türk · Adres: Hauptstraße 5, 1010 Viyana · E-posta: elif@mail.com',
          questions: [
            { q: 'Wie ist die PLZ?', a: '1010.' },
            { q: 'Woher kommt sie (Staatsangehörigkeit)?', a: 'türkisch (Türkei).' },
          ],
        },
        {
          type: 'exercise',
          title: 'Alıştırmalar',
          items: [
            { kind: 'translate', direction: 'tr-de', prompt: '"Adresin ne?"', answer: 'Wie ist deine Adresse', alts: ['Wie ist deine Adresse?'] },
            { kind: 'mc', promptMd: 'E-postada **@** nasıl okunur?', options: ['at', 'Punkt', 'und'], correctIndex: 0 },
            { kind: 'mc', promptMd: 'E-postada **.** nasıl okunur?', options: ['Komma', 'Punkt', 'Strich'], correctIndex: 1 },
            { kind: 'translate', direction: 'tr-de', prompt: '"1010 Viyana’da oturuyorum."', answer: 'Ich wohne in Wien, 1010', alts: ['Ich wohne in 1010 Wien', 'Ich wohne in Wien 1010'] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Telefon numaranız ne?" (resmî)', answer: 'Wie ist Ihre Telefonnummer', alts: ['Wie ist Ihre Telefonnummer?'] },
            { kind: 'match', promptMd: 'Kelimeyi anlamıyla eşleştir.', pairs: [{ left: 'das Geburtsdatum', right: 'doğum tarihi' }, { left: 'die Staatsangehörigkeit', right: 'uyruk' }, { left: 'die Unterschrift', right: 'imza' }, { left: 'die Postleitzahl', right: 'posta kodu' }, { left: 'verheiratet', right: 'evli' }] },
            { kind: 'order', promptMd: '„Soyadınız nedir?“ — kelimeleri doğru sıraya diz.', words: ['Wie', 'ist', 'Ihr', 'Nachname?'], answer: 'Wie ist Ihr Nachname?' },
            { kind: 'mc', promptMd: '🎧 Dinle: Soyadı hangisi?', audioText: 'Mein Nachname ist Demir. D – E – M – I – R.', options: ['Damir', 'Demirel', 'Demir'], correctIndex: 2 },
            { kind: 'tf', textDe: 'Ich bin ledig und wohne in der Hauptstraße 5.', statement: 'Die Person ist verheiratet.', answer: false, explanation: 'ledig = bekâr → falsch.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Sınav 1. bölümü provası — adını hecele + numaranı söyle.',
          modelPhrases: ['Mein Nachname ist Yılmaz: Y-I-L-M-A-Z. = Soyadım Yılmaz: Y-I-L-M-A-Z.', 'Meine Nummer ist 0664 321 55 67. = Numaram 0664 321 55 67.'],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Posta kodu', back: 'die Postleitzahl (PLZ)' },
            { front: '@', back: 'at' },
            { front: '. (nokta)', back: 'Punkt' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Posta kodu & Meldezettel',
          bodyMd:
            'Viyana posta kodları **1xxx** ile başlar (1010 = 1. Bezirk/merkez). Avusturya’da yeni adrese taşınınca **3 iş günü içinde** belediyeye kayıt (**Meldezettel/Anmeldung**) zorunludur — formlarda en çok karşına çıkacak belge budur.',
        },
        {
          type: 'task',
          instruction: 'Kendi gerçek/hayalî kayıt formunu baştan sona Almanca doldur (8 alan).',
        },
      ],
    },
  ],
  test: {
    id: 'm02-test',
    title: 'Modül 2 Testi',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: '21 (yazıyla)', answer: 'einundzwanzig' },
      { kind: 'translate', direction: 'tr-de', prompt: '47 (yazıyla)', answer: 'siebenundvierzig' },
      { kind: 'translate', direction: 'tr-de', prompt: '"24 yaşındayım."', answer: 'Ich bin 24 Jahre alt', alts: ['Ich bin 24', 'Ich bin vierundzwanzig'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"İçerik üreticisiyim."', answer: 'Ich bin Content Creatorin' },
      { kind: 'translate', direction: 'tr-de', prompt: 'Düzelt → Ich bin eine Studentin.', answer: 'Ich bin Studentin' },
      { kind: 'translate', direction: 'tr-de', prompt: '"Mesleğin ne?"', answer: 'Was bist du von Beruf', alts: ['Was bist du von Beruf?', 'Was machst du beruflich', 'Was machst du beruflich?'] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Adresin ne?"', answer: 'Wie ist deine Adresse', alts: ['Wie ist deine Adresse?'] },
      { kind: 'mc', promptMd: '🇦🇹 Yeni adres kaydı belgesi:', options: ['der Meldezettel', 'die e-card', 'das Sackerl'], correctIndex: 0 },
    ],
  },
};
