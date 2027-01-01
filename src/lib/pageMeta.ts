import { useEffect } from 'react';
import { matchPath, useLocation } from 'react-router-dom';
import { LOCALES, UI_LANGS, useLang, type AppLang, type UiLang } from '@/i18n';
import { usePresentationLang } from '@/features/team/presentationLang';

type PageMeta = { title: string; description: string };
type RouteMeta = Record<UiLang, PageMeta> & { noindex?: boolean };

// Only documented App routes. Course content remains in its original language.
export const PAGE_META: Record<string, RouteMeta> = {
  '/': {
    tr: { title: "Deutsch da! | Türkçe açıklamalarla Almanca öğren", description: "A1’den C1’e Almanca: Türkçe açıklamalı dersler, konuşma alıştırmaları, Goethe biçiminde deneme sınavları ve akıllı tekrar. Avusturya, Almanya ve İsviçre için." },
    de: { title: "Deutsch da! | Deutsch lernen mit türkischen Erklärungen", description: "Deutsch von A1 bis C1: Lektionen mit türkischen Erklärungen, Sprechtraining, Übungstests im Goethe-Format und kluge Wiederholung. Für Österreich, Deutschland und die Schweiz." },
    en: { title: "Deutsch da! | Learn German with Turkish explanations", description: "German from A1 to C1: lessons explained in Turkish, speaking practice, mock tests in the Goethe format and smart review. For Austria, Germany and Switzerland." },
  },
  // The app's home (today's plan); the public landing is /.
  '/app': {
    tr: { title: "Bugün | Deutsch da!", description: "Günlük hedefin, tekrar kartların ve sıradaki dersin." },
    de: { title: "Heute | Deutsch da!", description: "Dein Tagesziel, fällige Karten und die nächste Lektion." },
    en: { title: "Today | Deutsch da!", description: "Your daily goal, due cards and the next lesson." },
    noindex: true,
  },
  // Same page as / for visitors; its canonical (index.html) stays the root URL.
  '/welcome': {
    tr: { title: "Deutsch da! nedir? | Almanca öğrenme uygulaması", description: "A1’den C1’e Almanca: Türkçe açıklamalı dersler, konuşma alıştırmaları, Goethe biçiminde deneme sınavları ve akıllı tekrar. Avusturya, Almanya ve İsviçre için." },
    de: { title: "Was ist Deutsch da!? | Deutsch-Lern-App", description: "Deutsch von A1 bis C1: Lektionen mit türkischen Erklärungen, Sprechtraining, Übungstests im Goethe-Format und kluge Wiederholung. Für Österreich, Deutschland und die Schweiz." },
    en: { title: "What is Deutsch da!? | German learning app", description: "German from A1 to C1: lessons explained in Turkish, speaking practice, mock tests in the Goethe format and smart review. For Austria, Germany and Switzerland." },
  },
  // Operator details; reachable without an account (rendered outside the app Layout).
  '/impressum': {
    tr: { title: "Künye (Impressum) | Deutsch da!", description: "Deutsch da! Almanca öğrenme uygulamasının künyesi: site sahibi ve iletişim bilgileri." },
    de: { title: "Impressum | Deutsch da!", description: "Impressum der Deutsch-Lern-App Deutsch da!: Medieninhaber und Kontakt." },
    en: { title: "Legal notice (Impressum) | Deutsch da!", description: "Legal notice of the German learning app Deutsch da!: owner and contact details." },
  },
  // Privacy notice (draft); reachable without an account.
  '/datenschutz': {
    tr: { title: "Gizlilik bildirimi | Deutsch da!", description: "Deutsch da! hangi verileri nerede işler: cihazda kalanlar, isteğe bağlı hesap yedeği, ses, yapay zekâ ve barındırma hizmetleri." },
    de: { title: "Datenschutzerklärung | Deutsch da!", description: "Welche Daten Deutsch da! wo verarbeitet: Daten auf dem Gerät, freiwillige Konto-Sicherung, Sprachausgabe, KI und Hosting." },
    en: { title: "Privacy notice | Deutsch da!", description: "Which data Deutsch da! processes where: data on your device, optional account backup, speech, AI and hosting services." },
  },
  '/onboarding': {
    tr: { title: "Öğrenmeye başla | Deutsch da!", description: "Seviyeni ve öğrenme tercihlerini belirleyerek Almanca öğrenme yolculuğuna başla." },
    de: { title: "Lernen starten | Deutsch da!", description: "Wähle dein Niveau und deine Lernvorlieben für deinen Einstieg ins Deutschlernen." },
    en: { title: "Start learning | Deutsch da!", description: "Choose your level and learning preferences to begin your German learning journey." },
  },
  // Staff area opened by a private link (src/lib/teamAccess.ts).
  '/eder': {
    noindex: true,
    tr: { title: 'Eder Hotels Team | Deutsch da!', description: 'Ekibimiz için otel Almancası: işimiz, Maria Alm ve yöre lehçesi.' },
    de: { title: 'Eder Hotels Team | Deutsch da!', description: 'Hotel-Deutsch für unser Team: unsere Arbeit, Maria Alm und der Dialekt der Region.' },
    en: { title: 'Eder Hotels Team | Deutsch da!', description: 'Hotel German for our team: our work, Maria Alm and the local dialect.' },
  },
  '/eder-collection': {
    noindex: true,
    tr: { title: 'Eder Collection | Deutsch da!', description: 'Ekibimiz için otel Almancası: işimiz, Maria Alm ve yöre lehçesi.' },
    de: { title: 'Eder Collection | Deutsch da!', description: 'Hotel-Deutsch für unser Team: unsere Arbeit, Maria Alm und der Dialekt der Region.' },
    en: { title: 'Eder Collection | Deutsch da!', description: 'Hotel German for our team: our work, Maria Alm and the local dialect.' },
  },
  '/eder/ort': {
    noindex: true,
    tr: { title: 'Maria Alm rehberi | Deutsch da!', description: 'Yeni gelen çalışanlar için otobüs, gondol, adresler ve ilk günler.' },
    de: { title: 'Maria Alm für Neue | Deutsch da!', description: 'Bus, Gondeln, wichtige Orte und die ersten Tage für neue Mitarbeitende.' },
    en: { title: 'Maria Alm for newcomers | Deutsch da!', description: 'Buses, gondolas, useful places and first days for new staff.' },
  },
  '/eder/bilder': {
    noindex: true,
    tr: { title: 'Resimlerle öğren | Deutsch da!', description: 'Otel kelimelerini resim ve sesle, çeviri olmadan öğren.' },
    de: { title: 'Mit Bildern lernen | Deutsch da!', description: 'Wörter aus dem Hotel mit Bild und Ton lernen, ohne Übersetzung.' },
    en: { title: 'Learn with pictures | Deutsch da!', description: 'Learn hotel words with pictures and sound, without translation.' },
  },
  '/eder/hoeren': {
    noindex: true,
    tr: { title: 'Duy ve cevap ver | Deutsch da!', description: 'Otelde duyacağın cümleleri dinle, doğru cevabı seç.' },
    de: { title: 'Hören und antworten | Deutsch da!', description: 'Hör Sätze aus dem Hotelalltag und wähl die passende Antwort.' },
    en: { title: 'Listen and answer | Deutsch da!', description: 'Listen to sentences you hear at the hotel and choose the right answer.' },
  },
  // Teacher panel: access is checked by the database (team_teachers).
  '/eder/lehrer': {
    noindex: true,
    tr: { title: 'Öğretmen paneli | Deutsch da!', description: 'Ekibin dersleri ve test sonuçları. Yalnız öğretmenler için.' },
    de: { title: 'Lehrerbereich | Deutsch da!', description: 'Lektionen und Testergebnisse des Teams. Nur für Lehrende.' },
    en: { title: 'Teacher panel | Deutsch da!', description: 'Lessons and test results of the team. For teachers only.' },
  },
  '/gulben': {
    noindex: true,
    tr: { title: 'Hızlandırılmış A1 | Deutsch da!', description: 'A1 temelini tekrar eden sekiz haftalık çalışma yolu.' },
    de: { title: 'A1 im Schnelldurchlauf | Deutsch da!', description: 'Ein achtwöchiger Lernweg zur Wiederholung der A1-Grundlagen.' },
    en: { title: 'A1 Fast Track | Deutsch da!', description: 'An eight-week study path reviewing A1 foundations.' },
  },
  '/curriculum': {
    tr: { title: "Almanca müfredatı | Deutsch da!", description: "A1 ve C1 müfredatını keşfet; modülleri, dersleri ve öğrenme hedeflerini incele." },
    de: { title: "Deutsch-Lernplan | Deutsch da!", description: "Entdecke den Lernplan für A1 und C1 mit Modulen, Lektionen und Lernzielen." },
    en: { title: "German curriculum | Deutsch da!", description: "Explore the A1 and C1 curriculum, including modules, lessons and learning goals." },
  },
  '/module/:id': {
    tr: { title: "A1 modülü | Deutsch da!", description: "A1 modülündeki dersleri ve kelimeleri incele, modül testiyle öğrendiklerini pekiştir." },
    de: { title: "A1-Modul | Deutsch da!", description: "Entdecke die Lektionen und Wörter eines A1-Moduls und festige dein Wissen mit dem Modultest." },
    en: { title: "A1 module | Deutsch da!", description: "Explore the lessons and vocabulary in an A1 module and reinforce what you learn with its test." },
  },
  '/lesson/:id': {
    tr: { title: "A1 dersi | Deutsch da!", description: "Almanca kelimeler, dil bilgisi, diyaloglar ve alıştırmalarla A1 dersini çalış." },
    de: { title: "A1-Lektion | Deutsch da!", description: "Bearbeite eine A1-Lektion mit deutschen Wörtern, Grammatik, Dialogen und Übungen." },
    en: { title: "A1 lesson | Deutsch da!", description: "Study an A1 lesson with German vocabulary, grammar, dialogues and exercises." },
  },
  '/dictionary': {
    tr: { title: "Almanca sözlük | Deutsch da!", description: "A1, şarkı ve C1 kelimelerini Türkçe anlamlarıyla ara ve öğren." },
    de: { title: "Deutsch-Wörterbuch | Deutsch da!", description: "Suche und lerne Wörter aus A1, Liedern und C1 mit ihren türkischen Bedeutungen." },
    en: { title: "German dictionary | Deutsch da!", description: "Find and learn vocabulary from A1, songs and C1 with Turkish meanings." },
  },
  '/vocabulary': {
    noindex: true,
    tr: { title: "Kayıtlı kelimelerim | Deutsch da!", description: "Kaydettiğin Almanca kelimeleri ve favorilerini kişisel kelime haznende yönet." },
    de: { title: "Mein Wortschatz | Deutsch da!", description: "Verwalte deine gespeicherten deutschen Wörter und Favoriten in deinem persönlichen Wortschatz." },
    en: { title: "My vocabulary | Deutsch da!", description: "Manage your saved German words and favourites in your personal vocabulary collection." },
  },
  '/review': {
    noindex: true,
    tr: { title: "Kelime tekrarı | Deutsch da!", description: "Kişisel kelime kartlarını aralıklı tekrarla çalış ve öğrendiklerini hatırla." },
    de: { title: "Wörter wiederholen | Deutsch da!", description: "Übe deine persönlichen Wortkarten mit verteilten Wiederholungen und festige das Gelernte." },
    en: { title: "Vocabulary review | Deutsch da!", description: "Review your personal vocabulary cards with spaced repetition to remember what you have learned." },
  },
  '/mistakes': {
    noindex: true,
    tr: { title: "Hata defterim | Deutsch da!", description: "Yanlış cevapladığın Almanca soruları aralıklı tekrarla yeniden çöz ve kalıcı olarak öğren." },
    de: { title: "Mein Fehlerheft | Deutsch da!", description: "Wiederhole deine falsch beantworteten Deutschfragen in Abständen, bis sie sitzen." },
    en: { title: "My mistake notebook | Deutsch da!", description: "Revisit the German questions you got wrong with spaced repetition until they stick." },
  },
  '/artikel': {
    noindex: true,
    tr: { title: "Artikel antrenörü: der, die, das | Deutsch da!", description: "Derslerdeki Almanca isimlerin artikelini aralıklı tekrar kutularıyla hızlı ve kalıcı öğren." },
    de: { title: "Artikel-Trainer: der, die, das | Deutsch da!", description: "Lerne die Artikel der Nomen aus deinen Lektionen schnell und dauerhaft mit Lernkarteifächern." },
    en: { title: "Article trainer: der, die, das | Deutsch da!", description: "Learn the articles of the German nouns from your lessons quickly and for good with spaced boxes." },
  },
  '/path': {
    noindex: true,
    tr: { title: "Dein Weg: kişisel Almanca yolun | Deutsch da!", description: "Ülkeni, hedef sınavını ve mesleğini seç; günlük Almanca planın temel, sınav, iş ve yaşam arasında sana göre dağılsın." },
    de: { title: "Dein Weg: dein persönlicher Deutschweg | Deutsch da!", description: "Wähle Land, Zielprüfung und Beruf – dein Tagesplan verteilt sich passend auf Grundlagen, Prüfung, Beruf und Alltag." },
    en: { title: "Dein Weg: your personal German path | Deutsch da!", description: "Choose your country, target exam and field – your daily plan is split between core, exam, work and everyday life." },
  },
  '/unterwegs': {
    noindex: true,
    tr: { title: "Yolda Almanca: eller serbest dinleme | Deutsch da!", description: "Ders kelimelerini ve diyaloglarını yürürken, yolda ya da işte kulaklıkla dinle; Almanca, ara, Türkçe." },
    de: { title: "Deutsch unterwegs: freihändig hören | Deutsch da!", description: "Hör Wortschatz und Dialoge deiner Lektionen unterwegs mit Kopfhörern: Deutsch, Pause, Türkisch." },
    en: { title: "German on the go: hands-free listening | Deutsch da!", description: "Listen to the vocabulary and dialogues of your lessons on the go with headphones: German, pause, Turkish." },
  },
  '/grammar': {
    tr: { title: "Gramer Bankası A1–C1 | Deutsch da!", description: "Almanca gramer konularını tek yerde ara: A1–C1 seviye etiketleri, Türkçe sözel anlatım, adım adım formüller, tablolar, sesli örnekler ve kısa pratik." },
    de: { title: "Grammatikbank A1–C1 | Deutsch da!", description: "Deutsche Grammatik nach Themen: Niveaufilter A1–C1, türkische Erklärungen, Formeln, Tabellen, Audiobeispiele und kurze Übungen an einem Ort." },
    en: { title: "Grammar Bank A1–C1 | Deutsch da!", description: "Find German grammar by topic: A1–C1 level filters, Turkish explanations, step-by-step formulas, tables, audio examples and short practice in one place." },
  },
  '/exam': {
    tr: { title: "Almanca sınav provası | Deutsch da!", description: "A1, A2 ve B1 düzeylerinde özgün sınav denemeleriyle dinleme, okuma, yazma ve konuşma çalış." },
    de: { title: "Deutsch-Prüfungstraining | Deutsch da!", description: "Übe Hören, Lesen, Schreiben und Sprechen mit eigenen Prüfungen für A1, A2 und B1." },
    en: { title: "German exam practice | Deutsch da!", description: "Practise listening, reading, writing and speaking with original A1, A2 and B1 mock exams." },
  },
  '/music': {
    tr: { title: "Şarkılarla Almanca | Deutsch da!", description: "Almanca şarkılarla dinleme, kelime ve telaffuz çalış; şarkı kütüphanesini keşfet." },
    de: { title: "Deutsch mit Liedern | Deutsch da!", description: "Entdecke die Liedersammlung und übe Hörverstehen, Wortschatz und Aussprache mit deutschen Liedern." },
    en: { title: "German through songs | Deutsch da!", description: "Explore the song library and practise listening, vocabulary and pronunciation with German songs." },
  },
  '/music/:id': {
    tr: { title: "Almanca şarkı çalışması | Deutsch da!", description: "Şarkıyı dinle; sözleri, Türkçe anlamları, kelimeleri ve alıştırmalarıyla Almanca çalış." },
    de: { title: "Lied lernen | Deutsch da!", description: "Höre ein Lied und lerne Deutsch mit dem Liedtext, türkischen Bedeutungen, Wörtern und Übungen." },
    en: { title: "Song study | Deutsch da!", description: "Listen to a song and study German through its lyrics, Turkish meanings, vocabulary and exercises." },
  },
  '/c1': {
    tr: { title: "C1 ileri Almanca | Deutsch da!", description: "C1 müfredatındaki ileri Almanca modüllerini, dersleri ve öğrenme hedeflerini keşfet." },
    de: { title: "Deutsch auf C1 | Deutsch da!", description: "Entdecke fortgeschrittene Deutschmodule, Lektionen und Lernziele im C1-Lernplan." },
    en: { title: "Advanced C1 German | Deutsch da!", description: "Explore advanced German modules, lessons and learning goals in the C1 curriculum." },
  },
  '/c1/reference': {
    tr: { title: "C1 Almanca başvuru kaynağı | Deutsch da!", description: "C1 Almanca için dil bilgisi, kelime ve ifade kaynaklarını incele." },
    de: { title: "C1-Nachschlagewerk | Deutsch da!", description: "Schlage Grammatik, Wortschatz und Redemittel für Deutsch auf C1 nach." },
    en: { title: "C1 German reference | Deutsch da!", description: "Look up grammar, vocabulary and useful expressions for C1 German." },
  },
  '/c1/module/:moduleId': {
    tr: { title: "C1 Almanca modülü | Deutsch da!", description: "C1 modülünün derslerini, ileri kelimelerini ve çalışma hedeflerini incele." },
    de: { title: "C1-Deutschmodul | Deutsch da!", description: "Entdecke die Lektionen, den fortgeschrittenen Wortschatz und die Lernziele eines C1-Moduls." },
    en: { title: "C1 German module | Deutsch da!", description: "Explore the lessons, advanced vocabulary and learning goals of a C1 module." },
  },
  '/c1/lesson/:lessonId': {
    tr: { title: "C1 Almanca dersi | Deutsch da!", description: "C1 Almanca dersini kelimeler, ifadeler, dil bilgisi ve alıştırmalarla çalış." },
    de: { title: "C1-Deutschlektion | Deutsch da!", description: "Bearbeite eine C1-Deutschlektion mit Wortschatz, Redemitteln, Grammatik und Übungen." },
    en: { title: "C1 German lesson | Deutsch da!", description: "Study a C1 German lesson with vocabulary, useful expressions, grammar and exercises." },
  },
  '/c1/test/:moduleId': {
    tr: { title: "C1 modül testi | Deutsch da!", description: "C1 modül testindeki sorular ve öz değerlendirmeyle öğrendiklerini pekiştir." },
    de: { title: "C1-Modultest | Deutsch da!", description: "Festige dein Wissen mit den Aufgaben und der Selbsteinschätzung im C1-Modultest." },
    en: { title: "C1 module test | Deutsch da!", description: "Reinforce what you have learned with questions and self-assessment in the C1 module test." },
  },
  '/sprechen': {
    noindex: true,
    tr: { title: "Almanca konuşma laboratuvarı | Deutsch da!", description: "Kişisel konuşma çalışmalarında günlük durumları, akıcılığı ve dinlemeyi pratik et." },
    de: { title: "Deutsch-Sprechlabor | Deutsch da!", description: "Trainiere Alltagssituationen, flüssiges Sprechen und Hörverstehen in deinen persönlichen Sprechübungen." },
    en: { title: "German Speaking Lab | Deutsch da!", description: "Practise everyday situations, fluency and listening in your personal speaking sessions." },
  },
  '/profile': {
    noindex: true,
    tr: { title: "Öğrenme profilim | Deutsch da!", description: "Kişisel öğrenme profilini, istatistiklerini ve Almanca ilerlemeni incele." },
    de: { title: "Mein Lernprofil | Deutsch da!", description: "Sieh dir dein persönliches Lernprofil, deine Statistiken und deine Fortschritte in Deutsch an." },
    en: { title: "My learning profile | Deutsch da!", description: "View your personal learning profile, statistics and German learning progress." },
  },
  '/more': {
    noindex: true,
    tr: { title: "Diğer öğrenme araçları | Deutsch da!", description: "Müzik, sınav, kelime haznesi, sözlük, dil bilgisi, profil ve ayarlara ulaş." },
    de: { title: "Weitere Lernwerkzeuge | Deutsch da!", description: "Öffne Musik, Prüfungstraining, Wortschatz, Wörterbuch, Grammatik, Profil und Einstellungen." },
    en: { title: "More learning tools | Deutsch da!", description: "Access music, exam practice, vocabulary, dictionary, grammar, profile and settings." },
  },
  '/spiele': {
    noindex: true,
    tr: { title: "Almanca oyunlar | Deutsch da!", description: "Çarkıfelek ve diğer oyunlarla derslerindeki Almanca kelimeleri oynayarak tekrar et." },
    de: { title: "Deutsch-Spiele | Deutsch da!", description: "Wiederhole die Wörter deiner Lektionen spielerisch – mit Glücksrad und weiteren Spielen." },
    en: { title: "German games | Deutsch da!", description: "Review the German words from your lessons by playing Wheel of Fortune and more." },
  },
  '/spiele/:id': {
    noindex: true,
    tr: { title: "Oyun | Deutsch da!", description: "Almanca kelime oyunu: harf tahmin et, kelimeyi bul, telaffuzunu dene." },
    de: { title: "Spiel | Deutsch da!", description: "Deutsches Wortspiel: Buchstaben raten, Wort finden, Aussprache üben." },
    en: { title: "Game | Deutsch da!", description: "German word game: guess letters, find the word, practise pronunciation." },
  },
  '/akademie/*': {
    noindex: true,
    tr: { title: "IT-Techniker Akademie | Deutsch da!", description: "Özel IT destek ve mesleki Almanca eğitimi." },
    de: { title: "IT-Techniker Akademie | Deutsch da!", description: "Private Ausbildung für IT-Support und IT-Deutsch." },
    en: { title: "IT Technician Academy | Deutsch da!", description: "Private training for IT support and IT German." },
  },
  '/settings': {
    noindex: true,
    tr: { title: "Uygulama ayarları | Deutsch da!", description: "Arayüz dilini, görünümü, öğrenme tercihlerini ve yedekleme ayarlarını yönet." },
    de: { title: "App-Einstellungen | Deutsch da!", description: "Verwalte die Sprache der Oberfläche, das Erscheinungsbild, Lernvorlieben und Sicherungseinstellungen." },
    en: { title: "App settings | Deutsch da!", description: "Manage the interface language, appearance, learning preferences and backup settings." },
  },
};

