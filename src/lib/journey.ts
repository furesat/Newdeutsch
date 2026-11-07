import type {
  Appointment,
  AppointmentKind,
  DestinationCountry,
  ExamProvider,
  JourneyLevel,
  JourneyProfile,
  JourneyStage,
  JourneyTargetLevel,
  MigrationGoal,
  RailWeights,
} from '@/types/journey';

export const DESTINATIONS: readonly DestinationCountry[] = ['DE', 'AT', 'CH', 'UNDECIDED'];
export const MIGRATION_GOALS: readonly MigrationGoal[] = [
  'exam-only', 'family', 'skilled-work', 'recognition', 'study', 'vocational-training', 'integration-residence', 'daily-life',
];
export const JOURNEY_STAGES: readonly JourneyStage[] = [
  'exploring', 'pre-exam', 'post-exam-pre-arrival', 'newly-arrived', 'job-search', 'employed', 'recognition-in-progress', 'long-term-integration',
];
export const JOURNEY_LEVELS: readonly JourneyLevel[] = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
export const APPOINTMENT_KINDS: readonly AppointmentKind[] = ['doctor', 'office', 'interview', 'flat', 'bank', 'travel'];
export const MAX_APPOINTMENTS = 5;
export const EXAM_PROVIDERS: readonly ExamProvider[] = ['goethe', 'oesd', 'oeif', 'telc', 'dtz', 'swiss-recognized', 'none'];

const WORK_GOALS: readonly MigrationGoal[] = ['skilled-work', 'recognition', 'vocational-training'];

const pick = <T extends string>(list: readonly T[], v: unknown, fallback: T): T =>
  typeof v === 'string' && (list as readonly string[]).includes(v) ? (v as T) : fallback;
const optPick = <T extends string>(list: readonly T[], v: unknown): T | undefined =>
  typeof v === 'string' && (list as readonly string[]).includes(v) ? (v as T) : undefined;
const optDate = (v: unknown): string | undefined =>
  typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) ? v : undefined;
const optText = (v: unknown, max = 80): string | undefined =>
  typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : undefined;

/** Eski profil için yolculuk: mevcut seviye ve günlük hedef korunur, gerisi kurulumda sorulur. */
export function backfillJourney(
  profileId: string,
  from: { level?: string; dailyGoalMinutes?: number },
  now = Date.now(),
): JourneyProfile {
  return {
    profileId,
    destinationCountry: 'UNDECIDED',
    primaryGoal: 'daily-life',
    secondaryGoals: [],
    currentLevel: pick(JOURNEY_LEVELS, from.level, 'A1'),
    workContexts: [],
    journeyStage: 'exploring',
    dailyGoalMinutes: clampMinutes(from.dailyGoalMinutes),
    needsSetup: true,
    createdAt: now,
    updatedAt: now,
  };
}

function clampMinutes(v: unknown): number {
  return typeof v === 'number' && Number.isFinite(v) ? Math.min(240, Math.max(5, Math.round(v))) : 15;
}

/** Depodan/yedekten gelen değeri doğrular; geçersizse null (çağıran backfill yapar). */
export function normalizeJourney(raw: unknown, profileId: string): JourneyProfile | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const primaryGoal = pick(MIGRATION_GOALS, r.primaryGoal, 'daily-life');
  const secondaryGoals = Array.isArray(r.secondaryGoals)
    ? [...new Set(r.secondaryGoals.filter((g): g is MigrationGoal => MIGRATION_GOALS.includes(g as MigrationGoal)))].filter((g) => g !== primaryGoal)
    : [];
  const workContexts = Array.isArray(r.workContexts)
    ? [...new Set(r.workContexts.map((c) => optText(c, 40)).filter((c): c is string => !!c))].slice(0, 20)
    : [];
  const appointments = Array.isArray(r.appointments)
    ? r.appointments
        .map((a) => (a && typeof a === 'object' ? (a as Record<string, unknown>) : {}))
        .map((a) => ({ kind: optPick(APPOINTMENT_KINDS, a.kind), date: optDate(a.date) }))
        .filter((a): a is Appointment => !!a.kind && !!a.date)
        .filter((a, i, all) => all.findIndex((b) => b.kind === a.kind && b.date === a.date) === i)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, MAX_APPOINTMENTS)
    : [];
  const created = typeof r.createdAt === 'number' ? r.createdAt : Date.now();
  return {
    profileId,
    destinationCountry: pick(DESTINATIONS, r.destinationCountry, 'UNDECIDED'),
    destinationRegion: optText(r.destinationRegion),
    primaryGoal,
    secondaryGoals,
    currentLevel: pick(JOURNEY_LEVELS, r.currentLevel, 'A1'),
    ...(r.levelUnsure === true ? { levelUnsure: true } : {}),
    targetLevel: optPick(JOURNEY_LEVELS.filter((l): l is JourneyTargetLevel => l !== 'A0'), r.targetLevel),
    examProvider: optPick(EXAM_PROVIDERS, r.examProvider),
    examId: optText(r.examId),
    examDate: optDate(r.examDate),
    arrivalDate: optDate(r.arrivalDate),
    workStartDate: optDate(r.workStartDate),
    professionTrack: optText(r.professionTrack, 40),
    specialization: optText(r.specialization, 40),
    workContexts,
    ...(appointments.length ? { appointments } : {}),
    journeyStage: pick(JOURNEY_STAGES, r.journeyStage, 'exploring'),
    dailyGoalMinutes: clampMinutes(r.dailyGoalMinutes),
    ...(r.needsSetup === true ? { needsSetup: true } : {}),
    createdAt: created,
    updatedAt: typeof r.updatedAt === 'number' ? r.updatedAt : created,
  };
}

