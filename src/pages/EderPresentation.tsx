import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Briefcase, ClipboardCheck, GraduationCap, Headphones, Images, Mic, Repeat, Search, ShieldCheck, Smartphone, Volume2 } from 'lucide-react';
import { BrandMark, BrandWordmark } from '@/components/ui/BrandMark';
import { PoweredByFures } from '@/components/ui/PoweredBy';

const ROOT = '/images/landing/eder/';
const LEARN = '/eder?learn=1';
const H2 = 'text-3xl font-extrabold leading-tight tracking-tight md:text-5xl';
const section = 'mx-auto max-w-6xl scroll-mt-24 px-4 py-14 md:py-20';

const shots = {
  lernplan: { width: 737, height: 575, alt: 'Nächste Lektion, Lernfortschritt und Videothek im Team-Dashboard' },
  abteilungen: { width: 737, height: 810, alt: 'Abteilungsauswahl und Module zu Österreich, Hotels und Region' },
  dialekt: { width: 737, height: 507, alt: 'Dialektfrage mit drei Antwortmöglichkeiten und Pinzgauerisch-Modulen' },
  lektion: { width: 1075, height: 835, alt: 'Lernvideo Check-in und Check-out mit Kapiteln, Wortschatz und Fortschrittsanzeige' },
  bilder: { width: 745, height: 830, alt: 'Elf Bildwortschatz-Themen, gruppiert nach eigener Abteilung und weiteren Themen' },
  'bild-uebung': { width: 745, height: 830, alt: 'Bildwortschatz Zimmer mit Gegenständen, Artikeln und drei Übungsstufen' },
  ort: { width: 745, height: 350, alt: 'Maria Alm für Neue mit acht Bereichen von den ersten Tagen bis zu wichtigen Orten' },
  oberflaeche: { width: 1045, height: 175, alt: 'Oberflächensprache: Türkçe, Deutsch, English, Español' },
  kurssprache: { width: 1045, height: 267, alt: 'Vier unabhängig wählbare Kurssprachen für die Hotel-Lektionen' },
  modultest: { width: 650, height: 942, alt: 'Rezeption mit Lernzielen, Nachweis des Könnens, smartem Üben und Modultest' },
  'mobil-lernplan': { width: 375, height: 660, alt: 'Mobiler Team-Lernplan mit nächster Lektion und Videothek' },
  'mobil-lektion': { width: 375, height: 812, alt: 'Mobiles Check-in-Lernvideo mit Wortschatz und Lektionsnavigation' },
  'mobil-bilder': { width: 375, height: 812, alt: 'Mobiler Bildwortschatz Zimmer mit Gegenständen und Artikeln' },
  'mobil-sprachen': { width: 375, height: 447, alt: 'Mobile Auswahl aller vier Erklärungssprachen' },
} as const;

function Shot({ name, caption, eager = false }: { name: keyof typeof shots; caption?: string; eager?: boolean }) {
  const shot = shots[name];
  return <figure className="min-w-0 overflow-hidden rounded-[1.5rem] border border-border bg-surface shadow-xl shadow-[#1D4ED8]/10">
    <a href={ROOT + name + '.png'} target="_blank" rel="noopener noreferrer" aria-label={'Originalansicht öffnen: ' + shot.alt} className="block rounded-t-[1.5rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
      <img src={ROOT + name + '.png'} alt={shot.alt} width={shot.width} height={shot.height} loading={eager ? 'eager' : 'lazy'} decoding="async" className="block h-auto w-full" />
    </a>
    {caption && <figcaption className="px-4 py-3 text-sm leading-relaxed text-muted">{caption}</figcaption>}
  </figure>;
}

const departments = [
  ['Rezeption', 'Anreise, Abreise, Reservierung, Telefonate, Beschwerden und Extrawünsche.'],
  ['Housekeeping', 'Zimmer, Reinigung, Wäsche, Ausstattung, Fundsachen und Gästewünsche.'],
  ['Service', 'Bestellungen, Getränke, Speisen, Allergien, Empfehlungen und Rechnung.'],
  ['Küche', 'Zutaten, Arbeitsabläufe, Anweisungen, Hygiene und Zusammenarbeit.'],
  ['Kinder & Pool', 'Gästekontakt, Familien, Regeln, Aufsicht und verständliche Hinweise.'],
  ['Technik', 'Störungen, Reparaturmeldungen, Geräte, Sicherheit und Übergaben.'],
] as const;