const DETECTIVE_META: Record<UiLang, PageMeta> = {
  tr: { title: 'Sprachdetektiv | Deutsch da!', description: 'Tanıkları dinle, ipuçlarını birleştir ve altı özgün vakayla Almanca okuma, anlama ve cümle kurma çalış.' },
  de: { title: 'Sprachdetektiv | Deutsch da!', description: 'Höre Zeugen, verbinde Hinweise und trainiere mit sechs eigenen Fällen dein deutsches Leseverstehen und den Satzbau.' },
  en: { title: 'Sprachdetektiv | Deutsch da!', description: 'Listen to witnesses, connect clues and practise German comprehension and sentence building in six original cases.' },
};

// Private standalone game: neutral title (no app brand), never indexed, not in the sitemap.
const ESTATE_META: PageMeta = { title: 'Estate Wars', description: 'Özel iki kişilik emlak oyunu.' };

export function getPageMeta(pathname: string, lang: UiLang): PageMeta & { noindex: boolean } {
  if (pathname === '/private/estate-wars' || pathname.startsWith('/private/estate-wars/')) return { ...ESTATE_META, noindex: true };
  if (matchPath({ path: '/spiele/sprachdetektiv', end: true }, pathname)) return { ...DETECTIVE_META[lang], noindex: true };
  const route = Object.keys(PAGE_META).find((path) => matchPath({ path, end: true }, pathname));
  // Unknown paths are redirected to / by App.
  const entry = PAGE_META[route ?? '/'];
  return { ...entry[lang], noindex: entry.noindex === true };
}

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

