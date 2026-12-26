import { useGoBack } from '@/lib/navHistory';
import { SkillStatus } from '@/components/ui/SkillStatus';
import { legacyBlockKeys } from '@/lib/lessonKeys';
import { useEvidenceStore } from '@/features/exercise/useEvidence';
import { evidenceFor, summarize } from '@/lib/evidence';
import { levelOfModuleId } from '@/lib/vocabulary';
import { EvidenceSourceProvider } from '@/features/exercise/evidenceSource';
import { useEffect, useMemo, useState } from 'react';
import { useT, type MessageKey } from '@/i18n';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { X, ArrowLeft, ArrowRight, Star, PencilLine, BookA, GraduationCap, MessagesSquare, BookOpen, Globe2, Layers, Mic, ListChecks, type LucideIcon, Clapperboard } from 'lucide-react';
import { useNextModuleId } from '@/features/team/useNextModule';
import { useTeamCopy } from '@/features/team/copy';
import { isTeamModuleId } from '@/content/team/ids';
import { TEAM_HOME } from '@/lib/teamAccess';
import { contentLangOf, getLesson } from '@/content/course';
import type { Block } from '@/types/content';
import {
  VocabBlockView,
  GrammarBlockView,
  DialogueBlockView,
  ReadingBlockView,
  CultureNoteView,
  FlashcardBlockView,
  SpeakingBlockView,
  TaskBlockView,
} from '@/features/lesson/blocks';
import { ExercisePlayer } from '@/features/exercise/ExercisePlayer';
import { LessonVideo } from '@/features/lesson/LessonVideo';
import { Warmup } from '@/features/lesson/Warmup';
import { LessonNotes } from '@/components/ui/LessonNotes';
import { Button, ProgressBar, EmptyState, Card } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { cardsFromLesson, vocabCountOfLesson } from '@/lib/cards';
import { getLessonVocabularyItems } from '@/lib/lessonVocabulary';
import { savedWordFromVocabularyItem, vocabularyKey, type VocabularyItem } from '@/lib/vocabulary';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { PronunciationPractice } from '@/components/ui/PronunciationPractice';
import { upsertCards } from '@/lib/db';
import { Landmark } from '@/components/ui/Landmarks';
import { CountUp, ProgressTrail } from '@/components/ui/LineArt';
import { SceneImage } from '@/components/ui/SceneImage';
import { PORTRAITS, PORTRAIT_FOCUS, isPortrait, lessonImage } from '@/lib/scenes';
import { clock, videoInLang } from '@/lib/lessonVideo';
import { useCamUI } from '@/lib/camUI';
import { SceneSlot } from '@/features/district/SceneSlot';
import { cn } from '@/lib/utils';
import { MistakeSourceProvider } from '@/features/mistakes/mistakeSource';

const BLOCK_KIND: Record<Block['type'], { label: MessageKey; icon: LucideIcon }> = {
  vocab: { label: 'block.vocab', icon: BookA },
  grammar: { label: 'block.grammar', icon: GraduationCap },
  dialogue: { label: 'block.dialogue', icon: MessagesSquare },
  reading: { label: 'block.reading', icon: BookOpen },
  culture: { label: 'block.culture', icon: Globe2 },
  flashcards: { label: 'block.flashcards', icon: Layers },
  speaking: { label: 'block.speaking', icon: Mic },
  task: { label: 'block.task', icon: ListChecks },
  exercise: { label: 'block.exercise', icon: PencilLine },
};

/** Kendi sabit başlığı olan bloklarda tür etiketi tekrar edilmez. */
const OWN_HEADING = new Set<Block['type']>(['dialogue', 'flashcards', 'speaking', 'task', 'culture']);

