import { describe, expect, it } from 'vitest';
import type { SrsCard } from '@/types/progress';
import { COURSE } from '@/content/course';
import { addEvidence, emptyEvidenceStore } from '../evidence';
import { defaultLearnerModel } from '../labModel';
import { addMistake, emptyMistakeStore } from '../mistakes';
import { atRiskWords, buildBrain, nodesOf, weakLessons, weakestSkill, wordKey } from './model';
import { MINUTES, planMinutes, planSession } from './plan';

const DAY = 86_400_000;
const NOW = Date.UTC(2026, 10, 2, 9);
const card = (back: string, front: string, o: Partial<SrsCard> = {}): SrsCard => ({
  id: `v:m01:${back}`, front, back, moduleId: 'm01', ease: 2.5, intervalDays: 6, dueAt: NOW + 3 * DAY, reps: 3, lapses: 0, createdAt: NOW - 30 * DAY, ...o,
});
const lesson = COURSE.modules[1].lessons[0];

describe('one brain — unified learner model', () => {
  it('the same word from different records becomes one node with every signal', () => {
    expect(wordKey('der Bahnhof')).toBe(wordKey('Bahnhof, -¨e'));
    const b = buildBrain({
      now: NOW,
      cards: [card('der Bahnhof', 'istasyon')],
      practice: { 'm08:Bahnhof': { seen: 4, wrong: 2, at: NOW - DAY } },
      articles: { items: { Bahnhof: { box: 2, dueAt: NOW + DAY, right: 3, wrong: 1 } } },
    });
    const n = b.nodes.get(wordKey('Bahnhof'))!;
    expect(n.signals.sort()).toEqual(['article', 'practice', 'srs']);
    expect(n.errors).toBe(3);
    expect(n.tr).toBe('istasyon');
    expect(n.strength).toBeGreaterThan(0);
    expect(n.strength).toBeLessThan(1);
  });

  it('words about to be forgotten: overdue and error-prone first; fresh, well-known words are not at risk', () => {
    const b = buildBrain({
      now: NOW,
      cards: [
        card('Hund', 'köpek', { dueAt: NOW - 4 * DAY, intervalDays: 2, lapses: 3 }),
        card('Katze', 'kedi', { dueAt: NOW + 20 * DAY, intervalDays: 30 }),
        card('Brot', 'ekmek', { dueAt: NOW - DAY, intervalDays: 4 }),
      ],
    });
    expect(atRiskWords(b).map((n) => n.label)).toEqual(['Hund', 'Brot']);
  });

  it('lessons: evidence and open mistakes make a weak topic; Sprechen skills come from the lab model', () => {
    let ev = emptyEvidenceStore();
    ev = addEvidence(ev, { source: 'lesson', activityId: 'q1', ref: lesson.id, skill: 'grammar-in-context', strength: 'recall', firstAttempt: true, assistance: [], evaluation: 'objective', correct: false }, NOW - 2 * DAY);
    const mistakes = addMistake(emptyMistakeStore(), { source: 'lesson', ref: lesson.id, item: { kind: 'fix', wrong: 'mit der Bus', correct: 'mit dem Bus' } }, NOW - 2 * DAY);
    const lab = defaultLearnerModel();
    lab.skills['grammar-control'] = { score: 30, confidence: 0.5, updatedAt: NOW - DAY };
    lab.skills.listening = { score: 80, confidence: 0.5, updatedAt: NOW - DAY };
    const b = buildBrain({ now: NOW, course: COURSE, evidence: ev, mistakes, lab });
    const weak = weakLessons(b);
    expect(weak[0].lessonId).toBe(lesson.id);
    expect(weak[0].label).toBe(lesson.title);
    expect(weak[0].signals.sort()).toEqual(['evidence', 'mistake']);
    expect(weakestSkill(b)?.label).toBe('grammar-control');
  });

  it('is read-only: the inputs are not changed', () => {
    const cards = [card('Hund', 'köpek')];
    const before = JSON.stringify(cards);
    buildBrain({ now: NOW, cards });
    expect(JSON.stringify(cards)).toBe(before);
  });
});

