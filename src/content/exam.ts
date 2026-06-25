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

// Modellprüfung A1 — A1_Almanca_Modul_Derinlestirilmis.md (Modül 14, Lektion 14.2).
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
        'Önce soruyu oku, sonra 🔊 ile metni dinle (istediğin kadar tekrar). Anahtar kelimeleri (sayı, saat, isim, yer) yakala. Sık tuzak: saatler ("halb vier" = 3:30) ve "nicht … sondern …" düzeltmeleri.',
      items: [
        {
          kind: 'listen',
          audioText:
            'Achtung, bitte! Der Zug nach Salzburg fährt heute nicht von Gleis drei, sondern von Gleis sieben. Abfahrt um vierzehn Uhr zwanzig.',
          question: {
            kind: 'mc',
            promptMd: 'Von welchem Gleis fährt der Zug? (Tren hangi perondan kalkıyor?)',
            options: ['Gleis 3', 'Gleis 7', 'Gleis 4'],
            correctIndex: 1,
            explanation: '"nicht von Gleis drei, sondern von Gleis sieben" → Gleis 7.',
          },
        },
        {
          kind: 'listen',
          audioText:
            'Achtung, bitte! Der Zug nach Salzburg fährt heute nicht von Gleis drei, sondern von Gleis sieben. Abfahrt um vierzehn Uhr zwanzig.',
          question: {
            kind: 'mc',
            promptMd: 'Wann fährt der Zug ab? (Tren ne zaman kalkıyor?)',
            options: ['14:00', '14:20', '4:20'],
            correctIndex: 1,
            explanation: 'vierzehn Uhr zwanzig = 14:20.',
          },
        },
        {
          kind: 'listen',
          audioText:
            'Hallo Gülben, hier ist Lena. Wir treffen uns morgen um achtzehn Uhr vor dem Kino, nicht um siebzehn Uhr. Bitte bring die Tickets mit. Bis morgen!',
          question: {
            kind: 'mc',
            promptMd: 'Wann treffen sie sich? (Ne zaman buluşuyorlar?)',
            options: ['um 17 Uhr', 'um 18 Uhr', 'um 19 Uhr'],
            correctIndex: 1,
            explanation: '"um achtzehn Uhr …, nicht um siebzehn Uhr" → 18:00.',
          },
        },
        {
          kind: 'listen',
          audioText:
            'Hallo Gülben, hier ist Lena. Wir treffen uns morgen um achtzehn Uhr vor dem Kino, nicht um siebzehn Uhr. Bitte bring die Tickets mit. Bis morgen!',
          question: {
            kind: 'mc',
            promptMd: 'Was soll Gülben mitbringen? (Gülben ne getirmeli?)',
            options: ['Geld', 'die Tickets', 'einen Regenschirm'],
            correctIndex: 1,
            explanation: '"Bitte bring die Tickets mit."',
          },
        },
        {
          kind: 'listen',
          audioText:
            'Guten Tag, was möchten Sie? – Ich möchte ein Kilo Äpfel und zwei Flaschen Wasser, bitte. – Das macht sechs Euro fünfzig.',
          question: {
            kind: 'mc',
            promptMd: 'Was kauft die Person? (Kişi ne alıyor?)',
            options: ['Äpfel und Wasser', 'Brot und Milch', 'Äpfel und Saft'],
            correctIndex: 0,
            explanation: 'ein Kilo Äpfel und zwei Flaschen Wasser.',
          },
        },
        {
          kind: 'listen',
          audioText:
            'Guten Tag, was möchten Sie? – Ich möchte ein Kilo Äpfel und zwei Flaschen Wasser, bitte. – Das macht sechs Euro fünfzig.',
          question: {
            kind: 'mc',
            promptMd: 'Wie viel kostet es? (Ne kadar tutuyor?)',
            options: ['6,15 €', '6,50 €', '16,50 €'],
            correctIndex: 1,
            explanation: 'sechs Euro fünfzig = 6,50 €.',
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
        'Tüm kelimeyi anlamana gerek yok; soruda geçen anahtar kelimeyi metinde bul. Doğru/Yanlış (richtig/falsch) ve çoktan seçmeli sorular gelir.',
      items: [
        {
          kind: 'exercise',
          item: {
            kind: 'tf',
            textDe:
              'Zimmer in WG frei! 18 m², in Wien, Nähe Universität. Miete: 380 € pro Monat. Möbliert (Bett, Schrank, Tisch). Ab 1. September frei. Kontakt: 0664 123 456.',
            statement: 'Das Zimmer ist unmöbliert. (Oda mobilyasız.)',
            answer: false,
            explanation: 'İlanda "Möbliert (Bett, Schrank, Tisch)" yazıyor → mobilyalı.',
          },
        },
        {
          kind: 'exercise',
          item: {
            kind: 'mc',
            promptMd:
              'İlan: "Zimmer in WG frei! 18 m², Nähe Universität. Miete: 380 € pro Monat. Möbliert. Ab 1. September frei."\n\nWie hoch ist die Miete?',
            options: ['180 €', '380 €', '830 €'],
            correctIndex: 1,
            explanation: 'Miete: 380 € pro Monat.',
          },
        },
        {
          kind: 'exercise',
          item: {
            kind: 'mc',
            promptMd: 'Aynı ilan: Ab wann ist das Zimmer frei? (Oda ne zaman boş?)',
            options: ['ab 1. August', 'ab 1. September', 'sofort'],
            correctIndex: 1,
            explanation: '"Ab 1. September frei."',
          },
        },
        {
          kind: 'exercise',
          item: {
            kind: 'tf',
            textDe:
              'Liebe Sarah, wie geht es dir? Ich bin jetzt in Wien. Ich lerne Deutsch und ich möchte hier studieren. Am Wochenende habe ich die Stadt besucht und viele Fotos gemacht. Wien ist wunderschön! Besuchst du mich bald? Liebe Grüße, Gülben',
            statement: 'Gülben wohnt in Salzburg. (Gülben Salzburg’da yaşıyor.)',
            answer: false,
            explanation: '"Ich bin jetzt in Wien." → Viyana.',
          },
        },
        {
          kind: 'exercise',
          item: {
            kind: 'mc',
            promptMd:
              'E-posta (Gülben): "Ich lerne Deutsch und ich möchte hier studieren."\n\nWas möchte Gülben in Wien machen?',
            options: ['arbeiten', 'studieren', 'Urlaub machen'],
            correctIndex: 1,
            explanation: '"ich möchte hier studieren."',
          },
        },
        {
          kind: 'exercise',
          item: {
            kind: 'mc',
            promptMd: 'Aynı e-posta: Was hat Gülben am Wochenende gemacht?',
            options: ['Sie hat gearbeitet.', 'Sie hat die Stadt besucht und Fotos gemacht.', 'Sie ist nach Hause gefahren.'],
            correctIndex: 1,
            explanation: '"Am Wochenende habe ich die Stadt besucht und viele Fotos gemacht."',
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
            promptMd: 'Formular: Familienname: ___ (soyadını yaz)',
            blanks: [{ answer: 'Yılmaz', alts: ['Yilmaz', 'Yonat', 'Mustermann', 'Klein'] }],
            hint: 'Herhangi bir soyad yazabilirsin.',
          },
        },
        {
          kind: 'exercise',
          item: {
            kind: 'fill',
            promptMd: 'Formular: Land: ___ (ülke)',
            blanks: [{ answer: 'die Türkei', alts: ['Türkei', 'Tuerkei', 'Türkiye', 'Österreich', 'Oesterreich'] }],
          },
        },
        {
          kind: 'write',
          prompt:
            'Bir arkadaşına yazıyorsun. Şu üç noktayı yaz: (1) bu hafta sonu ne yapmak istediğin, (2) onu davet et, (3) saat/yer öner.',
          points: ['Hafta sonu planı (ne yapmak istiyorsun)', 'Davet (Hast du Lust / Möchtest du …?)', 'Saat/yer önerisi'],
          minWords: 25,
          model:
            'Hallo Lena,\nam Samstag möchte ich ins Kino gehen. Hast du Lust mitzukommen? Wir können uns um 18 Uhr vor dem Kino treffen. Bitte antworte mir!\nLiebe Grüße, Gülben',
        },
      ],
    },
    {
      id: 'sprechen',
      title: 'Konuşma',
      titleDe: 'Sprechen',
      icon: 'Mic',
      intro:
        'Yavaş ama net konuş; tam cümle kur. Mikrofon destekleniyorsa konuş; değilse modeli sesli tekrar et. Takılırsan "Wie bitte?" veya "Können Sie das wiederholen?" de.',
      items: [
        {
          kind: 'speak',
          prompt: 'Teil 1 — Kendini tanıt: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby.',
          model:
            'Ich heiße Gülben. Ich bin 24 Jahre alt und komme aus der Türkei. Ich wohne in Wien. Ich spreche Türkisch und ein bisschen Deutsch. Ich arbeite in der IT und mache gern Videos.',
        },
        {
          kind: 'speak',
          prompt: 'Teil 2 — Kart "Hobby": Bir soru kur ve cevapla.',
          model: 'Was machst du gern in der Freizeit? – Ich reise sehr gern.',
        },
        {
          kind: 'speak',
          prompt: 'Teil 2 — Kart "Wohnort": Bir soru kur ve cevapla.',
          model: 'Wo wohnst du? – Ich wohne in Wien.',
        },
        {
          kind: 'speak',
          prompt: 'Teil 3 — Kart "Wasser": Kibar bir rica kur.',
          model: 'Kann ich bitte ein Wasser haben?',
        },
        {
          kind: 'speak',
          prompt: 'Teil 3 — Kart "Termin": Kibar bir rica kur.',
          model: 'Ich möchte einen Termin vereinbaren.',
        },
      ],
    },
  ],
};