function BlockView({ block, moduleId, source, blockKey, legacyKeys, onContinue }: { block: Exclude<Block, { type: 'exercise' }>; moduleId: string; source: string; blockKey: string; legacyKeys: string[]; onContinue: () => void }) {
  const { t } = useT();
  return (
    <div className="space-y-5">
      {block.type === 'vocab' && <VocabBlockView block={block} moduleId={moduleId} />}
      {block.type === 'grammar' && <GrammarBlockView block={block} source={source} lang={contentLangOf(moduleId)} />}
      {block.type === 'dialogue' && <DialogueBlockView block={block} source={source} lang={contentLangOf(moduleId)} moduleId={moduleId} />}
      {block.type === 'reading' && <ReadingBlockView block={block} source={source} lang={contentLangOf(moduleId)} />}
      {block.type === 'culture' && <CultureNoteView block={block} />}
      {block.type === 'flashcards' && <FlashcardBlockView block={block} />}
      {block.type === 'speaking' && <SpeakingBlockView block={block} speakKey={blockKey} />}
      {block.type === 'task' && <TaskBlockView block={block} taskKey={blockKey} legacyKeys={legacyKeys} />}
      <Button full size="lg" onClick={onContinue}>
        {t('lesson.continue')} <ArrowRight size={18} />
      </Button>
    </div>
  );
}

