import type { Exercise } from '@/types/content';

export interface ExamSection {
  id: 'hoeren' | 'lesen' | 'schreiben' | 'sprechen';
  title: string; // TR
  titleDe: string;
  icon: string;
  intro: string; // strateji
  items: ExamItem[];
}

// Exam items reuse the exercise engine plus a couple of exam-specific kinds.
export type ExamItem =
  | { kind: 'listen'; audioText: string; question: Exercise } // TTS okur, sonra soru
  | { kind: 'exercise'; item: Exercise }
  | { kind: 'write'; prompt: string; points: string[]; model: string; minWords: number }
  | { kind: 'speak'; prompt: string; model: string };

export interface ExamSim {
  id: string;
  title: string;
  passScore: number;
  sections: ExamSection[];
}

export const EXAM: ExamSim = {
  id: 'exam-a1',
  title: 'A1 Sınav Provası (ÖSD / Goethe)',
  passScore: 60,
  sections: [
    {
      id: 'hoeren',
      title: 'Dinleme',
      titleDe: 'Hören',
      icon: 'Headphones',
      intro:
        'Önce soruyu oku, sonra 🔊 ile metni dinle. Anahtar kelimeleri (sayı, saat, isim, yer) yakala. Sık tuzak: saatler ("halb vier" = 3:30).',
      items: [
        {
          kind: 'listen',
          audioText: 'Der Zug nach Salzburg fährt um halb vier vom Gleis zwei ab.',
          question: {
            kind: 'mc',
            promptMd: 'Tren saat kaçta hareket ediyor?',
            options: ['4:30', '3:30', '3:00'],
            correctIndex: 1,
            explanation: 'halb vier = 3:30.',
          },
        },
        {
          kind: 'listen',
          audioText: 'Hallo, hier ist Anna. Wir treffen uns am Montag um neun Uhr vor dem Bahnhof.',
          question: {
            kind: 'mc',
            promptMd: 'Nerede buluşuyorlar?',
            options: ['gar önünde', 'kafede', 'okulda'],
            correctIndex: 0,
            explanation: 'vor dem Bahnhof = gar önünde.',
          },
        },
        {
          kind: 'listen',
          audioText: 'Das Brot kostet zwei Euro fünfzig.',
          question: {
            kind: 'fill',
            promptMd: 'Ekmek kaç euro? ___ Euro fünfzig',
            blanks: [{ answer: 'zwei', alts: ['2'] }],
          },
        },
      ],
    },
    {
      id: 'lesen',
      title: 'Okuma',
      titleDe: 'Lesen',
      icon: 'BookOpen',
      intro:
        'Tüm kelimeyi anlamana gerek yok; soruda geçen anahtar kelimeyi metinde bul. Doğru/Yanlış ve çoktan seçmeli sorular gelir.',
      items: [
        {
          kind: 'exercise',
          item: {
            kind: 'tf',
            textDe:
              'WG-Zimmer frei! 18 m², hell, möbliert. Miete: 400 Euro im Monat. Nähe Universität Wien. Kontakt: 0660 12 34 567.',
            statement: 'Oda Viyana Üniversitesi yakınında.',
            answer: true,
            explanation: '"Nähe Universität Wien" = üniversite yakını.',
          },
        },
        {
          kind: 'exercise',
          item: {
            kind: 'tf',
            textDe: 'WG-Zimmer frei! 18 m², hell, möbliert. Miete: 400 Euro im Monat.',
            statement: 'Kira ayda 800 euro.',
            answer: false,
            explanation: 'Miete: 400 Euro im Monat → 400 euro.',
          },
        },
        {
          kind: 'exercise',
          item: {
            kind: 'mc',
            promptMd:
              'E-posta: "Liebe Elif, der Deutschkurs beginnt am Dienstag um 18 Uhr. Bring bitte dein Buch mit!"\n\nKurs ne zaman başlıyor?',
            options: ['Pazartesi 18:00', 'Salı 18:00', 'Salı 8:00'],
            correctIndex: 1,
            explanation: 'am Dienstag um 18 Uhr = Salı 18:00.',
          },
        },
      ],
    },
    {
      id: 'schreiben',
      title: 'Yazma',
      titleDe: 'Schreiben',
      icon: 'PenLine',
      intro:
        'Görev 1: form doldurma. Görev 2: ~30 kelimelik kısa mesaj — 3 içerik noktasının HEPSİNİ yaz. Selamlama + kapanış unutma.',
      items: [
        {
          kind: 'exercise',
          item: {
            kind: 'fill',
            promptMd: 'Form: Vorname: Elif, Nachname: ___ (soyadını yaz)',
            blanks: [{ answer: 'Yılmaz', alts: ['Yilmaz', 'Yonat', 'Mustermann'] }],
            hint: 'Herhangi bir soyad yazabilirsin.',
          },
        },
        {
          kind: 'write',
          prompt:
            'Bir arkadaşına yazıyorsun. (1) Cumartesi buluşmak istediğini yaz, (2) bir saat öner, (3) nerede buluşacağınızı sor.',
          points: ['Cumartesi buluşma isteği', 'Saat önerisi', 'Yer sorusu'],
          minWords: 25,
          model:
            'Liebe Anna,\nwie geht es dir? Möchtest du am Samstag etwas machen? Wir können um 15 Uhr einen Kaffee trinken. Wo möchtest du dich treffen?\nLiebe Grüße,\nElif',
        },
      ],
    },
    {
      id: 'sprechen',
      title: 'Konuşma',
      titleDe: 'Sprechen',
      icon: 'Mic',
      intro:
        'Kendini tanıt (Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby). Mikrofon destekleniyorsa konuş; değilse modeli sesli tekrar et.',
      items: [
        {
          kind: 'speak',
          prompt: 'Kendini tanıt: isim, yaş, ülke, şehir, diller, meslek, hobi.',
          model:
            'Ich heiße Elif. Ich bin 24 Jahre alt. Ich komme aus der Türkei und ich wohne in Wien. Ich spreche Türkisch, ein bisschen Englisch und ein bisschen Deutsch. Ich arbeite in der IT und ich mache gern Videos.',
        },
        {
          kind: 'speak',
          prompt: 'Kart "Wohnung": Bir soru kur.',
          model: 'Wie viele Zimmer hat deine Wohnung?',
        },
        {
          kind: 'speak',
          prompt: 'Kart "Telefon": Kibarca rica et.',
          model: 'Kannst du mir bitte dein Handy geben?',
        },
      ],
    },
  ],
};
