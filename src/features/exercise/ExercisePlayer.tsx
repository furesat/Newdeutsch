import { useMemo, useState } from 'react';
import { getLang, translate } from '@/i18n';
import { AnimatePresence, motion } from 'framer-motion';
import type { Exercise } from '@/types/content';
import { ExerciseItemView } from './ExerciseItem';
import { ProgressBar } from '@/components/ui/primitives';

interface QueueEntry {
  item: Exercise;
  origIndex: number;
  isRetry: boolean;
}

export function ExercisePlayer({
  items,
  onComplete,
  onProgress,
}: {
  items: Exercise[];
  onComplete: (scorePct: number) => void;
  onProgress?: (done: number, total: number) => void;
}) {
  const initialQueue = useMemo<QueueEntry[]>(
    () => items.map((item, i) => ({ item, origIndex: i, isRetry: false })),
    [items],
  );
  const [queue, setQueue] = useState<QueueEntry[]>(initialQueue);
  const [pos, setPos] = useState(0);
  const [correctFirstTry, setCorrectFirstTry] = useState<Set<number>>(new Set());
  const [answeredFirst, setAnsweredFirst] = useState<Set<number>>(new Set());

  const current = queue[pos];
  const total = items.length;
  const firstPassDone = answeredFirst.size;

  function handleDone(correct: boolean) {
    const entry = queue[pos];
    if (!entry.isRetry) {
      setAnsweredFirst((s) => new Set(s).add(entry.origIndex));
      if (correct) setCorrectFirstTry((s) => new Set(s).add(entry.origIndex));
    }

    let nextQueue = queue;
    if (!correct) {
      // Re-ask wrong items at the end (as retries, not counted again).
      nextQueue = [...queue, { item: entry.item, origIndex: entry.origIndex, isRetry: true }];
      setQueue(nextQueue);
    }

    const nextPos = pos + 1;
    onProgress?.(Math.min(firstPassDone + (entry.isRetry ? 0 : 1), total), total);

    if (nextPos >= nextQueue.length) {
      const score = Math.round((correctFirstTry.size + (correct && !entry.isRetry ? 1 : 0)) / total * 100);
      onComplete(score);
      return;
    }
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
          {current && <ExerciseItemView item={current.item} onDone={handleDone} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
