export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export function todayStr(d: Date = new Date()): string {
  // Local YYYY-MM-DD (not UTC) so streaks/calendar roll over at the user's
  // local midnight rather than UTC midnight.
  const offsetMs = d.getTimezoneOffset() * 60 * 1000;
  return new Date(d.getTime() - offsetMs).toISOString().slice(0, 10);
}

export function daysBetween(a: string, b: string): number {
  const da = new Date(a + 'T00:00:00');
  const db = new Date(b + 'T00:00:00');
  return Math.round((db.getTime() - da.getTime()) / 86_400_000);
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const ARTICLE_COLORS: Record<string, string> = {
  der: 'text-der',
  die: 'text-die',
  das: 'text-das',
};
export function articleColor(a?: string): string {
  return (a && ARTICLE_COLORS[a]) || 'text-muted';
}
