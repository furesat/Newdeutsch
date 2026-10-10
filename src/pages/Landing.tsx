// Tanıtım sayfası (docs/LANDING_PLAN.md): ilk ziyaretçi ve arama motorları için TR/DE/EN.
// Uygulama düzeninin dışında tam sayfa; tek H1, SSS JSON-LD, hreflang alternatifleri.
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, ClipboardCheck, Headphones, Mic, Music, Repeat, ShieldCheck, type LucideIcon } from 'lucide-react';
import { BrandMark, BrandWordmark } from '@/components/ui/BrandMark';
import { Button, Card } from '@/components/ui/primitives';
import { SceneImage } from '@/components/ui/SceneImage';
import { LANG_NAMES, UI_LANGS, setLang, useLang, type UiLang } from '@/i18n';
import { useStore } from '@/store/useStore';
import { useAuth } from '@/lib/auth';
import { cn } from '@/lib/utils';
import { LANDING_COPY, type LandingCopy } from '@/features/landing/copy';
import { LANDING_FEATURE_IMAGES, LANDING_IMAGES } from '@/features/landing/images';

export const SITE_URL = 'https://www.deutschda.org/';
const FEATURE_ICONS: LucideIcon[] = [BookOpen, Mic, ClipboardCheck, Music, Repeat, Headphones];

