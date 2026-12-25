// Cam "Bugün" ekranı: Alp akşamı sahneleri + Fitness halkaları. Klasik web Dashboard'u değişmez.
import { useHiddenEntry } from '@/lib/turkishOnly';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Flame,
  GraduationCap,
  Layers,
  Play,
  Mic,
  Music,
  Search,
  Settings as SettingsIcon,
} from 'lucide-react';
import { ActivityRings, RING_COLORS } from '@/components/ui/ActivityRings';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { PronunciationPractice } from '@/components/ui/PronunciationPractice';
import { SceneImage } from '@/components/ui/SceneImage';
import { BrandMark, BrandWordmark } from '@/components/ui/BrandMark';
import { DachSkyline } from '@/components/ui/Landmarks';
import { getAttemptsSince } from '@/lib/db';
import { dayProgress, ringValues, todayCounts, weekSpeakMinutes, SPEAK_GOAL_MIN, LESSON_GOAL } from '@/lib/dailyActivity';
import { ProgressTrail } from '@/components/ui/LineArt';
import { WeekSpeakCard } from '@/features/native/WeekSpeakCard';
import { WordImageCard } from '@/features/native/WordImageCard';
import { PORTRAITS, scene } from '@/lib/scenes';
import { useIsDark } from '@/lib/useIsDark';
import { cn } from '@/lib/utils';
import { formatPct, useT, type MessageKey } from '@/i18n';
import { useStore } from '@/store/useStore';
import { CompactTitleBar } from '@/features/native/CompactTitleBar';
import { useDueMistakeCount } from '@/features/mistakes/useMistakes';
import { useSmartPracticeTask } from '@/features/practice/SmartPractice';
import { JourneyPrompt } from '@/features/journey/JourneyPrompt';
import { NextActivityCard } from '@/features/home/NextActivityCard';
import { SessionPlanCard } from '@/features/home/SessionPlanCard';

export interface NativeHomeProps {
  dueCount: number; // -1 = yükleniyor
  next?: { title: string; sub: string; to: string };
  line: { de: string; tr: string; label: string };
}

function greeting(h: number): string {
  if (h < 11) return 'Guten Morgen';
  if (h < 18) return 'Guten Tag';
  return 'Guten Abend';
}

function startOfDay(daysAgo = 0): number {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - daysAgo);
  return d.getTime();
}

const QUICK: { to: string; label: MessageKey; icon: typeof BookOpen; tint: string }[] = [
  { to: '/curriculum', label: 'home.q.lessons', icon: BookOpen, tint: '#F2789A' },
  { to: '/review', label: 'home.q.review', icon: Layers, tint: '#B384F0' },
  { to: '/sprechen', label: 'nav.speak', icon: Mic, tint: '#7C9CF2' },
  { to: '/music', label: 'home.q.music', icon: Music, tint: '#F4A97A' },
  { to: '/dictionary', label: 'home.q.dictionary', icon: Search, tint: '#6CC4B8' },
  { to: '/exam', label: 'home.q.exam', icon: GraduationCap, tint: '#E59BC8' },
];

/** CTA'daki küçük ses dalgası (dekoratif). */
function Wave() {
  return (
    <span className="wave flex h-5 items-center gap-[3px]" aria-hidden>
      {[0.5, 0.9, 0.6, 1, 0.7, 0.4].map((h, i) => (
        <span key={i} className="w-[3px] rounded-full bg-white/80" style={{ height: `${h * 100}%`, animationDelay: `${i * 110}ms` }} />
      ))}
    </span>
  );
}

