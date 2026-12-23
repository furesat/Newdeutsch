// Öğretmen paneli: Supabase'deki team_overview() yanıtını okur, doğrular ve özetler (saf; testler: src/test/teacher-panel.test.tsx).
// Satırları öğrencinin cihazı yazar: her alan burada yeniden denetlenir.
import { getSupabase } from '@/lib/supabase';
import { DEPARTMENTS, HOTEL_NAMES, HOTELS, type Department, type Hotel } from '@/lib/teamAccess';
import type { Course } from '@/types/content';
import { daysBetween } from '@/lib/utils';
import { moduleByOrder } from './plan';

export interface TestResult { best: number; last?: number; tries?: number; date?: string }
export interface Student {
  key: string;
  name: string;
  dept?: Department;
  hotel?: Hotel;
  synced: string;
  /** "0-1" = modül 0, ders 1 (anlatım dilinden bağımsız). */
  lessons: Set<string>;
  tests: Map<number, TestResult>;
  /** Çalışılan günler, eskiden yeniye (en çok son 120 gün). */
  days: string[];
}
/** scope: 'all' = Eder Collection'ın bütün otelleri; yoksa öğretmenin tek oteli. */
export interface Overview { students: Student[]; waiting: number; scope: Hotel | 'all'; /** Öğretmenleri yönetebilir. */ owner: boolean }

export type Scope = Hotel | 'all';
export interface Grant { email: string; hotel: Scope; /** Bu e-postayla giriş yapılmış. */ joined: boolean }
export type OverviewError = 'denied' | 'missing' | 'error';

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const obj = (v: unknown): Record<string, unknown> => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {});
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const score = (v: unknown): number | undefined => (typeof v === 'number' && v >= 0 && v <= 100 ? Math.round(v) : undefined);
const testOrder = (id: string) => {
  const m = /eder-m(\d{2})-test$/.exec(id);
  return m ? Number(m[1]) : undefined;
};

export function parseOverview(raw: unknown): Overview {
  const root = obj(raw);
  const students = arr(root.people).map((row, i): Student => {
    const p = obj(row);
    const lessons = new Set<string>();
    for (const id of arr(p.lessons)) {
      const m = /eder-m(\d{2})-l(\d{1,2})$/.exec(String(id));
      if (m) lessons.add(`${Number(m[1])}-${Number(m[2])}`);
    }
    const tests = new Map<number, TestResult>();
    for (const [id, v] of Object.entries(obj(p.tests))) {
      const n = testOrder(id);
      const s = score(v);
      if (n !== undefined && s !== undefined) tests.set(n, { best: Math.max(s, tests.get(n)?.best ?? 0) });
    }
    // Aynı test iki anlatım dilinde çözülmüş olabilir: denemeler toplanır, en yeni tarih son sonuçtur.
    for (const [id, v] of Object.entries(obj(p.log))) {
      const n = testOrder(id);
      const e = obj(v);
      const s = score(e.s);
      if (n === undefined || s === undefined || typeof e.at !== 'string' || !DAY.test(e.at)) continue;
      const cur = tests.get(n) ?? { best: s };
      const newer = !cur.date || e.at >= cur.date;
      tests.set(n, {
        best: Math.max(cur.best, s),
        last: newer ? s : cur.last,
        date: newer ? e.at : cur.date,
        tries: (cur.tries ?? 0) + (typeof e.n === 'number' && e.n > 0 ? Math.floor(e.n) : 1),
      });
    }
    return {
      key: String(p.key ?? i),
      name: String(p.name ?? '').trim() || '–',
      dept: DEPARTMENTS.find((d) => d === p.dept),
      hotel: HOTELS.find((h) => h === p.hotel),
      synced: String(p.synced ?? ''),
      lessons,
      tests,
      days: [...new Set(arr(p.days).map(String).filter((d) => DAY.test(d)))].sort(),
    };
  });
  return { students, waiting: typeof root.waiting === 'number' ? root.waiting : 0, scope: HOTELS.find((h) => h === root.scope) ?? 'all', owner: root.owner === true };
}

function errorKind(e: { code?: string } | null): OverviewError {
  if (e?.code === '42501') return 'denied';
  return e?.code === 'PGRST202' || e?.code === 'PGRST205' || e?.code === '42P01' ? 'missing' : 'error';
}

export async function loadOverview(): Promise<Overview | OverviewError> {
  try {
    const sb = await getSupabase();
    if (!sb) return 'missing';
    const { data, error } = await sb.rpc('team_overview');
    return error ? errorKind(error) : parseOverview(data);
  } catch {
    return 'error';
  }
}

