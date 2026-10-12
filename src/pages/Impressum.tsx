// Impressum (site operator details), TR/DE/EN. Full page outside the app Layout so signed-out
// visitors reach it from the landing footer. Only facts the owner supplied — no invented address.
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';
import { BrandMark, BrandWordmark } from '@/components/ui/BrandMark';
import { PoweredByFures } from '@/components/ui/PoweredBy';
import { LANG_NAMES, UI_LANGS, setLang, useLang, type UiLang } from '@/i18n';
import { cn } from '@/lib/utils';

export const IMPRESSUM = {
  name: 'Furkan Yonat',
  email: 'office@fures.tech',
} as const;

type Copy = {
  title: string;
  operator: string;
  contact: string;
  email: string;
  about: string;
  aboutText: string;
  liability: string;
  liabilityText: string;
  back: string;
  langLabel: string;
};

const COPY: Record<UiLang, Copy> = {
  tr: {
    title: 'Künye (Impressum)',
    operator: 'Site sahibi ve içerikten sorumlu',
    contact: 'İletişim',
    email: 'E-posta',
    about: 'Uygulama hakkında',
    aboutText:
      'Deutsch da!, Türkçe konuşanlar için bağımsız bir Almanca öğrenme uygulamasıdır. Goethe-Institut, ÖSD, ÖIF veya başka bir sınav kurumuyla bağlantılı değildir; deneme sınavları özgün içeriklerdir.',
    liability: 'Bağlantılar',
    liabilityText:
      'Uygulamadaki dış bağlantıların içeriğinden ilgili sitelerin sahipleri sorumludur. Resmî kurallar, ücretler ve süreler için her zaman resmî kaynaklara bakın.',
    back: 'Ana sayfaya dön',
    langLabel: 'Dil',
  },
  de: {
    title: 'Impressum',
    operator: 'Medieninhaber und verantwortlich für den Inhalt',
    contact: 'Kontakt',
    email: 'E-Mail',
    about: 'Über die App',
    aboutText:
      'Deutsch da! ist eine unabhängige Deutsch-Lern-App für Türkischsprachige. Sie steht in keiner Verbindung zum Goethe-Institut, zum ÖSD, zum ÖIF oder zu anderen Prüfungsanbietern; die Übungsprüfungen sind eigene Inhalte.',
    liability: 'Links',
    liabilityText:
      'Für die Inhalte externer Links sind die jeweiligen Betreiber verantwortlich. Für offizielle Regeln, Gebühren und Fristen gelten immer die offiziellen Stellen.',
    back: 'Zur Startseite',
    langLabel: 'Sprache',
  },
  en: {
    title: 'Legal notice (Impressum)',
    operator: 'Owner and responsible for the content',
    contact: 'Contact',
    email: 'Email',
    about: 'About the app',
    aboutText:
      'Deutsch da! is an independent German learning app for Turkish speakers. It is not affiliated with the Goethe-Institut, ÖSD, ÖIF or any other exam provider; the practice tests are original content.',
    liability: 'Links',
    liabilityText:
      'The operators of linked external sites are responsible for their content. For official rules, fees and deadlines, always check the official sources.',
    back: 'Back to the home page',
    langLabel: 'Language',
  },
};

export default function Impressum() {
  const lang = useLang();
  const c = COPY[lang];

  useEffect(() => {
    document.documentElement.classList.add('landing-open');
    return () => document.documentElement.classList.remove('landing-open');
  }, []);

  return (
    <div className="landing-theme flex min-h-[100dvh] flex-col bg-bg text-text">
      <header className="border-b border-border/60">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-4">
          <Link to="/welcome" className="flex items-center gap-2" aria-label="Deutsch da!">
            <BrandMark size={32} />
            <BrandWordmark />
          </Link>
          <div role="group" aria-label={c.langLabel} className="flex rounded-full border border-border bg-surface p-1">
            {UI_LANGS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => void setLang(l)}
                aria-pressed={l === lang}
                aria-label={LANG_NAMES[l]}
                className={cn(
                  'min-h-9 min-w-10 rounded-full px-3 text-xs font-bold uppercase transition-colors',
                  l === lang ? 'bg-primary text-white' : 'text-muted hover:text-text',
                )}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12">
        <h1 className="text-4xl font-extrabold tracking-tight">{c.title}</h1>

        <section className="mt-10 rounded-3xl border border-border bg-surface p-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-muted">{c.operator}</h2>
          <p className="mt-2 text-xl font-bold">{IMPRESSUM.name}</p>

          <h2 className="mt-6 text-sm font-bold uppercase tracking-widest text-muted">{c.contact}</h2>
          <p className="mt-2">
            <span className="sr-only">{c.email}: </span>
            <a href={`mailto:${IMPRESSUM.email}`} className="inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4">
              <Mail size={16} aria-hidden /> {IMPRESSUM.email}
            </a>
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold">{c.about}</h2>
          <p className="mt-2 leading-relaxed text-muted">{c.aboutText}</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold">{c.liability}</h2>
          <p className="mt-2 leading-relaxed text-muted">{c.liabilityText}</p>
        </section>

        <Link to="/welcome" className="mt-10 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
          <ArrowLeft size={16} aria-hidden /> {c.back}
        </Link>
      </main>

      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-3xl px-4 py-6">
          <p className="text-xs text-muted">© {new Date().getFullYear()} Deutsch da! · deutschda.org</p>
          <PoweredByFures className="mt-2" />
        </div>
      </footer>
    </div>
  );
}
