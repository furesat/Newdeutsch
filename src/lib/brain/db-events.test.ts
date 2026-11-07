// The write paths in db.ts report learning to the brain (no IndexedDB in tests: Dexie tables are spied).
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { SrsCard } from '@/types/progress';
import { addAttempt, db, saveLabModel, updateArticles, updateCard, updateEvidence, updateMistakes, updatePractice, upsertCards } from '../db';
import { defaultLearnerModel } from '../labModel';
import { onLearning, type LearningEvent } from './events';

const card: SrsCard = { id: 'p9::v:m01:hallo', profileId: 'p9', front: 'merhaba', back: 'Hallo', moduleId: 'm01', ease: 2.5, intervalDays: 1, dueAt: 0, reps: 0, lapses: 0, createdAt: 0 };

describe('db writes report learning to the brain', () => {
  afterEach(() => vi.restoreAllMocks());

  it('every learning store reports its source for the written profile', async () => {
    vi.spyOn(db, 'transaction').mockImplementation(((...args: unknown[]) => (args[args.length - 1] as () => Promise<unknown>)()) as never);
    vi.spyOn(db.kv, 'get').mockResolvedValue(undefined);
    vi.spyOn(db.kv, 'put').mockResolvedValue('k' as never);
    vi.spyOn(db.cards, 'get').mockResolvedValue(undefined);
    vi.spyOn(db.cards, 'put').mockResolvedValue('c' as never);
    vi.spyOn(db.attempts, 'put').mockResolvedValue('a' as never);
    const heard: LearningEvent[] = [];
    const off = onLearning((e) => heard.push(e));
    await updatePractice((s) => s, 'p9');
    await updateArticles((s) => s, 'p9');
    await updateMistakes((s) => s, 'p9');
    await updateEvidence((s) => s, 'p9');
    await saveLabModel(defaultLearnerModel(), 'p9');
    await updateCard(card);
    await upsertCards([card]);
    await addAttempt({ id: 'a1', kind: 'reflex', startedAt: 1, durationMs: 1 } as never);
    off();
    expect(heard.slice(0, 7).map((e) => `${e.source}:${e.profileId}`)).toEqual([
      'practice:p9', 'article:p9', 'mistake:p9', 'evidence:p9', 'lab:p9', 'srs:p9', 'srs:p9',
    ]);
    expect(heard[7].source).toBe('lab');
  });

  it('a failed write reports nothing', async () => {
    vi.spyOn(db, 'transaction').mockImplementation(((...args: unknown[]) => (args[args.length - 1] as () => Promise<unknown>)()) as never);
    vi.spyOn(db.kv, 'get').mockResolvedValue(undefined);
    vi.spyOn(db.kv, 'put').mockRejectedValue(new Error('quota'));
    const heard: LearningEvent[] = [];
    const off = onLearning((e) => heard.push(e));
    await expect(updatePractice((s) => s, 'p9')).rejects.toThrow('quota');
    await expect(saveLabModel(defaultLearnerModel(), 'p9')).rejects.toThrow('quota');
    off();
    expect(heard).toEqual([]);
  });
});
