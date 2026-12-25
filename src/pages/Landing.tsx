// Tanıtım sayfası (docs/LANDING_PLAN.md): ilk ziyaretçi ve arama motorları için TR/DE/EN.
// Uygulama düzeninin dışında tam sayfa; tek H1, SSS JSON-LD, hreflang alternatifleri.
import { useEffect, useState, type PointerEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MotionConfig, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight, BookOpen, Briefcase, Check, ClipboardCheck, Flame, GraduationCap, Headphones, MapPin, Mic, Music, Plus, Repeat,
  ShieldCheck, Smartphone, UserRound, Volume2, type LucideIcon,
} from 'lucide-react';
import { BrandMark, BrandWordmark } from '@/components/ui/BrandMark';
import { SceneImage } from '@/components/ui/SceneImage';
import { PoweredByFures } from '@/components/ui/PoweredBy';
import { LANG_NAMES, UI_LANGS, setLang, useLang, type UiLang } from '@/i18n';
import { useStore } from '@/store/useStore';
import { useAuth } from '@/lib/auth';
import { speak } from '@/lib/tts';
import { cn } from '@/lib/utils';
import { LANDING_COPY, type LandingCopy } from '@/features/landing/copy';
import { LANDING_FEATURE_IMAGES, LANDING_IMAGES } from '@/features/landing/images';
import { songsEnabled } from '@/lib/contentRights';
import { LANDING_STATS, screenSrc } from '@/features/landing/stats';
import { LANDING_PHRASES } from '@/features/landing/phrases';
import { CountUp, Marquee, Reveal, RotatingWord } from '@/features/landing/motion';
import { ArtikelDemo } from '@/features/landing/ArtikelDemo';
import { ScreensTour } from '@/features/landing/ScreensTour';

export const SITE_URL = 'https://www.deutschda.org/';
const FEATURE_ICONS: LucideIcon[] = [BookOpen, Mic, ClipboardCheck, Music, Repeat, Headphones];
// Icon animations by function (src/index.css li-*): page turns, mic pulses, check ticks, note bobs, repeat spins, headphones listen.
const FEATURE_ANIM = ['li-book', 'li-mic', 'li-check', 'li-music', 'li-repeat', 'li-listen'];
// Fures Tech case study of this app (TR/DE/EN).
const ABOUT_URL: Record<UiLang, string> = {
  tr: 'https://fures.tech/tr/projeler/deutsch-da',
  de: 'https://fures.tech/de/referenzen/deutsch-da',
  en: 'https://fures.tech/en/projects/deutsch-da',
};
const NUMBER_LOCALE: Record<UiLang, string> = { tr: 'tr-TR', de: 'de-DE', en: 'en-GB' };
// Mavi · beyaz · kırmızı: seviyeler maviden kırmızıya.
const LEVEL_TONES = ['from-[#3B82F6] to-[#1D4ED8]', 'from-[#1D4ED8] to-[#1E3A8A]', 'from-[#E11D48] to-[#C8102E]', 'from-[#C8102E] to-[#8B0A20]'];
const FOR_ICONS: LucideIcon[] = [MapPin, Briefcase, GraduationCap];
const FOR_ANIM = ['li-pin', 'li-swing', 'li-toss'];
const PRIVACY_ICONS: LucideIcon[] = [Smartphone, Mic, UserRound];
const PRIVACY_ANIM = ['li-buzz', 'li-mic', 'li-nod'];
const EASE = [0.22, 1, 0.36, 1] as const;
const H2 = 'text-3xl font-extrabold leading-tight tracking-tight md:text-5xl';
const KICKER = 'text-sm font-bold uppercase tracking-widest text-primary';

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