const modules = [
  ['00', 'Die ersten Schritte', 'Laute, Zahlen, Uhrzeit, Vorstellung, Artikel, Satzbau, Tage und Daten.'],
  ['01', 'Unsere Hotels', 'Die sechs Häuser der Eder Collection und Orientierung bei der Anreise.'],
  ['02', 'Maria Alm & Umgebung', 'Orte erklären, Gästen Ausflüge empfehlen und Wege beschreiben.'],
  ['03', 'Winter & Skifahren', 'Ski, Lift, Talstation, Ausrüstung und Orientierung.'],
  ['04', 'Sommer, Berge & Wetter', 'Wandern, Wetter und passende Ausflugstipps.'],
  ['05', 'Rezeption', 'Check-in, Check-out, Telefon, Beschwerden und Wünsche.'],
  ['06', 'Housekeeping', 'Zimmerpflege und Kommunikation im Arbeitsalltag.'],
  ['07', 'Restaurant & Service', 'Bestellen, servieren und auf Gäste eingehen.'],
  ['08', 'Küche', 'Abläufe, Arbeitsanweisungen und relevante Grammatik.'],
  ['09', 'Kinder, Pool & Technik', 'Situationen aus Betreuung, Freizeit und Technik.'],
  ['10', 'Team, Dienstplan & Sicherheit', 'Zusammenarbeit, Dienstzeiten und sicheres Arbeiten.'],
  ['11', 'Dialekt: Griaß di & Co.', 'Häufige österreichische Redewendungen verstehen.'],
  ['12', 'Pinzgauerisch', 'Regionale Wörter mit hochdeutscher Bedeutung und Audio.'],
  ['13', 'Neu in Österreich', 'Behörden, Arbeit, Gesundheit und Alltag sprachlich bewältigen.'],
] as const;

const features = [
  { icon: Volume2, title: 'Deutsch hören', text: 'Wörter, Beispielsätze und Dialoge anhören. Österreichische Stimme, verschiedene Sprecher und Sprechtempo sind einstellbar; bei Verfügbarkeit natürliche Sprachausgabe, sonst Gerätestimme.' },
  { icon: Mic, title: 'Aussprache üben', text: 'Wörter und Sätze nachsprechen und Aussprache testen, wenn Mikrofon und unterstützte Spracherkennung verfügbar sind. Ohne Mikrofon bleiben Wortreihenfolge-Übungen nutzbar.' },
  { icon: BookOpen, title: 'Lesen und Grammatik', text: 'Wortschatz mit Artikeln, Plural und Beispielen, einfache Regeln, Dialoge, Leseverstehen und Übungen mit Auswahlantworten. Keine langen freien Texteingaben im Teamkurs.' },
  { icon: Headphones, title: 'Hören und antworten', text: 'Bis zu acht Situationen aus abgeschlossenen Lektionen. Mindestens die Hälfte aus der eigenen Abteilung, falsche Antworten erscheinen am Ende erneut.' },
  { icon: Search, title: 'Schnell gebraucht', text: 'Wörter und Sätze im Teamkurs auf Deutsch oder in der gewählten Erklärungssprache suchen, anhören und im Arbeitsalltag wiederfinden. Dazu ein täglich wechselnder Satz.' },
  { icon: Repeat, title: 'Karten und Fehlerheft', text: 'Persönliche Favoriten, gespeicherte Wörter, Wiederholungskarten und gezielte Wiederholung falscher Antworten helfen, Gelerntes langfristig zu behalten.' },
  { icon: ClipboardCheck, title: 'Smartes Üben und Tests', text: 'Neue Fragen pro Runde, schwierige Wörter häufiger, ältere Inhalte gemischt. Modultests, beste Ergebnisse, Wiederholungen und ein eigener Nachweis des Könnens ergänzen den reinen Lernfortschritt.' },
  { icon: Smartphone, title: 'Lernen auf jedem Gerät', text: 'Web-App für Smartphone, Tablet und Computer. Konto-Synchronisierung speichert Lektionen, Fortschritt, Lernkarten und Mitgliedschaft. Offline erfasster Fortschritt wird bei erneuter Verbindung synchronisiert.' },
  { icon: BookOpen, title: 'Artikeltrainer und Wortschatz', text: 'Artikel der Nomen trainieren (der, die, das), eigene Wortlisten aufbauen und gespeicherte Begriffe wiederholen. Die Wortschatzsuche unterstützt den schnellen Zugriff.' },
  { icon: Headphones, title: 'Unterwegs hören', text: 'Wörter und Dialoge als Hörfolge üben, etwa beim Spaziergang oder auf dem Weg zur Arbeit. Die App hat ergänzende allgemeine Deutschlektionen; der Umfang dieser Zusatzangebote hängt von der Kurssprache ab.' },
  { icon: ClipboardCheck, title: 'Tagesziel und Profil', text: 'Persönliche Lernstatistik, XP, Level, Lerntage und Wiederholungsziel machen regelmäßiges Lernen sichtbar. Lernzeit, Niveau und optionale Modulsperre lassen sich einstellen.' },
  { icon: Smartphone, title: 'Darstellung und Bedienung', text: 'Heller, dunkler oder systemabhängiger Modus, Farbthemen, Schriftgröße, reduzierte Animationen und verschiedene Glas-Stile. Die Einstellungen bieten zudem Datensicherung und Wiederherstellung.' },
] as const;

