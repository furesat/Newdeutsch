import {
  b1Questions,
  goetheB1Test,
  B1_MODULES,
  type B1Module,
} from '@/content/goetheB1';
export type B1Rating = 0 | 0.25 | 0.5 | 0.75 | 1;
export const B1_TIMES: Record<B1Module, number> = {
  reading: 65 * 60_000,
  hearing: 40 * 60_000,
  writing: 60 * 60_000,
  speaking: 15 * 60_000,
};
export const B1_PREP_MS = 15 * 60_000;
export interface B1Attempt {
  version: 1;
  id: string;
  testId: string;
  mode: 'practice' | 'exam';
  module: B1Module | 'all';
  startedAt: number;
  endsAt?: number;
  prepEndsAt?: number;
  submitted: boolean;
  answers: Record<string, number>;
  plays: Record<string, number>;
  writing: [string, string, string];
  writingRatings: (B1Rating | null)[][];
  speakingRatings: (B1Rating | null)[];
  topic: 0 | 1;
  practiceTab?: B1Module;
  notes: [string, string, string];
}
export interface B1Result {
  id: string;
  testId: string;
  module: B1Module | 'all';
  at: number;
  scores: Partial<Record<B1Module, number | null>>;
}
export interface GoetheB1Progress {
  draft?: B1Attempt;
  history: B1Result[];
}
export function createB1(
  testId: string,
  module: B1Module | 'all' = 'all',
  now = Date.now(),
): B1Attempt {
  if (!goetheB1Test(testId)) throw new Error('Unknown B1 test');
  return {
    version: 1,
    id: `b1-${now}-${Math.random().toString(36).slice(2, 8)}`,
    testId,
    mode: module === 'all' ? 'practice' : 'exam',
    module,
    startedAt: now,
    ...(module !== 'all'
      ? {
          endsAt:
            now + B1_TIMES[module] + (module === 'speaking' ? B1_PREP_MS : 0),
        }
      : {}),
    ...(module === 'speaking' ? { prepEndsAt: now + B1_PREP_MS } : {}),
    submitted: false,
    answers: {},
    plays: {},
    writing: ['', '', ''],
    writingRatings: Array.from({ length: 3 }, () => Array(4).fill(null)),
    speakingRatings: Array(4).fill(null),
    topic: 0,
    practiceTab: module === 'all' ? 'reading' : module,
    notes: ['', '', ''],
  };
}
export function advanceB1(a: B1Attempt, now = Date.now()): B1Attempt {
  return a.mode === 'exam' &&
    a.endsAt !== undefined &&
    now >= a.endsAt &&
    !a.submitted
    ? { ...a, submitted: true }
    : a;
}
export function canEditB1(a: B1Attempt, module: B1Module, now = Date.now()) {
  return (
    !a.submitted &&
    (a.mode === 'practice' ||
      (a.module === module && (a.endsAt === undefined || now < a.endsAt)))
  );
}
export function b1PlaysLeft(
  a: B1Attempt,
  blockId: string,
  limit: number,
  now = Date.now(),
) {
  return a.submitted
    ? 0
    : a.mode === 'practice'
      ? Infinity
      : canEditB1(a, 'hearing', now)
        ? Math.max(0, limit - (a.plays[blockId] ?? 0))
        : 0;
}
const weights = [
  [10, 10, 10, 10],
  [10, 10, 10, 10],
  [4, 4, 6, 6],
];
/** Self-assessment bands are an estimate, not an official examiner decision. */
export function gradeB1(
  a: B1Attempt,
): Partial<Record<B1Module, number | null>> {
  const t = goetheB1Test(a.testId);
  if (!t) return {};
  const scores: Partial<Record<B1Module, number | null>> = {};
  for (const module of B1_MODULES.filter(
    (m) => a.module === 'all' || a.module === m,
  )) {
    if (module === 'reading' || module === 'hearing') {
      const qs = b1Questions(t, module);
      scores[module] = Math.round(
        (qs.filter((q) => a.answers[q.id] === q.answer).length / 30) * 100,
      );
    } else if (module === 'writing') {
      scores.writing = a.writingRatings.some((r) => r.some((v) => v === null))
        ? null
        : Math.round(
            a.writingRatings.reduce(
              (sum, rs, i) =>
                sum +
                (!a.writing[i].trim() || rs[0] === 0
                  ? 0
                  : rs.reduce<number>(
                      (s, v, k) => s + (v ?? 0) * weights[i][k],
                      0,
                    )),
              0,
            ),
          );
    } else
      scores.speaking = a.speakingRatings.some((v) => v === null)
        ? null
        : Math.round(
            a.speakingRatings.reduce<number>(
              (sum, v, i) => sum + (v ?? 0) * [28, 40, 16, 16][i],
              0,
            ),
          );
  }
  return scores;
}
export const b1Passed = (score: number | null | undefined) =>
  typeof score === 'number' && score >= 60;