/** /eder tanıtım sayfası (dört dil). */
const EDER_META: Record<AppLang, PageMeta> = {
  de: { title: 'Deutsch für das Eder-Hotels-Team | Deutsch da!', description: 'Der Deutschkurs für das Team der Eder Hotels: 42 kurze Lektionen für sechs Abteilungen, erklärt auf Deutsch, Englisch, Spanisch und Türkisch.' },
  en: { title: 'German for the Eder Hotels team | Deutsch da!', description: 'The German course for the Eder Hotels team: 42 short lessons for six departments, explained in German, English, Spanish and Turkish.' },
  es: { title: 'Alemán para el equipo de Eder Hotels | Deutsch da!', description: 'El curso de alemán para el equipo de los Eder Hotels: 42 lecciones cortas para seis departamentos, explicadas en alemán, inglés, español y turco.' },
  tr: { title: 'Eder Hotels ekibi için Almanca | Deutsch da!', description: 'Eder Hotels ekibinin Almanca kursu: altı bölüm için 42 kısa ders; Almanca, İngilizce, İspanyolca ve Türkçe anlatım.' },
};

/** eder: tanıtım sayfası açıksa onun dili. */
export function updatePageMeta(pathname: string, lang: UiLang, eder?: AppLang): void {
  const meta = eder ? { ...EDER_META[eder], noindex: true } : getPageMeta(pathname, lang);
  document.title = meta.title;
  document.documentElement.lang = eder ?? lang;
  setMeta('name', 'description', meta.description);
  setMeta('property', 'og:title', meta.title);
  setMeta('property', 'og:description', meta.description);
  setMeta('property', 'og:locale', LOCALES[lang].replace('-', '_'));
  // The active locale is never its own alternate; discard stale/duplicate tags.
  document.head.querySelectorAll('meta[property="og:locale:alternate"]').forEach((tag) => tag.remove());
  for (const alternate of UI_LANGS.filter((value) => value !== lang)) {
    const tag = document.createElement('meta');
    tag.setAttribute('property', 'og:locale:alternate');
    tag.content = LOCALES[alternate].replace('-', '_');
    document.head.appendChild(tag);
  }
  setMeta('name', 'twitter:title', meta.title);
  setMeta('name', 'twitter:description', meta.description);
  if (meta.noindex) setMeta('name', 'robots', 'noindex, follow');
  else document.head.querySelector('meta[name="robots"]')?.remove();
}

export function usePageMeta(ederPresentation = false): void {
  const { pathname } = useLocation();
  const uiLang = useLang();
  const pageLang = usePresentationLang();
  const eder = ederPresentation ? pageLang : undefined;
  const lang = eder ? (eder === 'es' ? 'en' : eder) : uiLang;
  useEffect(() => updatePageMeta(pathname, lang, eder), [pathname, lang, eder]);
}
