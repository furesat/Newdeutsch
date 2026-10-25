import type { TopicExtras } from './types';

// Practice sets and links for the phase 3 topics in added.ts.
export const ADDED_EXTRAS: Record<string, TopicExtras> = {
  zahlen: {
    examples: [['Meine Telefonnummer ist null-sechs-sechs-vier …', 'Telefon numaram sıfır-altı-altı-dört …'], ['Das macht zweiundzwanzig Euro fünfzig.', 'Toplam yirmi iki avro elli.']],
    checks: [
      { prompt: '58 nasıl söylenir?', options: ['achtundfünfzig', 'fünfzigundacht', 'fünfundachtzig'], answer: 'achtundfünfzig', explanation: 'Birler önce: acht + und + fünfzig.' },
      { prompt: '17 doğru yazılış?', options: ['siebzehn', 'siebenzehn', 'siebzig'], answer: 'siebzehn', explanation: '17’de -en düşer: siebzehn (siebzig = 70).' },
      { prompt: 'Heute ist der ___ Oktober. (3.)', options: ['dritte', 'dreite', 'dreißigste'], answer: 'dritte', explanation: '3. sıra sayısı düzensiz: der dritte.' },
    ],
    related: ['3.21', 'zeitpraepositionen'],
    modules: ['m00', 'm02'],
  },
  'welch-was-fuer': {
    examples: [['Welche Farbe magst du am liebsten?', 'En çok hangi rengi seversin?'], ['Was für Musik hörst du gern? – Jazz.', 'Ne tür müzik dinlemeyi seversin? – Caz.']],
    checks: [
      { prompt: '___ Film siehst du heute? (belli filmler arasından, der Film, Akkusativ)', options: ['Welchen', 'Welcher', 'Welches'], answer: 'Welchen', explanation: 'welch- der gibi çekimlenir: den → welchen.' },
      { prompt: 'Was für ___ Auto hast du? (das Auto)', options: ['ein', 'einen', 'eine'], answer: 'ein', explanation: 'was für ein: hâli fiil belirler; das Auto, Akkusativ → ein.' },
      { prompt: 'Türü/niteliği soran soru hangisi?', options: ['Was für ein Hotel ist das?', 'Welches Hotel ist das?', 'Wo ist das Hotel?'], answer: 'Was für ein Hotel ist das?', explanation: 'was für ein = ne tür, nasıl bir; welch- = hangisi.' },
    ],
    related: ['3.10', '3.5', 'adjektivdeklination'],
    modules: ['a2-m04'],
  },
  possessivpronomen: {
    examples: [['Wessen Jacke ist das? – Das ist meine.', 'Bu kimin ceketi? – Benimki.'], ['Unser Zug kommt, wann kommt eurer?', 'Bizim tren geliyor, sizinki ne zaman geliyor?']],
    checks: [
      { prompt: 'Ist das deine Brille? – Ja, das ist ___.', options: ['meine', 'meiner', 'meins'], answer: 'meine', explanation: 'die Brille dişil: meine.' },
      { prompt: 'Ich habe kein Handy dabei. Kann ich ___ benutzen? (seninkini, das Handy)', options: ['deins', 'deiner', 'dein'], answer: 'deins', explanation: 'Nötr, isimsiz: deins (yazıda deines).' },
      { prompt: 'Hast du einen Stift? – Ja, ich habe ___.', options: ['einen', 'ein', 'eins'], answer: 'einen', explanation: 'der Stift, Akkusativ, isimsiz: einen.' },
    ],
    related: ['3.14', '3.15'],
  },
  pronominaladverbien: {
    examples: [['Womit fährst du zur Arbeit? – Mit dem Rad.', 'İşe neyle gidiyorsun? – Bisikletle.'], ['Erinnerst du dich daran?', 'Bunu hatırlıyor musun?']],
    checks: [
      { prompt: 'Ich warte auf meine Schwester. → Ich warte ___.', options: ['auf sie', 'darauf', 'worauf'], answer: 'auf sie', explanation: 'Kişi için edat + zamir: auf sie.' },
      { prompt: '___ denkst du? – An die Prüfung.', options: ['Woran', 'Worauf', 'Daran'], answer: 'Woran', explanation: 'Şey hakkında soru: wo + r + an → woran.' },
      { prompt: 'Ich freue mich ___, dass du kommst.', options: ['darauf', 'auf das', 'worauf'], answer: 'darauf', explanation: 'da-Wort ardından gelen dass-cümlesini önceden işaret eder.' },
    ],
    related: ['verben-mit-praepositionen', 'reflexive-verben', 'es-korrelat'],
    modules: ['b1-m06'],
  },
  lassen: {
    examples: [['Ich lasse mir morgen die Haare schneiden.', 'Yarın saçımı kestiriyorum.'], ['Hast du dein Handy zu Hause gelassen?', 'Telefonunu evde mi bıraktın?']],
    checks: [
      { prompt: 'Er ___ sein Fahrrad reparieren.', options: ['lässt', 'lasst', 'lässt sich'], answer: 'lässt', explanation: 'lassen, er/sie/es: lässt (a → ä).' },
      { prompt: 'Wir haben das Dach reparieren ___.', options: ['lassen', 'gelassen', 'lässt'], answer: 'lassen', explanation: 'Mastarla Perfekt: çift mastar → reparieren lassen.' },
      { prompt: 'Ich habe meinen Schirm im Bus ___. (unuttum, bıraktım)', options: ['gelassen', 'lassen', 'gelasst'], answer: 'gelassen', explanation: 'Mastar yoksa (bırakmak) normal Partizip: gelassen.' },
    ],
    related: ['passiversatz', 'verbalkomplex-ersatzinfinitiv', '3.11'],
    modules: ['b1-m10'],
  },
  'hin-her': {
    examples: [['Komm doch mal her!', 'Bir buraya gelsene!'], ['Wir gehen jetzt hinaus in den Garten.', 'Şimdi dışarı bahçeye çıkıyoruz.']],
    checks: [
      { prompt: '___ fährst du am Wochenende? – Nach Salzburg.', options: ['Wohin', 'Woher', 'Wo'], answer: 'Wohin', explanation: 'Gidilen yönü soruyor (nereye?): wohin.' },
      { prompt: 'Sen yukarıdasın, arkadaşın aşağıda: „Komm ___!“', options: ['herauf', 'hinauf', 'hinunter'], answer: 'herauf', explanation: 'Konuşana doğru ve yukarı: herauf.' },
      { prompt: 'Konuşmada „raus“ neyin kısaltmasıdır?', options: ['heraus / hinaus', 'herein', 'herunter'], answer: 'heraus / hinaus', explanation: 'Gündelik konuşmada raus hem heraus hem hinaus yerine kullanılır.' },
    ],
    related: ['wechselpraepositionen', '3.10', '3.12'],
  },
  wortbildung: {
    examples: [['die Gesundheit, die Krankheit, die Möglichkeit', 'sağlık, hastalık, olasılık (-heit/-keit → die)'], ['das Wörterbuch = die Wörter + das Buch', 'sözlük (son parça das Buch → das)']],
    checks: [
      { prompt: '___ Freiheit', options: ['die', 'der', 'das'], answer: 'die', explanation: '-heit ekli isimler dişildir: die Freiheit.' },
      { prompt: 'der Schrank + die Tür → ___ Schranktür', options: ['die', 'der', 'das'], answer: 'die', explanation: 'Son parça die Tür → die Schranktür.' },
      { prompt: 'möglich → olumsuz', options: ['unmöglich', 'nichtmöglich', 'antimöglich'], answer: 'unmöglich', explanation: 'un- öneki sıfatın tersini yapar: unmöglich.' },
    ],
    related: ['3.5', 'nominalisierung', '3.6'],
  },
  'es-korrelat': {
    examples: [['Es ist wichtig, pünktlich zu sein.', 'Dakik olmak önemlidir.'], ['Es klingelt. Machst du auf?', 'Zil çalıyor. Açar mısın?']],
    checks: [
      { prompt: 'Dass du hilfst, freut ___. (yan cümle başta)', options: ['mich', 'es mich', 'mich es'], answer: 'mich', explanation: 'Yan cümle ön alandaysa korelat es düşer: Dass du hilfst, freut mich.' },
      { prompt: 'Hangisinde es asla düşmez?', options: ['Hier gibt es keinen Parkplatz.', 'Es kamen viele Leute.', 'Es wurde viel gelacht.'], answer: 'Hier gibt es keinen Parkplatz.', explanation: 'es gibt sabit kişisiz yapıdır; es kalır.' },
      { prompt: '„Es wird hier nicht geraucht.“ es’siz biçim?', options: ['Hier wird nicht geraucht.', 'Hier wird es nicht geraucht.', 'Hier raucht nicht.'], answer: 'Hier wird nicht geraucht.', explanation: 'Kişisiz edilgende es yalnız ön alanı doldurur; başka öge başa gelince düşer.' },
    ],
    related: ['satzklammer-felder', 'passiv', 'infinitiv-zu'],
  },
};