export function finishB1(
  p: GoetheB1Progress,
  a: B1Attempt,
  now = Date.now(),
): GoetheB1Progress {
  return {
    history: [
      {
        id: a.id,
        testId: a.testId,
        module: a.module,
        at: now,
        scores: gradeB1(a),
      },
      ...p.history.filter((h) => h.id !== a.id),
    ].slice(0, 20),
  };
}
const rating = (v: unknown) =>
  v === null || [0, 0.25, 0.5, 0.75, 1].includes(v as number);
export function safeB1Draft(v: unknown): B1Attempt | undefined {
  if (!v || typeof v !== 'object') return;
  const a = v as B1Attempt,
    t = goetheB1Test(a.testId);
  if (
    !t ||
    a.version !== 1 ||
    typeof a.id !== 'string' ||
    !Number.isFinite(a.startedAt) ||
    typeof a.submitted !== 'boolean'
  )
    return;
  if (
    !['practice', 'exam'].includes(a.mode) ||
    ![...B1_MODULES, 'all'].includes(a.module)
  )
    return;
  if (
    (a.mode === 'practice' && a.module !== 'all') ||
    (a.mode === 'exam' &&
      (a.module === 'all' ||
        !Number.isFinite(a.endsAt) ||
        a.endsAt! <= a.startedAt))
  )
    return;
  if (
    a.module === 'speaking' &&
    (!Number.isFinite(a.prepEndsAt) ||
      a.prepEndsAt! <= a.startedAt ||
      a.prepEndsAt! >= a.endsAt!)
  )
    return;
  if (
    !Array.isArray(a.writing) ||
    a.writing.length !== 3 ||
    !a.writing.every((s) => typeof s === 'string')
  )
    return;
  if (
    !Array.isArray(a.writingRatings) ||
    a.writingRatings.length !== 3 ||
    !a.writingRatings.every(
      (r) => Array.isArray(r) && r.length === 4 && r.every(rating),
    )
  )
    return;
  if (
    !Array.isArray(a.speakingRatings) ||
    a.speakingRatings.length !== 4 ||
    !a.speakingRatings.every(rating)
  )
    return;
  if (a.practiceTab !== undefined && !B1_MODULES.includes(a.practiceTab))
    return;
  if (
    ![0, 1].includes(a.topic) ||
    !Array.isArray(a.notes) ||
    a.notes.length !== 3 ||
    !a.notes.every((s) => typeof s === 'string')
  )
    return;
  if (
    !a.answers ||
    Array.isArray(a.answers) ||
    typeof a.answers !== 'object' ||
    !a.plays ||
    Array.isArray(a.plays) ||
    typeof a.plays !== 'object'
  )
    return;
  const qs = b1Questions(t);
  if (
    !Object.entries(a.answers).every(([id, n]) =>
      qs.some(
        (q) =>
          q.id === id && Number.isInteger(n) && n >= 0 && n < q.options.length,
      ),
    )
  )
    return;
  const clips = t.parts
    .filter((p) => p.module === 'hearing')
    .flatMap((p) => p.blocks);
  if (
    !Object.entries(a.plays).every(
      ([id, n]) =>
        Number.isInteger(n) && n >= 0 && clips.some((b) => b.id === id),
    )
  )
    return;
  return a;
}
export function normalizeB1Progress(v: unknown): GoetheB1Progress {
  const p = (v && typeof v === 'object' ? v : {}) as Partial<GoetheB1Progress>;
  return {
    draft: safeB1Draft(p.draft),
    history: Array.isArray(p.history)
      ? p.history
          .filter(
            (h) =>
              h &&
              typeof h.id === 'string' &&
              !!goetheB1Test(h.testId) &&
              [...B1_MODULES, 'all'].includes(h.module) &&
              Number.isFinite(h.at) &&
              h.scores &&
              typeof h.scores === 'object' &&
              Object.entries(h.scores).every(
                ([k, v]) =>
                  B1_MODULES.includes(k as B1Module) &&
                  (v === null || (Number.isFinite(v) && v >= 0 && v <= 100)),
              ),
          )
          .slice(0, 20)
      : [],
  };
}