/** Bu hesap öğretmen mi? Yalnız menüde bağlantı göstermek için; asıl denetim team_overview() içindedir. */
export async function checkTeacher(): Promise<boolean> {
  try {
    const sb = await getSupabase();
    if (!sb) return false;
    const { data, error } = await sb.rpc('team_role');
    return !error && typeof data === 'string';
  } catch {
    return false;
  }
}

/** Öğretmen listesi (yalnız yönetici); okunamazsa null. */
export async function loadGrants(): Promise<Grant[] | null> {
  try {
    const sb = await getSupabase();
    if (!sb) return null;
    const { data, error } = await sb.rpc('team_grants');
    if (error || !Array.isArray(data)) return null;
    return data.map(obj).map((g) => ({ email: String(g.email ?? ''), hotel: HOTELS.find((h) => h === g.hotel) ?? 'all', joined: g.joined === true }));
  } catch {
    return null;
  }
}

async function call(fn: string, args: Record<string, string>): Promise<boolean> {
  try {
    const sb = await getSupabase();
    if (!sb) return false;
    return !(await sb.rpc(fn, args)).error;
  } catch {
    return false;
  }
}
export const setGrant = (email: string, hotel: Scope): Promise<boolean> => call('team_grant_set', { p_email: email.trim().toLowerCase(), p_hotel: hotel });
export const removeGrant = (email: string): Promise<boolean> => call('team_grant_remove', { p_email: email });

export const lastDay = (s: Student): string | undefined => s.days.at(-1);
/** Son `n` günde (bugün dahil) çalışılan gün sayısı. */
export const activeIn = (s: Student, today: string, n: number): number => s.days.filter((d) => d <= today && daysBetween(d, today) < n).length;
/** Bir haftadır (ya da hiç) çalışmamış. */
export const idle = (s: Student, today: string): boolean => activeIn(s, today, 7) === 0;
export const passed = (s: Student, course: Course): number => course.modules.filter((m) => (s.tests.get(m.order)?.best ?? -1) >= m.test.passScore).length;
export const lessonTotal = (course: Course): number => course.modules.reduce((n, m) => n + m.lessons.length, 0);
export const lessonsIn = (s: Student, course: Course, order: number): number => {
  const total = moduleByOrder(course, order).lessons.length;
  let n = 0;
  for (let l = 1; l <= total; l++) if (s.lessons.has(`${order}-${l}`)) n++;
  return n;
};
export const lessonsDone = (s: Student, course: Course): number => course.modules.reduce((n, m) => n + lessonsIn(s, course, m.order), 0);

export type Sort = 'name' | 'progress' | 'last';
export function sortStudents(list: Student[], sort: Sort, course: Course): Student[] {
  const byName = (a: Student, b: Student) => a.name.localeCompare(b.name);
  return [...list].sort((a, b) => {
    if (sort === 'progress') return lessonsDone(b, course) - lessonsDone(a, course) || byName(a, b);
    if (sort === 'last') return (lastDay(b) ?? '').localeCompare(lastDay(a) ?? '') || byName(a, b);
    return byName(a, b);
  });
}

export interface TestRow { order: number; taken: number; passed: number; average?: number; below: Student[] }
export function testRows(list: Student[], course: Course): TestRow[] {
  return course.modules.map((m) => {
    const took = list.filter((s) => s.tests.has(m.order));
    const below = took.filter((s) => s.tests.get(m.order)!.best < m.test.passScore);
    return {
      order: m.order,
      taken: took.length,
      passed: took.length - below.length,
      average: took.length ? Math.round(took.reduce((n, s) => n + s.tests.get(m.order)!.best, 0) / took.length) : undefined,
      below,
    };
  });
}

/** Excel (de/tr ayarı) için noktalı virgüllü tablo. Formül gibi başlayan metin düz metin kalır. */
export function toCsv(list: Student[], course: Course, head: { name: string; hotel: string; dept: string; lessons: string; last: string; test: string }, depts: Record<Department, string>): string {
  const cell = (v: string | number) => {
    const s = String(v);
    const safe = typeof v === 'string' && /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
    return /[";\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  };
  const rows: (string | number)[][] = [
    [head.name, head.hotel, head.dept, head.lessons, head.last, ...course.modules.map((m) => `${head.test} ${m.order}: ${m.titleDe} (%)`)],
    ...list.map((s) => [s.name, s.hotel ? HOTEL_NAMES[s.hotel] : '', s.dept ? depts[s.dept] : '', lessonsDone(s, course), lastDay(s) ?? '', ...course.modules.map((m) => s.tests.get(m.order)?.best ?? '')]),
  ];
  return `\uFEFF${rows.map((r) => r.map(cell).join(';')).join('\r\n')}\r\n`;
}
