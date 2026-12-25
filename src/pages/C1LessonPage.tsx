import { SceneImage } from '@/components/ui/SceneImage';
import { c1LessonImage } from '@/lib/scenes';
import { useMemo, useState } from 'react';
import { parseC1Activities } from '@/content/c1activities';
import { C1Activities } from '@/features/c1/Activities';
import { C1_COPY } from '@/features/c1/copy';
import { BackLink } from '@/components/ui/BackLink';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react';
import { useC1, findC1Lesson, type C1Lesson, type C1Module } from '@/content/c1';
import { parseLessonSections, parseCards, type C1Section } from '@/content/c1sections';
import { RevealSection } from '@/components/ui/C1Reveal';
import { useStore } from '@/store/useStore';
import { Button, Card, ProgressBar, Skeleton, EmptyState } from '@/components/ui/primitives';
import { C1Markdown } from '@/components/ui/C1Markdown';
import { LessonNotes } from '@/components/ui/LessonNotes';
import { Landmark } from '@/components/ui/Landmarks';
import { getLang, translate, type MessageKey } from '@/i18n';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

export default function C1LessonPage() {
  const { lessonId = '' } = useParams();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const { modules, loading } = useC1();
  const found = useMemo(() => findC1Lesson(modules, lessonId), [modules, lessonId]);

  if (loading) {
    return (
      <div className="space-y-2 p-4 pt-6">
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (!found) {
    return (
      <div className="p-4 pt-10">
        <EmptyState icon="🔍" title={tt('lesson.notFound')} desc={tt('c1.lessonNotFoundDesc')} action={<Link to="/c1" className="btn-primary btn-md">{tt('c1.back')}</Link>} />
      </div>
    );
  }

  return <C1LessonInner module={found.module} lesson={found.lesson} key={`${profileId}:${found.lesson.id}`} />;
}

function C1LessonInner({ module, lesson }: { module: C1Module; lesson: C1Lesson }) {
  const completeLesson = useStore((s) => s.completeLesson);
  const markActive = useStore((s) => s.markActiveToday);
  const done = useStore((s) => s.progress.completedLessons[lesson.id]);

  const sections = useMemo(() => parseLessonSections(lesson.bodyMd), [lesson.bodyMd]);
  const source = `C1 · M${module.num} · ${lesson.code}`;
  const setStepSaved = useStore((s) => s.setLessonStep);
  const savedStep = useStore((s) => s.progress.lessonResume?.[lesson.id]?.step ?? 0);
  const activityProgress = useStore((s) => s.progress.c1Activities);
  const parsedSections = useMemo(() => sections.map((s) => parseC1Activities(s.md)), [sections]);
  const [step, setStep] = useState(Math.min(savedStep, Math.max(0, sections.length - 1)));
  const total = sections.length || 1;
  const idxInModule = module.lessons.findIndex((l) => l.id === lesson.id);
  const next = module.lessons[idxInModule + 1];

  const atEnd = step >= total - 1;
  const section = sections[step];

  const parsed = parsedSections[step];
  const sectionReady = !parsed?.invalid && (!parsed || parsed.activities.every((a) => activityProgress?.[a.id]?.completed));
  const allReady = parsedSections.every((s) => !s.invalid && s.activities.every((a) => activityProgress?.[a.id]?.completed));

  function advance() {
    if (!sectionReady || (atEnd && !allReady)) return;
    if (!atEnd) {
      setStep(step + 1);
      setStepSaved(lesson.id, step + 1);
      window.scrollTo({ top: 0 });
      return;
    }
    markActive();
    completeLesson(lesson.id, 0);
    setStep(total); // bitiş ekranı
  }

  if (step >= total && sections.length) {
    return <DoneScreen module={module} lesson={lesson} next={next} onRestart={() => setStep(0)} />;
  }

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <header className="sticky top-[env(safe-area-inset-top,0px)] z-20 flex items-center gap-3 border-b border-border bg-bg/95 px-3 py-3 backdrop-blur">
        <BackLink to={`/c1/module/${module.id}`} aria-label={tt('song.backAria')} className="rounded-full p-1.5 text-muted hover:bg-surface-2">
          <ArrowLeft size={22} />
        </BackLink>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] font-semibold uppercase tracking-wide text-muted">{tt('c1.lessonHead', { m: module.num, l: lesson.code })}</p>
          <h1 className="truncate text-sm font-bold leading-tight">{lesson.title}</h1>
        </div>
        <span className="shrink-0 text-xs font-semibold text-muted">{Math.min(step + 1, total)}/{total}</span>
      </header>

      <div className="px-4 pt-3">
        <ProgressBar value={((step) / total) * 100} />
      </div>

      <div className="flex-1 px-4 py-4">
        {step === 0 && <SceneImage src={c1LessonImage(lesson.code)} eager className="mb-4 aspect-[2/1] max-h-72 w-full rounded-3xl" />}
        <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }}>
          {section ? <SectionView section={section} source={source} /> : <C1Markdown text={lesson.bodyMd} source={source} />}
        </motion.div>
        {atEnd && <LessonNotes lessonId={lesson.id} />}
      </div>

      {(!sectionReady || (atEnd && !allReady)) && <p role="status" className="px-4 text-sm text-muted">{C1_COPY[getLang()].gate}</p>}
      <div className="sticky bottom-0 z-20 grid grid-cols-[auto_1fr] gap-2 border-t border-border bg-bg/95 px-4 py-3 backdrop-blur safe-bottom">
        <Button variant="secondary" disabled={step === 0} onClick={() => { setStep(Math.max(0, step - 1)); setStepSaved(lesson.id, Math.max(0, step - 1)); window.scrollTo({ top: 0 }); }}>
          <ArrowLeft size={16} /> {tt('c1.prev')}
        </Button>
        <Button disabled={!sectionReady || (atEnd && !allReady)} onClick={advance}>
          {atEnd ? (done ? tt('c1.redo') : tt('c1.finish')) : tt('lesson.continue')} {atEnd ? <Check size={16} /> : <ArrowRight size={16} />}
        </Button>
      </div>
    </div>
  );
}