/** hreflang + FAQ JSON-LD in <head> while the landing is open (removed on leave). */
function useLandingHead(c: LandingCopy) {
  useEffect(() => {
    const added: Element[] = [];
    for (const l of UI_LANGS) {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = l;
      link.href = `${SITE_URL}?lang=${l}`;
      link.dataset.landing = '';
      added.push(link);
    }
    const xDefault = document.createElement('link');
    xDefault.rel = 'alternate';
    xDefault.hreflang = 'x-default';
    xDefault.href = SITE_URL;
    added.push(xDefault);
    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.id = 'landing-ld';
    ld.textContent = JSON.stringify([
      { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Deutsch da!', url: SITE_URL, inLanguage: UI_LANGS },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ]);
    added.push(ld);
    // Static hreflang tags from index.html would duplicate these while the page is open.
    const statics = [...document.head.querySelectorAll('link[rel="alternate"][hreflang]:not([data-landing])')];
    statics.forEach((s) => s.remove());
    added.forEach((el) => document.head.appendChild(el));
    return () => {
      added.forEach((el) => el.remove());
      statics.forEach((s) => document.head.appendChild(s));
    };
  }, [c]);
}

function LangSwitch({ c, lang }: { c: LandingCopy; lang: UiLang }) {
  const choose = (l: UiLang) => {
    void setLang(l);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', l);
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  };
  return (
    <div role="group" aria-label={c.langLabel} className="flex rounded-full border border-border bg-surface/70 p-0.5 text-xs font-bold">
      {UI_LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={l === lang}
          title={LANG_NAMES[l]}
          onClick={() => choose(l)}
          className={cn('min-h-9 min-w-10 rounded-full px-2.5 uppercase', l === lang ? 'bg-primary text-white' : 'text-muted hover:text-text')}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export default function Landing() {
  const lang = useLang();
  const c = LANDING_COPY[lang];
  const navigate = useNavigate();
  const onboarded = useStore((s) => s.settings.onboarded);
  const auth = useAuth();
  useLandingHead(c);

  // Signed out: any app route shows the login screen. Otherwise continue where the user stands.
  const startPath = onboarded ? '/' : '/onboarding';
  const signInPath = auth.status === 'signedOut' ? (onboarded ? '/curriculum' : '/onboarding') : startPath;

  return (
    <div className="min-h-[100dvh] bg-bg text-text">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2">
        {c.skip}
      </a>

      <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Link to="/welcome" className="flex items-center gap-2" aria-label="Deutsch da!">
            <BrandMark size={36} />
            <span className="text-lg"><BrandWordmark /></span>
          </Link>
          <nav aria-label={c.nav} className="ml-6 hidden gap-5 text-sm font-semibold text-muted md:flex">
            <a href="#features" className="hover:text-text">{c.featuresTitle}</a>
            <a href="#how" className="hover:text-text">{c.stepsTitle}</a>
            <a href="#faq" className="hover:text-text">{c.faqTitle}</a>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <LangSwitch c={c} lang={lang} />
            <Button variant="secondary" size="sm" className="hidden sm:inline-flex" onClick={() => navigate(signInPath)}>
              {c.signIn}
            </Button>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-12 pt-10 md:grid-cols-2 md:pt-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-primary">{c.heroKicker}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">{c.heroTitle}</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">{c.heroText}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button size="lg" onClick={() => navigate(startPath)}>{c.start}</Button>
              <a href="#how" className="btn-secondary btn-lg">{c.how}</a>
            </div>
            <button type="button" onClick={() => navigate(signInPath)} className="mt-4 text-sm font-semibold text-muted underline-offset-4 hover:underline">
              {c.haveAccount}
            </button>
          </div>
          <SceneImage src={LANDING_IMAGES.hero} alt={c.heroAlt} eager className="aspect-[4/3] rounded-3xl shadow-xl md:aspect-[5/4]" />
        </section>

        {/* Who for */}
        <section aria-labelledby="for-title" className="mx-auto max-w-6xl px-4 py-12">
          <h2 id="for-title" className="text-2xl font-extrabold md:text-3xl">{c.forTitle}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {c.forItems.map((it) => (
              <Card key={it.title} className="space-y-2">
                <h3 className="text-lg font-bold">{it.title}</h3>
                <p className="leading-relaxed text-muted">{it.text}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" aria-labelledby="features-title" className="scroll-mt-20 bg-surface/40 py-14">
          <div className="mx-auto max-w-6xl px-4">
            <h2 id="features-title" className="text-2xl font-extrabold md:text-3xl">{c.featuresTitle}</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.features.map((f, i) => {
                const Icon = FEATURE_ICONS[i] ?? BookOpen;
                const photo = LANDING_FEATURE_IMAGES[i];
                return (
                  <li key={f.title}>
                    <Card className="h-full space-y-2">
                      {photo && <SceneImage src={photo} className="-mx-1 -mt-1 mb-3 aspect-[16/9] rounded-2xl" />}
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
                        <Icon size={22} aria-hidden />
                      </span>
                      <h3 className="text-lg font-bold">{f.title}</h3>
                      <p className="leading-relaxed text-muted">{f.text}</p>
                    </Card>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section id="how" aria-labelledby="how-title" className="mx-auto grid max-w-6xl scroll-mt-20 items-center gap-8 px-4 py-14 md:grid-cols-2">
          <SceneImage src={LANDING_IMAGES.path} className="order-last aspect-[4/3] rounded-3xl md:order-first" />
          <div>
            <h2 id="how-title" className="text-2xl font-extrabold md:text-3xl">{c.stepsTitle}</h2>
            <ol className="mt-6 space-y-5">
              {c.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-lg font-extrabold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <p className="leading-relaxed text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Privacy */}
        <section aria-labelledby="privacy-title" className="mx-auto max-w-6xl px-4 pb-14">
          <Card className="flex flex-col gap-4 md:flex-row md:items-start">
            <ShieldCheck size={32} className="shrink-0 text-teal" aria-hidden />
            <div>
              <h2 id="privacy-title" className="text-xl font-extrabold">{c.privacyTitle}</h2>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
                {c.privacy.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </Card>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-3xl scroll-mt-20 px-4 pb-14">
          <h2 id="faq-title" className="text-2xl font-extrabold md:text-3xl">{c.faqTitle}</h2>
          <div className="mt-6 space-y-3">
            {c.faq.map((f) => (
              <details key={f.q} className="card group p-4">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-bold">
                  {f.q}
                  <span aria-hidden className="text-muted transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section aria-labelledby="cta-title" className="mx-auto max-w-6xl px-4 pb-16">
          <div className="relative overflow-hidden rounded-3xl">
            <SceneImage src={LANDING_IMAGES.journey} className="!absolute inset-0" imgClassName="object-[75%_50%]" />
            <div className="relative bg-gradient-to-r from-black/75 via-black/45 to-black/0 px-6 py-12 text-white md:px-12">
              <h2 id="cta-title" className="text-2xl font-extrabold md:text-3xl">{c.ctaTitle}</h2>
              <p className="mt-2 max-w-md text-white/85">{c.ctaText}</p>
              <Button size="lg" className="mt-6" onClick={() => navigate(startPath)}>{c.start}</Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[1fr_auto]">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <BrandMark size={28} />
              <BrandWordmark />
            </div>
            <p className="max-w-md text-sm text-muted">{c.independent}</p>
            <p className="text-xs text-muted">© {new Date().getFullYear()} Deutsch da! · deutschda.org</p>
          </div>
          <nav aria-label={c.footerLinks}>
            <p className="mb-2 text-sm font-bold">{c.footerLinks}</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-muted">
              <li><Link to="/curriculum" className="hover:text-text">{c.links.curriculum}</Link></li>
              <li><Link to="/dictionary" className="hover:text-text">{c.links.dictionary}</Link></li>
              <li><Link to="/exam" className="hover:text-text">{c.links.exam}</Link></li>
              <li><Link to="/music" className="hover:text-text">{c.links.music}</Link></li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}
