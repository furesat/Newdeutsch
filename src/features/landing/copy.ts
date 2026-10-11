import type { UiLang } from '@/i18n';

// Landing metinleri (docs/LANDING_PLAN.md). Yalnızca uygulamada gerçekten olan özellikler;
// fiyat, kullanıcı sayısı ya da resmî onay iddiası yok.
const tr = {
  skip: 'İçeriğe geç',
  nav: 'Sayfa bölümleri',
  langLabel: 'Dil',
  signIn: 'Giriş',
  heroKicker: 'Türkçe konuşanlar için Almanca',
  heroTitle: 'Almanca, tam da hayatının ortasında.',
  heroText:
    'Türkçe açıklamalarla A1’den C1’e: dersler, konuşma alıştırmaları, sınav provası, şarkılar ve akıllı tekrar tek bir uygulamada. Avusturya, Almanya ve İsviçre’deki günlük hayat, iş ve sınavlar için.',
  start: 'Başla',
  how: 'Nasıl çalışır?',
  haveAccount: 'Zaten kullanıyorum',
  heroAlt: 'Yağmurlu bir sonbahar gününde dar bir eski şehir sokağı; sarı yağmurluklu bir kadın kafenin önünde telefonuna bakıyor',
  forTitle: 'Kimin için?',
  forItems: [
    { title: 'Yeni gelenler', text: 'Avusturya, Almanya ya da İsviçre’ye taşındın veya taşınacaksın; resmî daire, doktor, alışveriş ve komşularla konuşmak istiyorsun.' },
    { title: 'Çalışanlar', text: 'İş yerinde daha rahat konuşmak, telefonda anlamak ve kendini net ifade etmek istiyorsun.' },
    { title: 'Sınava hazırlananlar', text: 'A1 ya da A2 sınavına gireceksin; okuma, dinleme, yazma ve konuşma bölümlerini sınav düzeninde çalışmak istiyorsun.' },
  ],
  featuresTitle: 'Uygulamada neler var?',
  features: [
    { title: 'A1, A2, B1 ve C1 dersleri', text: 'Kelimeler, dil bilgisi, diyaloglar ve alıştırmalar; her konu Türkçe açıklamalı. Avusturya’ya özgü notlarla.' },
    { title: 'Konuşma laboratuvarı', text: 'Hızlı cevap, dinleyip yeniden kurma, gürültüde anlama ve gerçek hayat provaları. İstersen yapay zekâ geri bildirimi.' },
    { title: 'Sınav provası', text: 'Goethe A1 ve A2 biçiminde özgün deneme sınavları: süreli ya da süresiz, puan tahminiyle.' },
    { title: 'Şarkılarla Almanca', text: 'Almanca şarkıları sözleri ve Türkçe anlamlarıyla dinle; kelimeleri tek dokunuşla kaydet.' },
    { title: 'Akıllı tekrar', text: 'Aralıklı tekrar kartları, Hata Defteri ve der/die/das için Artikel antrenörü: unuttuğun şey zamanında geri gelir.' },
    { title: 'Yolda Almanca', text: 'Ders kelimelerini ve diyaloglarını yürürken, yolda ya da işte kulaklıkla, eller serbest dinle.' },
  ],
  stepsTitle: 'Nasıl çalışır?',
  steps: [
    { title: 'Hedefini seç', text: 'Ülkeni, seviyeni, hedef sınavını ve istersen mesleğini birkaç adımda belirle.' },
    { title: 'Günlük planını al', text: 'Ders, tekrar ve konuşma arasında sana uygun kısa bir günlük plan oluşur.' },
    { title: 'Konuş, tekrar et, ilerle', text: 'Küçük adımlarla her gün çalış; ilerlemeni seviyeler, seriler ve tekrar kartlarında gör.' },
  ],
  privacyTitle: 'Verilerin senin',
  privacy: [
    'İlerlemen önce kendi cihazında saklanır; bulut yedeği isteğe bağlıdır.',
    'Ses kayıtların cihazında kalır; yalnızca geri bildirim istersen değerlendirme için gönderilir.',
    'Hesap açmadan misafir olarak deneyebilirsin.',
  ],
  faqTitle: 'Sık sorulan sorular',
  faq: [
    { q: 'Hangi seviyeler var?', a: 'A1 ve A2 dersleri tam; ileri seviye için C1 modülleri var. Her ders Türkçe açıklamalıdır.' },
    { q: 'Hesap açmam gerekiyor mu?', a: 'Hayır. Misafir olarak ilk dersleri deneyebilirsin; hesap açarsan tüm içerik açılır ve ilerlemeni bulut yedeğine de alabilirsin.' },
    { q: 'Telefonda çalışır mı?', a: 'Evet. Tarayıcıda açılır ve ana ekrana eklenebilir; bir kez açıldıktan sonra büyük bölümü internetsiz de çalışır.' },
    { q: 'Deneme sınavları resmî mi?', a: 'Hayır. Denemeler Goethe sınavlarının biçimine göre hazırlanmış özgün alıştırmalardır; puanlar tahmindir. Deutsch da! Goethe-Institut ile bağlantılı değildir.' },
    { q: 'Açıklamalar hangi dilde?', a: 'Ders açıklamaları Türkçedir. Uygulamanın menüleri Türkçe, Almanca ya da İngilizce olabilir.' },
  ],
  ctaTitle: 'Bugün ilk dersini yap.',
  ctaText: 'Birkaç dakikada hedefini seç, ilk dersine başla.',
  footerLinks: 'Keşfet',
  links: { curriculum: 'Müfredat', dictionary: 'Sözlük', exam: 'Sınav provası', music: 'Müzik' },
  independent: 'Deutsch da! bağımsız bir öğrenme uygulamasıdır; sınav kurumlarıyla bağlantılı değildir.',
} as const;

