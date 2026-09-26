// Söz kesme (turn recovery) senaryoları: sen anlatırken misafir/meslektaş araya girer.
// Hitap du/ihr. Cevaplar yalnızca dil örneğidir; otel kuralı değildir.
export interface Interruption {
  id: string;
  /** Anlatmaya başlayacağın konu (TR). */
  setup: string;
  /** Araya giren cümle (DE, TTS ile çalınır). */
  interruption: string;
  interruptionTr: string;
  /** Örnek toparlanma cevabı. */
  reply: { de: string; tr: string; en: string };
}

export const INTERRUPTIONS: Interruption[] = [
  {
    id: 'int-01',
    setup: 'Aileye check-in sürecini anlatmaya başla (oda, kahvaltı, çocuk kulübü).',
    interruption: 'Moment, heißt das, das Frühstück ist nicht inklusive?',
    interruptionTr: 'Bir saniye, yani kahvaltı dahil değil mi?',
    reply: {
      de: 'Doch, keine Sorge – das Frühstück ist bei euch inklusive. Ich wollte nur sagen, dass …',
      tr: 'Hayır, merak etmeyin — kahvaltı sizde dahil. Sadece şunu söylemek istedim: …',
      en: 'Yes it is, don’t worry – breakfast is included for you. I just wanted to say that …',
    },
  },
  {
    id: 'int-02',
    setup: 'Misafire otoparkın yerini tarif etmeye başla.',
    interruption: 'Sorry, aber wir haben gar kein Auto dabei.',
    interruptionTr: 'Pardon ama yanımızda araba yok ki.',
    reply: {
      de: 'Ach so, alles klar! Dann erkläre ich euch lieber, wie ihr mit dem Bus in die Stadt kommt.',
      tr: 'Anladım, tamam! O zaman size otobüsle şehre nasıl gideceğinizi anlatayım.',
      en: 'Oh, I see! Then let me explain how you get into town by bus.',
    },
  },
  {
    id: 'int-03',
    setup: 'Faturadaki kalemleri açıklamaya başla.',
    interruption: 'Warte mal, was ist denn diese Ortstaxe?',
    interruptionTr: 'Dur bir dakika, bu Ortstaxe de ne?',
    reply: {
      de: 'Gute Frage: Die Ortstaxe ist eine Abgabe der Gemeinde pro Person und Nacht.',
      tr: 'Güzel soru: Ortstaxe, belediyenin kişi ve gece başına aldığı bir vergi.',
      en: 'Good question: the Ortstaxe is a municipal charge per person and night.',
    },
  },
  {
    id: 'int-04',
    setup: 'Çocuk kulübünün günlük programını anlatmaya başla.',
    interruption: 'Und was ist, wenn mein Kind weint und zu mir zurück will?',
    interruptionTr: 'Peki çocuğum ağlar da yanıma dönmek isterse ne olacak?',
    reply: {
      de: 'Das ist kein Problem – dann melden wir uns sofort bei dir.',
      tr: 'Sorun değil — o zaman hemen sana haber veririz.',
      en: 'No problem – then we’ll get in touch with you right away.',
    },
  },
  {
    id: 'int-05',
    setup: 'Misafire neden oda değiştirmesi gerektiğini açıklamaya başla.',
    interruption: 'Das ist jetzt schon das zweite Mal, ehrlich gesagt!',
    interruptionTr: 'Açıkçası bu zaten ikinci kez oluyor!',
    reply: {
      de: 'Ich verstehe dich total, und es tut mir wirklich leid. Lass mich kurz erklären, warum …',
      tr: 'Seni çok iyi anlıyorum ve gerçekten üzgünüm. Kısaca nedenini açıklayayım: …',
      en: 'I totally understand, and I’m really sorry. Let me briefly explain why …',
    },
  },
  {
    id: 'int-06',
    setup: 'Wellness alanının kurallarını anlatmaya başla.',
    interruption: 'Dürfen die Kinder da eigentlich auch rein?',
    interruptionTr: 'Çocuklar da oraya girebiliyor mu aslında?',
    reply: {
      de: 'Gute Frage – das schaue ich kurz für euch nach.',
      tr: 'Güzel soru — hemen sizin için bakıyorum.',
      en: 'Good question – let me quickly check that for you.',
    },
  },
  {
    id: 'int-07',
    setup: 'Meslektaşına vardiya devrini anlatmaya başla.',
    interruption: 'Warte, ich muss kurz ans Telefon – was war das Wichtigste?',
    interruptionTr: 'Bekle, hemen telefona bakmam lazım — en önemlisi neydi?',
    reply: {
      de: 'Kurz gesagt: Zimmer 214 braucht noch das Babybett, sonst ist alles erledigt.',
      tr: 'Kısaca: 214 numaralı odaya hâlâ bebek yatağı lazım, gerisi tamam.',
      en: 'In short: room 214 still needs the cot; everything else is done.',
    },
  },
  {
    id: 'int-08',
    setup: 'Misafire kayak kiralama seçeneklerini anlatmaya başla.',
    interruption: 'Entschuldigung, kannst du das bitte langsamer sagen?',
    interruptionTr: 'Pardon, bunu biraz daha yavaş söyleyebilir misin?',
    reply: {
      de: 'Klar, gerne! Also noch mal langsam: …',
      tr: 'Tabii, memnuniyetle! Yavaşça bir kez daha: …',
      en: 'Sure, happy to! So once more, slowly: …',
    },
  },
];
