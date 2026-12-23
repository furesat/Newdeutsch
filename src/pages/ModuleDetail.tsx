import { useGoBack } from '@/lib/navHistory';
import { SkillStatus } from '@/components/ui/SkillStatus';
import { useEvidenceStore } from '@/features/exercise/useEvidence';
import { evidenceFor, summarize, type MasterySummary } from '@/lib/evidence';
import { levelOfModuleId } from '@/lib/vocabulary';
import { EvidenceSourceProvider } from '@/features/exercise/evidenceSource';
import { useState } from 'react';
import { formatPct, useT } from '@/i18n';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Lock, Check, Play, ClipboardCheck, X, RotateCcw, Target, Clock, ArrowRight } from 'lucide-react';
import { useNextModuleId } from '@/features/team/useNextModule';
import { contentLangOf, getModule, moduleProgressPct } from '@/content/course';
import type { Module } from '@/types/content';
import { useCamUI } from '@/lib/camUI';
import { isModuleOpen } from '@/lib/moduleAccess';
import { isTeamModuleId } from '@/content/team/ids';
import { TEAM_HOME } from '@/lib/teamAccess';
import { PORTRAIT_FOCUS, isPortrait, moduleHero } from '@/lib/scenes';
import { SceneImage } from '@/components/ui/SceneImage';
import { ProgressTrail, ScoreGauge } from '@/components/ui/LineArt';
import { useStore } from '@/store/useStore';
import { Button, Card, EmptyState, ProgressBar } from '@/components/ui/primitives';
import { ExercisePlayer } from '@/features/exercise/ExercisePlayer';
import { cn } from '@/lib/utils';
import { Landmark } from '@/components/ui/Landmarks';
import { MistakeSourceProvider } from '@/features/mistakes/mistakeSource';
import { SmartPractice, SmartPracticeCard } from '@/features/practice/SmartPractice';
import { SceneSlot } from '@/features/district/SceneSlot';

export default function ModuleDetail() {
  const { id = '' } = useParams();
  // Modül değişince (sonraki modüle geç) test durumu sıfırlansın.
  return <ModuleDetailInner key={id} id={id} />;
}

/** Personel modülleri müfredata değil /eder'e döner. */
const parentOf = (id: string) => (isTeamModuleId(id) ? TEAM_HOME : '/curriculum');

