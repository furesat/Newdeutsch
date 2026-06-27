import type { Exercise, Level } from '@/types/content';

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

// Modellprüfung C1 — C1_Almanca_Egitim_Paketi.md (Bölüm 6) + Modül 14.
export const EXAM_C1: ExamSim = {
  id: 'exam-c1',
  title: 'C1 Sınav Provası (ÖSD / Goethe)',
  passScore: 60,
  sections: [
    {
      id: 'hoeren',
      title: 'Dinleme',
      titleDe: 'Hören',
      icon: 'Headphones',
      intro:
        'Kelime kelime değil, FİKİR ve İŞLEV olarak not al (T=Thema, P=Position, A=Argument, B=Beispiel, G=Gegenpunkt, F=Fazit). Konuşmacının tutumunu (eleştirel mi, temkinli mi?) yakala. Cevaplar metni birebir tekrar etmez; eş anlam ara.',
      items: [
        {
          kind: 'listen',
          audioText:
            'In der heutigen Vorlesung möchte ich zeigen, dass die Digitalisierung der Bildung keineswegs automatisch zu besseren Lernergebnissen führt. Entscheidend ist vielmehr, wie die Technik didaktisch eingebettet wird. Studien deuten darauf hin, dass digitale Werkzeuge vor allem dann wirken, wenn sie selbstständiges Denken fördern und nicht bloß ersetzen.',
          question: {
            kind: 'mc',
            promptMd: 'Welche Position vertritt der Vortragende? (Konuşmacının tutumu nedir?)',
            options: [
              'Digitalisierung verbessert das Lernen immer.',
              'Der Nutzen hängt von der didaktischen Einbettung ab.',
              'Digitale Werkzeuge schaden dem Lernen grundsätzlich.',
            ],
            correctIndex: 1,
            explanation: '"Entscheidend ist vielmehr, wie die Technik didaktisch eingebettet wird." → temkinli, koşullu tutum.',
          },
        },
        {
          kind: 'listen',
          audioText:
            'In der heutigen Vorlesung möchte ich zeigen, dass die Digitalisierung der Bildung keineswegs automatisch zu besseren Lernergebnissen führt. Entscheidend ist vielmehr, wie die Technik didaktisch eingebettet wird. Studien deuten darauf hin, dass digitale Werkzeuge vor allem dann wirken, wenn sie selbstständiges Denken fördern und nicht bloß ersetzen.',
          question: {
            kind: 'mc',
            promptMd: 'Wann wirken digitale Werkzeuge laut Studien? (Araçlar ne zaman etkili olur?)',
            options: [
              'wenn sie das Denken ersetzen',
              'wenn sie selbstständiges Denken fördern',
              'wenn sie möglichst oft eingesetzt werden',
            ],
            correctIndex: 1,
            explanation: '"… wenn sie selbstständiges Denken fördern und nicht bloß ersetzen."',
          },
        },
        {
          kind: 'listen',
          audioText:
            'Ich kann Ihren Punkt durchaus nachvollziehen. Dennoch würde ich einwenden, dass ein generelles Handyverbot an Schulen das eigentliche Problem nicht löst. Statt zu verbieten, sollten wir Medienkompetenz gezielt fördern. Verbote verschieben die Verantwortung, anstatt sie zu klären.',
          question: {
            kind: 'mc',
            promptMd: 'Wie steht die Sprecherin zum Handyverbot? (Cep yasağına bakışı?)',
            options: [
              'Sie befürwortet ein striktes Verbot.',
              'Sie ist skeptisch und bevorzugt Medienkompetenz.',
              'Ihr ist das Thema gleichgültig.',
            ],
            correctIndex: 1,
            explanation: '"Statt zu verbieten, sollten wir Medienkompetenz gezielt fördern." → eleştirel/temkinli.',
          },
        },
        {
          kind: 'listen',
          audioText:
            'Ich kann Ihren Punkt durchaus nachvollziehen. Dennoch würde ich einwenden, dass ein generelles Handyverbot an Schulen das eigentliche Problem nicht löst. Statt zu verbieten, sollten wir Medienkompetenz gezielt fördern. Verbote verschieben die Verantwortung, anstatt sie zu klären.',
          question: {
            kind: 'mc',
            promptMd: 'Welche Redemittel signalisiert höflichen Widerspruch? (Nazik karşı çıkış kalıbı?)',
            options: [
              '"Das ist völlig falsch."',
              '"Ich kann Ihren Punkt nachvollziehen. Dennoch …"',
              '"Da haben Sie recht."',
            ],
            correctIndex: 1,
            explanation: 'Önce kabul (nachvollziehen), sonra "dennoch" ile ölçülü itiraz → C1 tartışma kalıbı.',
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
        'Önce görevi oku, sonra metni. Her paragrafın İŞLEVİNİ belirle (tez, gerekçe, karşı görüş, sonuç). Yazarın tutumu çoğu zaman örtüktür; "zwar … aber", "allerdings", "dennoch" gibi sinyallere dikkat et.',
      items: [
        {
          kind: 'exercise',
          item: {
            kind: 'tf',
            textDe:
              'Dass Homeoffice die Work-Life-Balance verbessert, wird häufig behauptet. Tatsächlich zeigt sich jedoch ein ambivalentes Bild: Während die zeitliche Flexibilität zunimmt, verschwimmt zugleich die Grenze zwischen Arbeit und Privatleben. Ob Homeoffice entlastet oder belastet, hängt somit stark von der individuellen Selbstorganisation ab.',
            statement: 'Der Text bewertet Homeoffice eindeutig positiv. (Metin home office’i kesin olumlu değerlendiriyor.)',
            answer: false,
            explanation: '"ein ambivalentes Bild" + "hängt … von der Selbstorganisation ab" → nüanslı, kesin olumlu değil.',
          },
        },
        {
          kind: 'exercise',
          item: {
            kind: 'mc',
            promptMd:
              'Gleicher Text: Was ist laut Autor entscheidend dafür, ob Homeoffice entlastet? (Yazara göre belirleyici olan nedir?)',
            options: ['die Größe der Wohnung', 'die individuelle Selbstorganisation', 'das Gehalt'],
            correctIndex: 1,
            explanation: '"hängt somit stark von der individuellen Selbstorganisation ab."',
          },
        },
        {
          kind: 'exercise',
          item: {
            kind: 'mc',
            promptMd:
              'Welche Funktion hat das Wort "jedoch" im Satz "Tatsächlich zeigt sich jedoch ein ambivalentes Bild"? (İşlevi nedir?)',
            options: [
              'Es nennt ein Beispiel.',
              'Es leitet einen Gegensatz zur gängigen Behauptung ein.',
              'Es zieht ein Fazit.',
            ],
            correctIndex: 1,
            explanation: '"jedoch" yaygın iddiaya karşıt bir görüş başlatır (Gegensatz).',
          },
        },
        {
          kind: 'exercise',
          item: {
            kind: 'tf',
            textDe:
              'Sehr geehrte Damen und Herren, hiermit beziehe ich mich auf Ihre Stellenausschreibung vom 12. März. Mit großem Interesse habe ich gelesen, dass Sie eine Person mit Erfahrung im Bereich Content-Strategie suchen. Über die Möglichkeit eines persönlichen Gesprächs würde ich mich sehr freuen.',
            statement: 'Es handelt sich um eine informelle Nachricht an einen Freund. (Bu, bir arkadaşa samimi bir mesajdır.)',
            answer: false,
            explanation: '"Sehr geehrte Damen und Herren", "hiermit beziehe ich mich auf" → resmî başvuru dili.',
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
        'Önce 5 dakika plan yap. C1 yapısı: Einleitung → These → Argument 1 (gerekçe+örnek) → Argument 2 → Gegenargument → Abwägung → Fazit. Mutlak ifadelerden kaçın; "tendenziell, in gewissem Maße, nicht zwangsläufig" ile nüans kat.',
      items: [
        {
          kind: 'write',
          prompt:
            'Stellungnahme yaz: "Sollten soziale Medien für Jugendliche stärker reguliert werden?" Net bir pozisyon al, en az iki gerekçe + örnek ver, bir karşı argümanı adil kur ve tart, sonuçla bitir.',
          points: [
            'Einleitung + klare These (net pozisyon)',
            'Argument 1: gerekçe + Beispiel',
            'Argument 2: gerekçe + Beispiel',
            'Gegenargument + Abwägung (ölçülü)',
            'Fazit (sonuç ve öneri)',
          ],
          minWords: 180,
          model:
            'Die Frage, ob soziale Medien für Jugendliche stärker reguliert werden sollten, wird gesellschaftlich kontrovers diskutiert. Meines Erachtens ist eine maßvolle Regulierung sinnvoll, sofern sie Aufklärung nicht ersetzt.\n\nZum einen lässt sich kaum bestreiten, dass algorithmische Mechanismen gezielt Aufmerksamkeit binden. So begünstigen sie bei Jugendlichen eine intensive Nutzung, die das Konzentrationsvermögen beeinträchtigen kann. Zum anderen erschwert die ständige Vergleichsdynamik die Identitätsbildung.\n\nDem lässt sich allerdings entgegenhalten, dass Verbote die Verantwortung lediglich verschieben. Gerade deshalb sollte Regulierung mit gezielter Förderung von Medienkompetenz einhergehen.\n\nZusammenfassend lässt sich sagen, dass eine kluge Kombination aus Regulierung und Bildung den Jugendschutz wirksamer gewährleistet als ein bloßes Verbot.',
        },
        {
          kind: 'write',
          prompt:
            'Resmî e-posta: Üniversitedeki bir profesöre yaz ve sınav tarihinin ertelenip ertelenemeyeceğini nazikçe sor. Gerekçe ver, alternatif öner ve uygun selam/kapanış kullan.',
          points: [
            'Resmî selam (Sehr geehrte/r …)',
            'Konuya net giriş + gerekçe',
            'Nazik talep (Konjunktiv II: würde, könnte)',
            'Kapanış + Mit freundlichen Grüßen',
          ],
          minWords: 90,
          model:
            'Sehr geehrter Herr Professor Bauer,\n\nich wende mich an Sie mit der Bitte um eine mögliche Verschiebung des Prüfungstermins am 14. Juni. Aufgrund einer terminlichen Überschneidung mit einer Pflichtveranstaltung wäre es mir an diesem Tag leider nicht möglich, teilzunehmen. Wäre es denkbar, die Prüfung in der darauffolgenden Woche abzulegen?\n\nFür Ihr Verständnis bedanke ich mich im Voraus.\n\nMit freundlichen Grüßen\nGülben Eser',
        },
      ],
    },
    {
      id: 'sprechen',
      title: 'Konuşma',
      titleDe: 'Sprechen',
      icon: 'Mic',
      intro:
        'İlk 15 saniyede yapı ver: "Ich werde zunächst …, dann …, abschließend …". Mutlak konuşma; pozisyon + sınır + örnek. Mikrofon destekliyse konuş, değilse modeli sesli tekrar et.',
      items: [
        {
          kind: 'speak',
          prompt:
            'Teil 1 — Kurzvortrag: "Künstliche Intelligenz im Alltag — Chance oder Risiko?" 60–90 saniye. İskeletle başla: giriş → iki yön → kişisel değerlendirme.',
          model:
            'Ich möchte zunächst kurz erklären, worum es geht. Anschließend werde ich zwei zentrale Aspekte darstellen und zum Schluss meine Einschätzung formulieren. Einerseits erleichtert KI viele Abläufe; andererseits wirft sie Fragen nach Verantwortung und Datenschutz auf. Insgesamt halte ich KI für eine Chance, sofern sie verantwortungsvoll reguliert wird.',
        },
        {
          kind: 'speak',
          prompt: 'Teil 2 — Diskussion: Karşı tarafın görüşüne ölçülü biçimde itiraz et.',
          model:
            'Ich kann Ihren Punkt gut nachvollziehen. Dennoch würde ich ergänzen, dass ein generelles Verbot das eigentliche Problem nicht löst.',
        },
        {
          kind: 'speak',
          prompt: 'Teil 3 — Spontane Reaktion: Düşünmek için zaman kazan ve sonra fikrini ölçülü ifade et.',
          model:
            'Das ist eine interessante Frage, über die man sicher geteilter Meinung sein kann. Tendenziell würde ich sagen, dass die Vorteile überwiegen, sofern bestimmte Bedingungen erfüllt sind.',
        },
        {
          kind: 'speak',
          prompt: 'Teil 3 — Akademik tavır: Bir iddiayı yumuşatarak (relativieren) ifade et.',
          model:
            'Das lässt sich in gewissem Maße beobachten, allerdings nicht zwangsläufig in jedem Kontext.',
        },
      ],
    },
  ],
};

export const EXAMS: Record<Level, ExamSim> = {
  A1: EXAM,
  C1: EXAM_C1,
};

export function getExam(level: Level): ExamSim {
  return EXAMS[level];
}
