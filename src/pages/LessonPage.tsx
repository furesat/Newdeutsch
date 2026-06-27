import { useMemo, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { X, Sparkles, ArrowRight } from 'lucide-react';
import { getLesson } from '@/content/course';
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
import { LessonNotes } from '@/components/ui/LessonNotes';
import { Button, ProgressBar, EmptyState } from '@/components/ui/primitives';
import { useStore } from '@/store/useStore';
import { cardsFromLesson, vocabCountOfLesson } from '@/lib/cards';
import { upsertCards } from '@/lib/db';

function BlockView({ block, moduleId, onContinue }: { block: Exclude<Block, { type: 'exercise' }>; moduleId: string; onContinue: () => void }) {
  return (
    <div className="space-y-5">
      {block.type === 'vocab' && <VocabBlockView block={block} moduleId={moduleId} />}
      {block.type === 'grammar' && <GrammarBlockView block={block} />}
      {block.type === 'dialogue' && <DialogueBlockView block={block} />}
      {block.type === 'reading' && <ReadingBlockView block={block} />}
      {block.type === 'culture' && <CultureNoteView block={block} />}
      {block.type === 'flashcards' && <FlashcardBlockView block={block} />}
      {block.type === 'speaking' && <SpeakingBlockView block={block} />}
      {block.type === 'task' && <TaskBlockView block={block} />}
      <Button full size="lg" onClick={onContinue}>
        Devam <ArrowRight size={18} />
      </Button>
    </div>
  );
}

export default function LessonPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const found = useMemo(() => getLesson(id), [id]);
  const [step, setStep] = useState(0);
  const [finished, setFinished] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);

  const completeLesson = useStore((s) => s.completeLesson);
  const markActive = useStore((s) => s.markActiveToday);

  if (!found) {
    return (
      <div className="p-4 pt-10">
        <EmptyState title="Ders bulunamadı" desc="Bu ders mevcut değil." action={<Link to="/curriculum" className="btn-primary btn-md">Müfredata dön</Link>} />
      </div>
    );
  }

  const { module, lesson } = found;
  const blocks = lesson.blocks;
  const total = blocks.length;

  function finish() {
    markActive();
    completeLesson(lesson.id, vocabCountOfLesson(lesson));
    void upsertCards(cardsFromLesson(lesson, module.id));
    setFinished(true);
  }

  function next() {
    if (step + 1 >= total) finish();
    else setStep((s) => s + 1);
  }

  if (finished) {
    return <LessonSummary moduleId={module.id} lessonTitle={lesson.title} />;
  }

  const current = blocks[step];
  const progress = ((step) / total) * 100;

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-border bg-bg/95 px-3 py-3 backdrop-blur">
        <button
          type="button"
          aria-label="Dersten çık"
          onClick={() => setConfirmExit(true)}
          className="rounded-full p-1.5 text-muted hover:bg-surface-2"
        >
          <X size={22} />
        </button>
        <ProgressBar value={progress} />
        <span className="shrink-0 text-xs font-semibold text-muted">{step + 1}/{total}</span>
      </header>

      <div className="flex-1 px-4 py-5">
        <motion.div key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          {current.type === 'exercise' ? (
            <div className="space-y-4">
              {current.title && <h3 className="flex items-center gap-2 text-lg font-bold">✍️ {current.title}</h3>}
              <ExercisePlayer items={current.items} onComplete={next} />
            </div>
          ) : (
            <BlockView block={current} moduleId={module.id} onContinue={next} />
          )}
        </motion.div>
        <LessonNotes lessonId={lesson.id} />
      </div>

      {confirmExit && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-6" role="dialog" aria-modal="true">
          <div className="card w-full max-w-xs space-y-4 p-5 text-center">
            <h3 className="text-lg font-bold">Dersten çıkılsın mı?</h3>
            <p className="text-sm text-muted">İlerlemen bu ders için kaydedilmeyecek.</p>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="secondary" onClick={() => setConfirmExit(false)}>Kal</Button>
              <Button variant="danger" onClick={() => navigate(`/module/${module.id}`)}>Çık</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function LessonSummary({ moduleId, lessonTitle }: { moduleId: string; lessonTitle: string }) {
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
          className="mx-auto grid h-24 w-24 place-items-center rounded-3xl bg-primary text-white shadow-lift"
        >
          <Sparkles size={44} />
        </motion.div>
        <div>
          <h2 className="text-2xl font-extrabold">Ders tamamlandı! 🎉</h2>
          <p className="mt-1 text-muted">{lessonTitle}</p>
        </div>
        <div className="flex items-center justify-center gap-2 rounded-2xl bg-surface-2 p-4 font-bold text-teal">
          +20 XP kazandın · Kelimeler tekrar havuzuna eklendi
        </div>
        <div className="grid gap-2">
          <Link to={`/module/${moduleId}`} className="btn-primary btn-lg w-full">Modüle dön</Link>
          <Link to="/review" className="btn-secondary btn-lg w-full">Kelime tekrarı yap</Link>
        </div>
      </motion.div>
    </div>
  );
}
