import { useMemo } from 'react';
import { formatPct, getLang, translate, type MessageKey } from '@/i18n';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { Flame, Zap, RefreshCw, GraduationCap, BookOpen, ArrowRight, Play, Music, Heart, Mic } from 'lucide-react';
import { COURSE, courseForLevel, getDictionary } from '@/content/course';
import { isModuleOpen } from '@/lib/moduleAccess';
import { useC1 } from '@/content/c1';
import { songsEnabled } from '@/lib/contentRights';
import { isRomantic, greetingOfTheDay, phraseOfTheDay } from '@/content/romantic';
import { useStore } from '@/store/useStore';
import { Card, ProgressRing, Chip } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { PronunciationPractice } from '@/components/ui/PronunciationPractice';
import { levelInfo } from '@/lib/gamification';
import { countDue } from '@/lib/db';
import { articleColor, cn } from '@/lib/utils';
import { useCamUI } from '@/lib/camUI';
import { NativeHome } from '@/features/native/NativeHome';
import { MistakesBanner } from '@/features/mistakes/useMistakes';
import { SmartPracticeBanner } from '@/features/practice/SmartPractice';
import { JourneyPrompt } from '@/features/journey/JourneyPrompt';
import { NextActivityCard } from '@/features/home/NextActivityCard';
import { SessionPlanCard } from '@/features/home/SessionPlanCard';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