type Shape<T> = T extends string ? string : T extends readonly (infer U)[] ? readonly Shape<U>[] : { [K in keyof T]: Shape<T[K]> };
export type LandingCopy = Shape<typeof tr>;

const de: LandingCopy = {
  skip: 'Zum Inhalt springen',
  nav: 'Seitenabschnitte',
  langLabel: 'Sprache',
  signIn: 'Anmelden',
  heroKicker: 'Deutsch für Türkischsprachige',
  heroTitle: 'Deutsch, mitten in deinem Leben.',
  heroText:
    'Von A1 bis C1 mit türkischen Erklärungen: Lektionen, Sprechtraining, Prüfungsvorbereitung, Lieder und kluge Wiederholung in einer App. Für Alltag, Beruf und Prüfungen in Österreich, Deutschland und der Schweiz.',
  start: 'Loslegen',
  how: 'So funktioniert’s',
  haveAccount: 'Ich nutze es schon',
  heroAlt: 'Eine schmale Altstadtgasse an einem regnerischen Herbsttag; eine Frau in gelber Regenjacke schaut vor einem Café auf ihr Handy',
  forTitle: 'Für wen?',
  forItems: [
    { title: 'Neu im Land', text: 'Du bist nach Österreich, Deutschland oder in die Schweiz gezogen oder ziehst bald um und willst beim Amt, beim Arzt, beim Einkaufen und mit Nachbarn sprechen.' },
    { title: 'Berufstätige', text: 'Du willst im Job entspannter sprechen, am Telefon verstehen und dich klar ausdrücken.' },
    { title: 'Prüfungsvorbereitung', text: 'Du machst eine A1- oder A2-Prüfung und willst Lesen, Hören, Schreiben und Sprechen im Prüfungsformat üben.' },
  ],
  featuresTitle: 'Was steckt drin?',
  features: [
    { title: 'Lektionen A1, A2, B1 und C1', text: 'Wortschatz, Grammatik, Dialoge und Übungen, jeweils mit türkischen Erklärungen – und Hinweisen zu Österreich.' },
    { title: 'Sprechlabor', text: 'Schnell antworten, hören und nachbauen, im Lärm verstehen und echte Situationen proben. Auf Wunsch mit KI-Feedback.' },
    { title: 'Prüfungstraining', text: 'Eigene Übungstests im Format von Goethe A1 und A2: mit oder ohne Zeit, mit geschätzter Punktzahl.' },
    { title: 'Deutsch mit Liedern', text: 'Höre deutsche Lieder mit Text und türkischer Bedeutung und speichere Wörter mit einem Tipp.' },
    { title: 'Kluge Wiederholung', text: 'Wiederholungskarten in Abständen, Fehlerheft und Artikel-Trainer für der/die/das: Vergessenes kommt rechtzeitig zurück.' },
    { title: 'Deutsch unterwegs', text: 'Hör Wörter und Dialoge deiner Lektionen freihändig – beim Gehen, unterwegs oder bei der Arbeit.' },
  ],
  stepsTitle: 'So funktioniert’s',
  steps: [
    { title: 'Ziel wählen', text: 'Lege in wenigen Schritten Land, Niveau, Zielprüfung und auf Wunsch deinen Beruf fest.' },
    { title: 'Tagesplan bekommen', text: 'Ein kurzer Tagesplan aus Lektion, Wiederholung und Sprechen entsteht für dich.' },
    { title: 'Sprechen, wiederholen, weiterkommen', text: 'Lerne jeden Tag in kleinen Schritten und sieh deinen Fortschritt bei Level, Serie und Karten.' },
  ],
  privacyTitle: 'Deine Daten gehören dir',
  privacy: [
    'Dein Fortschritt wird zuerst auf deinem Gerät gespeichert; die Cloud-Sicherung ist freiwillig.',
    'Deine Aufnahmen bleiben auf dem Gerät und werden nur gesendet, wenn du Feedback anforderst.',
    'Du kannst ohne Konto als Gast starten.',
  ],
  faqTitle: 'Häufige Fragen',
  faq: [
    { q: 'Welche Niveaus gibt es?', a: 'Die Lektionen für A1 und A2 sind vollständig; für Fortgeschrittene gibt es C1-Module. Jede Lektion hat türkische Erklärungen.' },
    { q: 'Brauche ich ein Konto?', a: 'Nein. Als Gast kannst du die ersten Lektionen ausprobieren; mit Konto ist alles freigeschaltet und du kannst deinen Fortschritt zusätzlich in der Cloud sichern.' },
    { q: 'Funktioniert es auf dem Handy?', a: 'Ja. Es läuft im Browser und lässt sich zum Home-Bildschirm hinzufügen; nach dem ersten Öffnen funktioniert vieles auch offline.' },
    { q: 'Sind die Übungstests offiziell?', a: 'Nein. Die Tests sind eigenes Übungsmaterial im Format der Goethe-Prüfungen; die Punkte sind Schätzungen. Deutsch da! ist nicht mit dem Goethe-Institut verbunden.' },
    { q: 'In welcher Sprache sind die Erklärungen?', a: 'Die Erklärungen in den Lektionen sind auf Türkisch. Die Menüs der App gibt es auf Türkisch, Deutsch oder Englisch.' },
  ],
  ctaTitle: 'Mach heute deine erste Lektion.',
  ctaText: 'Wähle in wenigen Minuten dein Ziel und leg los.',
  footerLinks: 'Entdecken',
  links: { curriculum: 'Lernplan', dictionary: 'Wörterbuch', exam: 'Prüfungstraining', music: 'Musik' },
  independent: 'Deutsch da! ist eine unabhängige Lern-App und mit keiner Prüfungsinstitution verbunden.',
};

