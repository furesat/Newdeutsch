// IT-Techniker Akademie — pure learning logic (no I/O): progress, spaced repetition,
// adaptive question order, daily plan, scenario fact matching and deterministic assessment.
import { scheduleCard, type SrsRating } from '@/lib/srs';
import type { AcademyCatalog, AcademyLesson, Scenario, ScenarioFact, TestQuestion } from './types';

const DAY = 86_400_000;

export type LessonStep = 'verstehen' | 'wortschatz' | 'praxis' | 'gespraech' | 'feedback' | 'test';
export const LESSON_STEPS: LessonStep[] = ['verstehen', 'wortschatz', 'praxis', 'gespraech', 'feedback', 'test'];

export interface RepCard {
  ease: number;
  intervalDays: number;
  dueAt: number;
  reps: number;
  lapses: number;
}

export interface AcademyError {
  at: number;
  area: 'tech' | 'lang';
  topic: string;
  note: string;
}

export interface AcademyProgress {
  v: 1;
  /** term:<termId> (Fachwortschatz) and q:<questionId> (wrongly answered test questions). */
  cards: Record<string, RepCard>;
  lessons: Record<string, { steps: Partial<Record<LessonStep, number>>; testBest?: number; completedAt?: number }>;
  scenarios: Record<string, { runs: number; bestTech: number; bestLang: number; lastAt: number }>;
  labs: Record<string, { at: number; passed: boolean }>;
  topics: Record<string, { right: number; wrong: number }>;
  errors: AcademyError[];
  /** yyyy-mm-dd → minutes studied (counted while the academy is open and visible). */
  minutes: Record<string, number>;
  /** EWMA 0–1 from tests/scenarios (tech) and conversation/term reviews (lang). */
  skill: { tech: number; lang: number };
  updatedAt: number;
}

export function emptyProgress(): AcademyProgress {
  return { v: 1, cards: {}, lessons: {}, scenarios: {}, labs: {}, topics: {}, errors: [], minutes: {}, skill: { tech: 0, lang: 0 }, updatedAt: 0 };
}

const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
const num = (x: unknown, d = 0) => (typeof x === 'number' && Number.isFinite(x) ? x : d);