export default function Dashboard() {
  const progress = useStore((s) => s.progress);
  const level = useStore((s) => s.settings.level);
  const activeProfileId = useStore((s) => s.settings.activeProfileId);
  const profile = useStore((s) => s.settings.profiles.find((p) => p.id === s.settings.activeProfileId));
  const dueCount = useLiveQuery(() => countDue(), [activeProfileId], -1);
  const cam = useCamUI();

  const romantic = isRomantic(profile);
  const isC1 = level === 'C1';

  // A1 ilerleme
  const moduleLock = useStore((s) => s.settings.moduleLock);
  const courseLang = useStore((s) => s.settings.courseLang);
  const course = courseForLevel(level, courseLang) ?? COURSE;
  const allLessons = useMemo(() => course.modules.flatMap((m) => m.lessons.map((l) => ({ m, l }))), [course]);
  const a1Done = allLessons.filter(({ l }) => progress.completedLessons[l.id]).length;
  const a1Pct = Math.round((a1Done / allLessons.length) * 100);
  const a1Next = useMemo(() => {
    for (const m of course.modules) {
      if (!isModuleOpen(progress, { moduleLock }, m.id)) continue;
      const lesson = m.lessons.find((l) => !progress.completedLessons[l.id]);
      if (lesson) return { title: lesson.title, sub: `${m.title} · ${lesson.estMinutes} dk`, to: `/lesson/${lesson.id}` };
    }
    return undefined;
  }, [progress, course, moduleLock]);

  // C1 ilerleme (yalnızca C1 modunda yüklenir)
  const { modules: c1Modules } = useC1(isC1);
  const c1All = useMemo(() => c1Modules.flatMap((m) => m.lessons.map((l) => ({ m, l }))), [c1Modules]);
  const c1Done = c1All.filter(({ l }) => progress.completedLessons[l.id]).length;
  const c1Pct = c1All.length ? Math.round((c1Done / c1All.length) * 100) : 0;
  const c1Next = useMemo(() => {
    for (const m of c1Modules) {
      const lesson = m.lessons.find((l) => !progress.completedLessons[l.id]);
      if (lesson) return { title: lesson.title, sub: translate(getLang(), 'dash.modLesson', { m: m.num, l: lesson.code }), to: `/c1/lesson/${lesson.id}` };
    }
    return undefined;
  }, [c1Modules, progress]);

  const pct = isC1 ? c1Pct : a1Pct;
  const doneCount = isC1 ? c1Done : a1Done;
  const totalCount = isC1 ? c1All.length : allLessons.length;
  const next = isC1 ? c1Next : a1Next;

  const word = useMemo(() => {
    const dict = getDictionary();
    const day = Math.floor(Date.now() / 86_400_000);
    return dict[day % dict.length];
  }, []);
  const phrase = useMemo(() => phraseOfTheDay(), []);

  const lvl = levelInfo(progress.xp);

  // Cam tasarımı + Fitness halkaları: iOS uygulaması ve mobil web (masaüstü görünümü aşağıda).
  if (cam) {
    const line = romantic
      ? { de: phrase.de, tr: phrase.tr, label: translate(getLang(), 'home.lineOfDay') }
      : { de: word.de, tr: word.tr, label: translate(getLang(), 'home.wordOfDay') };
    return <NativeHome dueCount={dueCount} next={next} line={line} />;
  }

  return (
    <div className="space-y-5 px-4 pb-4 pt-7">
      <header className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted">{romantic ? greetingOfTheDay() : tt('dash.welcome')}</p>
          <h1 className="flex items-center gap-1.5 text-2xl font-extrabold tracking-tight">
            {romantic ? tt('dash.together') : tt('dash.letsGo')}
            {romantic && <Heart size={20} className="text-rose-400" fill="currentColor" />}
          </h1>
        </div>
        <div className="flex gap-2">
          <Chip className="bg-warn/15 text-warn">
            <Flame size={14} /> {progress.streakDays}
          </Chip>
          <Chip className="bg-primary-soft text-primary">
            <Zap size={14} /> {progress.xp}
          </Chip>
        </div>
      </header>

      {/* 💌 Romantik dokunuş — yalnızca Gülben profili için */}
      {romantic && (
        <Card className="flex flex-wrap items-center gap-3 border-rose-400/30 bg-gradient-to-br from-rose-500/15 to-surface">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rose-500 text-white">
            <Heart size={20} fill="currentColor" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-rose-400">{tt('dash.romantic')}</p>
            <p className="truncate font-bold">{phrase.de}</p>
            <p className="truncate text-xs text-muted">{phrase.tr}</p>
          </div>
          <SpeakButton text={phrase.de} size={20} />
          <PronunciationPractice
            text={phrase.de}
            className="contents"
            buttonClassName="h-10 w-10"
            feedbackClassName="basis-full"
            size={18}
          />
        </Card>
      )}

      {/* Journey ring (aktif seviye) */}
      <Card className="flex items-center gap-5 bg-gradient-to-br from-primary/10 to-surface">
        <ProgressRing value={pct} size={104}>
          <span className="text-2xl font-extrabold">{formatPct(pct, getLang())}</span>
          <span className="text-[10px] font-semibold text-muted">{isC1 ? tt('dash.pathC1') : level === 'A2' ? tt('dash.pathA2') : level === 'B1' ? tt('dash.pathB1') : tt('dash.pathA1')}</span>
        </ProgressRing>
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">{tt('dash.level', { n: lvl.level, l: level })}</p>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-teal transition-all" style={{ width: `${lvl.pct}%` }} />
          </div>
          <p className="mt-1.5 text-sm text-muted">
            {tt('dash.lessonsDone', { a: doneCount, b: totalCount || '…' })}
          </p>
        </div>
      </Card>

      {/* Continue (aktif seviye) */}
      {next ? (
        <Link to={next.to}>
          <Card className="flex items-center gap-4 transition-transform hover:-translate-y-0.5">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary text-white">
              <Play size={22} fill="currentColor" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-primary">{tt('dash.continue')}</p>
              <p className="truncate font-bold">{next.title}</p>
              <p className="truncate text-xs text-muted">{next.sub}</p>
            </div>
            <ArrowRight size={20} className="text-muted" />
          </Card>
        </Link>
      ) : (
        <Card className="text-center">
          <p className="text-lg font-bold">{isC1 ? tt('dash.allC1') : tt('dash.all')}</p>
          <p className="mt-1 text-sm text-muted">{tt('dash.repeatAny')}</p>
        </Card>
      )}

      <NextActivityCard />
      <SessionPlanCard />
      <JourneyPrompt />
      <MistakesBanner />
      <SmartPracticeBanner />

      <Link to="/sprechen" className="block">
        <Card className="flex items-center gap-3 bg-gradient-to-br from-teal/10 to-surface transition-transform hover:-translate-y-0.5">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal text-white">
            <Mic size={20} />
          </div>
          <div className="flex-1">
            <p className="font-bold">Speaking Lab</p>
            <p className="text-xs text-muted">{tt('dash.labDesc')}</p>
          </div>
          <ArrowRight size={18} className="text-muted" />
        </Card>
      </Link>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3">
        <div className="relative">
          <Link to="/review">
            <Card className="h-full transition-transform hover:-translate-y-0.5">
              <RefreshCw size={22} className="text-teal" />
              <p className="mt-2 font-bold">{tt('dash.review')}</p>
              <p className="text-xs text-muted">
                {dueCount === -1 ? '…' : dueCount > 0 ? tt('dash.dueN', { n: dueCount }) : tt('dash.dueNone')}
              </p>
            </Card>
          </Link>
          <Link to="/spiele/wortschatz" aria-label={`${tt('home.play')}: Wortschatz`} className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-[#F5B83D] px-2.5 py-1 text-xs font-bold text-[#0B1026]">
            <Play size={11} fill="currentColor" aria-hidden /> {tt('home.play')}
          </Link>
        </div>
        {isC1 ? (
          <Link to="/c1">
            <Card className="h-full transition-transform hover:-translate-y-0.5">
              <GraduationCap size={22} className="text-info" />
              <p className="mt-2 font-bold">{tt('more.c1')}</p>
              <p className="text-xs text-muted">{tt('dash.c1Meta')}</p>
            </Card>
          </Link>
        ) : (
          <Link to="/exam">
            <Card className="h-full transition-transform hover:-translate-y-0.5">
              <GraduationCap size={22} className="text-info" />
              <p className="mt-2 font-bold">{tt('dash.exam')}</p>
              <p className="text-xs text-muted">{tt('dash.examMeta')}</p>
            </Card>
          </Link>
        )}
      </div>

      {/* Günün Kelimesi (A1) */}
      {!isC1 && (
        <section>
          <h2 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-muted">
            <BookOpen size={15} /> {tt('home.wordOfDay')}
          </h2>
          <Card className="flex flex-wrap items-center gap-3">
            <SpeakButton text={word.example?.de ?? word.de} size={22} />
            <div className="flex-1">
              <div className="flex items-baseline gap-2">
                {word.article && <span className={cn('font-bold', articleColor(word.article))}>{word.article}</span>}
                <span className="text-lg font-bold">{word.de.replace(/^(der|die|das)\s/, '')}</span>
                {word.pron && <span className="text-xs text-muted">[{word.pron}]</span>}
              </div>
              <p className="text-sm text-muted">{word.tr}</p>
            </div>
            <Link to="/dictionary" className="text-xs font-semibold text-primary">{tt('dash.toDict')}</Link>
            <PronunciationPractice
              text={word.example?.de ?? word.de}
              className="contents"
              buttonClassName="h-10 w-10"
              feedbackClassName="basis-full"
              size={18}
            />
          </Card>
        </section>
      )}

      {songsEnabled() && (
        <Link to="/music" className="block">
          <Card className="flex items-center gap-3 bg-gradient-to-br from-primary/10 to-surface">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-white">
              <Music size={20} />
            </div>
            <div className="flex-1">
              <p className="font-bold">🎵 {tt('music.title')}</p>
              <p className="text-xs text-muted">{tt('music.subtitle')}</p>
            </div>
            <ArrowRight size={18} className="text-muted" />
          </Card>
        </Link>
      )}

      {/* Diğer seviyeye geçiş kısayolu */}
      <Link to={isC1 ? '/curriculum' : '/c1'} className="block">
        <Card className="flex items-center gap-3 bg-gradient-to-br from-info/10 to-surface">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-info text-white">
            <GraduationCap size={20} />
          </div>
          <div className="flex-1">
            <p className="font-bold">{isC1 ? tt('dash.toA1') : tt('dash.toC1')}</p>
            <p className="text-xs text-muted">
              {isC1 ? tt('dash.toA1Desc') : tt('dash.toC1Desc')}
            </p>
          </div>
          <ArrowRight size={18} className="text-muted" />
        </Card>
      </Link>

      <Link to="/grammar" className="block">
        <Card className="flex items-center justify-between">
          <span className="font-semibold">{tt('dash.grammarRef')}</span>
          <ArrowRight size={18} className="text-muted" />
        </Card>
      </Link>
    </div>
  );
}
