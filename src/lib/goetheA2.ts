import { GOETHE_A2_TESTS, goetheA2Test, type A2Question, type A2Test } from '@/content/goetheA2';

/**
 * Goethe-Zertifikat A2 practice attempt. Scoring follows the public rules:
 * every section max 25 points; Lesen/Hören/Schreiben = 20 raw points × 1.25;
 * pass = written sections ≥ 45/75 AND Sprechen ≥ 15/25 (total ≥ 60 follows).
 * Writing and speaking are self-assessed here — always labelled as an estimate.
 */
export type A2Rating = 0 | 0.5 | 1;

export interface A2Attempt {
  version: 1;
  id: string;
  testId: string;
  startedAt: number;
  answers: Record<string, number>;
  writing: [string, string];
  /** Per writing task: 3 content points + language → 4 ratings each. */
  writingRatings: (A2Rating | null)[];
  /** Per speaking part: one rating. */
  speakingRatings: (A2Rating | null)[];
  finished: boolean;
  /** 'exam' = timed sections in order (Lesen → Hören → Schreiben → Sprechen); missing in old drafts → practice. */
  mode?: 'practice' | 'exam';
  /** Exam mode: current section 0–3; earlier sections are locked. */
  section?: A2SectionIndex;
  /** Exam mode: wall-clock end of the current timed section (Sprechen is untimed). */
  sectionEndsAt?: number;
  /** Exam mode: how often each clip was played (key = question id or `part-<n>`). */
  plays?: Record<string, number>;
}

export type A2SectionIndex = 0 | 1 | 2 | 3;
/** Lesen 30, Hören ~30, Schreiben 30 minutes; Sprechen untimed here (self-assessed). */
export const A2_SECTION_MS = [30 * 60_000, 30 * 60_000, 30 * 60_000, 0] as const;

export interface A2History {
  id: string;
  testId: string;
  at: number;
  points: [number, number, number, number];
  total: number;
  passed: boolean;
}

export interface GoetheA2Progress {
  draft?: A2Attempt;
  history: A2History[];
}

export function createA2Attempt(testId: string = GOETHE_A2_TESTS[0].id, now = Date.now()): A2Attempt {
  return {
    version: 1,
    id: `a2-${now}-${Math.random().toString(36).slice(2, 8)}`,
    testId,
    startedAt: now,
    answers: {},
    writing: ['', ''],
    writingRatings: Array(8).fill(null),
    speakingRatings: Array(3).fill(null),
    finished: false,
  };
}

export function createA2Exam(testId: string = GOETHE_A2_TESTS[0].id, now = Date.now()): A2Attempt {
  return { ...createA2Attempt(testId, now), mode: 'exam', section: 0, sectionEndsAt: now + A2_SECTION_MS[0], plays: {} };
}

/** Moves on to the next section (exam mode); Sprechen has no deadline. */
export function nextA2Section(a: A2Attempt, now = Date.now()): A2Attempt {
  if (a.mode !== 'exam' || a.section === undefined || a.section >= 3) return a;
  const section = (a.section + 1) as A2SectionIndex;
  return { ...a, section, sectionEndsAt: section < 3 ? now + A2_SECTION_MS[section] : undefined };
}

/** Wall clock, not timers: a reload or background tab still ends a section on time (may skip several). */
export function advanceA2(a: A2Attempt, now = Date.now()): A2Attempt {
  let next = a;
  while (next.mode === 'exam' && next.section !== undefined && next.section < 3 && next.sectionEndsAt !== undefined && now >= next.sectionEndsAt) {
    next = nextA2Section(next, next.sectionEndsAt);
  }
  return next;
}

export function canEditA2(a: A2Attempt, section: A2SectionIndex, now = Date.now()): boolean {
  if (a.mode !== 'exam') return true;
  if (a.section !== section) return false;
  return section === 3 || a.sectionEndsAt === undefined || now < a.sectionEndsAt;
}

/** Practice: unlimited. Exam: only during Hören, at most the official number of plays per clip. */
export function playsLeftA2(a: A2Attempt, clipId: string, limit: number): number {
  if (a.mode !== 'exam') return Infinity;
  if (a.section !== 1) return 0;
  return Math.max(0, limit - (a.plays?.[clipId] ?? 0));
}

export function countPlayA2(a: A2Attempt, clipId: string): A2Attempt {
  return { ...a, plays: { ...a.plays, [clipId]: (a.plays?.[clipId] ?? 0) + 1 } };
}

export function wordCount(s: string): number {
  return s.trim() ? s.trim().split(/\s+/u).length : 0;
}

function objective(a: A2Attempt, qs: A2Question[]) {
  return qs.reduce((n, q) => n + (a.answers[q.id] === q.answer ? 1 : 0), 0);
}

