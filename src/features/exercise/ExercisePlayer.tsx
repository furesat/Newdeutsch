import { useEffect, useMemo, useState } from 'react';
import { getLang, translate } from '@/i18n';
import { AnimatePresence, motion } from 'framer-motion';
import type { Exercise } from '@/types/content';
import type { ExerciseResumeState } from '@/types/progress';
import { ExerciseItemView } from './ExerciseItem';
import { ProgressBar } from '@/components/ui/primitives';
import { mcSeed, randomSeed } from '@/lib/mcShuffle';
import { AttemptProvider } from './evidenceSource';

interface QueueEntry {
  item: Exercise;
  origIndex: number;
  isRetry: boolean;
}

export function ExercisePlayer({
  items,
  onComplete,
  onProgress,
  initialResume,
  onResumeChange,
  onItemResult,
}: {
  items: Exercise[];
  onComplete: (scorePct: number) => void;
  /** Her ilk cevapta (tekrar sorular hariç): hangi soru, doğru mu. */
  onItemResult?: (index: number, correct: boolean) => void;
  onProgress?: (done: number, total: number) => void;
  initialResume?: ExerciseResumeState;
  onResumeChange?: (value: ExerciseResumeState) => void;
}) {
  const initialQueue = useMemo<QueueEntry[]>(() => {
    const base = items.map((item, i) => ({ item, origIndex: i, isRetry: false }));
    const retries = (initialResume?.retryOrigIndexes ?? [])
      .filter((i) => i >= 0 && i < items.length)
      .map((i) => ({ item: items[i], origIndex: i, isRetry: true }));
    return [...base, ...retries];
  }, [items, initialResume]);
  const [queue, setQueue] = useState<QueueEntry[]>(initialQueue);
  const [pos, setPos] = useState(() => Math.min(Math.max(0, initialResume?.pos ?? 0), Math.max(0, initialQueue.length - 1)));
  const [correctFirstTry, setCorrectFirstTry] = useState<Set<number>>(
    () => new Set((initialResume?.correctFirstTry ?? []).filter((i) => i >= 0 && i < items.length)),
  );
  const [answeredFirst, setAnsweredFirst] = useState<Set<number>>(
    () => new Set((initialResume?.answeredFirst ?? []).filter((i) => i >= 0 && i < items.length)),
  );
  // Oturum tohumu: MC seçenek sırası; devam kaydına yazılır, yenilemede aynı sıra gelir.
  const [seed, setSeed] = useState(() => validSeed(initialResume?.seed) ?? randomSeed());

  useEffect(() => {
    setQueue(initialQueue);
    setPos(Math.min(Math.max(0, initialResume?.pos ?? 0), Math.max(0, initialQueue.length - 1)));
    setCorrectFirstTry(new Set((initialResume?.correctFirstTry ?? []).filter((i) => i >= 0 && i < items.length)));
    setAnsweredFirst(new Set((initialResume?.answeredFirst ?? []).filter((i) => i >= 0 && i < items.length)));
    const saved = validSeed(initialResume?.seed);
    if (saved !== undefined) setSeed(saved);
  }, [initialQueue, initialResume, items.length]);

  const current = queue[pos];
  const total = items.length;

  function handleDone(correct: boolean) {
    const entry = queue[pos];
    if (!entry) return;

    const nextAnswered = new Set(answeredFirst);
    const nextCorrect = new Set(correctFirstTry);

    if (!entry.isRetry) {
      onItemResult?.(entry.origIndex, correct);
      nextAnswered.add(entry.origIndex);
      if (correct) nextCorrect.add(entry.origIndex);
      setAnsweredFirst(nextAnswered);
      setCorrectFirstTry(nextCorrect);
    }

    let nextQueue = queue;
    if (!correct) {
      // Re-ask wrong items at the end (as retries, not counted again).
      nextQueue = [...queue, { item: entry.item, origIndex: entry.origIndex, isRetry: true }];
      setQueue(nextQueue);
    }

    const nextPos = pos + 1;
    onProgress?.(Math.min(nextAnswered.size, total), total);

    if (nextPos >= nextQueue.length) {
      const score = Math.round((nextCorrect.size / total) * 100);
      onComplete(score);
      return;
    }

    onResumeChange?.({
      pos: nextPos,
      correctFirstTry: [...nextCorrect],
      answeredFirst: [...nextAnswered],
      retryOrigIndexes: nextQueue.slice(items.length).map((q) => q.origIndex),
      seed,
    });
    setPos(nextPos);
  }

  const shownProgress = Math.round((Math.min(pos, total) / total) * 100);

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs font-semibold text-muted">
          <span>{current?.isRetry ? translate(getLang(), 'ex.retryQ') : translate(getLang(), 'ex.qn', { a: Math.min(pos + 1, total), b: total })}</span>
          <span>{translate(getLang(), 'ex.nCorrect', { n: correctFirstTry.size })}</span>
        </div>
        <ProgressBar value={shownProgress} />
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={pos}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.2 }}
        >
          {current && (
            <AttemptProvider firstAttempt={!current.isRetry}>
              <ExerciseItemView item={current.item} onDone={handleDone} shuffleSeed={mcSeed(seed, pos)} />
            </AttemptProvider>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function validSeed(v: unknown): number | undefined {
  return typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 0xffffffff ? v : undefined;
}
