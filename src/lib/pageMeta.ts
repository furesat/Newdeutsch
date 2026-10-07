import { useEffect } from 'react';
import { matchPath, useLocation } from 'react-router-dom';
import { LOCALES, UI_LANGS, useLang, type UiLang } from '@/i18n';

type PageMeta = { title: string; description: string };
type RouteMeta = Record<UiLang, PageMeta> & { noindex?: boolean };

// Only documented App routes. Course content remains in its original language.
export const PAGE_META: Record<string, RouteMeta> = {
  '/': {
    tr: { title: "Almanca öğren | DeutschDa", description: "Türkçe açıklamalarla A1’den C1’e Almanca öğren. Dersler, şarkılar, konuşma çalışmaları ve aralıklı tekrarla ilerle." },
    de: { title: "Deutsch lernen | DeutschDa", description: "Lerne Deutsch von A1 bis C1 mit türkischen Erklärungen. Übe mit Lektionen, Liedern, Sprechtraining und regelmäßigen Wiederholungen." },
    en: { title: "Learn German | DeutschDa", description: "Learn German from A1 to C1 with Turkish explanations. Practise with lessons, songs, speaking activities and spaced repetition." },
  },
  '/onboarding': {
    tr: { title: "Öğrenmeye başla | DeutschDa", description: "Seviyeni ve öğrenme tercihlerini belirleyerek Almanca öğrenme yolculuğuna başla." },
    de: { title: "Lernen starten | DeutschDa", description: "Wähle dein Niveau und deine Lernvorlieben für deinen Einstieg ins Deutschlernen." },
    en: { title: "Start learning | DeutschDa", description: "Choose your level and learning preferences to begin your German learning journey." },
  },
  '/curriculum': {
    tr: { title: "Almanca müfredatı | DeutschDa", description: "A1 ve C1 müfredatını keşfet; modülleri, dersleri ve öğrenme hedeflerini incele." },
    de: { title: "Deutsch-Lernplan | DeutschDa", description: "Entdecke den Lernplan für A1 und C1 mit Modulen, Lektionen und Lernzielen." },
    en: { title: "German curriculum | DeutschDa", description: "Explore the A1 and C1 curriculum, including modules, lessons and learning goals." },
  },
  '/module/:id': {
    tr: { title: "A1 modülü | DeutschDa", description: "A1 modülündeki dersleri ve kelimeleri incele, modül testiyle öğrendiklerini pekiştir." },
    de: { title: "A1-Modul | DeutschDa", description: "Entdecke die Lektionen und Wörter eines A1-Moduls und festige dein Wissen mit dem Modultest." },
    en: { title: "A1 module | DeutschDa", description: "Explore the lessons and vocabulary in an A1 module and reinforce what you learn with its test." },
  },
  '/lesson/:id': {
    tr: { title: "A1 dersi | DeutschDa", description: "Almanca kelimeler, dil bilgisi, diyaloglar ve alıştırmalarla A1 dersini çalış." },
    de: { title: "A1-Lektion | DeutschDa", description: "Bearbeite eine A1-Lektion mit deutschen Wörtern, Grammatik, Dialogen und Übungen." },
    en: { title: "A1 lesson | DeutschDa", description: "Study an A1 lesson with German vocabulary, grammar, dialogues and exercises." },
  },
  '/dictionary': {
    tr: { title: "Almanca sözlük | DeutschDa", description: "A1, şarkı ve C1 kelimelerini Türkçe anlamlarıyla ara ve öğren." },
    de: { title: "Deutsch-Wörterbuch | DeutschDa", description: "Suche und lerne Wörter aus A1, Liedern und C1 mit ihren türkischen Bedeutungen." },
    en: { title: "German dictionary | DeutschDa", description: "Find and learn vocabulary from A1, songs and C1 with Turkish meanings." },
  },
  '/vocabulary': {
    noindex: true,
    tr: { title: "Kayıtlı kelimelerim | DeutschDa", description: "Kaydettiğin Almanca kelimeleri ve favorilerini kişisel kelime haznende yönet." },
    de: { title: "Mein Wortschatz | DeutschDa", description: "Verwalte deine gespeicherten deutschen Wörter und Favoriten in deinem persönlichen Wortschatz." },
    en: { title: "My vocabulary | DeutschDa", description: "Manage your saved German words and favourites in your personal vocabulary collection." },
  },
  '/review': {
    noindex: true,
    tr: { title: "Kelime tekrarı | DeutschDa", description: "Kişisel kelime kartlarını aralıklı tekrarla çalış ve öğrendiklerini hatırla." },
    de: { title: "Wörter wiederholen | DeutschDa", description: "Übe deine persönlichen Wortkarten mit verteilten Wiederholungen und festige das Gelernte." },
    en: { title: "Vocabulary review | DeutschDa", description: "Review your personal vocabulary cards with spaced repetition to remember what you have learned." },
  },
  '/mistakes': {
    noindex: true,
    tr: { title: "Hata defterim | DeutschDa", description: "Yanlış cevapladığın Almanca soruları aralıklı tekrarla yeniden çöz ve kalıcı olarak öğren." },
    de: { title: "Mein Fehlerheft | DeutschDa", description: "Wiederhole deine falsch beantworteten Deutschfragen in Abständen, bis sie sitzen." },
    en: { title: "My mistake notebook | DeutschDa", description: "Revisit the German questions you got wrong with spaced repetition until they stick." },
  },
  '/artikel': {
    noindex: true,
    tr: { title: "Artikel antrenörü: der, die, das | DeutschDa", description: "Derslerdeki Almanca isimlerin artikelini aralıklı tekrar kutularıyla hızlı ve kalıcı öğren." },
    de: { title: "Artikel-Trainer: der, die, das | DeutschDa", description: "Lerne die Artikel der Nomen aus deinen Lektionen schnell und dauerhaft mit Lernkarteifächern." },
    en: { title: "Article trainer: der, die, das | DeutschDa", description: "Learn the articles of the German nouns from your lessons quickly and for good with spaced boxes." },
  },
  '/path': {
    noindex: true,
    tr: { title: "Dein Weg: kişisel Almanca yolun | DeutschDa", description: "Ülkeni, hedef sınavını ve mesleğini seç; günlük Almanca planın temel, sınav, iş ve yaşam arasında sana göre dağılsın." },
    de: { title: "Dein Weg: dein persönlicher Deutschweg | DeutschDa", description: "Wähle Land, Zielprüfung und Beruf – dein Tagesplan verteilt sich passend auf Grundlagen, Prüfung, Beruf und Alltag." },
    en: { title: "Dein Weg: your personal German path | DeutschDa", description: "Choose your country, target exam and field – your daily plan is split between core, exam, work and everyday life." },
  },
  '/unterwegs': {
    noindex: true,
    tr: { title: "Yolda Almanca: eller serbest dinleme | DeutschDa", description: "Ders kelimelerini ve diyaloglarını yürürken, yolda ya da işte kulaklıkla dinle; Almanca, ara, Türkçe." },
    de: { title: "Deutsch unterwegs: freihändig hören | DeutschDa", description: "Hör Wortschatz und Dialoge deiner Lektionen unterwegs mit Kopfhörern: Deutsch, Pause, Türkisch." },
    en: { title: "German on the go: hands-free listening | DeutschDa", description: "Listen to the vocabulary and dialogues of your lessons on the go with headphones: German, pause, Turkish." },
  },
  '/grammar': {
    tr: { title: "Almanca dil bilgisi | DeutschDa", description: "A1 Almanca dil bilgisi konularını Türkçe açıklamalar ve örneklerle incele." },
    de: { title: "Deutsche Grammatik | DeutschDa", description: "Entdecke die deutsche A1-Grammatik mit türkischen Erklärungen und Beispielen." },
    en: { title: "German grammar | DeutschDa", description: "Explore A1 German grammar with Turkish explanations and examples." },
  },
  '/exam': {
    tr: { title: "Almanca sınav provası | DeutschDa", description: "A1 sınavı için dinleme, okuma, yazma ve konuşma bölümlerini çalış." },
    de: { title: "Deutsch-Prüfungstraining | DeutschDa", description: "Übe Hören, Lesen, Schreiben und Sprechen für die A1-Prüfung." },
    en: { title: "German exam practice | DeutschDa", description: "Practise listening, reading, writing and speaking for the A1 exam." },
  },
  '/music': {
    tr: { title: "Şarkılarla Almanca | DeutschDa", description: "Almanca şarkılarla dinleme, kelime ve telaffuz çalış; şarkı kütüphanesini keşfet." },
    de: { title: "Deutsch mit Liedern | DeutschDa", description: "Entdecke die Liedersammlung und übe Hörverstehen, Wortschatz und Aussprache mit deutschen Liedern." },
    en: { title: "German through songs | DeutschDa", description: "Explore the song library and practise listening, vocabulary and pronunciation with German songs." },
  },
  '/music/:id': {
    tr: { title: "Almanca şarkı çalışması | DeutschDa", description: "Şarkıyı dinle; sözleri, Türkçe anlamları, kelimeleri ve alıştırmalarıyla Almanca çalış." },
    de: { title: "Lied lernen | DeutschDa", description: "Höre ein Lied und lerne Deutsch mit dem Liedtext, türkischen Bedeutungen, Wörtern und Übungen." },
    en: { title: "Song study | DeutschDa", description: "Listen to a song and study German through its lyrics, Turkish meanings, vocabulary and exercises." },
  },
  '/c1': {
    tr: { title: "C1 ileri Almanca | DeutschDa", description: "C1 müfredatındaki ileri Almanca modüllerini, dersleri ve öğrenme hedeflerini keşfet." },
    de: { title: "Deutsch auf C1 | DeutschDa", description: "Entdecke fortgeschrittene Deutschmodule, Lektionen und Lernziele im C1-Lernplan." },
    en: { title: "Advanced C1 German | DeutschDa", description: "Explore advanced German modules, lessons and learning goals in the C1 curriculum." },
  },
  '/c1/reference': {
    tr: { title: "C1 Almanca başvuru kaynağı | DeutschDa", description: "C1 Almanca için dil bilgisi, kelime ve ifade kaynaklarını incele." },
    de: { title: "C1-Nachschlagewerk | DeutschDa", description: "Schlage Grammatik, Wortschatz und Redemittel für Deutsch auf C1 nach." },
    en: { title: "C1 German reference | DeutschDa", description: "Look up grammar, vocabulary and useful expressions for C1 German." },
  },
  '/c1/module/:moduleId': {
    tr: { title: "C1 Almanca modülü | DeutschDa", description: "C1 modülünün derslerini, ileri kelimelerini ve çalışma hedeflerini incele." },
    de: { title: "C1-Deutschmodul | DeutschDa", description: "Entdecke die Lektionen, den fortgeschrittenen Wortschatz und die Lernziele eines C1-Moduls." },
    en: { title: "C1 German module | DeutschDa", description: "Explore the lessons, advanced vocabulary and learning goals of a C1 module." },
  },
  '/c1/lesson/:lessonId': {
    tr: { title: "C1 Almanca dersi | DeutschDa", description: "C1 Almanca dersini kelimeler, ifadeler, dil bilgisi ve alıştırmalarla çalış." },
    de: { title: "C1-Deutschlektion | DeutschDa", description: "Bearbeite eine C1-Deutschlektion mit Wortschatz, Redemitteln, Grammatik und Übungen." },
    en: { title: "C1 German lesson | DeutschDa", description: "Study a C1 German lesson with vocabulary, useful expressions, grammar and exercises." },
  },
  '/c1/test/:moduleId': {
    tr: { title: "C1 modül testi | DeutschDa", description: "C1 modül testindeki sorular ve öz değerlendirmeyle öğrendiklerini pekiştir." },
    de: { title: "C1-Modultest | DeutschDa", description: "Festige dein Wissen mit den Aufgaben und der Selbsteinschätzung im C1-Modultest." },
    en: { title: "C1 module test | DeutschDa", description: "Reinforce what you have learned with questions and self-assessment in the C1 module test." },
  },
  '/sprechen': {
    noindex: true,
    tr: { title: "Almanca konuşma laboratuvarı | DeutschDa", description: "Kişisel konuşma çalışmalarında günlük durumları, akıcılığı ve dinlemeyi pratik et." },
    de: { title: "Deutsch-Sprechlabor | DeutschDa", description: "Trainiere Alltagssituationen, flüssiges Sprechen und Hörverstehen in deinen persönlichen Sprechübungen." },
    en: { title: "German Speaking Lab | DeutschDa", description: "Practise everyday situations, fluency and listening in your personal speaking sessions." },
  },
  '/profile': {
    noindex: true,
    tr: { title: "Öğrenme profilim | DeutschDa", description: "Kişisel öğrenme profilini, istatistiklerini ve Almanca ilerlemeni incele." },
    de: { title: "Mein Lernprofil | DeutschDa", description: "Sieh dir dein persönliches Lernprofil, deine Statistiken und deine Fortschritte in Deutsch an." },
    en: { title: "My learning profile | DeutschDa", description: "View your personal learning profile, statistics and German learning progress." },
  },
  '/more': {
    noindex: true,
    tr: { title: "Diğer öğrenme araçları | DeutschDa", description: "Müzik, sınav, kelime haznesi, sözlük, dil bilgisi, profil ve ayarlara ulaş." },
    de: { title: "Weitere Lernwerkzeuge | DeutschDa", description: "Öffne Musik, Prüfungstraining, Wortschatz, Wörterbuch, Grammatik, Profil und Einstellungen." },
    en: { title: "More learning tools | DeutschDa", description: "Access music, exam practice, vocabulary, dictionary, grammar, profile and settings." },
  },
  '/settings': {
    noindex: true,
    tr: { title: "Uygulama ayarları | DeutschDa", description: "Arayüz dilini, görünümü, öğrenme tercihlerini ve yedekleme ayarlarını yönet." },
    de: { title: "App-Einstellungen | DeutschDa", description: "Verwalte die Sprache der Oberfläche, das Erscheinungsbild, Lernvorlieben und Sicherungseinstellungen." },
    en: { title: "App settings | DeutschDa", description: "Manage the interface language, appearance, learning preferences and backup settings." },
  },
};

export function getPageMeta(pathname: string, lang: UiLang): PageMeta & { noindex: boolean } {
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

export function updatePageMeta(pathname: string, lang: UiLang): void {
  const meta = getPageMeta(pathname, lang);
  document.title = meta.title;
  document.documentElement.lang = lang;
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

export function usePageMeta(): void {
  const { pathname } = useLocation();
  const lang = useLang();
  useEffect(() => updatePageMeta(pathname, lang), [pathname, lang]);
}