const languages = [
  ['DE', 'Deutsch', 'Einfache deutsche Erklärungen; geeignet für Lernende, die direkt auf Deutsch üben möchten.'],
  ['EN', 'English', 'Englische Erklärungen und Übersetzungen für den Einstieg in die deutsche Hotelsprache.'],
  ['ES', 'Español', 'Spanische Erklärungen und Übersetzungen im Teamkurs; die deutsche Zielsprache bleibt gleich.'],
  ['TR', 'Türkçe', 'Türkische Erklärungen und Übersetzungen für den gesamten Teamkurs.'],
] as const;

export default function EderPresentation() {
  useEffect(() => {
    document.documentElement.classList.add('landing-open');
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previous = canonical?.getAttribute('href');
    if (canonical) canonical.href = 'https://www.deutschda.org/eder';
    return () => {
      document.documentElement.classList.remove('landing-open');
      if (canonical && previous) canonical.setAttribute('href', previous);
    };
  }, []);
  return <div lang="de" className="landing-theme min-h-[100dvh] overflow-x-clip bg-bg text-text">
    <a href="#eder_main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:p-3">Zum Inhalt springen</a>
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link to="/welcome" className="flex items-center gap-2" aria-label="Deutsch da! Startseite"><BrandMark size={36} /><span className="text-lg"><BrandWordmark /></span></Link>
        <nav aria-label="Projektübersicht" className="ml-5 hidden gap-5 text-sm font-semibold text-muted lg:flex">
          <a href="#eder_funktionen" className="hover:text-text">Funktionen</a><a href="#eder_sprachen" className="hover:text-text">Sprachen</a><a href="#eder_module" className="hover:text-text">Lernplan</a><a href="#eder_lehrer" className="hover:text-text">Lehrerbereich</a>
        </nav>
        <Link to={LEARN} className="landing-btn landing-btn-outline landing-btn-sm ml-auto">Team öffnen <ArrowRight size={16} aria-hidden /></Link>
      </div>
    </header>
    <main id="eder_main">
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="landing-aurora absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-[#C8102E]/10 blur-3xl" />
          <div className="landing-aurora absolute right-[-8rem] top-[-6rem] h-[32rem] w-[32rem] rounded-full bg-[#1D4ED8]/12 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 md:grid-cols-[1fr_1.05fr] md:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary">Deutsch da! · Eder Hotels Team</p>
            <h1 className="mt-4 text-5xl font-extrabold leading-[1.04] tracking-tight md:text-6xl lg:text-7xl"><span className="text-[#C8102E]">Deutsch lernen.</span><span className="block">Im Hotelalltag ankommen.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Ein digitaler Deutschkurs für Mitarbeitende der Eder Collection in Maria Alm. Vom ersten Wort bis zum Gespräch mit Gästen: praxisnah, nach Abteilung aufgebaut, in vier Erklärungssprachen und mit persönlichem Lernfortschritt.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3"><Link to={LEARN} className="landing-btn landing-btn-red landing-shine">Zum Team-Lernbereich <ArrowRight size={18} aria-hidden /></Link><a href="#eder_funktionen" className="landing-btn landing-btn-outline">So funktioniert es</a></div>
            <p className="mt-4 text-sm text-muted">Der Kurszugang bleibt Mitarbeitern mit persönlichem Konto und Team-Link vorbehalten.</p>
          </div>
          <div className="relative min-w-0">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#1D4ED8]/15 to-[#C8102E]/10 blur-2xl" aria-hidden />
            <div className="relative"><Shot name="lernplan" caption="Originalansicht: Persönlicher Lernplan mit nächster Lektion und Videothek." eager /></div>
          </div>
        </div>
      </section>
      <section aria-label="Umfang des Teamkurses" className="border-y border-border/60 bg-surface/50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 text-center md:grid-cols-4">
          {[['42','Lektionen'],['14','Module'],['6','Abteilungen'],['4','Erklärungssprachen']].map(([n,label])=><div key={label}><p className="text-4xl font-extrabold tabular-nums text-[#1D4ED8] md:text-5xl">{n}</p><p className="mt-1 font-semibold text-muted">{label}</p></div>)}
        </div>
      </section>
      <section aria-labelledby="eder_mobil" className={section}>
        <h2 id="eder_mobil" className={H2}>Deutsch da! auf dem Smartphone</h2>
        <p className="mt-3 max-w-3xl text-lg text-muted">Lernplan, Lernvideo, Bildwortschatz und Spracheinstellungen in der echten mobilen Webansicht. Die Bedienung passt sich dem kleinen Bildschirm an, damit das Team auch zwischendurch üben kann.</p>
        <div className="mt-8 grid items-start justify-items-center gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {([
            ['mobil-lernplan', 'Lernplan'],
            ['mobil-lektion', 'Video und Wortschatz'],
            ['mobil-bilder', 'Bilder und Artikel'],
            ['mobil-sprachen', 'Kurssprache wählen'],
          ] as const).map(([name,caption])=><div key={name} className="w-full max-w-[320px]"><div className="rounded-[2rem] bg-[#0F1B3D] p-1.5 shadow-xl shadow-[#1D4ED8]/15"><Shot name={name} /></div><p className="mt-3 text-center font-semibold">{caption}</p></div>)}
        </div>
        <p className="mt-5 text-xs text-muted">Originalaufnahmen der responsiven Web-App bei Smartphone-Bildschirmgröße; keine nachgebauten Mockups.</p>
      </section>
      <section id="eder_funktionen" className={section}>
        <h2 className={H2}>Ein Lernsystem für die Praxis</h2>
        <p className="mt-3 max-w-3xl text-lg text-muted">Ein persönlicher Einstieg nach Hotel, Abteilung und Vorkenntnissen. Die Startseite empfiehlt die nächste passende Lektion, zeigt offene Modultests und macht den Lernstand sichtbar.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{features.map(({icon: Icon,title,text})=><article key={title} className="rounded-3xl border border-border bg-surface/70 p-5"><Icon size={25} className="mb-4 text-[#1D4ED8]" aria-hidden /><h3 className="text-lg font-extrabold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{text}</p></article>)}</div>
        <div className="mt-12 grid items-start gap-8 md:grid-cols-[1.25fr_0.75fr]">
          <Shot name="lektion" caption="Check-in und Check-out: Lernvideo mit Kapitelmarken, Wortschatz, Audio und acht Lektionsschritten." />
          <div className="md:pt-4">
            <h3 className="text-2xl font-extrabold">Schritt für Schritt lernen</h3>
            <p className="mt-3 leading-relaxed text-muted">Jede Lektion verfolgt ein konkretes Kann-Ziel. Wörter, Grammatik, Hör- und Lesetexte, Dialoge, passende Antworten, Lückentexte, Fehler erkennen und Satzpuzzle bauen aufeinander auf. Eigene Notizen und Favoriten bleiben persönlich. Wenn der optionale KI-Lehrer verfügbar und der lokale Dienst erreichbar ist, kann man Verständnisfragen zu einer Lektion stellen; die Funktion ist keine garantierte Live-Betreuung.</p>
            <p className="mt-4 leading-relaxed text-muted">In der deutschen Kursansicht stehen derzeit elf Team-Lernvideos bereit, etwa Check-in, Beschwerden, Zimmerreinigung, Artikel, Modalverben und Perfekt. Die Videoauswahl unterscheidet sich nach Sprache; nicht jede Lektion hat bereits ein Video.</p>
          </div>
        </div>
        <div className="mt-12 grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <Shot name="modultest" caption="Beispiel Rezeption: drei Lektionen, adaptives Üben, 18 Testfragen, bestanden ab 70 %." />
          <div><h3 className="text-2xl font-extrabold">Lernfortschritt ist nicht gleich Können.</h3><p className="mt-3 leading-relaxed text-muted">Neben erledigten Lektionen erfasst das System richtige Antworten beim ersten Versuch ohne Tipp und wiederholt relevante Inhalte an anderen Tagen. Der Modultest zeigt, was bereits sitzt. Ein noch nicht bestandener Test erscheint auf dem persönlichen Lernweg erneut.</p><p className="mt-3 text-sm text-muted">Die Ergebnisse dienen der Lernbegleitung und sind kein amtlicher Sprachnachweis.</p></div>
        </div>
      </section>
      <section id="eder_sprachen" className="border-y border-border/60 bg-surface/40">
        <div className={section}>
          <h2 className={H2}>Vier Sprachen. Ein Lernziel.</h2><p className="mt-3 max-w-3xl text-lg text-muted">Die Arbeits- und Zielsprache ist Deutsch. Mitarbeitende können unabhängig davon die Sprache für Menüs und die Erklärungssprache der Hotel-Lektionen wählen. Der Lernfortschritt wird pro Kurssprache gespeichert.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{languages.map(([code,name,desc])=><article className="rounded-3xl border border-border bg-bg p-5" key={code}><div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#1D4ED8] to-[#C8102E] text-lg font-extrabold text-white">{code}</div><h3 className="mt-4 text-xl font-extrabold">{name}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{desc}</p></article>)}</div>
          <div className="mt-8 grid gap-5">
            <Shot name="oberflaeche" caption="Einstellungen: Oberflächensprache für Menüs und Bedienelemente." />
            <Shot name="kurssprache" caption="Einstellungen: Erklärungssprache des Kurses separat umstellen." />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">Hinweis: Der spezialisierte Hotelkurs liegt in allen vier Sprachen vor. Die spanische Oberfläche ergänzt teilweise englische Texte. Der allgemeine Deutschkurs und Zusatzfunktionen sind nicht in allen Erklärungssprachen gleich umfangreich; für Deutsch und Spanisch wird der allgemeine A1-Kurs auf Englisch angeboten.</p>
        </div>
      </section>
      <section id="eder_module" className={section}>
        <h2 className={H2}>Deutsch für jede Abteilung</h2><p className="mt-3 max-w-3xl text-lg text-muted">Die Abteilung bestimmt, welche Lektionen zuerst empfohlen werden. Alle 42 Lektionen bleiben im Teamkurs verfügbar.</p>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
          <div className="grid gap-3 sm:grid-cols-2">{departments.map(([title,text])=><article key={title} className="rounded-2xl border border-border bg-surface/60 p-4"><Briefcase size={20} className="text-primary" aria-hidden /><h3 className="mt-2 font-extrabold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{text}</p></article>)}</div>
          <Shot name="abteilungen" caption="Echte Abteilungsauswahl und regionale Kursmodule. Die Reihenfolge passt sich dem Arbeitsbereich an." />
        </div>
        <h3 className="mt-12 text-2xl font-extrabold">Der komplette Lernplan</h3>
        <ol className="mt-5 grid gap-3 md:grid-cols-2">{modules.map(([n,title,desc])=><li key={n} className="flex gap-4 rounded-2xl border border-border bg-surface/50 p-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#1D4ED8]/10 font-bold text-[#1D4ED8]">{n}</span><div><h4 className="font-extrabold">{title}</h4><p className="mt-1 text-sm leading-relaxed text-muted">{desc}</p></div></li>)}</ol>
      </section>
      <section className="border-y border-border/60 bg-surface/40">
        <div className={section}>
          <div className="flex items-center gap-3"><Images size={32} className="text-[#1D4ED8]" aria-hidden /><h2 className={H2}>Mit Bildern lernen</h2></div>
          <p className="mt-3 max-w-3xl text-lg text-muted">Elf Themen ohne Übersetzung: zuerst Bilder antippen und deutsche Wörter hören. Danach in drei Stufen Hören, Bild, Wort mit Artikel und ganze Sätze zuordnen. Ab 80 % ist eine Stufe geschafft; Fehler kommen am Ende erneut.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2"><Shot name="bilder" caption="Elf Themen, passend zur Abteilung sortiert." /><Shot name="bild-uebung" caption="Thema Zimmer: Gegenstände, Artikel und drei Übungsstufen." /></div>
        </div>
      </section>
      <section className={section}>
        <h2 className={H2}>Maria Alm verstehen. In Österreich ankommen.</h2>
        <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
          <article><Shot name="ort" caption="Der digitale Ortsguide mit Checkliste für neue Mitarbeitende." /><h3 className="mt-5 text-2xl font-extrabold">Maria Alm für Neue</h3><p className="mt-2 leading-relaxed text-muted">Checkliste für die ersten Wochen, die Häuser der Eder Collection, Arbeit und Rechte, Alltag, Bus, Gondeln, Ausflüge und wichtige Adressen. Mit Quellen und nützlichen deutschen Fragen für den Einstieg. Die Checkliste bleibt auf dem jeweiligen Gerät; Informationen sind Orientierung und keine Rechtsberatung.</p></article>
          <article><Shot name="dialekt" caption="Dialektübung mit Hörbeispiel und Auswahlantworten." /><h3 className="mt-5 text-2xl font-extrabold">Salzburger Dialekt und Pinzgauerisch</h3><p className="mt-2 leading-relaxed text-muted">Regionale Ausdrücke verstehen, anhören und Hochdeutsch zuordnen. Die Hotel-Dialoge verwenden du und ihr; für Behörden und Arztbesuche lernt man auch die höfliche Sie-Form. Notruf-Kurzlinks und regionale Orientierung ergänzen den Kurs.</p></article>
        </div>
      </section>
      <section id="eder_lehrer" className="border-y border-border/60 bg-surface/40">
        <div className={section}>
          <div className="flex items-center gap-3"><GraduationCap size={34} className="text-[#1D4ED8]" aria-hidden /><h2 className={H2}>Lernbegleitung für Lehrende</h2></div>
          <p className="mt-4 max-w-3xl text-lg text-muted">Der separat geschützte Lehrerbereich bündelt den Lernstand, ohne private Lerninhalte offenzulegen. Die Oberfläche lässt sich zwischen Deutsch und Türkisch umstellen.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-3xl border border-border bg-bg p-6"><h3 className="text-xl font-extrabold">Teilnehmerübersicht</h3><p className="mt-2 leading-relaxed text-muted">Name, Hotel, Abteilung, abgeschlossene Teamlektionen, Lerntage und letzter gespeicherter Stand, sobald der Hinweis zur Freigabe bestätigt wurde.</p></article>
            <article className="rounded-3xl border border-border bg-bg p-6"><h3 className="text-xl font-extrabold">Tests und Auswertung</h3><p className="mt-2 leading-relaxed text-muted">Bestes und letztes Testergebnis, Versuche, Datum sowie Testübersicht mit Durchschnitt und noch nicht bestandenen Tests. CSV-Export für Excel.</p></article>
            <article className="rounded-3xl border border-border bg-bg p-6"><h3 className="text-xl font-extrabold">Rollen und Datenschutz</h3><p className="mt-2 leading-relaxed text-muted">Lehrkräfte sehen nur zugewiesene Hotels; die Leitung kann Zugriff vergeben und widerrufen. Private Notizen, Wortlisten, Fehler, Antworten und Sprachaufnahmen werden nicht angezeigt. Die Freigabe kann beendet werden.</p></article>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4"><Link to="/eder/lehrer" className="landing-btn landing-btn-outline">Zum geschützten Lehrerbereich <ArrowRight size={18} aria-hidden /></Link><span className="text-sm text-muted">Keine echten Mitarbeiterdaten in dieser Präsentation.</span></div>
          <p className="mt-5 text-sm text-muted">Die Lernstandsübersicht dient der Unterstützung beim Lernen, nicht der automatischen Personalbewertung. Die organisatorische Freigabe und datenschutzrechtliche Prüfung durch den Betrieb stehen gesondert an.</p>
        </div>
      </section>
      <section className={section}>
        <h2 className={H2}>So kommt das Team hinein</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ['Team-Link öffnen', 'Den persönlichen Team-Link erhalten und öffnen oder ihn auf der Team-Anmeldeseite eingeben. Kein Gastzugang.'],
            ['Konto und Sprache wählen', 'Mit den verfügbaren Anmeldeverfahren anmelden: Google, Microsoft, Passkey oder E-Mail und Passwort. Danach die Erklärungssprache wählen.'],
            ['Hotel, Abteilung und Niveau', 'Hotel Eder, Eder FriDa oder Hotel SEPP auswählen. Vorkenntnisse und Abteilung angeben; anschließend startet der persönliche Lernweg.'],
          ].map(([title,text],i)=><li className="rounded-3xl border border-border bg-surface/60 p-6" key={title}><span className="grid h-10 w-10 place-items-center rounded-full bg-[#1D4ED8] text-lg font-extrabold text-white">{i+1}</span><h3 className="mt-4 text-xl font-extrabold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{text}</p></li>)}
        </ol>
        <div className="mt-12 rounded-[2rem] bg-gradient-to-br from-[#0F1B3D] to-[#1D4ED8] p-8 text-white md:p-12"><ShieldCheck size={30} aria-hidden /><h2 className="mt-4 text-3xl font-extrabold md:text-4xl">Bereit für die nächste Lektion?</h2><p className="mt-3 max-w-2xl text-white/85">Der Eder-Teamkurs ist Teil von Deutsch da! und keine separate App. Die bestehenden Zugangsbeschränkungen bleiben unverändert.</p><Link to={LEARN} className="landing-btn landing-btn-red landing-shine mt-6">Zum Team-Lernbereich <ArrowRight size={18} aria-hidden /></Link></div>
      </section>
    </main>
    <footer className="border-t border-border/60"><div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-9 md:flex-row md:items-center md:justify-between"><div className="space-y-2"><div className="flex items-center gap-2"><BrandMark size={28} /><BrandWordmark /></div><p className="max-w-xl text-xs leading-relaxed text-muted">Projektvorstellung · Stand 01.01.2027. Originale Ausschnitte der laufenden Anwendung ohne Namen und Kontaktdaten. Keine offizielle Zertifizierung oder Partnerschaftsaussage.</p><PoweredByFures /></div><nav aria-label="Rechtliches" className="flex gap-4 text-sm text-muted"><Link to="/welcome">Deutsch da!</Link><Link to="/impressum">Impressum</Link><Link to="/datenschutz">Datenschutz</Link></nav></div></footer>
  </div>;
}