function ModuleDetailInner({ id }: { id: string }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const goBack = useGoBack();
  const module = getModule(id);
  const progress = useStore((s) => s.progress);
  const evidence = useEvidenceStore();
  const moduleLock = useStore((s) => s.settings.moduleLock);
  const recordQuiz = useStore((s) => s.recordQuiz);
  const { t, lang } = useT();
  const markActive = useStore((s) => s.markActiveToday);
  // Ders bitiş ekranındaki "Modül testine geç" → /module/:id?test=1 testi doğrudan açar.
  const [testMode, setTestMode] = useState(
    () => searchParams.get('test') === '1' && !!module && isModuleOpen(progress, { moduleLock }, module.id),
  );
  const [result, setResult] = useState<number | null>(null);
  // Ana sayfadaki günlük görev → /module/:id?practice=1 pratiği doğrudan açar.
  const [practice, setPractice] = useState(() => searchParams.get('practice') === '1');
  const cam = useCamUI();
  const nextId = useNextModuleId(module?.id);

  if (!module) {
    return (
      <div className="p-4 pt-10">
        <EmptyState title={t('mod.notFound')} action={<Link to="/curriculum" className="btn-primary btn-md">{t('mod.backCurr')}</Link>} />
      </div>
    );
  }

  const unlocked = isModuleOpen(progress, { moduleLock }, module.id);
  const pct = moduleProgressPct(module, progress.completedLessons);
  const allLessonsDone = module.lessons.every((l) => progress.completedLessons[l.id]);
  const bestScore = progress.quizScores[module.test.id];
  // Puan, seçenekler karıştırılmadan önceki teste ait (doğru cevap çoğunlukla ilk şıktı).
  const legacyScore = bestScore !== undefined && progress.assessedQuizScores?.[module.test.id] === undefined;
  const lessonSkill = Object.fromEntries(module.lessons.map((l) => [l.id, summarize(evidenceFor(evidence, [l.id]))]));
  const moduleSkill = summarize(evidenceFor(evidence, [module.id, ...module.lessons.map((l) => l.id)]));

  if (practice)
    return (
      <SmartPractice
        moduleId={module.id}
        onClose={() => {
          setPractice(false);
          if (searchParams.has('practice')) setSearchParams({}, { replace: true });
        }}
      />
    );

  if (testMode) {
    return (
      <div className="min-h-[100dvh] px-4 py-6">
        <header className="mb-4 flex items-center gap-3">
          <button
            onClick={() => {
              setTestMode(false);
              if (searchParams.has('test')) setSearchParams({}, { replace: true });
            }}
            aria-label={t('mod.close')} className="rounded-full p-1.5 hover:bg-surface-2">
            <X size={22} />
          </button>
          <h1 className="text-lg font-bold">{lang === contentLangOf(module.id) ? module.test.title : t('mod.testN', { n: module.order })}</h1>
        </header>
        {result === null ? (
          <MistakeSourceProvider value={{ source: 'quiz', ref: module.id, label: module.test.title }}>
            <EvidenceSourceProvider value={{ source: 'module-test', ref: module.id, level: levelOfModuleId(module.id) }}>
              <ExercisePlayer
                items={module.test.items}
                onComplete={(score) => {
                  markActive();
                  recordQuiz(module.test.id, score);
                  setResult(score);
                }}
              />
            </EvidenceSourceProvider>
          </MistakeSourceProvider>
        ) : (
          <QuizResult
            score={result}
            passed={result >= module.test.passScore}
            passScore={module.test.passScore}
            onRetry={() => {
              setResult(null);
              setTestMode(true);
            }}
            nextModuleId={nextId}
            backTo={parentOf(module.id)}
            onClose={() => {
              setTestMode(false);
              setResult(null);
              if (searchParams.has('test')) setSearchParams({}, { replace: true });
            }}
          />
        )}
      </div>
    );
  }

  if (cam) {
    return (
      <CamModule
        module={module}
        unlocked={unlocked}
        pct={pct}
        allLessonsDone={allLessonsDone}
        bestScore={bestScore}
        legacyScore={legacyScore}
        lessonSkill={lessonSkill}
        moduleSkill={moduleSkill}
        completed={progress.completedLessons}
        onBack={() => goBack(parentOf(module.id))}
        onTest={() => setTestMode(true)}
        onPractice={() => setPractice(true)}
      />
    );
  }

  return (
    <div className="px-4 pb-4 pt-5">
      <button onClick={() => goBack(parentOf(module.id))} className="-my-2 mb-1 flex items-center gap-1 py-2 text-sm font-semibold text-muted">
        <ChevronLeft size={18} /> {isTeamModuleId(module.id) ? 'Eder Team' : t('nav.curriculum')}
      </button>
      <SceneSlot module={module} />

      <div className="mb-4">
        <p className="text-sm font-semibold text-primary">{t('mod.n', { n: module.order })}</p>
        <h1 className="text-2xl font-extrabold">{lang === contentLangOf(module.id) ? module.title : module.titleDe}</h1>
        {module.title !== module.titleDe && <p className="text-muted">{lang === contentLangOf(module.id) ? module.titleDe : module.title}</p>}
        <p className="mt-2 rounded-xl bg-surface-2 p-3 text-sm">⭐ {module.goal}</p>
        {unlocked && <ProgressBar value={pct} className="mt-3" />}
      </div>

      {!unlocked && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-warn/40 bg-warn/10 p-3 text-sm text-warn">
          <Lock size={16} /> {t('mod.locked')}
        </div>
      )}

      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{t('mod.lessonsTitle')}</h2>
      <ul className="space-y-2">
        {module.lessons.map((l) => {
          const done = progress.completedLessons[l.id];
          const inner = (
            <Card className={cn('flex items-center gap-3', !unlocked && 'opacity-70')}>
              <div
                className={cn(
                  'grid h-10 w-10 shrink-0 place-items-center rounded-xl',
                  done ? 'bg-teal text-white' : unlocked ? 'bg-primary-soft text-primary' : 'bg-surface-2 text-muted',
                )}
              >
                {done ? <Check size={20} /> : unlocked ? <Play size={18} fill="currentColor" /> : <Lock size={16} />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">{l.title}</p>
                <p className="truncate text-xs text-muted">{l.canDo}</p>
                {unlocked && <SkillStatus summary={lessonSkill[l.id]} className="mt-0.5" />}
              </div>
              <span className="shrink-0 text-xs text-muted">{l.estMinutes} {t('unit.min')}</span>
            </Card>
          );
          return (
            <li key={l.id}>
              {unlocked ? <Link to={`/lesson/${l.id}`}>{inner}</Link> : <div>{inner}</div>}
            </li>
          );
        })}
      </ul>

      <div className="mt-5">
        <SmartPracticeCard moduleId={module.id} cam={false} disabled={!unlocked} onStart={() => setPractice(true)} />
      </div>

      {unlocked && (
        <Card className="mt-4 space-y-1">
          <h2 className="text-sm font-bold">{t('ev.title')}</h2>
          <SkillStatus summary={moduleSkill} detail />
          <p className="text-xs text-muted">{t('ev.explain')}</p>
        </Card>
      )}

      <h2 className="mb-2 mt-5 text-sm font-bold uppercase tracking-wide text-muted">{t('mod.testTitle')}</h2>
      <Card className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-info/15 text-info">
            <ClipboardCheck size={20} />
          </div>
          <div className="flex-1">
            <p className="font-bold">{lang === contentLangOf(module.id) ? module.test.title : t('mod.testN', { n: module.order })}</p>
            <p className="text-xs text-muted">
              {t('mod.testMeta', { n: module.test.items.length, p: module.test.passScore })}
              {bestScore !== undefined && t('mod.bestInline', { p: bestScore })}
            </p>
            {legacyScore && <p className="mt-0.5 text-xs text-muted">{t('mod.legacyScore')}</p>}
          </div>
        </div>
        <Button
          full
          variant={allLessonsDone ? 'primary' : 'secondary'}
          disabled={!unlocked}
          onClick={() => setTestMode(true)}
        >
          {bestScore !== undefined ? t('mod.retest') : t('mod.startTest')}
        </Button>
        {!allLessonsDone && unlocked && (
          <p className="text-center text-xs text-muted">{t('mod.hint')}</p>
        )}
      </Card>
    </div>
  );
}

