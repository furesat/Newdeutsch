import { useEffect, useState } from 'react';
import { useT, type MessageKey } from '@/i18n';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { SrsCard } from '@/types/progress';
import { getDueCards, updateCard, countAllCards } from '@/lib/db';
import { scheduleCard, type SrsRating } from '@/lib/srs';
import { triggerSync } from '@/lib/sync';
import { PageHeader } from '@/components/Layout';
import { Button, EmptyState, ProgressBar, Skeleton } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { PronunciationPractice } from '@/components/ui/PronunciationPractice';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { haptic } from '@/lib/haptics';
import { Landmark } from '@/components/ui/Landmarks';
import { ScoreGauge } from '@/components/ui/LineArt';
import { SceneImage } from '@/components/ui/SceneImage';
import { PORTRAITS, PORTRAIT_FOCUS } from '@/lib/scenes';
import { useCamUI } from '@/lib/camUI';
import { vocabImage } from '@/content/vocabImages';
import { contentLangOf } from '@/content/course';
import { MistakesBanner } from '@/features/mistakes/useMistakes';
import { recordObjective } from '@/features/exercise/evidenceSource';
import { levelOfModuleId } from '@/lib/vocabulary';

import { reviewFaces } from '@/lib/cards';
import { meaningVerdict, recallVerdict, type RecallVerdict } from '@/lib/recall';

// `review-rate-<key>`: iOS Cam temasında dolu renkli düğme (index.css).
const RATINGS: { key: SrsRating; label: MessageKey; cls: string }[] = [
  { key: 'again', label: 'rate.again', cls: 'bg-danger/15 text-danger border-danger/40' },
  { key: 'hard', label: 'rate.hard', cls: 'bg-warn/15 text-warn border-warn/40' },
  { key: 'good', label: 'rate.good', cls: 'bg-info/15 text-info border-info/40' },
  { key: 'easy', label: 'rate.easy', cls: 'bg-teal/15 text-teal border-teal/40' },
];