const ACCENT: Record<string, string> = {
  goal: 'from-primary/15',
  vocab: 'from-teal/15',
  grammar: 'from-info/15',
  pitfalls: 'from-warn/20',
  dialog: 'from-primary/10',
  reading: 'from-info/10',
  exercises: 'from-teal/15',
  speaking: 'from-primary/10',
  cards: 'from-teal/15',
  austria: 'from-warn/15',
  task: 'from-primary/15',
  other: 'from-surface-2',
};

function SectionView({ section, source }: { section: C1Section; source: string }) {
  const parsed = useMemo(() => parseC1Activities(section.md), [section.md]);
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <span className="text-2xl" aria-hidden>{section.emoji}</span>
        <h2 className="text-lg font-extrabold">{section.title}</h2>
      </div>

      {parsed.invalid ? <p role="alert">{C1_COPY[getLang()].invalid}</p> : parsed.activities.length ? <div className="space-y-4">
        {parsed.prose && (section.kind === 'reading' || section.kind === 'exercises'
          ? <RevealSection md={parsed.prose} source={source} />
          : <Card><C1Markdown text={parsed.prose} source={source} /></Card>)}
        <C1Activities activities={parsed.activities} />
      </div> : section.kind === 'goal' ? (
        <Card className={`bg-gradient-to-br ${ACCENT.goal} to-surface`}>
          <C1Markdown text={section.md} source={source} />
        </Card>
      ) : section.kind === 'cards' ? (
        <CardsSection md={section.md} />
      ) : section.kind === 'reading' || section.kind === 'exercises' ? (
        <RevealSection md={section.md} source={source} />
      ) : (
        <Card className={`bg-gradient-to-br ${ACCENT[section.kind] ?? 'from-surface-2'} to-surface`}>
          <C1Markdown text={section.md} source={source} />
        </Card>
      )}
    </div>
  );
}

function CardsSection({ md }: { md: string }) {
  const cards = useMemo(() => parseCards(md), [md]);
  if (!cards.length) {
    return <Card><C1Markdown text={md} /></Card>;
  }
  return (
    <div className="space-y-2">
      <p className="text-sm text-muted">{tt('c1.tapCard')}</p>
      {cards.map((c, i) => <FlipCard key={i} front={c.front} back={c.back} />)}
    </div>
  );
}

function FlipCard({ front, back }: { front: string; back: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-3 text-left transition-colors hover:bg-surface-2"
    >
      <span className="font-semibold">{flipped ? back : front}</span>
      <span className={`shrink-0 text-xs font-bold ${flipped ? 'text-teal' : 'text-muted'}`}>
        {flipped ? tt('c1.german') : 'TR → ?'}
      </span>
    </button>
  );
}

function DoneScreen({ module, lesson, next, onRestart }: { module: C1Module; lesson: C1Lesson; next?: C1Lesson; onRestart: () => void }) {
  return (
    <div className="grid min-h-[100dvh] place-items-center p-6">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 240, damping: 20 }} className="w-full max-w-sm space-y-5 text-center">
        <Landmark kind="gate" className="mx-auto h-auto w-40" />
        <div>
          <h2 className="text-2xl font-extrabold">{tt('lesson.done')}</h2>
          <p className="mt-1 text-muted">{lesson.title}</p>
          <p className="mt-1 text-sm font-semibold text-teal">+20 XP</p>
        </div>
        <div className="grid gap-2">
          {next ? (
            <Link to={`/c1/lesson/${next.id}`} className="btn-primary btn-lg w-full">{tt('c1.nextLesson')} <ArrowRight size={18} /></Link>
          ) : (
            <Link to={`/c1/test/${module.id}`} className="btn-primary btn-lg w-full">{tt('c1.modTest')} <ArrowRight size={18} /></Link>
          )}
          <Link to={`/c1/module/${module.id}`} className="btn-secondary btn-lg w-full">{tt('c1.backMod')}</Link>
          <button onClick={onRestart} className="flex items-center justify-center gap-1 py-1 text-sm font-semibold text-muted">
            <RotateCcw size={14} /> {tt('c1.restart')}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

