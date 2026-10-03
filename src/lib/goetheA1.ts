import {
  FORM,
  HEARING,
  LISTEN_TRACK,
  READING,
  SPEAKING,
} from '@/content/goetheA1';

export type GoetheStage =
  'written' | 'oral-ready' | 'oral' | 'assessment' | 'result';
export interface GoetheAttempt {
  version: 1;
  id: string;
  mode: 'exam' | 'practice';
  stage: GoetheStage;
  startedAt: number;
  writtenEndsAt: number;
  oralEndsAt?: number;
  answers: Record<string, number>;
  form: string[];
  letter: string;
  plays: Record<string, number>;
  spoken: boolean[];
  ratings: (number | null)[]; // 3 letter content points + form + 5 speaking rounds; full/half/zero
  audioInterrupted: boolean;
}
export interface GoetheHistory {
  id: string;
  at: number;
  mode: GoetheAttempt['mode'];
  total: number;
  raw: number[];
  complete: boolean;
  audioInterrupted: boolean;
}
export interface GoetheProgress {
  draft?: GoetheAttempt;
  history: GoetheHistory[];
}
export const WRITTEN_MS = 65 * 60_000;
export const LISTEN_MS = 20 * 60_000;
export const ORAL_MS = 15 * 60_000;

export function createGoetheAttempt(
  mode: GoetheAttempt['mode'],
  now = Date.now(),
): GoetheAttempt {
  return {
    version: 1,
    id: `goethe-${now}-${Math.random().toString(36).slice(2, 8)}`,
    mode,
    stage: 'written',
    startedAt: now,
    writtenEndsAt: now + WRITTEN_MS,
    answers: {},
    form: Array(5).fill(''),
    letter: '',
    plays: {},
    spoken: Array(5).fill(false),
    ratings: Array(9).fill(null),
    audioInterrupted: false,
  };
}
export function remainingSeconds(end: number, now: number): number {
  return Math.max(0, Math.ceil((end - now) / 1000));
}
export function listeningSlot(startedAt: number, now: number) {
  let start = startedAt;
  for (let index = 0; index < LISTEN_TRACK.length; index++) {
    const item = LISTEN_TRACK[index];
    const end = start + item.seconds * 1000;
    if (now < end) return { ...item, index, start, end };
    start = end;
  }
  return null;
}
/** Wall clock, not interval count: continues across background tabs / reloads. */
export function advanceGoethe(a: GoetheAttempt, now: number): GoetheAttempt {
  if (a.mode === 'exam' && a.stage === 'written' && now >= a.writtenEndsAt)
    return { ...a, stage: 'oral-ready' };
  if (
    a.mode === 'exam' &&
    a.stage === 'oral' &&
    a.oralEndsAt &&
    now >= a.oralEndsAt
  )
    return { ...a, stage: 'assessment' };
  return a;
}
export function canEditWritten(a: GoetheAttempt, now: number) {
  return (
    a.stage === 'written' && (a.mode === 'practice' || now < a.writtenEndsAt)
  );
}
export function canReplay(a: GoetheAttempt, id: string) {
  const q = HEARING.find((item) => item.id === id);
  return a.stage === 'written' && a.mode === 'practice' && !!q; // exam playback is exclusively the scheduled track
}
export function normalizeForm(s: string) {
  return s
    .trim()
    .toLocaleLowerCase('de-DE')
    .replace(/\s+/g, '')
    .replace(/ß/g, 'ss')
    .replace(/[.,/\-]/g, '');
}
export function wordCount(s: string) {
  return s.trim() ? s.trim().split(/\s+/u).length : 0;
}
export function gradeGoethe(a: GoetheAttempt) {
  const objective = (qs: typeof HEARING) =>
    qs.reduce((score, q) => score + (a.answers[q.id] === q.answer ? 1 : 0), 0);
  const listening = objective(HEARING);
  const reading = objective(READING);
  const form = FORM.fields.reduce(
    (score, f, i) =>
      score +
      (f.answers.some(
        (v) => normalizeForm(v) === normalizeForm(a.form[i] ?? ''),
      )
        ? 1
        : 0),
    0,
  );
  // Goethe rounds the letter's averaged examiner score to whole raw points.
  // Here a single self-assessment replaces the two examiners and is explicitly labelled an estimate.
  const letter = a.letter.trim()
    ? Math.round(
        a.ratings
          .slice(0, 4)
          .reduce<number>((sum, v, i) => sum + (v ?? 0) * (i < 3 ? 3 : 1), 0),
      )
    : 0;
  const speaking = SPEAKING.reduce(
    (sum, _, i) => sum + (a.spoken[i] ? (a.ratings[4 + i] ?? 0) * 3 : 0),
    0,
  );
  const raw = [listening, reading, form + letter, speaking];
  const total = Math.round(raw.reduce((sum, v) => sum + v, 0) * 1.66);
  const assessed = a.ratings.every((v) => v === 0 || v === 0.5 || v === 1);
  // Completing a section does not require getting its answers right; the submitted oral rounds do require participation.
  const complete =
    (a.stage === 'assessment' || a.stage === 'result') &&
    a.spoken.every(Boolean);
  return {
    raw,
    total,
    assessed,
    complete,
    passed: assessed && complete && total >= 60,
  };
}
export function safeDraft(value: unknown): GoetheAttempt | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const a = value as GoetheAttempt;
  if (
    a.version !== 1 ||
    !['exam', 'practice'].includes(a.mode) ||
    !['written', 'oral-ready', 'oral', 'assessment', 'result'].includes(
      a.stage,
    ) ||
    typeof a.id !== 'string' ||
    !Number.isFinite(a.startedAt) ||
    !Number.isFinite(a.writtenEndsAt) ||
    (a.stage === 'oral' && !Number.isFinite(a.oralEndsAt))
  )
    return undefined;
  if (
    !Array.isArray(a.form) ||
    a.form.length !== 5 ||
    !a.form.every((v) => typeof v === 'string') ||
    typeof a.letter !== 'string' ||
    !Array.isArray(a.spoken) ||
    a.spoken.length !== 5 ||
    !a.spoken.every((v) => typeof v === 'boolean') ||
    !Array.isArray(a.ratings) ||
    a.ratings.length !== 9 ||
    !a.ratings.every((v) => v === null || v === 0 || v === 0.5 || v === 1)
  )
    return undefined;
  if (
    !a.answers ||
    typeof a.answers !== 'object' ||
    !a.plays ||
    typeof a.plays !== 'object'
  )
    return undefined;
  const questions = [...HEARING, ...READING];
  if (
    !Object.entries(a.answers).every(([id, v]) => {
      const q = questions.find((q) => q.id === id);
      return q && Number.isInteger(v) && v >= 0 && v < q.options.length;
    })
  )
    return undefined;
  if (!Object.values(a.plays).every((v) => Number.isInteger(v) && v >= 0))
    return undefined;
  return a;
}