export function NativeHome({ dueCount, next, line }: NativeHomeProps) {
  const progress = useStore((s) => s.progress);
  const level = useStore((s) => s.settings.level);
  const profiles = useStore((s) => s.settings.profiles);
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { t, locale, lang } = useT();
  const dark = useIsDark();
  // Gece (21:00–05:00) koyu temada Samanyolu.
  const hour = new Date().getHours();
  const night = dark && (hour >= 21 || hour < 5);
  const weekAttempts = useLiveQuery(() => getAttemptsSince(startOfDay(6)), [activeProfileId], []);
  const dueMistakes = useDueMistakeCount();
  const practiceTask = useSmartPracticeTask();
  const week = weekSpeakMinutes(weekAttempts);

  const profile = profiles.find((p) => p.id === activeProfileId) ?? profiles[0];
  // Adını yazmamış kullanıcıya "Profil" diye seslenme.
  const firstName = profile && profile.name !== 'Profil' ? profile.name.trim().split(/\s+/)[0] : '';
  const hidden = useHiddenEntry();
  const now = new Date();
  const hello = greeting(now.getHours());
  const { reviews, lessons } = todayCounts(progress.today, now);
  const loading = dueCount === -1;
  const due = Math.max(0, dueCount);
  const speakMin = week[week.length - 1].min;
  const rings = ringValues({ reviews, due, lessons, speakMin });
  const date = now.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' });

  const cta =
    due > 0
      ? { to: '/review', label: t('home.cta.review', { n: due }) }
      : speakMin < SPEAK_GOAL_MIN
        ? { to: '/sprechen', label: t('home.cta.speak') }
        : next
          ? { to: next.to, label: t('home.cta.lesson') }
          : { to: '/curriculum', label: t('home.cta.browse') };

  const rows = [
    {
      to: '/review',
      label: t('home.review'),
      icon: Layers,
      color: RING_COLORS.review,
      value: loading ? '…' : due + reviews === 0 ? t('home.noCards') : t('home.cards', { a: reviews, b: reviews + due }),
    },
    { to: next?.to ?? '/curriculum', label: t('home.lesson'), icon: BookOpen, color: RING_COLORS.lesson, value: `${Math.min(lessons, LESSON_GOAL)} / ${LESSON_GOAL}` },
    { to: '/sprechen', label: t('nav.speak'), icon: Mic, color: RING_COLORS.speak, value: t('home.minutes', { a: Math.floor(speakMin), b: SPEAK_GOAL_MIN }) },
  ];

  const tasks = [
    { label: t('home.task.speak', { n: SPEAK_GOAL_MIN }), done: speakMin >= SPEAK_GOAL_MIN, to: '/sprechen' },
    { label: t('home.task.lesson', { n: LESSON_GOAL }), done: lessons >= LESSON_GOAL, to: next?.to ?? '/curriculum' },
    { label: t('home.task.review'), done: !loading && due === 0, to: '/review' },
    // Hata Defteri: yalnızca bugün tekrar bekleyen hata varsa görünür.
    ...(dueMistakes > 0 ? [{ label: t('mist.task', { n: dueMistakes }), done: false, to: '/mistakes' }] : []),
    // A1 akıllı pratik: en zayıf çalışılmış modül; bugün 10 kelime cevaplanınca tamam.
    ...(practiceTask ? [practiceTask] : []),
  ];
  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div className="home-v2 space-y-4 px-4 pb-6 pt-4 lg:mx-auto lg:max-w-2xl">
      <CompactTitleBar title={hello} targetRef={titleRef} />

      <div className="flex items-center gap-3">
        <BrandMark size={40} />
        <div className="min-w-0 flex-1">
          <p className="text-[17px] leading-tight"><BrandWordmark /> <span className="font-bold">{level}</span></p>
          <p className="truncate text-[13px] text-muted">{t('home.tagline')}</p>
        </div>
        <Link to="/settings" aria-label={t('home.settings')} className="glass grid h-10 w-10 place-items-center rounded-full">
          <SettingsIcon size={19} aria-hidden />
        </Link>
      </div>

      <SceneImage
        src={night ? PORTRAITS.milchstrasse : scene('home', dark)}
        eager
        className="hero-scene rounded-[30px]"
        imgClassName={night ? 'object-[50%_45%]' : undefined}
      >
        <div className="relative flex min-h-[300px] flex-col justify-end gap-1 p-5 text-white">
          <p className="text-[14px] capitalize text-white/80">{date}</p>
          <h1 ref={titleRef} className="text-[32px] font-bold leading-[1.1] tracking-tight">
            {hello}{firstName && ','}
            {firstName && (
              <>
                <br />
                <span className="dusk-text">{firstName}</span>
              </>
            )}
          </h1>
          <div className="mt-2 flex items-end justify-between gap-3">
            <p className="max-w-[60%] text-[14px] leading-snug text-white/85">{t('home.quote')}</p>
            <span className="hero-chip flex items-center gap-2 rounded-2xl px-3 py-2" aria-label={t('home.streakAria', { n: progress.streakDays })}>
              <Flame size={18} className="flame text-[#F4A97A]" fill="currentColor" aria-hidden />
              <span className="leading-tight">
                <span className="block text-[17px] font-bold">{progress.streakDays}</span>
                <span className="block text-[11px] text-white/80">{t('home.streak')}</span>
              </span>
            </span>
          </div>
        </div>
      </SceneImage>

      <NextActivityCard className="glass" />
      <SessionPlanCard className="glass" />

      <section className="glass relative overflow-hidden rounded-[30px] p-5" aria-labelledby="goal-title">
        <SceneImage src={scene('goal', dark)} className="goal-scene pointer-events-none absolute inset-y-0 right-0 w-[46%]" />
        <div className="relative">
          <h2 id="goal-title" className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">
            {t('home.goal')}
          </h2>
          <div className="mt-3 flex items-center gap-4">
            <ActivityRings
              values={rings}
              size={112}
              label={t('home.ringsAria', { a: Math.round(rings.review * 100), b: Math.round(rings.lesson * 100), c: Math.round(rings.speak * 100) })}
            />
            <ul className="min-w-0 flex-1 space-y-1">
              {rows.map((r) => (
                <li key={r.label} className="flex items-center gap-1.5">
                  <Link to={r.to} className="flex min-w-0 flex-1 items-center gap-2.5 rounded-2xl py-1 pr-1">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl" style={{ background: `${r.color}33`, color: r.color }}>
                      <r.icon size={16} aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1 leading-tight">
                      <span className="block text-[12px] text-muted">{r.label}</span>
                      <span className="block truncate text-[15px] font-semibold">{r.value}</span>
                    </span>
                    <ChevronRight size={16} className="text-muted" aria-hidden />
                  </Link>
                  {r.to === '/review' && (
                    <Link to="/spiele/wortschatz" aria-label={`${t('home.play')}: Wortschatz`} className="flex shrink-0 items-center gap-1 rounded-full bg-[#F5B83D] px-2.5 py-1 text-[12px] font-bold text-[#0B1026] shadow-[0_0_14px_rgba(245,184,61,0.45)]">
                      <Play size={11} fill="currentColor" aria-hidden /> {t('home.play')}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <ProgressTrail value={dayProgress(rings)} className="h-14 flex-1 text-text" />
            <span className="text-[13px] font-semibold tabular-nums text-muted">{formatPct(dayProgress(rings) * 100, lang)}</span>
          </div>
          <Link to={cta.to} className="dusk-cta mt-3 flex h-[54px] items-center gap-3 rounded-full pl-5 pr-2 text-[17px] font-bold text-white">
            <span className="flex-1">{cta.label}</span>
            <Wave />
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/25">
              <ArrowRight size={19} aria-hidden />
            </span>
          </Link>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <Link to={next?.to ?? '/curriculum'} className="photo-tile block rounded-[26px]">
          <SceneImage src={scene('lesson', dark)} className="h-[150px] rounded-[26px]">
            <span className="relative flex h-full flex-col justify-end p-4 text-white">
              <span className="text-[12px] text-white/80">{next ? t('home.continue') : t('home.curriculum')}</span>
              <span className="line-clamp-2 text-[16px] font-semibold leading-tight">{next?.title ?? t('home.allDone')}</span>
            </span>
          </SceneImage>
        </Link>
        <Link to="/sprechen" className="photo-tile block rounded-[26px]">
          <SceneImage src={scene('speak', dark)} className="h-[150px] rounded-[26px]">
            <span className="relative flex h-full flex-col justify-end p-4 text-white">
              <span className="text-[12px] text-white/80">{t('nav.speak')}</span>
              <span className="text-[16px] font-semibold leading-tight">{t('home.sessions')}</span>
            </span>
          </SceneImage>
        </Link>
      </div>

      <section className="glass flex flex-wrap items-center gap-3.5 rounded-[26px] p-3" aria-label={line.label}>
        <SceneImage src={scene('line', dark)} className="h-[84px] w-[84px] shrink-0 rounded-[20px]" />
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-semibold text-muted">{line.label}</p>
          <p lang="de" className="text-[17px] font-semibold leading-snug">{line.de}</p>
          <p className="text-[13px] text-muted">{line.tr}</p>
        </div>
        <SpeakButton text={line.de} size={20} className="dusk-cta h-11 w-11 text-white hover:bg-transparent" />
        <PronunciationPractice
          text={line.de}
          className="contents"
          buttonClassName="h-11 w-11"
          feedbackClassName="basis-full"
          size={20}
        />
      </section>

      <WordImageCard />

      <section aria-labelledby="quick-title">
        <div className="mb-2 flex items-center justify-between px-1">
          <h2 id="quick-title" className="text-[17px] font-bold">{t('home.quick')}</h2>
          <Link to="/curriculum" className="-my-2 flex items-center gap-0.5 py-2 text-[14px] font-semibold text-muted">
            {t('home.allModules')} <ChevronRight size={15} aria-hidden />
          </Link>
        </div>
        <ul className="grid auto-cols-fr grid-flow-col gap-2">
          {QUICK.filter((q) => !hidden(q.to)).map((q) => (
            <li key={q.to}>
              <Link to={q.to} className="flex flex-col items-center gap-1.5">
                <span className="glass grid h-12 w-12 place-items-center rounded-2xl" style={{ color: q.tint }}>
                  <q.icon size={20} aria-hidden />
                </span>
                <span className="w-full truncate text-center text-[12px] font-semibold text-muted">{t(q.label)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <JourneyPrompt />

      <section className="glass rounded-[26px] p-4" aria-labelledby="tasks-title">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h2 id="tasks-title" className="text-[17px] font-bold">{t('home.tasks')}</h2>
          <span className="text-[13px] text-muted">{t('home.tasksOf', { n: doneCount, t: tasks.length })}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-text/10">
          <div className="dusk-cta h-full rounded-full transition-[width] duration-700" style={{ width: `${(doneCount / tasks.length) * 100}%` }} />
        </div>
        <ul className="mt-3 space-y-1">
          {tasks.map((task) => (
            <li key={task.label}>
              <Link to={task.to} className="flex items-center gap-3 rounded-2xl py-1.5">
                <span
                  className={cn(
                    'grid h-6 w-6 shrink-0 place-items-center rounded-full border',
                    task.done ? 'dusk-cta border-transparent text-white' : 'border-text/25',
                  )}
                  aria-hidden
                >
                  {task.done && <Check size={14} strokeWidth={3} />}
                </span>
                <span className={cn('flex-1 text-[15px]', task.done && 'text-muted line-through')}>{task.label}</span>
                <span className="sr-only">{task.done ? t('home.task.done') : t('home.task.todo')}</span>
                <ChevronRight size={16} className="text-muted" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <WeekSpeakCard
        days={week}
        action={(total) => (
          <Link to="/sprechen" className="text-[13px] text-muted">
            {total} {t('week.totalSuffix')}
          </Link>
        )}
      />

      <Link to="/curriculum" className="photo-tile block rounded-[26px]">
        <SceneImage src={scene('journey', dark)} className="h-[150px] rounded-[26px]">
          <span className="relative flex h-full flex-col justify-end p-5 text-white">
            <span className="text-[19px] font-bold leading-tight">{t('home.journey')}</span>
            <span className="text-[13px] text-white/80">{t('home.journeySub')}</span>
          </span>
        </SceneImage>
      </Link>

      <footer className="flex flex-col items-center gap-1 pt-2" aria-label="Berlin, Wien, Zermatt">
        <DachSkyline interactive className="h-10 w-auto opacity-60" />
        <p lang="de" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Berlin · Wien · Zermatt</p>
      </footer>
    </div>
  );
}
