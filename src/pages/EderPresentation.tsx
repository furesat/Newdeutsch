// Eder ekip kursunun herkese açık tanıtımı (/eder, /eder?info=1). Giriş kuralları değişmez: presentationRoute.ts.
// Kurs içeriği burada yüklenmez; ders adları src/content/team/outline.json içinde (test korur).
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Eye, EyeOff, Volume2, X } from 'lucide-react';
import { BrandMark, BrandWordmark } from '@/components/ui/BrandMark';
import { PoweredBySingra } from '@/components/ui/PoweredBy';
import outline from '@/content/team/outline.json';
import { LasEdersLogo } from '@/features/team/LasEdersLogo';
import { usePresentationLang } from '@/features/team/presentationLang';
import { PRESENTATION, TRY, type PresentationCopy } from '@/features/team/presentationCopy';
import { LessonVideo } from '@/features/lesson/LessonVideo';
import { hasLangChoice, LANG_NAMES, setLang, type AppLang } from '@/i18n';
import { lessonVideo } from '@/lib/lessonVideo';
import { DEPARTMENTS, type Department } from '@/lib/teamAccess';
import { speak, ttsSupported } from '@/lib/tts';
import { cn } from '@/lib/utils';

const ROOT = '/images/landing/eder/';
const LEARN = '/eder?learn=1';
const LANGS: AppLang[] = ['de', 'en', 'es', 'tr'];
const AT_VOICE = 'de-AT-IngridNeural';
const H2 = 'text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-[2.75rem]';
const WRAP = 'mx-auto max-w-6xl px-5';
const LEAD = 'mt-4 max-w-2xl text-lg leading-relaxed text-muted';
const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]';

/** Uygulama ekranı: geniş ekranda bilgisayar görünümü, telefonda telefon görünümü (küçük ekranda yazılar okunsun). */
function AppScreen({ lang, name, alt, className }: { lang: AppLang; name: 'home' | 'bilder' | 'uebung' | 'ort'; alt: string; className?: string }) {
  const [w, h] = name === 'home' ? [1440, 900] : [1440, 995];
  return (
    <picture className={cn('mx-auto block w-full max-w-[17rem] md:max-w-none', className)}>
      <source media="(min-width: 768px)" srcSet={`${ROOT}${lang}-${name}-pc.webp`} width={w} height={h} />
      <img src={`${ROOT}${lang}-${name}.webp`} alt={alt} width={560} height={1212} loading="lazy" decoding="async" className="block h-auto w-full rounded-[2rem] border-[6px] border-[#0F1B3D] shadow-2xl shadow-[#0F1B3D]/20 md:rounded-2xl md:border md:border-border" />
    </picture>
  );
}