/** Writing raw points (max 20): each task 10 = 3 content points × 2.5 + language × 2.5; empty text → 0. */
export function writingRaw(a: A2Attempt): number {
  let sum = 0;
  for (let t = 0; t < 2; t++) {
    if (!a.writing[t].trim()) continue;
    const r = a.writingRatings.slice(t * 4, t * 4 + 4);
    // Aufgabenerfüllung 0 → whole task 0 (as in the official grid).
    if (r.slice(0, 3).every((v) => !v)) continue;
    sum += r.reduce<number>((s, v) => s + (v ?? 0) * 2.5, 0);
  }
  return sum;
}

export function speakingPoints(a: A2Attempt, test: A2Test = goetheA2Test(a.testId)): number {
  return test.speaking.reduce((s, task, i) => s + (a.speakingRatings[i] ?? 0) * task.weight, 0);
}

const round1 = (n: number) => Math.round(n * 10) / 10;

export function gradeA2(a: A2Attempt) {
  const test = goetheA2Test(a.testId);
  const reading = objective(a, test.questions.filter((q) => q.section === 'reading'));
  const hearing = objective(a, test.questions.filter((q) => q.section === 'hearing'));
  const points: [number, number, number, number] = [
    round1(reading * 1.25),
    round1(hearing * 1.25),
    round1(writingRaw(a) * 1.25),
    round1(speakingPoints(a, test)),
  ];
  const written = points[0] + points[1] + points[2];
  const total = Math.round(written + points[3]);
  const assessed = [...a.writingRatings, ...a.speakingRatings].every((v) => v !== null);
  return {
    raw: { reading, hearing },
    points,
    written: round1(written),
    total,
    assessed,
    passed: assessed && written >= 45 && points[3] >= 15,
  };
}

export function wrongA2(a: A2Attempt): A2Question[] {
  return goetheA2Test(a.testId).questions.filter((q) => a.answers[q.id] !== undefined && a.answers[q.id] !== q.answer);
}

const isRating = (v: unknown) => v === null || v === 0 || v === 0.5 || v === 1;

/** Validates a stored draft; anything malformed is dropped instead of crashing the page. */
export function safeA2Draft(value: unknown): A2Attempt | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const a = value as A2Attempt;
  if (a.version !== 1 || typeof a.id !== 'string' || !GOETHE_A2_TESTS.some((t) => t.id === a.testId)) return undefined;
  if (!Number.isFinite(a.startedAt) || typeof a.finished !== 'boolean') return undefined;
  if (!Array.isArray(a.writing) || a.writing.length !== 2 || !a.writing.every((v) => typeof v === 'string')) return undefined;
  if (!Array.isArray(a.writingRatings) || a.writingRatings.length !== 8 || !a.writingRatings.every(isRating)) return undefined;
  if (!Array.isArray(a.speakingRatings) || a.speakingRatings.length !== 3 || !a.speakingRatings.every(isRating)) return undefined;
  if (!a.answers || typeof a.answers !== 'object') return undefined;
  if (a.mode !== undefined && a.mode !== 'practice' && a.mode !== 'exam') return undefined;
  if (a.mode === 'exam') {
    if (![0, 1, 2, 3].includes(a.section as number)) return undefined;
    if (a.section! < 3 && !Number.isFinite(a.sectionEndsAt)) return undefined;
    if (!a.plays || typeof a.plays !== 'object' || !Object.values(a.plays).every((v) => Number.isInteger(v) && v >= 0)) return undefined;
  }
  const qs = goetheA2Test(a.testId).questions;
  const ok = Object.entries(a.answers).every(([id, v]) => {
    const q = qs.find((x) => x.id === id);
    return q && Number.isInteger(v) && v >= 0 && v < q.options.length;
  });
  return ok ? a : undefined;
}

export function normalizeA2Progress(value: unknown): GoetheA2Progress {
  const v = (value && typeof value === 'object' ? value : {}) as Partial<GoetheA2Progress>;
  const history = Array.isArray(v.history)
    ? v.history.filter((h): h is A2History => !!h && typeof h.id === 'string' && Number.isFinite(h.total)).slice(0, 10)
    : [];
  return { draft: safeA2Draft(v.draft), history };
}

export function finishA2(p: GoetheA2Progress, a: A2Attempt, now = Date.now()): GoetheA2Progress {
  const g = gradeA2(a);
  const entry: A2History = { id: a.id, testId: a.testId, at: now, points: g.points, total: g.total, passed: g.passed };
  return { draft: undefined, history: [entry, ...p.history.filter((h) => h.id !== a.id)].slice(0, 10) };
}