export default function LessonPage() {
  const { id = '' } = useParams();
  const goBack = useGoBack();
  const found = useMemo(() => getLesson(id), [id]);
  const [step, setStep] = useState(0);
  const [finishedLessonId, setFinishedLessonId] = useState<string | null>(null);
  const [confirmExit, setConfirmExit] = useState(false);
  const [watching, setWatching] = useState(false);
  const { t } = useT();

  const courseLang = useStore((s) => s.settings.courseLang);
  const hydrated = useStore((s) => s.hydrated);
  const resume = useStore((s) => s.progress.lessonResume?.[id]);
  const completeLesson = useStore((s) => s.completeLesson);
  const setLessonStep = useStore((s) => s.setLessonStep);
  const setLessonExerciseResume = useStore((s) => s.setLessonExerciseResume);
  const cam = useCamUI();
  const markActive = useStore((s) => s.markActiveToday);
  const lessonVocabulary = useMemo(() => (found ? getLessonVocabularyItems(found.module, found.lesson) : []), [found]);
  const module = found?.module;
  const lesson = found?.lesson;
  const blocks = lesson?.blocks ?? [];
  const total = blocks.length;
  const lessonIndex = module && lesson ? module.lessons.findIndex((item) => item.id === lesson.id) : -1;
  const nextLesson = module && lessonIndex >= 0 ? module.lessons[lessonIndex + 1] : undefined;

  const testPassed = useStore((s) => (module ? (s.progress.quizScores[module.test.id] ?? -1) >= module.test.passScore : false));
  const nextModuleId = useNextModuleId(module?.id);
  const finished = finishedLessonId === id;

  useEffect(() => {
    setConfirmExit(false);
    setWatching(false);
  }, [id]);

  useEffect(() => {
    if (!hydrated || finished || !lesson) return;
    const saved = resume?.step ?? 0;
    setStep(Math.min(Math.max(0, saved), Math.max(0, total - 1)));
  }, [hydrated, id, resume?.step, total, finished, lesson]);

  if (!found || !module || !lesson) {
    return (
      <div className="p-4 pt-10">
        <EmptyState title={t('lesson.notFound')} desc={t('lesson.notFoundDesc')} action={<Link to="/curriculum" className="btn-primary btn-md">{t('mod.backCurr')}</Link>} />
      </div>
    );
  }

  const activeLesson = lesson;
  const activeModule = module;

  function goToStep(nextStep: number) {
    const safe = Math.min(Math.max(0, nextStep), Math.max(0, total - 1));
    setStep(safe);
    setLessonStep(activeLesson.id, safe);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function finish() {
    markActive();
    completeLesson(activeLesson.id, vocabCountOfLesson(activeLesson));
    void upsertCards(cardsFromLesson(activeLesson, activeModule.id));
    setFinishedLessonId(activeLesson.id);
  }

  function next() {
    if (step + 1 >= total) finish();
    else goToStep(step + 1);
  }

  // Serbest gezinme dersi tamamlanmış saymaz; yalnızca konumu kaydeder.
  function browsePrev() {
    goToStep(step - 1);
  }

  function browseNext() {
    goToStep(step + 1);
  }

  if (finished) {
    return (
      <LessonSummary
        moduleId={activeModule.id}
        lessonId={activeLesson.id}
        lessonTitle={activeLesson.title}
        words={vocabCountOfLesson(activeLesson)}
        minutes={activeLesson.estMinutes}
        nextLesson={nextLesson ? { id: nextLesson.id, title: nextLesson.title } : undefined}
        testPassed={testPassed}
        nextModuleId={nextModuleId}
      />
    );
  }

  const current = blocks[step];
  const video = videoInLang(activeLesson.id, courseLang);
  const progress = ((step) / total) * 100;

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <header className="sticky top-[env(safe-area-inset-top,0px)] z-20 flex items-center gap-3 border-b border-border bg-bg/95 px-3 py-3 backdrop-blur">
        <button
          type="button"
          aria-label={t('lesson.exit')}
          onClick={() => setConfirmExit(true)}
          className="rounded-full p-1.5 text-muted hover:bg-surface-2"
        >
          <X size={22} />
        </button>
        {cam ? (
          <div className="flex flex-1 gap-1" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label={t('lesson.progress')}>
            {blocks.map((_, i) => (
              <span key={i} className={cn('lesson-seg h-1.5 flex-1 rounded-full', i < step ? 'lesson-seg-done' : i === step ? 'lesson-seg-now' : 'bg-text/15')} />
            ))}
          </div>
        ) : (
          <ProgressBar value={progress} />
        )}
        <span className="shrink-0 text-xs font-semibold text-muted">{step + 1}/{total}</span>
        <h1 className="sr-only">{lesson.title}</h1>
      </header>

      <div className="grid flex-1 gap-4 px-4 py-5 pb-24 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          {video && (step === 0 || watching) && <LessonVideo key={`video-${activeLesson.id}`} video={video} />}
          {video && step > 0 && !watching && (
            <Button variant="secondary" size="md" className="mb-4" onClick={() => setWatching(true)}>
              <Clapperboard size={16} aria-hidden /> {t('lesson.video')} <span className="tabular-nums text-muted">{clock(video.seconds)}</span>
            </Button>
          )}
          {step === 0 && !video && <SceneImage src={lessonImage(activeLesson.id)} eager className="mb-4 aspect-[2/1] max-h-72 w-full rounded-3xl" imgClassName={isPortrait(lessonImage(activeLesson.id)) ? PORTRAIT_FOCUS : undefined} />}
          {step === 0 && <SceneSlot module={activeModule} />}
          {step === 0 && <Warmup key={`warmup-${activeLesson.id}`} moduleId={activeModule.id} lessonId={activeLesson.id} />}
          <motion.div
            key={step}
            initial={cam ? { opacity: 0, x: 28 } : { opacity: 0, y: 10 }}
            animate={cam ? { opacity: 1, x: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: cam ? 0.4 : 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {cam && !OWN_HEADING.has(current.type) && (
              <p className="mb-3 flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">
                {(() => {
                  const k = BLOCK_KIND[current.type];
                  return (
                    <>
                      <k.icon size={14} aria-hidden /> {t(k.label)}
                    </>
                  );
                })()}
              </p>
            )}
            {current.type === 'exercise' ? (
              <div className="space-y-4">
                {current.title && <h2 className="flex items-center gap-2 text-lg font-bold"><PencilLine size={18} className="shrink-0 text-muted" aria-hidden /> {current.title}</h2>}
                <MistakeSourceProvider value={{ source: 'lesson', ref: activeLesson.id, label: activeLesson.title }}>
                  <EvidenceSourceProvider value={{ source: 'lesson', ref: activeLesson.id, level: levelOfModuleId(activeModule.id) }}>
                    <ExercisePlayer
                      key={`${activeLesson.id}:${step}`}
                      items={current.items}
                      initialResume={resume?.exercises?.[String(step)]}
                      onResumeChange={(value) => setLessonExerciseResume(activeLesson.id, step, value)}
                      onComplete={next}
                    />
                  </EvidenceSourceProvider>
                </MistakeSourceProvider>
              </div>
            ) : (
              <EvidenceSourceProvider value={{ source: 'lesson', ref: activeLesson.id, level: levelOfModuleId(activeModule.id) }}>
                <BlockView block={current} moduleId={activeModule.id} source={`${activeModule.title} · Eğitim ifadeleri`} blockKey={`${activeLesson.id}#${step}`} legacyKeys={legacyBlockKeys(activeModule.id, activeLesson, step)} onContinue={next} />
              </EvidenceSourceProvider>
            )}
          </motion.div>
          <LessonNotes lessonId={activeLesson.id} />
        </div>
        <LessonVocabularyPanel items={lessonVocabulary} />
      </div>

      <nav
        className="sticky bottom-0 z-20 border-t border-border bg-bg/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur"
        aria-label={t('lesson.stepNav')}
      >
        <div className="mx-auto flex w-full max-w-3xl items-center gap-3">
          <Button
            variant="secondary"
            onClick={browsePrev}
            disabled={step === 0}
            className="min-w-0 flex-1"
          >
            <ArrowLeft size={18} />
            {t('lesson.prevStep')}
          </Button>

          <span className="shrink-0 text-xs font-semibold tabular-nums text-muted" aria-hidden>
            {step + 1}/{total}
          </span>

          <Button
            variant="secondary"
            onClick={browseNext}
            disabled={step + 1 >= total}
            className="min-w-0 flex-1"
          >
            {t('lesson.nextStep')}
            <ArrowRight size={18} />
          </Button>
        </div>
        <p className="mx-auto mt-1.5 max-w-3xl text-center text-[11px] text-muted">
          {t('lesson.browseHint')}
        </p>
      </nav>

      {confirmExit && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-6" role="dialog" aria-modal="true">
          <div className="card w-full max-w-xs space-y-4 p-5 text-center">
            <h2 className="text-lg font-bold">{t('lesson.exitQ')}</h2>
            <p className="text-sm text-muted">{t('lesson.exitDesc')}</p>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="secondary" onClick={() => setConfirmExit(false)}>{t('lesson.stay')}</Button>
              <Button variant="danger" onClick={() => goBack(`/module/${module.id}`)}>{t('lesson.leave')}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function LessonVocabularyPanel({ items }: { items: VocabularyItem[] }) {
  const saveWord = useStore((s) => s.saveWord);
  const savedWords = useStore((s) => s.settings.savedWords);
  const savedKeys = useMemo(() => new Set(savedWords.flatMap((word) => [word.id, word.de.trim().toLowerCase()])), [savedWords]);
  const { t } = useT();

  return (
    <aside className="hidden lg:block" aria-label={t('lesson.words')}>
      <div className="sticky top-20 space-y-3">
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-muted">{t('lesson.words')}</h2>
          <p className="text-xs text-muted">{t('lesson.wordsSub')}</p>
        </div>
        {items.length === 0 ? (
          <Card className="p-3 text-sm text-muted">{t('lesson.noWords')}</Card>
        ) : (
          <div className="space-y-2">
            {items.map((item) => {
              const id = vocabularyKey(item);
              const isSaved = savedKeys.has(id) || savedKeys.has(item.german.trim().toLowerCase());
              return (
                <Card key={id} className="p-3">
                  <div className="flex items-start gap-2">
                    <SpeakButton text={item.exampleDe ?? item.german} size={16} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-1.5">
                        {item.article && <span className="text-xs font-bold text-info">{item.article}</span>}
                        <p className="font-semibold">{item.german.replace(/^(der|die|das)\s/i, '')}</p>
                        <span className="rounded-full bg-primary-soft px-1.5 py-0.5 text-[10px] font-bold text-primary">{item.level}</span>
                      </div>
                      <p className="text-sm text-muted">{item.turkish}</p>
                    </div>
                  </div>
                  <PronunciationPractice
                    text={item.exampleDe ?? item.german}
                    buttonClassName="mt-2 h-8 w-8"
                    feedbackClassName="mt-1"
                    size={16}
                  />
                  <button
                    type="button"
                    disabled={isSaved}
                    onClick={() => saveWord(savedWordFromVocabularyItem(item))}
                    className={isSaved ? 'mt-2 flex items-center gap-1 text-xs font-semibold text-teal' : 'mt-2 flex items-center gap-1 text-xs font-semibold text-primary'}
                  >
                    <Star size={14} fill={isSaved ? 'currentColor' : 'none'} />
                    {isSaved ? t('lesson.inVocab') : t('lesson.addVocab')}
                  </button>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}

function LessonSummary({
  moduleId,
  lessonId,
  lessonTitle,
  words,
  minutes,
  nextLesson,
  testPassed,
  nextModuleId,
}: {
  moduleId: string;
  lessonId: string;
  lessonTitle: string;
  words: number;
  minutes: number;
  nextLesson?: { id: string; title: string };
  /** Modül testi daha önce geçildiyse son dersten sonra doğrudan sonraki modüle. */
  testPassed: boolean;
  nextModuleId?: string;
}) {
  const { t } = useT();
  const cam = useCamUI();
  const evidence = useEvidenceStore();
  const team = useTeamCopy();
  const skill = summarize(evidenceFor(evidence, [lessonId]));
  return (
    <div className="grid min-h-[100dvh] place-items-center p-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="w-full max-w-sm space-y-5 text-center"
      >
        <motion.div
          initial={{ rotate: -10, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ delay: 0.1, type: 'spring' }}
          className="mx-auto w-40"
        >
          <Landmark kind="gate" className="h-auto w-full" />
        </motion.div>
        <div>
          <h2 className="text-2xl font-extrabold">{t('lesson.done')}</h2>
          <p className="mt-1 text-muted">{lessonTitle}</p>
        </div>
        {cam && <SceneImage src={PORTRAITS.wanderer} className="photo-tile-static mx-auto h-44 w-full rounded-[26px]" imgClassName="object-[50%_40%]" />}
        <ProgressTrail value={1} className="mx-auto h-16 max-w-[300px] text-text" />
        <dl className="grid grid-cols-3 gap-2">
          {[
            { label: 'XP', n: 20, prefix: '+' },
            { label: t('lesson.inReview'), n: words },
            { label: t('lesson.minutes'), n: minutes, prefix: '~' },
          ].map((x) => (
            <div key={x.label} className="card rounded-2xl p-3">
              <dd className="dusk-text text-[24px] font-extrabold leading-none">
                <CountUp value={x.n} prefix={x.prefix} />
              </dd>
              <dt className="mt-1 text-[11px] font-semibold text-muted">{x.label}</dt>
            </div>
          ))}
        </dl>
        <div className="card space-y-1 rounded-2xl p-3 text-left">
          <p className="text-sm font-bold">{t('ev.title')}</p>
          <SkillStatus summary={skill} detail />
          <p className="text-xs text-muted">{t('ev.explain')}</p>
        </div>
        <div className="grid gap-2">
          {nextLesson ? (
            <Link to={`/lesson/${nextLesson.id}`} className="btn-primary btn-lg w-full">
              {t('lesson.nextLesson')} <ArrowRight size={18} />
            </Link>
          ) : testPassed && nextModuleId ? (
            <Link to={`/module/${nextModuleId}`} className="btn-primary btn-lg w-full">
              {t('lesson.nextModule')} <ArrowRight size={18} />
            </Link>
          ) : (
            <Link to={`/module/${moduleId}?test=1`} className="btn-primary btn-lg w-full">
              {t('lesson.toTest')} <ArrowRight size={18} />
            </Link>
          )}
          {isTeamModuleId(moduleId) ? (
            <Link to={TEAM_HOME} className="btn-secondary btn-lg w-full">{team.toHome}</Link>
          ) : (
            <Link to={`/module/${moduleId}`} className="btn-secondary btn-lg w-full">{t('quiz.backModule')}</Link>
          )}
          <Link to="/review" className="btn-secondary btn-lg w-full">{t('lesson.review')}</Link>
        </div>
      </motion.div>
    </div>
  );
}
