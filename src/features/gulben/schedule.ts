// Kept free of heavy imports so the app shell (sidebar) can show the current week.
export const PLAN_START = '2026-12-01';
export type PlanDay = { phase: 'before' | 'active' | 'after'; week: number; day: number };
/**
 * Where "today" falls in the plan. Days 0–4 study (10 words each), day 5 light review, day 6 rest.
 * Before the start the plan shows week 1; after week 8 it points to the A2 gate. Uses local calendar days.
 */
export function planDay(now: Date = new Date()): PlanDay {
  const [y, m, d] = PLAN_START.split('-').map(Number);
  const diff = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(y, m - 1, d)) / 86400000);
  if (diff < 0) return { phase: 'before', week: 0, day: 0 };
  if (diff >= 56) return { phase: 'after', week: 7, day: 6 };
  return { phase: 'active', week: Math.floor(diff / 7), day: diff % 7 };
}