export default function Review() {
  const [queue, setQueue] = useState<SrsCard[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewed, setReviewed] = useState(0);
  const [recalled, setRecalled] = useState(0);
  const [typed, setTyped] = useState('');
  const [checked, setChecked] = useState<RecallVerdict | null>(null);
  const { t } = useT();
  const cam = useCamUI();
  const [totalCards, setTotalCards] = useState(0);
  const addXp = useStore((s) => s.addXp);
  const markActive = useStore((s) => s.markActiveToday);
  const recordReview = useStore((s) => s.recordReview);
  const activeProfileId = useStore((s) => s.settings.activeProfileId);

  useEffect(() => {
    setQueue(null);
    setIdx(0);
    setFlipped(false);
    setReviewed(0);
    setRecalled(0);
    void (async () => {
      const [due, total] = await Promise.all([getDueCards(), countAllCards()]);
      setQueue(due);
      setTotalCards(total);
    })();
  }, [activeProfileId]);

  if (queue === null) {
    return (
      <div className="space-y-4 px-4 pt-7">
        <PageHeader title={t('review.title')} />
        <Skeleton className="h-56 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    );
  }

  if (queue.length === 0) {
    return (
      <div className="px-4 pt-7">
        <PageHeader title={t('review.title')} />
        <MistakesBanner className="mb-3" />
        {cam && (
          <SceneImage src={PORTRAITS.gLernkarten} className="photo-tile-static mt-2 h-56 rounded-[28px]" imgClassName={PORTRAIT_FOCUS} />
        )}
        <div className="mt-6">
          <EmptyState
            icon={<Landmark kind="wheel" className="h-auto w-32" />}
            title={t('review.none')}
            desc={
              totalCards === 0
                ? t('review.noneNew')
                : t('review.noneDone')
            }
            action={
              <Link to={totalCards === 0 ? '/curriculum' : '/app'} className="btn-primary btn-md">
                {totalCards === 0 ? t('review.startLessons') : t('review.home')}
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  const done = idx >= queue.length;
  if (done) {
    return (
      <div className="grid min-h-[70dvh] place-items-center px-4">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-5 text-center">
          <Landmark kind="wheel" className="mx-auto h-auto w-28" />
          <div>
            <h2 className="text-2xl font-extrabold">{t('review.done')}</h2>
            <p className="mt-1 text-muted">{t('review.summary', { n: reviewed, x: reviewed * 2 })}</p>
          </div>
          {reviewed > 0 && <ScoreGauge value={recalled / reviewed} caption={t('review.recalled', { a: recalled, b: reviewed })} />}
          <Link to="/app" className="btn-primary btn-lg inline-flex">{t('review.home')}</Link>
        </motion.div>
      </div>
    );
  }

  const card = queue[idx];
  const faces = reviewFaces(card);
  const meaningLang = contentLangOf(card.moduleId);

  async function rate(rating: SrsRating) {
    haptic(rating === 'again' ? 'warning' : 'light');
    recordReview();
    const sched = scheduleCard(card, rating);
    await updateCard({ ...card, ...sched });
    triggerSync(); // SRS state changed → back up cards to the cloud
    if (reviewed === 0) markActive();
    addXp(2);
    setReviewed((r) => r + 1);
    if (rating !== 'again') setRecalled((r) => r + 1);
    setFlipped(false);
    setTyped('');
    setChecked(null);
    setIdx((i) => i + 1);
  }

  function checkTyped() {
    const verdict = faces.meaningRecall ? meaningVerdict(typed, faces.answer, meaningLang) : recallVerdict(typed, faces.answer);
    // Meaning recall checks the translation; German production cards retain article feedback.
    const ok = verdict.kind === 'correct' || verdict.kind === 'article-missing';
    setChecked(verdict);
    setFlipped(true);
    const bare = card.id.includes('::') ? card.id.slice(card.id.indexOf('::') + 2) : card.id;
    recordObjective(
      { source: 'srs', ref: card.moduleId, level: levelOfModuleId(card.moduleId) },
      `srs:${bare}`,
      { skill: 'vocabulary-recall', strength: 'recall' },
      { correct: ok, assistance: [] },
    );
  }
  const suggested: SrsRating | null = checked === null ? null : checked.kind === 'correct' ? 'good' : checked.kind === 'article-missing' ? 'hard' : 'again';

  const progress = (idx / queue.length) * 100;
  const germanControls = (
    <div className="flex max-h-36 flex-wrap items-center justify-center gap-2 overflow-y-auto">
      {card.pron && <span className="basis-full text-sm text-muted">[{card.pron}]</span>}
      <SpeakButton text={faces.german.replace(/\[.*?\]/g, '')} size={26} />
      <PronunciationPractice
        text={faces.german}
        className="contents"
        buttonClassName="h-11 w-11"
        feedbackClassName="basis-full text-left"
        size={21}
      />
    </div>
  );

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col px-4 pt-7">
      <PageHeader title={t('review.title')} subtitle={t('review.cards', { a: idx + 1, b: queue.length })} />
      {idx === 0 && <MistakesBanner className="mb-3" />}
      <ProgressBar value={progress} className="mb-5" />

      <div className="flex flex-1 flex-col justify-center">
        <div
          role="button"
          tabIndex={0}
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
          className="review-card relative mx-auto h-[28rem] w-full max-w-sm cursor-pointer [perspective:1200px]"
          aria-label={t('review.flip')}
        >
          <motion.div
            className="relative h-full w-full [transform-style:preserve-3d]"
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="review-face absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl border border-border bg-surface p-6 text-center shadow-soft [backface-visibility:hidden]">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted">{t(faces.meaningRecall ? 'review.back' : meaningLang === 'en' ? 'review.frontEn' : 'review.front')}</span>
              {vocabImage(card.back) && (
                <img
                  src={vocabImage(card.back)}
                  alt=""
                  aria-hidden
                  decoding="async"
                  width={128}
                  height={128}
                  className="h-32 w-32 rounded-2xl object-cover"
                />
              )}
              <span lang={faces.meaningRecall ? 'de' : meaningLang} className="text-2xl font-bold">{faces.prompt}</span>
              {faces.meaningRecall && germanControls}
              <span className="mt-2 flex items-center gap-1 text-xs text-muted">
                <RotateCcw size={13} /> {t('review.tapHint')}
              </span>
            </div>
            <div className="review-face review-face-back absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl border border-primary/40 bg-primary-soft p-6 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <span className="text-xs font-semibold uppercase tracking-wide text-primary">{t(faces.meaningRecall ? meaningLang === 'en' ? 'review.frontEn' : 'review.front' : 'review.back')}</span>
              <span lang={faces.meaningRecall ? meaningLang : 'de'} className="text-2xl font-bold">{faces.answer}</span>
              {!faces.meaningRecall && germanControls}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="pb-6 pt-5">
        {!flipped && (
          <form
            className="mb-3 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (typed.trim()) checkTyped();
            }}
          >
            <input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              lang={faces.meaningRecall ? meaningLang : 'de'}
              autoComplete="off"
              autoCapitalize="off"
              aria-label={t(faces.meaningRecall ? meaningLang === 'en' ? 'review.typeMeaningEnAria' : 'review.typeMeaningAria' : 'review.typeAria')}
              placeholder={t(faces.meaningRecall ? meaningLang === 'en' ? 'review.typeMeaningEnPlaceholder' : 'review.typeMeaningPlaceholder' : 'review.typePlaceholder')}
              className="input min-w-0 flex-1"
            />
            <Button type="submit" variant="secondary" disabled={!typed.trim()}>
              {t('review.check')}
            </Button>
          </form>
        )}
        {flipped && checked !== null && (
          <p id="review-suggest" className={cn('mb-3 text-center text-sm font-semibold', checked.kind === 'correct' ? 'text-teal' : checked.kind === 'article-missing' ? 'text-warn' : 'text-danger')} aria-live="polite">
            {checked.kind === 'correct'
              ? t('review.typedRight')
              : checked.kind === 'article-missing'
                ? t('review.typedNoArticle', { a: faces.answer })
                : checked.kind === 'article-wrong'
                  ? t('review.typedWrongArticle', { a: faces.answer })
                  : t('review.typedWrong', { a: faces.answer })}
          </p>
        )}
        <AnimatePresence mode="wait">
          {flipped ? (
            <motion.div
              key="ratings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-4 gap-2"
            >
              {RATINGS.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => rate(r.key)}
                  aria-describedby={suggested === r.key ? 'review-suggest' : undefined}
                  className={cn('review-rate rounded-xl border py-3 text-sm font-bold transition-transform active:scale-95', `review-rate-${r.key}`, r.cls, suggested === r.key && 'ring-2 ring-primary ring-offset-2 ring-offset-bg')}
                >
                  {t(r.label)}
                </button>
              ))}
            </motion.div>
          ) : (
            <Button key="show" full size="lg" onClick={() => setFlipped(true)}>
              {t('review.show')}
            </Button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