function QuizResult({
  score,
  passed,
  passScore,
  onRetry,
  onClose,
  nextModuleId,
  backTo,
}: {
  score: number;
  passed: boolean;
  passScore: number;
  onRetry: () => void;
  onClose: () => void;
  nextModuleId?: string;
  backTo: string;
}) {
  const { t, lang } = useT();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mx-auto max-w-sm space-y-5 py-8 text-center"
    >
      <Landmark kind={passed ? 'gate' : 'peak'} className={cn('mx-auto h-auto w-28', !passed && 'opacity-60')} />
      <div>
        <h2 className="text-2xl font-extrabold">{passed ? t('quiz.pass') : t('quiz.almost')}</h2>
        <p className="sr-only">{t('quiz.score', { p: formatPct(score, lang) })}</p>
      </div>
      <ScoreGauge value={score / 100} pass={passScore / 100} caption={t('quiz.caption', { p: formatPct(passScore, lang) })} />
      <div className={cn('rounded-2xl p-4 text-sm font-semibold', passed ? 'bg-teal/15 text-teal' : 'bg-warn/15 text-warn')}>
        {passed
          ? t('quiz.passMsg')
          : t('quiz.failMsg')}
      </div>
      <div className="grid gap-2">
        {passed && nextModuleId && (
          <Link to={`/module/${nextModuleId}`} className="btn-primary btn-md w-full">
            {t('lesson.nextModule')} <ArrowRight size={18} />
          </Link>
        )}
        {passed && !nextModuleId && (
          <Link to={backTo} className="btn-primary btn-md w-full">{t(backTo === TEAM_HOME ? 'lesson.continue' : 'mod.backCurr')}</Link>
        )}
        <Button full variant={passed ? 'secondary' : 'primary'} onClick={onRetry}>
          <RotateCcw size={18} /> {t('quiz.retry')}
        </Button>
        <Button full variant="secondary" onClick={onClose}>
          {t('quiz.backModule')}
        </Button>
      </div>
    </motion.div>
  );
}

