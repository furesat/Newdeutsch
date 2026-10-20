// Impressum (site operator details), TR/DE/EN. Full page outside the app Layout so signed-out
// visitors reach it from the landing footer. Only facts the owner supplied — no invented address.
import { Mail } from 'lucide-react';
import { LegalPage } from '@/components/LegalPage';
import { useLang, type UiLang } from '@/i18n';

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
  return (
    <LegalPage title={c.title} back={c.back} langLabel={c.langLabel}>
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
    </LegalPage>
  );
}