/** Validates data coming from the cloud row / local cache; unknown or broken parts are dropped. */
export function parseProgress(raw: unknown): AcademyProgress {
  const p = emptyProgress();
  if (!isObj(raw) || raw.v !== 1) return p;
  if (isObj(raw.cards))
    for (const [k, c] of Object.entries(raw.cards))
      if (isObj(c) && /^(term|q):/.test(k))
        p.cards[k] = { ease: Math.max(1.3, num(c.ease, 2.5)), intervalDays: num(c.intervalDays), dueAt: num(c.dueAt), reps: num(c.reps), lapses: num(c.lapses) };
  if (isObj(raw.lessons))
    for (const [k, l] of Object.entries(raw.lessons)) {
      if (!isObj(l)) continue;
      const steps: Partial<Record<LessonStep, number>> = {};
      if (isObj(l.steps)) for (const s of LESSON_STEPS) if (typeof l.steps[s] === 'number') steps[s] = l.steps[s] as number;
      p.lessons[k] = { steps, ...(typeof l.testBest === 'number' ? { testBest: l.testBest } : {}), ...(typeof l.completedAt === 'number' ? { completedAt: l.completedAt } : {}) };
    }
  if (isObj(raw.scenarios))
    for (const [k, s] of Object.entries(raw.scenarios))
      if (isObj(s)) p.scenarios[k] = { runs: num(s.runs), bestTech: num(s.bestTech), bestLang: num(s.bestLang), lastAt: num(s.lastAt) };
  if (isObj(raw.labs)) for (const [k, l] of Object.entries(raw.labs)) if (isObj(l)) p.labs[k] = { at: num(l.at), passed: l.passed === true };
  if (isObj(raw.topics)) for (const [k, t] of Object.entries(raw.topics)) if (isObj(t)) p.topics[k] = { right: num(t.right), wrong: num(t.wrong) };
  if (Array.isArray(raw.errors))
    p.errors = raw.errors
      .filter((e): e is Record<string, unknown> => isObj(e) && (e.area === 'tech' || e.area === 'lang') && typeof e.note === 'string')
      .slice(-200)
      .map((e) => ({ at: num(e.at), area: e.area as 'tech' | 'lang', topic: String(e.topic ?? ''), note: String(e.note).slice(0, 300) }));
  if (isObj(raw.minutes)) for (const [k, m] of Object.entries(raw.minutes)) if (/^\d{4}-\d{2}-\d{2}$/.test(k)) p.minutes[k] = num(m);
  if (isObj(raw.skill)) p.skill = { tech: clamp01(num(raw.skill.tech)), lang: clamp01(num(raw.skill.lang)) };
  p.updatedAt = num(raw.updatedAt);
  return p;
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const ewma = (old: number, value: number, alpha = 0.25) => clamp01(old === 0 ? value : old + alpha * (value - old));

export function dayKey(now = Date.now()): string {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function touch(p: AcademyProgress, now: number): AcademyProgress {
  return { ...p, updatedAt: now };
}

// ── Lesson steps ─────────────────────────────────────────────────────
export function markStep(p: AcademyProgress, lessonId: string, step: LessonStep, now = Date.now()): AcademyProgress {
  const l = p.lessons[lessonId] ?? { steps: {} };
  const steps = { ...l.steps, [step]: l.steps[step] ?? now };
  const completedAt = l.completedAt ?? (LESSON_STEPS.every((s) => steps[s]) ? now : undefined);
  return touch({ ...p, lessons: { ...p.lessons, [lessonId]: { ...l, steps, ...(completedAt ? { completedAt } : {}) } } }, now);
}

export function lessonDone(p: AcademyProgress, lessonId: string): number {
  const steps = p.lessons[lessonId]?.steps ?? {};
  return LESSON_STEPS.filter((s) => steps[s]).length;
}

// ── Spaced repetition (terms + wrong questions) ─────────────────────
export function ensureTermCards(p: AcademyProgress, termIds: string[], now = Date.now()): AcademyProgress {
  const missing = termIds.filter((id) => !p.cards[`term:${id}`]);
  if (!missing.length) return p;
  const cards = { ...p.cards };
  for (const id of missing) cards[`term:${id}`] = { ease: 2.5, intervalDays: 0, dueAt: now, reps: 0, lapses: 0 };
  return touch({ ...p, cards }, now);
}

export function rateCard(p: AcademyProgress, key: string, rating: SrsRating, now = Date.now()): AcademyProgress {
  const c = p.cards[key] ?? { ease: 2.5, intervalDays: 0, dueAt: now, reps: 0, lapses: 0 };
  const next = scheduleCard(c, rating, now);
  const value = rating === 'again' ? 0 : rating === 'hard' ? 0.5 : 1;
  const skill = key.startsWith('term:') ? { ...p.skill, lang: ewma(p.skill.lang, value, 0.1) } : p.skill;
  return touch({ ...p, cards: { ...p.cards, [key]: next }, skill }, now);
}

export function dueKeys(p: AcademyProgress, now = Date.now(), prefix?: 'term:' | 'q:'): string[] {
  return Object.entries(p.cards)
    .filter(([k, c]) => c.dueAt <= now && (!prefix || k.startsWith(prefix)))
    .sort((a, b) => a[1].dueAt - b[1].dueAt)
    .map(([k]) => k);
}

// ── Questions: mastery + adaptive order ─────────────────────────────
export function mastery(p: AcademyProgress, topic: string): number {
  const t = p.topics[topic];
  if (!t || t.right + t.wrong === 0) return 0;
  // Laplace-smoothed share of correct answers.
  return (t.right + 1) / (t.right + t.wrong + 2);
}

export function recordAnswer(p: AcademyProgress, q: TestQuestion, correct: boolean, now = Date.now()): AcademyProgress {
  const t = p.topics[q.topic] ?? { right: 0, wrong: 0 };
  const topics = { ...p.topics, [q.topic]: correct ? { ...t, right: t.right + 1 } : { ...t, wrong: t.wrong + 1 } };
  const key = `q:${q.id}`;
  let cards = p.cards;
  if (!correct) {
    // Wrong → back tomorrow (and again until answered correctly in review).
    const c = cards[key] ?? { ease: 2.5, intervalDays: 0, dueAt: now, reps: 0, lapses: 0 };
    cards = { ...cards, [key]: { ...c, reps: 0, lapses: c.lapses + 1, intervalDays: 1, dueAt: now + DAY } };
  } else if (cards[key]) {
    cards = { ...cards, [key]: scheduleCard(cards[key], 'good', now) };
  }
  const errors = correct ? p.errors : [...p.errors, { at: now, area: 'tech' as const, topic: q.topic, note: q.prompt.slice(0, 200) }].slice(-200);
  return touch({ ...p, topics, cards, errors, skill: { ...p.skill, tech: ewma(p.skill.tech, correct ? 1 : 0, 0.1) } }, now);
}

/**
 * Adaptive order: weak topics first at their own difficulty, strong topics (mastery ≥ 0.75)
 * start with the hardest questions. Deterministic for a given progress state.
 */
export function orderQuestions(questions: TestQuestion[], p: AcademyProgress): TestQuestion[] {
  const score = (q: TestQuestion) => {
    const m = mastery(p, q.topic);
    const strong = m >= 0.75;
    // weak topics: low mastery first, easy before hard; strong topics: hard first, after weak ones.
    return strong ? 10 - q.difficulty : m * 5 + q.difficulty;
  };
  return [...questions].sort((a, b) => score(a) - score(b) || a.id.localeCompare(b.id));
}

export function recordTest(p: AcademyProgress, lessonId: string, pct: number, now = Date.now()): AcademyProgress {
  const l = p.lessons[lessonId] ?? { steps: {} };
  return touch({ ...p, lessons: { ...p.lessons, [lessonId]: { ...l, testBest: Math.max(l.testBest ?? 0, pct) } } }, now);
}

// ── Scenarios / labs / errors / minutes ─────────────────────────────
export function recordScenario(p: AcademyProgress, id: string, tech: number, lang: number, now = Date.now()): AcademyProgress {
  const s = p.scenarios[id] ?? { runs: 0, bestTech: 0, bestLang: 0, lastAt: 0 };
  return touch(
    {
      ...p,
      scenarios: { ...p.scenarios, [id]: { runs: s.runs + 1, bestTech: Math.max(s.bestTech, tech), bestLang: Math.max(s.bestLang, lang), lastAt: now } },
      skill: { tech: ewma(p.skill.tech, tech / 100), lang: ewma(p.skill.lang, lang / 100) },
    },
    now,
  );
}

export function recordLab(p: AcademyProgress, id: string, passed: boolean, now = Date.now()): AcademyProgress {
  const prev = p.labs[id];
  return touch({ ...p, labs: { ...p.labs, [id]: { at: now, passed: passed || !!prev?.passed } } }, now);
}

export function addErrors(p: AcademyProgress, errs: Omit<AcademyError, 'at'>[], now = Date.now()): AcademyProgress {
  if (!errs.length) return p;
  return touch({ ...p, errors: [...p.errors, ...errs.map((e) => ({ ...e, at: now, note: e.note.slice(0, 300) }))].slice(-200) }, now);
}

export function addMinutes(p: AcademyProgress, minutes: number, now = Date.now()): AcademyProgress {
  const k = dayKey(now);
  return touch({ ...p, minutes: { ...p.minutes, [k]: Math.round(((p.minutes[k] ?? 0) + minutes) * 10) / 10 } }, now);
}

// ── Overview numbers ────────────────────────────────────────────────
export function itProgress(p: AcademyProgress, cat: AcademyCatalog): number {
  const lessons = cat.lessons;
  if (!lessons.length) return 0;
  const lessonPart = lessons.reduce((s, l) => s + ((p.lessons[l.id]?.testBest ?? 0) / 100) * 0.6 + (lessonDone(p, l.id) / LESSON_STEPS.length) * 0.4, 0) / lessons.length;
  const labPart = cat.labs.length ? cat.labs.filter((l) => p.labs[l.id]?.passed).length / cat.labs.length : 0;
  return Math.round((lessonPart * 0.8 + labPart * 0.2) * 100);
}

export function deProgress(p: AcademyProgress, cat: AcademyCatalog): number {
  const terms = cat.lessons.flatMap((l) => l.terms);
  if (!terms.length) return 0;
  // A term counts as learned after two successful reviews in a row (reps ≥ 2).
  const learned = terms.filter((t) => (p.cards[`term:${t.id}`]?.reps ?? 0) >= 2).length / terms.length;
  const conv = cat.scenarios.length ? cat.scenarios.reduce((s, sc) => s + (p.scenarios[sc.id]?.bestLang ?? 0) / 100, 0) / cat.scenarios.length : 0;
  return Math.round((learned * 0.6 + conv * 0.4) * 100);
}

export function weakTopics(p: AcademyProgress, limit = 3): string[] {
  return Object.entries(p.topics)
    .filter(([, t]) => t.wrong > 0)
    .map(([k]) => [k, mastery(p, k)] as const)
    .filter(([, m]) => m < 0.75)
    .sort((a, b) => a[1] - b[1])
    .slice(0, limit)
    .map(([k]) => k);
}

// ── Daily plan (20 / 40 / 60 min) ───────────────────────────────────
export type PlanItem =
  | { kind: 'review'; minutes: number; count: number }
  | { kind: 'lesson'; minutes: number; lessonId: string; step: LessonStep }
  | { kind: 'scenario'; minutes: number; scenarioId: string }
  | { kind: 'lab'; minutes: number; labId: string };

export function nextLesson(p: AcademyProgress, cat: AcademyCatalog): AcademyLesson | undefined {
  const ordered = cat.modules
    .filter((m) => m.status === 'ready')
    .sort((a, b) => a.order - b.order)
    .flatMap((m) => m.lessonIds.map((id) => cat.lessons.find((l) => l.id === id)).filter((l): l is AcademyLesson => !!l));
  return ordered.find((l) => !p.lessons[l.id]?.completedAt);
}

export function dailyPlan(budget: 20 | 40 | 60, p: AcademyProgress, cat: AcademyCatalog, now = Date.now()): PlanItem[] {
  const items: PlanItem[] = [];
  let left = budget;
  const due = dueKeys(p, now).length;
  if (due) {
    const minutes = Math.min(Math.max(3, Math.ceil(due * 0.4)), Math.round(budget * 0.3));
    items.push({ kind: 'review', minutes, count: Math.min(due, Math.round(minutes / 0.4)) });
    left -= minutes;
  }
  const lesson = nextLesson(p, cat);
  if (lesson) {
    const done = p.lessons[lesson.id]?.steps ?? {};
    const open = LESSON_STEPS.filter((s) => !done[s]);
    const perStep = Math.max(4, Math.round(lesson.minutes / LESSON_STEPS.length));
    // 20 min: mostly the lesson; 40/60 min: ~60 % lesson, the rest for conversation + lab practice.
    let lessonLeft = budget === 20 ? left : Math.min(left, Math.round(budget * 0.6));
    for (const step of open) {
      const m = step === 'gespraech' ? 10 : perStep;
      if (lessonLeft < m) break;
      items.push({ kind: 'lesson', lessonId: lesson.id, step, minutes: m });
      lessonLeft -= m;
      left -= m;
      if (budget === 20 && items.filter((i) => i.kind === 'lesson').length >= 2) break;
    }
  }
  // Longer plans: one more customer conversation (weakest scenario first) and a Windows 365 lab task.
  if (budget >= 40 && left >= 10) {
    const sc = [...cat.scenarios].sort((a, b) => (p.scenarios[a.id]?.bestTech ?? -1) - (p.scenarios[b.id]?.bestTech ?? -1))[0];
    if (sc && !items.some((i) => i.kind === 'lesson' && i.step === 'gespraech' && cat.lessons.find((l) => l.id === i.lessonId)?.scenarioId === sc.id)) {
      items.push({ kind: 'scenario', scenarioId: sc.id, minutes: 10 });
      left -= 10;
    }
  }
  if (budget >= 40 && left >= 8) {
    const lab = cat.labs.find((l) => !p.labs[l.id]?.passed);
    if (lab) {
      items.push({ kind: 'lab', labId: lab.id, minutes: lab.minutes });
      left -= lab.minutes;
    }
  }
  if (budget === 60 && left >= 10) {
    const extra = cat.scenarios.find((s) => !items.some((i) => i.kind === 'scenario' && i.scenarioId === s.id));
    if (extra) items.push({ kind: 'scenario', scenarioId: extra.id, minutes: 10 });
  }
  return items;
}

// ── Kundengespräch: fact matching ───────────────────────────────────
export function fold(s: string): string {
  return s
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/\s+/g, ' ')
    .trim();
}

const compiled = new Map<string, RegExp | null>();
function rx(src: string): RegExp | null {
  if (!compiled.has(src)) {
    try {
      compiled.set(src, new RegExp(src, 'i'));
    } catch {
      compiled.set(src, null);
    }
  }
  return compiled.get(src) ?? null;
}

export function factMatches(f: ScenarioFact, question: string): boolean {
  const q = fold(question);
  return f.triggers.some((t) => rx(t)?.test(q));
}

export interface CustomerTurn {
  reply: string;
  factIds: string[];
}

/** Deterministic customer: answers every matching fact (respecting `after`), else a fallback line. */
export function customerReply(sc: Scenario, question: string, revealed: ReadonlySet<string>, turn: number): CustomerTurn {
  const hits = sc.facts.filter((f) => factMatches(f, question));
  if (!hits.length) return { reply: sc.fallback[turn % sc.fallback.length], factIds: [] };
  const parts: string[] = [];
  const ids: string[] = [];
  for (const f of hits.slice(0, 2)) {
    if (f.after && !revealed.has(f.after) && !ids.includes(f.after)) {
      parts.push(f.before ?? sc.fallback[turn % sc.fallback.length]);
      continue;
    }
    parts.push(f.answer);
    ids.push(f.id);
  }
  return { reply: parts.join(' '), factIds: ids };
}

// ── Deterministic assessment ────────────────────────────────────────
export interface TechAssessment {
  score: number;
  foundRequired: string[];
  missedRequired: string[];
  diagnosisCorrect: boolean;
  risky: string[];
  good: string[];
}

export function assessTech(sc: Scenario, revealed: ReadonlySet<string>, diagnosisId: string, actionIds: string[]): TechAssessment {
  const foundRequired = sc.required.filter((id) => revealed.has(id));
  const missedRequired = sc.required.filter((id) => !revealed.has(id));
  const diagnosisCorrect = !!sc.diagnoses.find((d) => d.id === diagnosisId)?.correct;
  const chosen = sc.actions.filter((a) => actionIds.includes(a.id));
  const risky = chosen.filter((a) => a.kind === 'risky').map((a) => a.id);
  const good = chosen.filter((a) => a.kind === 'good').map((a) => a.id);
  const goodTotal = sc.actions.filter((a) => a.kind === 'good').length || 1;
  const score =
    (foundRequired.length / (sc.required.length || 1)) * 40 +
    (diagnosisCorrect ? 35 : 0) +
    (good.length / goodTotal) * 25 -
    risky.length * 15;
  return { score: Math.max(0, Math.min(100, Math.round(score))), foundRequired, missedRequired, diagnosisCorrect, risky, good };
}

export interface LangCheck {
  id: 'sie' | 'polite' | 'questions' | 'terms' | 'summary';
  ok: boolean;
}

/**
 * Transparent language checklist (no fake score): formal Sie, polite forms, real questions,
 * use of the lesson's technical terms and a closing summary. Score = share of passed checks.
 */
export function assessLanguage(lines: string[], terms: string[]): { checks: LangCheck[]; score: number; usedTerms: string[] } {
  const text = lines.join(' \n ');
  const f = fold(text);
  const usesDu = /\b(du|dich|dir|dein|deine|hast du|kannst du)\b/.test(f);
  const usedTerms = terms.filter((t) => {
    const core = fold(t.replace(/^(der|die|das)\s+/i, '')).split(/[ /(]/)[0];
    return core.length >= 3 && f.includes(core);
  });
  const checks: LangCheck[] = [
    { id: 'sie', ok: /\bsie\b|\bihnen\b|\bihr(e|en|em)?\b/.test(f) && !usesDu },
    { id: 'polite', ok: /\b(bitte|koennten|wuerden|wuerde|duerfte|danke)\b/.test(f) },
    { id: 'questions', ok: (text.match(/\?/g) ?? []).length >= 2 || lines.filter((l) => /^(seit|wann|was|welche|wie|ob|haben|koennen|ist|sind|funktioniert|sehen)\b/.test(fold(l))).length >= 2 },
    { id: 'terms', ok: usedTerms.length >= 2 },
    { id: 'summary', ok: /(ich (werde|pruefe|ueberpruefe|schaue|richte|setze)|zusammenfassend|das problem (konnte|ist|wurde)|ich melde mich)/.test(f) },
  ];
  return { checks, score: Math.round((checks.filter((c) => c.ok).length / checks.length) * 100), usedTerms };
}

// ── Lab checks ──────────────────────────────────────────────────────
export function checkLab(rules: { id: string; pattern: string }[], output: string): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  for (const r of rules) out[r.id] = !!rx(r.pattern)?.test(output);
  return out;
}

const IPV4 = /\b(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\.(?:25[0-5]|2[0-4]\d|1?\d?\d)){3}\b/;
export function followUpOk(kind: 'ipv4-in-output' | 'number-in-output' | 'free', answer: string, output: string): boolean {
  const a = answer.trim();
  if (!a) return false;
  if (kind === 'free') return a.length >= 3;
  if (kind === 'ipv4-in-output')
    return IPV4.test(a) && a.match(IPV4)![0] === a && new RegExp(`(^|[^\\d.])${a.replace(/\./g, '\\.')}($|[^\\d])`).test(output);
  return /^\d+$/.test(a) && new RegExp(`\\b${a}\\b`).test(output);
}

/** Fisher–Yates with a seed (stable order per question for the order task). */
export function shuffled<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    const j = h % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  if (a.length > 1 && a.every((x, i) => x === items[i])) a.push(a.shift()!);
  return a;
}
