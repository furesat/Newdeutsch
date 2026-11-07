import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { SrsCard } from '@/types/progress';
import type { VocabBlock } from '@/types/content';
import { COURSE } from '@/content/course';
import { useLearningVersion, useLocalDay } from '@/features/home/SessionPlanCard';
import { vocabCardId } from '../cards';
import { addEvidence, emptyEvidenceStore } from '../evidence';
import { onLearning, reportLearning } from './events';
import { buildBrain, wordForRef, wordKey } from './model';

const NOW = Date.UTC(2026, 10, 7, 9);
const DAY = 86_400_000;
const mod = COURSE.modules.find((m) => m.lessons.some((l) => l.blocks.some((b) => b.type === 'vocab')))!;
const item = mod.lessons.flatMap((l) => l.blocks).find((b): b is VocabBlock => b.type === 'vocab')!.items[0];
const ref = vocabCardId(mod.id, item.de);
const game = (key: string, correct: boolean, kind = 'pick') =>
  ({ source: 'game' as const, activityId: `game:${kind}:${key}`, ref: mod.id, skill: 'vocabulary-recognition' as const, strength: 'recognition' as const, firstAttempt: true, assistance: [], evaluation: 'objective' as const, correct });

describe('one brain — write side', () => {
  afterEach(() => vi.useRealTimers());

  it('one entry point: listeners hear every learning write; a failing listener never breaks the writer', () => {
    const heard: string[] = [];
    const offBad = onLearning(() => {
      throw new Error('listener');
    });
    const off = onLearning((e) => heard.push(`${e.source}:${e.profileId}`));
    expect(() => reportLearning('evidence', 'p1')).not.toThrow();
    off();
    offBad();
    reportLearning('srs', 'p1');
    expect(heard).toEqual(['evidence:p1']);
  });

  it('the home plan rebuilds once after a burst of writes for its own profile only', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useLearningVersion('p1', 100));
    act(() => {
      reportLearning('practice', 'p1');
      reportLearning('evidence', 'p1');
      reportLearning('srs', 'other');
      vi.advanceTimersByTime(150);
    });
    expect(result.current).toBe(1);
  });

  it('word nodes link to content vocabulary ids (SRS card, smart practice, course)', () => {
    const card: SrsCard = { id: `p1::${ref}`, front: item.tr, back: item.de, moduleId: mod.id, ease: 2.5, intervalDays: 3, dueAt: NOW + DAY, reps: 2, lapses: 0, createdAt: NOW - 10 * DAY };
    const b = buildBrain({ now: NOW, course: COURSE, cards: [card] });
    const n = wordForRef(b, ref)!;
    expect(n.id).toBe(wordKey(item.de));
    expect(n.refs).toContain(ref);
    const p = buildBrain({ now: NOW, practice: { [`${mod.id}:${item.de}`]: { seen: 3, wrong: 1, at: NOW - DAY } } });
    expect(wordForRef(p, ref)?.label).toBe(item.de);
  });

  it('games report into word nodes: Wortschatz by content id, Galgenmännchen by the plain word', () => {
    let ev = emptyEvidenceStore();
    ev = addEvidence(ev, game(ref, false), NOW - DAY);
    ev = addEvidence(ev, game(ref, true, 'type'), NOW - DAY / 2);
    ev = addEvidence(ev, game(item.de.toLowerCase(), true, 'spell'), NOW - DAY / 4);
    const b = buildBrain({ now: NOW, course: COURSE, evidence: ev });
    const n = wordForRef(b, ref)!;
    expect(n.signals).toContain('game');
    expect(n.errors).toBe(1);
    expect(n.label).toBe(item.de);
    expect(n.strength).toBeGreaterThan(0);
    expect(n.strength).toBeLessThan(0.8);
    // A content id the brain cannot resolve does not invent a word.
    const lost = buildBrain({ now: NOW, evidence: addEvidence(emptyEvidenceStore(), game('v:zz:unknown', true), NOW) });
    expect([...lost.nodes.keys()].filter((k) => k.startsWith('w:'))).toEqual([]);
  });

  it('the plan day follows the calendar while the page stays open (timer and resume)', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 10, 7, 23, 59, 30));
    const { result } = renderHook(() => useLocalDay());
    expect(result.current).toBe(new Date(2026, 10, 7).toDateString());
    act(() => {
      vi.setSystemTime(new Date(2026, 10, 8, 0, 0, 40));
      vi.advanceTimersByTime(60_000);
    });
    expect(result.current).toBe(new Date(2026, 10, 8).toDateString());
    act(() => {
      vi.setSystemTime(new Date(2026, 10, 9, 8));
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(result.current).toBe(new Date(2026, 10, 9).toDateString());
  });
});