function TryIt({ c, lang }: { c: PresentationCopy; lang: AppLang }) {
  const [dept, setDept] = useState<Department>('service');
  const [picked, setPicked] = useState<number | null>(null);
  const q = TRY[dept];
  const module = outline[lang][q.module];
  const lessons = q.lessons ? q.lessons.map((i) => module.lessons[i]) : module.lessons;
  const right = picked === q.right;
  return (
    <>
      <div role="group" aria-label={c.deptLabel} className="mt-8 flex flex-wrap gap-2">
        {DEPARTMENTS.map((d) => (
          <button
            key={d}
            type="button"
            aria-pressed={d === dept}
            onClick={() => { setDept(d); setPicked(null); }}
            className={cn('min-h-12 rounded-full border px-5 font-semibold transition-colors', FOCUS, d === dept ? 'border-[#0F1B3D] bg-[#0F1B3D] text-white' : 'border-border bg-white text-text hover:border-[#1D4ED8]')}
          >
            {c.depts[d]}
          </button>
        ))}
      </div>
      <div className="mt-6 grid overflow-hidden rounded-[2rem] border border-border bg-white lg:grid-cols-2">
        <div className="flex flex-col">
          <img src={`${ROOT}${dept === 'reception' ? 'reception-800' : dept}.webp`} alt={c.photo[dept]} width={900} height={600} loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" />
          <div className="p-6 md:p-8">
            <h3 className="text-lg font-extrabold">{c.deptLessons}</h3>
            <ul className="mt-3 space-y-2">
              {lessons.map((l) => <li key={l} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-[#1D4ED8]" aria-hidden /><span>{l}</span></li>)}
            </ul>
          </div>
        </div>
        <div className="border-t border-border bg-[#F0F4FB] p-6 md:p-8 lg:border-l lg:border-t-0">
          <p className="font-semibold text-muted">{c.heard[q.who]}</p>
          <div className="mt-3 flex items-start gap-3 rounded-3xl rounded-tl-md bg-white p-4 shadow-sm">
            {ttsSupported() && (
              <button type="button" onClick={() => speak(q.heard)} aria-label={`${c.listen}: ${q.heard}`} className={cn('grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#1D4ED8] text-white hover:bg-[#1A43B8]', FOCUS)}>
                <Volume2 size={22} aria-hidden />
              </button>
            )}
            <p lang="de" className="self-center text-xl font-bold leading-snug">{q.heard}</p>
          </div>
          <p className="mt-7 font-semibold text-muted">{c.ask}</p>
          <div className="mt-3 grid gap-2.5">
            {q.answers.map((a, i) => {
              const mine = picked === i;
              const good = mine && i === q.right;
              return (
                <button
                  key={a}
                  type="button"
                  lang="de"
                  aria-pressed={mine}
                  onClick={() => setPicked(i)}
                  className={cn('flex min-h-14 items-center justify-between gap-3 rounded-2xl border-2 bg-white px-4 py-3 text-left font-semibold transition-colors', FOCUS, good ? 'border-[#15803D] bg-[#F0FDF4]' : mine ? 'border-[#C8102E] bg-[#FEF2F4]' : 'border-transparent hover:border-[#1D4ED8]')}
                >
                  {a}
                  {mine && (good ? <Check size={22} className="shrink-0 text-[#15803D]" aria-hidden /> : <X size={22} className="shrink-0 text-[#C8102E]" aria-hidden />)}
                </button>
              );
            })}
          </div>
          <div role="status" className="mt-5 min-h-[6.5rem]">
            {picked !== null && <p className={cn('text-lg font-extrabold', right ? 'text-[#15803D]' : 'text-[#C8102E]')}>{right ? c.right : c.wrong}</p>}
            {right && lang !== 'de' && <p className="mt-1 leading-relaxed text-muted">{c.means} {q.means[lang][0]} → {q.means[lang][1]}</p>}
          </div>
        </div>
      </div>
    </>
  );
}

export default function EderPresentation() {
  const lang = usePresentationLang();
  const c = PRESENTATION[lang];
  const video = lessonVideo(`${lang === 'tr' ? '' : `${lang}-`}eder-m05-l1`);

  useEffect(() => {
    // Videonun ve düğmelerin sözlüğü de sayfanın dilinde olsun (personel girişindeki kural).
    if (!hasLangChoice()) setLang(lang);
  }, [lang]);
  useEffect(() => {
    document.documentElement.classList.add('landing-open');
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const before = canonical?.href;
    if (canonical) canonical.href = 'https://www.deutschda.org/eder';
    return () => {
      document.documentElement.classList.remove('landing-open');
      if (canonical && before) canonical.href = before;
    };
  }, []);

  const nav = [['try', c.nav.try], ['lesson', c.nav.lesson], ['plan', c.nav.plan], ['teachers', c.nav.teachers]] as const;
  return (
    <div lang={lang} className="landing-theme min-h-screen bg-bg text-text">
      <header className="sticky top-0 z-30 border-b border-border bg-white">
        <div className={cn(WRAP, 'flex min-h-[4.25rem] items-center gap-3')}>
          <LasEdersLogo size={52} className="border border-border" />
          <nav aria-label={c.navLabel} className="ml-4 hidden gap-1 lg:flex">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} className={cn('inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold hover:text-[#1D4ED8]', FOCUS)}>{label}</a>)}
          </nav>
          <div className="relative ml-auto">
            <select
              aria-label={c.langLabel}
              value={lang}
              onChange={(e) => setLang(e.target.value as AppLang)}
              className={cn('min-h-11 appearance-none rounded-full border border-border bg-white pl-4 pr-9 text-sm font-semibold text-text', FOCUS)}
            >
              {LANGS.map((l) => <option key={l} value={l} lang={l}>{LANG_NAMES[l]}</option>)}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" aria-hidden />
          </div>
          <Link to={LEARN} className="landing-btn landing-btn-red landing-btn-sm !hidden !min-h-11 sm:!inline-flex">{c.open}</Link>
        </div>
      </header>

      <main>
        <section className={cn(WRAP, 'grid items-center gap-10 pb-12 pt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:pt-16')}>
          <div>
            <h1 className="text-balance text-[2.6rem] font-extrabold leading-[1.05] tracking-tight md:text-6xl">{c.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted md:text-xl">{c.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#try" className="landing-btn landing-btn-red">{c.tryIt}</a>
              <Link to={LEARN} className="landing-btn landing-btn-outline">{c.open} <ArrowRight size={18} aria-hidden /></Link>
            </div>
          </div>
                      <img src={`${ROOT}reception.webp`} srcSet={`${ROOT}reception-800.webp 800w, ${ROOT}reception.webp 1536w`} sizes="(min-width: 1024px) 58vw, 100vw" alt={c.heroAlt} width={1536} height={1024} className="aspect-[4/3] w-full rounded-[2rem] object-cover object-[35%_50%] sm:aspect-[3/2]" />
        </section>
        <div className={cn(WRAP, 'pb-12')}><AppScreen lang={lang} name="home" alt={c.homeAlt} /></div>
        <div className={WRAP}><dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border py-8 md:grid-cols-4">
          {c.facts.map(([n, label]) => <div key={label} className="flex flex-col-reverse justify-end"><dt className="text-muted">{label}</dt><dd className="text-4xl font-extrabold tabular-nums tracking-tight text-[#1D4ED8]">{n}</dd></div>)}
        </dl></div>

        <section id="try" className={cn(WRAP, 'scroll-mt-20 py-16 md:py-24')}>
          <h2 className={H2}>{c.tryTitle}</h2>
          <p className={LEAD}>{c.tryText}</p>
          <TryIt c={c} lang={lang} />
        </section>

        <section id="lesson" className="scroll-mt-16 bg-white py-16 md:py-24">
          <div className={WRAP}>
            <h2 className={H2}>{c.lessonTitle}</h2>
            <p className={LEAD}>{c.lessonText}</p>
            <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div className="min-w-0">
                {video && <LessonVideo key={lang} video={video} heading="h3" />}
                <p className="text-muted">{c.videoText}</p>
              </div>
              <ol className="space-y-6">
                {c.steps.map(([title, text], i) => (
                  <li key={title} className="flex gap-4">
                    <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#1D4ED8] font-extrabold text-white">{i + 1}</span>
                    <div><h3 className="text-lg font-extrabold">{title}</h3><p className="mt-1 leading-relaxed text-muted">{text}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className={cn(WRAP, 'grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2')}>
          <div>
            <h2 className={H2}>{c.moreTitle}</h2>
            <dl className="mt-8 divide-y divide-border border-y border-border">
              {c.more.map(([title, text]) => <div key={title} className="py-5"><dt className="text-lg font-extrabold">{title}</dt><dd className="mt-1 leading-relaxed text-muted">{text}</dd></div>)}
            </dl>
          </div>
          <div className="grid gap-8 md:gap-6">
            <AppScreen lang={lang} name="bilder" alt={c.bilderAlt} />
            <AppScreen lang={lang} name="uebung" alt={c.uebungAlt} className="hidden md:block" />
          </div>
        </section>

        <section className="bg-[#0F1B3D] text-white">
          <div className={cn(WRAP, 'grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2')}>
            <div>
              <h2 className={H2}>{c.placeTitle}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{c.placeText}</p>
              <h3 className="mt-10 text-2xl font-extrabold">{c.dialectTitle}</h3>
              <p className="mt-2 text-white/85">{c.dialectText}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {c.dialect.map(([at, means]) => (
                  <li key={at}>
                    <button type="button" onClick={() => speak(at, { voice: AT_VOICE })} className="flex min-h-16 w-full items-center gap-3 rounded-2xl border border-white/25 px-4 py-3 text-left hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                      <Volume2 size={20} className="shrink-0" aria-hidden />
                      <span><span lang="de-AT" className="block text-lg font-extrabold">{at}</span><span className="block text-white/85">{means}</span></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <AppScreen lang={lang} name="ort" alt={c.placeAlt} />
          </div>
        </section>

        <section id="plan" className={cn(WRAP, 'scroll-mt-20 py-16 md:py-24')}>
          <h2 className={H2}>{c.planTitle}</h2>
          <p className={LEAD}>{c.planText}</p>
          <ol className="mt-8 border-t border-border lg:columns-2 lg:gap-12">
            {outline[lang].map((m) => (
              <li key={m.title} className="break-inside-avoid border-b border-border">
                <details className="group">
                  <summary className={cn('flex min-h-16 cursor-pointer list-none items-center gap-3 rounded-lg py-3 [&::-webkit-details-marker]:hidden', FOCUS)}>
                    <span className="min-w-0 flex-1 text-lg font-bold leading-snug">{m.title}</span>
                    <span className="shrink-0 text-sm text-muted">{c.lessonsN.replace('{n}', String(m.lessons.length))}</span>
                    <ChevronDown size={20} className="shrink-0 text-[#1D4ED8] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden />
                  </summary>
                  <div className="pb-5 pr-8">
                    <p className="leading-relaxed text-muted">{m.goal}</p>
                    <ul className="mt-3 list-disc space-y-1 pl-5">{m.lessons.map((l) => <li key={l}>{l}</li>)}</ul>
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </section>

        <section id="teachers" className="scroll-mt-16 bg-white py-16 md:py-24">
          <div className={cn(WRAP, 'grid gap-10 lg:grid-cols-2 lg:gap-16')}>
            <div>
              <h2 className={H2}>{c.teachTitle}</h2>
              <p className={LEAD}>{c.teachText}</p>
              <Link to="/eder/lehrer" className="landing-btn landing-btn-outline mt-7">{c.teachOpen} <ArrowRight size={18} aria-hidden /></Link>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              {([[Eye, c.seenTitle, c.seen], [EyeOff, c.unseenTitle, c.unseen]] as const).map(([Icon, title, list]) => (
                <div key={title} className="border-t-4 border-[#1D4ED8] pt-5">
                  <h3 className="flex items-center gap-2 text-xl font-extrabold"><Icon size={22} className="text-[#1D4ED8]" aria-hidden /> {title}</h3>
                  <ul className="mt-4 space-y-3">{list.map((x) => <li key={x} className="leading-snug">{x}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={cn(WRAP, 'grid gap-14 py-16 md:py-24 lg:grid-cols-2 lg:gap-16')}>
          <div>
            <h2 className={H2}>{c.joinTitle}</h2>
            <ol className="mt-8 space-y-7">
              {c.join.map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#1D4ED8] font-extrabold text-white">{i + 1}</span>
                  <div><h3 className="text-lg font-extrabold">{title}</h3><p className="mt-1 leading-relaxed text-muted">{text}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className={H2}>{c.faqTitle}</h2>
            <div className="mt-6 divide-y divide-border border-y border-border">
              {c.faq.map(([q, a]) => (
                <details key={q} className="group">
                  <summary className={cn('flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 rounded-lg py-3 text-lg font-bold [&::-webkit-details-marker]:hidden', FOCUS)}>
                    {q}<ChevronDown size={20} className="shrink-0 text-[#1D4ED8] transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden />
                  </summary>
                  <p className="pb-5 pr-8 leading-relaxed text-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={cn(WRAP, 'pb-16 md:pb-24')}>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-[#1D4ED8] p-8 text-white md:flex-row md:items-center md:p-12">
            <div><h2 className="text-balance text-3xl font-extrabold tracking-tight md:text-4xl">{c.endTitle}</h2><p className="mt-2 text-lg text-white/90">{c.endText}</p></div>
            <Link to={LEARN} className="landing-btn shrink-0 bg-white text-[#0F1B3D] focus-visible:!outline-white">{c.open} <ArrowRight size={18} aria-hidden /></Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className={cn(WRAP, 'flex flex-col gap-6 py-9 md:flex-row md:items-start md:justify-between')}>
          <div className="space-y-3">
            <div className="flex items-center gap-2"><BrandMark size={28} /><BrandWordmark /></div>
            <p className="max-w-xl text-sm leading-relaxed text-muted">{c.note}</p>
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap gap-x-5 text-sm font-semibold">
              {([['/welcome', c.product], ['/impressum', c.imprint], ['/datenschutz', c.privacy]] as const).map(([to, label]) => <Link key={to} to={to} className={cn('inline-flex min-h-11 items-center hover:underline', FOCUS)}>{label}</Link>)}
            </div>
            <PoweredBySingra />
          </div>
        </div>
      </footer>
    </div>
  );
}