const DAY = 86_400_000;
/** a → b gün farkı (yerel takvim günü, ikisi de YYYY-MM-DD ya da ms). */
function daysUntil(date: string | undefined, today: Date): number | undefined {
  if (!date) return undefined;
  const [y, m, d] = date.split('-').map(Number);
  const target = new Date(y, m - 1, d).getTime();
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  return Math.round((target - start) / DAY);
}

export function hasWorkFocus(j: JourneyProfile): boolean {
  return !!j.professionTrack || WORK_GOALS.includes(j.primaryGoal) || j.secondaryGoals.some((g) => WORK_GOALS.includes(g));
}

export type RailSituation = 'exam-soon' | 'newly-arrived-working' | 'moving-soon' | 'exam-months-work' | 'baseline';

/**
 * Deterministik ray ağırlıkları (araştırma §10 örnek ağırlıkları). AI bu planın otoritesi değildir.
 * baseline ve iş hedefi olmayanlarda Work → Life aktarımı ürün varsayımıdır (to verify: kullanım verisiyle ayarlanacak).
 */
export function railWeights(j: JourneyProfile, today = new Date()): { situation: RailSituation; weights: RailWeights } {
  const exam = daysUntil(j.examDate, today);
  const arrival = daysUntil(j.arrivalDate, today);
  const work = daysUntil(j.workStartDate, today);
  const examAhead = exam !== undefined && exam >= 0;

  let situation: RailSituation;
  let w: RailWeights;
  if (examAhead && exam! <= 30) {
    situation = 'exam-soon';
    w = { exam: 55, core: 25, work: 10, life: 10 };
  } else if ((arrival !== undefined && arrival <= 0 && work !== undefined && work <= 0) || j.journeyStage === 'employed') {
    situation = 'newly-arrived-working';
    w = { exam: 5, core: 15, work: 40, life: 40 };
  } else if ((arrival !== undefined && arrival >= 0 && arrival <= 30) || j.journeyStage === 'post-exam-pre-arrival') {
    situation = 'moving-soon';
    w = { exam: 10, core: 20, work: 35, life: 35 };
  } else if (examAhead && exam! <= 122) {
    situation = 'exam-months-work';
    w = { exam: 25, core: 35, work: 25, life: 15 };
  } else {
    situation = 'baseline';
    w = { exam: j.examProvider && j.examProvider !== 'none' ? 20 : 10, core: 50, work: 20, life: 20 };
  }
  if (!hasWorkFocus(j)) w = { ...w, life: w.life + w.work, work: 0 };
  const total = w.core + w.exam + w.life + w.work;
  if (total !== 100) w = { ...w, core: w.core + (100 - total) };
  return { situation, weights: w };
}

/** Ağırlıkları dakikalara böler (toplam = günlük hedef; en büyük kalan yöntemi). */
export function railMinutes(weights: RailWeights, total: number): RailWeights {
  const keys = Object.keys(weights) as (keyof RailWeights)[];
  const raw = keys.map((k) => ({ k, v: (weights[k] * total) / 100 }));
  const out = Object.fromEntries(raw.map(({ k, v }) => [k, Math.floor(v)])) as RailWeights;
  let rest = total - keys.reduce((s, k) => s + out[k], 0);
  for (const { k } of [...raw].sort((a, b) => (b.v % 1) - (a.v % 1))) {
    if (rest <= 0) break;
    if (weights[k] > 0) { out[k] += 1; rest -= 1; }
  }
  return out;
}

/** Hedef sınavdan hedef seviye; yoksa mevcut seviyenin bir üstü. */
export function suggestTargetLevel(current: JourneyLevel, examLevel?: JourneyTargetLevel): JourneyTargetLevel {
  if (examLevel) return examLevel;
  const order: JourneyTargetLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const i = JOURNEY_LEVELS.indexOf(current);
  return order[Math.min(order.length - 1, i)];
}

/**
 * Tarihlerden ve amaçtan aşama türetir (kullanıcıya ayrıca sorulmaz).
 * 180 gün sonrası uzun süreli entegrasyon sayılır — ürün varsayımı (to verify).
 */
export function deriveStage(j: JourneyProfile, today = new Date()): JourneyStage {
  const exam = daysUntil(j.examDate, today);
  const arrival = daysUntil(j.arrivalDate, today);
  const work = daysUntil(j.workStartDate, today);
  if (work !== undefined && work <= 0) return 'employed';
  if (arrival !== undefined && arrival <= 0) {
    if (arrival < -180) return 'long-term-integration';
    return hasWorkFocus(j) ? 'job-search' : 'newly-arrived';
  }
  if (exam !== undefined && exam >= 0) return 'pre-exam';
  if (arrival !== undefined && arrival > 0) return 'post-exam-pre-arrival';
  if (j.primaryGoal === 'recognition') return 'recognition-in-progress';
  return 'exploring';
}

/** Başlangıç kursu: A0/A1 → A1, A2 → A2, B1 → B1, B2/C1 → C1 (B2 kursu yok). */
export function courseLevelFor(level: JourneyLevel): 'A1' | 'A2' | 'B1' | 'C1' {
  if (level === 'B2' || level === 'C1') return 'C1';
  if (level === 'B1') return 'B1';
  return level === 'A2' ? 'A2' : 'A1';
}