/** Cam modül sayfası: konu görselli başlık, derslerin neon patikası, test kartı. */
function CamModule({
  module,
  unlocked,
  pct,
  allLessonsDone,
  bestScore,
  legacyScore,
  lessonSkill,
  moduleSkill,
  completed,
  onBack,
  onTest,
  onPractice,
}: {
  module: Module;
  unlocked: boolean;
  pct: number;
  allLessonsDone: boolean;
  bestScore: number | undefined;
  legacyScore: boolean;
  lessonSkill: Record<string, MasterySummary>;
  moduleSkill: MasterySummary;
  completed: Record<string, boolean>;
  onBack: () => void;
  onTest: () => void;
  onPractice: () => void;
}) {
  const { t, lang } = useT();
  const thumb = moduleHero(module.id);
  const nextIdx = module.lessons.findIndex((l) => !completed[l.id]);
  const minutes = module.lessons.reduce((n, l) => n + l.estMinutes, 0);
  return (
    <div className="space-y-4 px-4 pb-8 pt-4 lg:mx-auto lg:max-w-2xl">
      <button type="button" onClick={onBack} className="-my-2 flex items-center gap-1 py-2 text-[15px] font-semibold text-muted">
        <ChevronLeft size={20} aria-hidden /> {isTeamModuleId(module.id) ? 'Eder Team' : t('nav.curriculum')}
      </button>
      <SceneSlot module={module} />

      <section className="module-hero relative overflow-hidden rounded-[30px] text-white">
        {thumb && (
          <div className="absolute inset-0" aria-hidden>
            <SceneImage src={thumb} eager className="h-full w-full" imgClassName="module-hero-img" />
            <span className="absolute inset-0 bg-gradient-to-br from-[#0d0c1f]/25 via-[#0d0c1f]/35 to-[#0d0c1f]/55" />
          </div>
        )}
        <div className="relative z-[1] flex gap-4 p-5">
          {thumb && <SceneImage src={thumb} eager className="h-24 w-24 shrink-0 rounded-[22px] ring-1 ring-white/25" imgClassName={isPortrait(thumb) ? PORTRAIT_FOCUS : undefined} />}
          <div className="min-w-0">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/70">{t('mod.n', { n: module.order })}</p>
            <h1 className="text-[26px] font-bold leading-tight">{lang === contentLangOf(module.id) ? module.title : module.titleDe}</h1>
            {module.title !== module.titleDe && <p className="text-[14px] text-white/80">{lang === contentLangOf(module.id) ? module.titleDe : module.title}</p>}
            <p className="mt-1 flex items-center gap-3 text-[12px] text-white/70">
              <span>{t('mod.lessons', { n: module.lessons.length })}</span>
              <span className="flex items-center gap-1"><Clock size={12} aria-hidden /> ~{minutes} {t('unit.min')}</span>
            </p>
          </div>
        </div>
        {unlocked && (
          <div className="relative z-[1] flex items-center gap-3 px-5 pb-4">
            <ProgressTrail value={pct / 100} className="h-12 flex-1 text-white" />
            <span className="text-[13px] font-semibold tabular-nums text-white/80">{formatPct(pct, lang)}</span>
          </div>
        )}
      </section>

      <p className="glass flex items-start gap-2.5 rounded-[22px] p-4 text-[14px]">
        <Target size={18} className="mt-0.5 shrink-0 text-[#F2789A]" aria-hidden />
        <span>{module.goal}</span>
      </p>

      {!unlocked && (
        <div className="flex items-center gap-2 rounded-[18px] border border-warn/40 bg-warn/10 p-3 text-sm text-warn">
          <Lock size={16} aria-hidden /> {t('mod.locked')}
        </div>
      )}

      {unlocked && (
        <section aria-labelledby="skill-title" className="glass space-y-1 rounded-[22px] p-4">
          <h2 id="skill-title" className="text-[15px] font-bold">{t('ev.title')}</h2>
          <SkillStatus summary={moduleSkill} detail />
          <p className="text-[12px] text-muted">{t('ev.explain')}</p>
        </section>
      )}

      <section aria-labelledby="lessons-title">
        <h2 id="lessons-title" className="mb-2 px-1 text-[17px] font-bold">{t('mod.lessonsTitle')}</h2>
        <ol className="lesson-path relative space-y-2.5">
          {module.lessons.map((l, i) => {
            const done = !!completed[l.id];
            const current = unlocked && i === nextIdx;
            const node = (
              <div className={cn('glass flex items-center gap-3 rounded-[22px] p-3', current && 'lesson-current', !unlocked && 'opacity-70')}>
                <span
                  className={cn(
                    'relative z-[1] grid h-11 w-11 shrink-0 place-items-center rounded-full',
                    done || current ? 'dusk-cta text-white' : 'bg-text/10 text-muted',
                    current && 'mic-breath',
                  )}
                >
                  {done ? <Check size={20} strokeWidth={3} aria-hidden /> : unlocked ? <Play size={17} fill="currentColor" className="ml-0.5" aria-hidden /> : <Lock size={16} aria-hidden />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold text-muted">
                    {t('mod.lessonN', { n: i + 1 })}
                    {current && t('mod.next')}
                    {done && ` · ${t('mod.done')}`}
                  </span>
                  <span className="block truncate text-[16px] font-semibold leading-tight">{l.title}</span>
                  <span className="mt-0.5 flex items-center gap-1 truncate text-[12px] text-muted">
                    <Target size={12} className="shrink-0" aria-hidden /> <span className="truncate">{l.canDo}</span>
                  </span>
                  {unlocked && <SkillStatus summary={lessonSkill[l.id]} className="mt-0.5" />}
                </span>
                <span className="shrink-0 text-[12px] tabular-nums text-muted">{l.estMinutes} {t('unit.min')}</span>
              </div>
            );
            return (
              <li key={l.id} className={cn('lesson-step', done && 'lesson-step-done')}>
                {unlocked ? <Link to={`/lesson/${l.id}`}>{node}</Link> : node}
              </li>
            );
          })}
        </ol>
      </section>

      <SmartPracticeCard moduleId={module.id} cam disabled={!unlocked} onStart={onPractice} />

      <section className="glass space-y-3 rounded-[26px] p-4" aria-labelledby="test-title">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-text/10">
            <ClipboardCheck size={20} aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="test-title" className="truncate text-[16px] font-bold">{lang === contentLangOf(module.id) ? module.test.title : t('mod.testN', { n: module.order })}</h2>
            <p className="text-[12px] text-muted">
              {t('mod.testMeta', { n: module.test.items.length, p: module.test.passScore })}
            </p>
          </div>
          {bestScore !== undefined && (
            <span className="text-right">
              <span className="dusk-text block text-[22px] font-extrabold leading-none tabular-nums">{formatPct(bestScore, lang)}</span>
              <span className="text-[11px] text-muted">{t('mod.best')}</span>
            </span>
          )}
        </div>
        {legacyScore && <p className="text-[12px] text-muted">{t('mod.legacyScore')}</p>}
        <button
          type="button"
          disabled={!unlocked}
          onClick={onTest}
          className={cn('h-[50px] w-full rounded-full text-[16px] font-bold disabled:opacity-50', allLessonsDone ? 'dusk-cta text-white' : 'glass')}
        >
          {bestScore !== undefined ? t('mod.retest') : t('mod.startTest')}
        </button>
        {!allLessonsDone && unlocked && <p className="text-center text-[12px] text-muted">{t('mod.hint')}</p>}
      </section>
    </div>
  );
}