const en: LandingCopy = {
  skip: 'Skip to content',
  nav: 'Page sections',
  langLabel: 'Language',
  signIn: 'Sign in',
  heroKicker: 'German for Turkish speakers',
  heroTitle: 'German, right in the middle of your life.',
  heroText:
    'From A1 to C1 with Turkish explanations: lessons, speaking practice, exam preparation, songs and smart review in one app. For everyday life, work and exams in Austria, Germany and Switzerland.',
  start: 'Get started',
  how: 'How it works',
  haveAccount: 'I already use it',
  heroAlt: 'A narrow old-town lane on a rainy autumn day; a woman in a yellow raincoat looks at her phone outside a café',
  forTitle: 'Who is it for?',
  forItems: [
    { title: 'Newcomers', text: 'You have moved or are moving to Austria, Germany or Switzerland and want to talk at the office, the doctor’s, the shops and with your neighbours.' },
    { title: 'Working people', text: 'You want to speak more easily at work, understand phone calls and express yourself clearly.' },
    { title: 'Exam candidates', text: 'You are taking an A1 or A2 exam and want to practise reading, listening, writing and speaking in the exam format.' },
  ],
  featuresTitle: 'What’s inside?',
  features: [
    { title: 'A1, A2, B1 and C1 lessons', text: 'Vocabulary, grammar, dialogues and exercises, all explained in Turkish – with notes on Austria.' },
    { title: 'Speaking Lab', text: 'Quick answers, listen and rebuild, understanding in noise and real-life rehearsals. AI feedback if you want it.' },
    { title: 'Exam practice', text: 'Original mock tests in the Goethe A1 and A2 format: timed or untimed, with an estimated score.' },
    { title: 'German through songs', text: 'Listen to German songs with lyrics and Turkish meanings and save words with one tap.' },
    { title: 'Smart review', text: 'Spaced review cards, a mistake notebook and an article trainer for der/die/das: what you forget comes back in time.' },
    { title: 'German on the go', text: 'Listen hands-free to your lesson vocabulary and dialogues while walking, commuting or at work.' },
  ],
  stepsTitle: 'How it works',
  steps: [
    { title: 'Choose your goal', text: 'Set your country, level, target exam and, if you like, your profession in a few steps.' },
    { title: 'Get your daily plan', text: 'A short daily plan of lessons, review and speaking is built for you.' },
    { title: 'Speak, review, progress', text: 'Learn a little every day and see your progress in levels, streaks and review cards.' },
  ],
  privacyTitle: 'Your data is yours',
  privacy: [
    'Your progress is stored on your device first; cloud backup is optional.',
    'Your recordings stay on your device and are only sent if you ask for feedback.',
    'You can try it as a guest without an account.',
  ],
  faqTitle: 'Frequently asked questions',
  faq: [
    { q: 'Which levels are there?', a: 'The A1 and A2 lessons are complete; there are C1 modules for advanced learners. Every lesson is explained in Turkish.' },
    { q: 'Do I need an account?', a: 'No. As a guest you can try the first lessons; with an account everything is unlocked and you can also back up your progress to the cloud.' },
    { q: 'Does it work on my phone?', a: 'Yes. It runs in the browser and can be added to your home screen; after the first visit much of it works offline too.' },
    { q: 'Are the mock tests official?', a: 'No. The tests are original practice material in the format of the Goethe exams; scores are estimates. Deutsch da! is not affiliated with the Goethe-Institut.' },
    { q: 'Which language are the explanations in?', a: 'Lesson explanations are in Turkish. The app menus can be in Turkish, German or English.' },
  ],
  ctaTitle: 'Do your first lesson today.',
  ctaText: 'Choose your goal in a few minutes and get started.',
  footerLinks: 'Explore',
  links: { curriculum: 'Curriculum', dictionary: 'Dictionary', exam: 'Exam practice', music: 'Music' },
  independent: 'Deutsch da! is an independent learning app and is not affiliated with any exam provider.',
};

export const LANDING_COPY: Record<UiLang, LandingCopy> = { tr, de, en };