describe('one brain — review findings', () => {
  it('grammar flashcards (f:) and speaking cards are not German words; vocabulary cards (v:, vocab_) are', () => {
    const b = buildBrain({
      now: NOW,
      cards: [
        card('mastar sonda', 'Modalverb + ?', { id: 'p1::f:m14:modalverb' }),
        card('Ich hätte gern …', 'sipariş', { id: 'p1::s:order', moduleId: 'speak' }),
        card('der Bahnhof', 'istasyon', { id: 'p1::v:m08:bahnhof' }),
        card('Liebe', 'aşk', { id: 'vocab_a1_song_liebe' }),
      ],
    });
    expect(nodesOf(b, 'word').map((n) => n.label).sort()).toEqual(['Liebe', 'der Bahnhof']);
  });

  it('the review block only counts words /review can show (due SRS cards); Artikel-only words get their own /artikel block', () => {
    const b = buildBrain({
      now: NOW,
      articles: { items: { Tisch: { box: 1, dueAt: NOW - 5 * DAY, right: 0, wrong: 3 } } },
      practice: { 'm01:Hallo': { seen: 5, wrong: 5, at: NOW - 20 * DAY } },
    });
    const plan = planSession({ brain: b, minutes: 12, dueMistakes: 0 });
    expect(plan.some((x) => x.kind === 'words')).toBe(false);
    expect(plan.find((x) => x.kind === 'articles')).toMatchObject({ to: '/artikel', vars: { n: 1 } });
  });

  it('locked modules are left out and a weak lesson is never also offered as "new"', () => {
    const first = COURSE.modules[1].lessons[0];
    const locked = COURSE.modules[2].lessons[0];
    const mk = (ref: string) => ({ source: 'lesson' as const, ref, item: { kind: 'fix' as const, wrong: 'a', correct: `b${ref}` } });
    const mistakes = addMistake(addMistake(emptyMistakeStore(), mk(first.id), NOW - DAY), mk(locked.id), NOW - DAY);
    const completed = Object.fromEntries(COURSE.modules[0].lessons.map((l) => [l.id, true]));
    const plan = planSession({
      brain: buildBrain({ now: NOW, course: COURSE, mistakes }),
      minutes: 30,
      dueMistakes: 0,
      course: COURSE,
      completed,
      isOpen: (id) => id !== COURSE.modules[2].id,
    });
    const lessonRefs = plan.flatMap((x) => x.nodes).filter((n) => n.startsWith('l:'));
    expect(lessonRefs).toContain(`l:${first.id}`);
    expect(lessonRefs).not.toContain(`l:${locked.id}`);
    expect(new Set(lessonRefs).size).toBe(lessonRefs.length);
  });
});

describe('one brain — "I have N minutes" session plan', () => {
  const brainWithEverything = () => {
    const mistakes = addMistake(emptyMistakeStore(), { source: 'lesson', ref: lesson.id, item: { kind: 'fix', wrong: 'mit der Bus', correct: 'mit dem Bus' } }, NOW - 2 * DAY);
    const lab = defaultLearnerModel();
    lab.skills['grammar-control'] = { score: 30, confidence: 0.5, updatedAt: NOW - DAY };
    return buildBrain({ now: NOW, course: COURSE, mistakes, lab, cards: [card('Hund', 'köpek', { dueAt: NOW - 4 * DAY, intervalDays: 2 })] });
  };

  it('12 minutes: mistakes → words about to be forgotten → weak topic → weakest speaking skill, within the budget', () => {
    const plan = planSession({ brain: brainWithEverything(), minutes: 12, dueMistakes: 1, course: COURSE, completed: {} });
    expect(plan.map((b) => b.kind)).toEqual(['mistakes', 'words', 'lesson', 'speak']);
    expect(plan.find((b) => b.kind === 'lesson')?.to).toBe(`/lesson/${lesson.id}`);
    expect(plan.find((b) => b.kind === 'speak')?.vars.skill).toBe('grammar-control');
    expect(planMinutes(plan)).toBeLessThanOrEqual(12);
  });

  it('a longer session adds the next new lesson; leftover time goes to speaking when there are few words', () => {
    const plan = planSession({ brain: brainWithEverything(), minutes: 30, dueMistakes: 1, course: COURSE, completed: {} });
    expect(plan.some((b) => b.kind === 'new')).toBe(true);
    expect(planMinutes(plan)).toBe(30);
    expect(plan.find((b) => b.kind === 'words')!.minutes).toBe(MINUTES.words);
    expect(plan.find((b) => b.kind === 'speak')!.minutes).toBeGreaterThan(MINUTES.speak);
  });

  it('with many words at risk, leftover time becomes more word review (8 words per 3 minutes)', () => {
    const many = Array.from({ length: 20 }, (_, i) => card(`Wort${i}`, `kelime${i}`, { dueAt: NOW - 3 * DAY, intervalDays: 2 }));
    const plan = planSession({ brain: buildBrain({ now: NOW, cards: many }), minutes: 20, dueMistakes: 0 });
    const words = plan.find((b) => b.kind === 'words')!;
    expect(words.minutes).toBe(3 * MINUTES.words);
    expect(words.vars.n).toBe(20);
    expect(planMinutes(plan)).toBe(20);
  });

  it('a new learner without any records still gets a plan (speaking + first lesson), deterministic', () => {
    const empty = buildBrain({ now: NOW });
    const a = planSession({ brain: empty, minutes: 10, dueMistakes: 0, course: COURSE, completed: {} });
    const b = planSession({ brain: empty, minutes: 10, dueMistakes: 0, course: COURSE, completed: {} });
    expect(a).toEqual(b);
    expect(a.map((x) => x.kind)).toEqual(['speak', 'new']);
  });

  it('very short budgets are clamped to a minimum and never exceeded', () => {
    const plan = planSession({ brain: brainWithEverything(), minutes: 1, dueMistakes: 2 });
    expect(planMinutes(plan)).toBeLessThanOrEqual(3); // clamped to MIN_SESSION
    expect(plan.length).toBeGreaterThan(0);
  });
});