/** Hero görseli: fotoğraf + gerçek ana ekranlı telefon + süzülen küçük kartlar; masaüstünde imlece göre hafif eğilir. */
function HeroVisual({ c, lang }: { c: LandingCopy; lang: UiLang }) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const photoX = useSpring(useTransform(px, [-0.5, 0.5], [10, -10]), { stiffness: 80, damping: 20 });
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    px.set(0);
    py.set(0);
  };
  const chip = 'absolute z-20 flex items-center whitespace-nowrap gap-2 rounded-2xl border border-[#DDE4F0] bg-white/95 px-3 py-2 text-[#0F1B3D] shadow-xl shadow-[#1D4ED8]/15 backdrop-blur-md';
  return (
    <div className="relative mx-auto w-full max-w-[540px] [perspective:1200px]" onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div style={{ x: photoX }} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: EASE }} className="ml-auto w-[80%]">
        <SceneImage src={LANDING_IMAGES.hero} alt={c.heroAlt} eager className="aspect-[4/5] rounded-[2rem] shadow-2xl shadow-[#1D4ED8]/20" imgClassName="object-[62%_50%]" />
      </motion.div>

      <motion.div
        style={{ rotateX, rotateY }}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
        className="absolute bottom-[-6%] left-0 z-10 w-[44%]"
      >
        <div className="landing-float rounded-[2.2rem] border border-[#0F1B3D]/10 bg-[#0F1B3D] p-1.5 shadow-2xl shadow-[#0F1B3D]/40">
          <img src={screenSrc('home', lang)} alt="" width={540} height={1170} className="aspect-[540/1170] w-full rounded-[1.8rem] object-cover" />
        </div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => speak('Grüß Gott!')}
        aria-label={`${c.demoListen}: Grüß Gott`}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.6, ease: EASE }}
        className={cn(chip, 'left-[6%] top-[8%] hover:border-[#1D4ED8]')}
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#1D4ED8] to-[#C8102E] text-white"><Volume2 size={16} className="li-sound" aria-hidden /></span>
        <span className="text-left leading-tight">
          <span lang="de" className="block text-sm font-extrabold">Grüß Gott!</span>
          <span lang="tr" className="block text-xs text-muted">merhaba</span>
        </span>
      </motion.button>

      <motion.div aria-hidden initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 16 }} className={cn(chip, 'right-[-2%] top-[34%]')}>
        <Flame size={20} className="li-flame text-[#C8102E]" />
        <span className="text-lg font-extrabold tabular-nums">5</span>
        <span className="text-xs text-muted">{c.chipStreak}</span>
      </motion.div>

      <motion.div aria-hidden initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.6, ease: EASE }} className={cn(chip, 'bottom-[14%] right-[4%]')}>
        <Mic size={18} className="li-mic text-[#1D4ED8]" />
        <span className="text-sm font-bold">{c.chipSpeak}</span>
        <span className="flex h-5 items-end gap-0.5">
          {[0.5, 0.9, 0.6, 1, 0.7].map((h, i) => (
            <motion.span key={i} className="w-1 rounded-full bg-gradient-to-t from-[#1D4ED8] to-[#C8102E]" animate={{ height: [`${h * 40}%`, `${h * 100}%`, `${h * 40}%`] }} transition={{ duration: 0.9 + i * 0.12, repeat: Infinity, ease: 'easeInOut' }} />
          ))}
        </span>
      </motion.div>

      <motion.div aria-hidden initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3, duration: 0.6, ease: EASE }} className={cn(chip, 'bottom-[-4%] left-[48%]')}>
        <span className="grid h-6 w-6 place-items-center rounded-full bg-[#1D4ED8] text-white"><Check size={14} strokeWidth={3} className="li-pop" style={{ ['--li-delay' as string]: '1.6s' }} /></span>
        <span lang="de" className="text-sm font-extrabold">das Brot</span>
        <span className="text-xs text-muted">{c.chipArticle}</span>
      </motion.div>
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
  // Light page background behind the landing even when the app theme is dark (overscroll, iOS bounce).
  useEffect(() => {
    document.documentElement.classList.add('landing-open');
    return () => document.documentElement.classList.remove('landing-open');
  }, []);
  const fmt = (n: number) => new Intl.NumberFormat(NUMBER_LOCALE[lang]).format(n);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => scrollY.on('change', (v) => setScrolled(v > 12)), [scrollY]);

  // The app lives at /app: signed out it shows the sign-in screen, afterwards onboarding or today.
  const startPath = onboarded ? '/app' : '/onboarding';
  const signedIn = auth.status !== 'signedOut';
  const signInPath = auth.status === 'signedOut' ? '/app' : startPath;
  const start = () => navigate(startPath);
  const [titleHead, ...titleRest] = c.heroTitle.split(',');
  const half = Math.ceil(LANDING_PHRASES.length / 2);

  const phrasePill = (p: (typeof LANDING_PHRASES)[number]) => (
    <span key={p.de} className="flex shrink-0 items-center gap-2 rounded-full border border-border/70 bg-surface/70 px-4 py-2 text-sm">
      <span lang="de" className="font-bold">{p.de}</span>
      <span aria-hidden className="h-1 w-1 rounded-full bg-primary" />
      <span lang="tr" className="text-muted">{p.tr}</span>
    </span>
  );

  return (
    <MotionConfig reducedMotion="user">
    <div className="landing-theme min-h-[100dvh] overflow-x-clip bg-bg text-text">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2">
        {c.skip}
      </a>

      <header className={cn('sticky top-0 z-40 transition-colors duration-300', scrolled ? 'border-b border-border/60 bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent')}>
        <motion.span aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-[#1D4ED8] via-[#DCE3F1] to-[#C8102E]" />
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
            <button type="button" className="landing-btn landing-btn-outline landing-btn-sm hidden sm:inline-flex" onClick={() => navigate(signInPath)}>
              {signedIn ? c.openApp : c.signIn}
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="relative -mt-16 overflow-hidden pt-16">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="landing-aurora absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-[#C8102E]/10 blur-3xl" />
            <div className="landing-aurora absolute right-[-10rem] top-[-6rem] h-[32rem] w-[32rem] rounded-full bg-[#1D4ED8]/12 blur-3xl [animation-delay:-5s]" />
            <div className="landing-aurora absolute bottom-[-12rem] left-1/3 h-[26rem] w-[26rem] rounded-full bg-[#60A5FA]/15 blur-3xl [animation-delay:-10s]" />
          </div>
          <div className="relative mx-auto grid min-h-[calc(100dvh-4rem)] max-w-6xl items-center gap-14 px-4 pb-20 pt-8 md:grid-cols-[1.15fr_1fr] md:gap-8 md:pt-4">
            <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.09 } } }}>
              {[
                <p key="k" className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/60 px-3 py-1.5 text-sm font-bold text-primary backdrop-blur">
                  <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" /><span className="relative inline-flex h-2 w-2 rounded-full bg-primary" /></span>
                  {c.heroKicker}
                </p>,
                <h1 key="h" className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
                  <span className="text-[#C8102E]">{titleHead}{titleRest.length ? ',' : ''}</span>
                  {titleRest.length > 0 && <> <span className="block">{titleRest.join(',').trim()}</span></>}
                </h1>,
                <p key="r" className="mt-5 text-xl font-bold md:text-2xl">
                  <span className="text-muted">{c.heroRotatePrefix} </span>
                  <RotatingWord words={c.heroRotate} className="text-primary" />
                </p>,
                <p key="t" className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{c.heroText}</p>,
                <div key="b" className="mt-8 flex flex-wrap items-center gap-3">
                  <button type="button" className="landing-btn landing-btn-red landing-shine" onClick={start}>
                    {c.start} <ArrowRight size={18} className="li-arrow" aria-hidden />
                  </button>
                  <a href="#how" className="landing-btn landing-btn-outline">{c.how}</a>
                </div>,
                <button key="a" type="button" onClick={() => navigate(signInPath)} className="mt-4 text-sm font-semibold text-muted underline-offset-4 hover:underline">
                  {signedIn ? c.openApp : c.haveAccount}
                </button>,
              ].map((el) => (
                <motion.div key={el.key} variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
                  {el}
                </motion.div>
              ))}
            </motion.div>
            <HeroVisual c={c} lang={lang} />
          </div>
        </section>

        {/* Phrases ribbon */}
        <section aria-label={c.marqueeLabel} className="space-y-3 border-y border-border/50 bg-surface/30 py-5">
          <Marquee>{LANDING_PHRASES.slice(0, half).map(phrasePill)}</Marquee>
          <Marquee reverse>{LANDING_PHRASES.slice(half).map(phrasePill)}</Marquee>
        </section>

        {/* In numbers — floors from features/landing/stats.ts, guarded by a test */}
        <section aria-label={c.statsLabel} className="mx-auto max-w-6xl px-4 py-16">
          <dl className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
            {([
              [LANDING_STATS.lessons, '+', c.stats.lessons],
              [LANDING_STATS.words, '+', c.stats.words],
              [LANDING_STATS.exams, '', c.stats.exams],
              [LANDING_STATS.levels, '', c.stats.levels],
            ] as const).map(([value, suffix, label], i) => (
              <Reveal key={label} delay={i * 0.08} className="flex flex-col items-center gap-2 px-2 text-center md:border-l md:border-border/60 md:first:border-l-0">
                <dt className="order-2 max-w-[12rem] text-sm leading-snug text-muted">{label}</dt>
                <dd className="landing-gradient-text order-1 text-5xl font-extrabold tracking-tight md:text-6xl">
                  <CountUp to={value} format={fmt} suffix={suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </section>

        {/* Who for */}
        <section aria-labelledby="for-title" className="mx-auto max-w-6xl px-4 pb-20">
          <Reveal><h2 id="for-title" className={H2}>{c.forTitle}</h2></Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {c.forItems.map((it, i) => {
              const Icon = FOR_ICONS[i] ?? MapPin;
              return (
                <Reveal key={it.title} delay={i * 0.1}>
                  <div className="group relative h-full rounded-3xl bg-gradient-to-br from-border/80 to-border/20 p-px transition-transform duration-300 hover:-translate-y-1">
                    <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] bg-surface p-6">
                      <div aria-hidden className={cn('absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-50', LEVEL_TONES[i])} />
                      <span className={cn('relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg', LEVEL_TONES[i])}>
                        <Icon size={22} className={FOR_ANIM[i]} style={{ ['--li-delay' as string]: `${i * 0.4}s` }} aria-hidden />
                      </span>
                      <h3 className="relative mt-5 text-xl font-extrabold">{it.title}</h3>
                      <p className="relative mt-2 leading-relaxed text-muted">{it.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Features — bento */}
        <section id="features" aria-labelledby="features-title" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-6xl px-4">
            <Reveal><h2 id="features-title" className={H2}>{c.featuresTitle}</h2></Reveal>
            <ul className="mt-10 grid auto-rows-[minmax(13rem,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {(songsEnabled() ? [1, 0, 4, 5, 2, 3] : [1, 0, 4, 5, 2]).map((fi, order) => {
                const f = c.features[fi];
                const Icon = FEATURE_ICONS[fi] ?? BookOpen;
                const photo = LANDING_FEATURE_IMAGES[fi];
                const span = fi === 2 && !songsEnabled() ? 'sm:col-span-2 lg:col-span-4' : fi === 1 ? 'sm:col-span-2 lg:row-span-2' : fi === 0 || fi === 2 || fi === 3 ? 'sm:col-span-2' : '';
                return (
                  <li key={f.title} className={span}>
                    <Reveal delay={order * 0.06} className="h-full">
                      {photo ? (
                        <div className="group relative flex h-full min-h-[16rem] flex-col justify-end overflow-hidden rounded-3xl p-6 text-white">
                          <SceneImage src={photo} className="!absolute inset-0" imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0F1B3D]/90 via-[#0F1B3D]/35 to-transparent" />
                          <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-white/15 backdrop-blur"><Icon size={22} className={FEATURE_ANIM[fi]} style={{ ['--li-delay' as string]: `${order * 0.3}s` }} aria-hidden /></span>
                          <h3 className={cn('relative mt-3 font-extrabold', fi === 1 ? 'text-3xl' : 'text-xl')}>{f.title}</h3>
                          <p className="relative mt-1 max-w-md leading-relaxed text-white/80">{f.text}</p>
                        </div>
                      ) : (
                        <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-surface p-6 transition-colors duration-300 hover:border-primary/50">
                          <div aria-hidden className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-[#1D4ED8]/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />
                          <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-[#1D4ED8]/10 text-[#1D4ED8] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                            <Icon size={22} className={FEATURE_ANIM[fi]} style={{ ['--li-delay' as string]: `${order * 0.3}s` }} aria-hidden />
                          </span>
                          <h3 className="relative mt-4 text-xl font-extrabold">{f.title}</h3>
                          <p className="relative mt-1 leading-relaxed text-muted">{f.text}</p>
                          {fi === 0 && (
                            <div aria-hidden className="relative mt-auto flex gap-2 pt-5">
                              {c.path.map((p, i) => (
                                <span key={p.level} className={cn('grid h-10 flex-1 place-items-center rounded-xl bg-gradient-to-br text-sm font-extrabold text-white transition-transform duration-300 group-hover:-translate-y-1', LEVEL_TONES[i])} style={{ transitionDelay: `${i * 60}ms` }}>
                                  {p.level}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Try it: der/die/das */}
        <section aria-labelledby="demo-title" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className={KICKER}>{c.demoKicker}</p>
            <h2 id="demo-title" lang="de" className={cn(H2, 'mt-3')}>{c.demoTitle}</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{c.demoText}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ArtikelDemo c={c} lang={lang} onStart={start} />
          </Reveal>
        </section>

        {/* App screens — real screenshots (scripts/landing-screens.mjs) */}
        <section aria-labelledby="screens-title" className="py-16">
          <Reveal className="mx-auto max-w-6xl px-4">
            <h2 id="screens-title" className={H2}>{c.screensTitle}</h2>
            <p className="mt-3 max-w-2xl text-lg text-muted">{c.screensText}</p>
          </Reveal>
          <ScreensTour c={c} lang={lang} />
        </section>

        {/* Level path A1 → C1 */}
        <section aria-labelledby="path-title" className="mx-auto max-w-6xl px-4 py-20">
          <Reveal><h2 id="path-title" className={H2}>{c.pathTitle}</h2></Reveal>
          <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-4">
            <motion.span
              aria-hidden
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.4, ease: EASE }}
              className="absolute left-0 right-0 top-8 hidden h-1 origin-left rounded-full bg-gradient-to-r from-[#1D4ED8] via-[#DCE3F1] to-[#C8102E] md:block"
            />
            <motion.span
              aria-hidden
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.4, ease: EASE }}
              className="absolute bottom-8 left-8 top-8 w-1 origin-top rounded-full bg-gradient-to-b from-[#1D4ED8] via-[#DCE3F1] to-[#C8102E] md:hidden"
            />
            {/* Glowing dot travels along the path (desktop: left → right, mobile: top → bottom). */}
            <span aria-hidden className="pointer-events-none absolute left-0 right-0 top-8 hidden h-1 md:block">
              <span className="li-travel-x absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_4px_rgba(29,78,216,0.55)]" />
            </span>
            <span aria-hidden className="pointer-events-none absolute bottom-8 left-8 top-8 w-1 md:hidden">
              <span className="li-travel-y absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_4px_rgba(29,78,216,0.55)]" />
            </span>
            {c.path.map((step, i) => (
              <motion.li
                key={step.level}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.18, ease: EASE }}
                className="relative flex items-center gap-5 md:flex-col md:items-center md:text-center"
              >
                <span className={cn('relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-xl font-extrabold text-white shadow-xl ring-4 ring-bg', LEVEL_TONES[i])}>
                  {step.level}
                </span>
                <p className="leading-relaxed text-muted md:max-w-[15rem]">{step.text}</p>
              </motion.li>
            ))}
          </ol>
        </section>

        {/* How it works */}
        <section id="how" aria-labelledby="how-title" className="mx-auto grid max-w-6xl scroll-mt-20 items-center gap-12 px-4 py-20 md:grid-cols-2">
          <Reveal className="order-last md:order-first">
            <SceneImage src={LANDING_IMAGES.path} className="aspect-[4/3] rounded-[2rem] shadow-2xl shadow-[#1D4ED8]/15 md:aspect-[4/5]" />
          </Reveal>
          <div>
            <Reveal><h2 id="how-title" className={H2}>{c.stepsTitle}</h2></Reveal>
            <ol className="relative mt-10 space-y-10">
              <span aria-hidden className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-[#1D4ED8] via-[#DCE3F1] to-[#C8102E] opacity-40" />
              {c.steps.map((s, i) => (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
                  className="relative flex gap-5"
                >
                  <span aria-hidden className={cn('relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br text-lg font-extrabold text-white shadow-lg ring-4 ring-bg', LEVEL_TONES[i])}>
                    {i + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="text-xl font-extrabold">{s.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{s.text}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* Privacy */}
        <section aria-labelledby="privacy-title" className="mx-auto max-w-6xl px-4 py-16">
          <Reveal className="flex items-center gap-3">
            <ShieldCheck size={36} className="li-shield shrink-0 text-[#1D4ED8]" aria-hidden />
            <h2 id="privacy-title" className="text-2xl font-extrabold md:text-3xl">{c.privacyTitle}</h2>
          </Reveal>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {c.privacy.map((p, i) => {
              const Icon = PRIVACY_ICONS[i] ?? ShieldCheck;
              return (
                <li key={p}>
                  <Reveal delay={i * 0.08} className="flex h-full gap-4 rounded-3xl border border-border/70 bg-surface/60 p-5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#1D4ED8]/10 text-[#1D4ED8]"><Icon size={20} className={PRIVACY_ANIM[i]} style={{ ['--li-delay' as string]: `${i * 0.5}s` }} aria-hidden /></span>
                    <p className="leading-relaxed text-muted">{p}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-16">
          <Reveal><h2 id="faq-title" className={cn(H2, 'text-center')}>{c.faqTitle}</h2></Reveal>
          <div className="mt-10 divide-y divide-border/70 border-y border-border/70">
            {c.faq.map((f) => (
              <details key={f.q} className="group py-2">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                  {f.q}
                  <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border/70 text-muted transition-all duration-300 group-open:rotate-45 group-open:border-primary group-open:bg-primary group-open:text-white">
                    <Plus size={18} className="li-plus" />
                  </span>
                </summary>
                <p className="pb-4 pr-12 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section aria-labelledby="cta-title" className="mx-auto max-w-6xl px-4 pb-20 pt-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem]">
              <SceneImage src={LANDING_IMAGES.journey} className="!absolute inset-0" imgClassName="object-[75%_50%]" />
              <div aria-hidden className="landing-aurora absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#C8102E]/25 blur-3xl" />
              <div className="relative bg-gradient-to-r from-[#0F1B3D]/90 via-[#0F1B3D]/60 to-transparent px-6 py-16 text-white md:px-14 md:py-24">
                <h2 id="cta-title" className="max-w-lg text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">{c.ctaTitle}</h2>
                <p className="mt-3 max-w-md text-lg text-white/85">{c.ctaText}</p>
                <button type="button" className="landing-btn landing-btn-red landing-shine mt-8" onClick={start}>
                  {c.start} <ArrowRight size={18} className="li-arrow" aria-hidden />
                </button>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-border/60">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-[1fr_auto]">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <BrandMark size={28} />
              <BrandWordmark />
            </div>
            <p className="max-w-md text-sm text-muted">{c.independent}</p>
            <p className="text-xs text-muted">© {new Date().getFullYear()} Deutsch da! · deutschda.org</p>
            <PoweredByFures />
          </div>
          <nav aria-label={c.footerLinks}>
            <p className="mb-2 text-sm font-bold">{c.footerLinks}</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-muted">
              <li><Link to="/curriculum" className="hover:text-text">{c.links.curriculum}</Link></li>
              <li><Link to="/dictionary" className="hover:text-text">{c.links.dictionary}</Link></li>
              <li><Link to="/exam" className="hover:text-text">{c.links.exam}</Link></li>
              {songsEnabled() && <li><Link to="/music" className="hover:text-text">{c.links.music}</Link></li>}
              <li>
                <a href={ABOUT_URL[lang]} target="_blank" rel="noopener" className="hover:text-text">
                  {c.links.about}
                </a>
              </li>
              <li><Link to="/impressum" className="hover:text-text">{c.links.impressum}</Link></li>
              <li><Link to="/datenschutz" className="hover:text-text">{c.links.privacy}</Link></li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}
