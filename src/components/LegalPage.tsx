// Shared shell for the legal pages (Impressum, Datenschutz): full page outside the app Layout,
// light landing palette, language switch, back link and footer.
import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BrandMark, BrandWordmark } from '@/components/ui/BrandMark';
import { PoweredBySingra } from '@/components/ui/PoweredBy';
import { LANG_NAMES, UI_LANGS, setLang, useLang } from '@/i18n';
import { cn } from '@/lib/utils';

export function LegalPage({ title, back, langLabel, children }: { title: string; back: string; langLabel: string; children: ReactNode }) {
  const lang = useLang();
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
          <div role="group" aria-label={langLabel} className="flex rounded-full border border-border bg-surface p-1">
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
        <h1 className="text-4xl font-extrabold tracking-tight">{title}</h1>
        {children}
        <Link to="/welcome" className="mt-10 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
          <ArrowLeft size={16} aria-hidden /> {back}
        </Link>
      </main>

      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-3xl px-4 py-6">
          <p className="text-xs text-muted">© {new Date().getFullYear()} Deutsch da! · deutschda.org</p>
          <PoweredBySingra className="mt-2" />
        </div>
      </footer>
    </div>
  );
}
