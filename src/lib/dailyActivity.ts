// Bugünün etkinlik sayaçları (Fitness halkaları için). Progress içinde isteğe bağlı
// `today` alanında tutulur → eski kayıtlarla uyumlu, yedek/bulut ile birlikte gider.
import { todayStr } from '@/lib/utils';

export interface DailyActivity {
  date: string; // yerel YYYY-MM-DD
  reviews: number;
  lessons: number;
}

/** Bugünün sayaçları; başka günden kalan kayıt sıfır sayılır. */
export function todayCounts(t: DailyActivity | undefined, now: Date = new Date()): { reviews: number; lessons: number } {
  if (!t || t.date !== todayStr(now)) return { reviews: 0, lessons: 0 };
  return { reviews: t.reviews, lessons: t.lessons };
}

export function bumpToday(t: DailyActivity | undefined, key: 'reviews' | 'lessons', now: Date = new Date()): DailyActivity {
  const base = todayCounts(t, now);
  return { date: todayStr(now), ...base, [key]: base[key] + 1 };
}

/** Sprechen hedefi: en kısa oturum (Speaking Lab: "5 dk da tam gündür"). */
export const SPEAK_GOAL_MIN = 5;
/** Ders hedefi: günde 1 ders. */
export const LESSON_GOAL = 1;

export interface RingValues {
  review: number;
  lesson: number;
  speak: number;
}

/** 0–1 arası halka dolulukları. Vadesi gelen kart yoksa tekrar halkası dolu sayılır. */
export function ringValues(input: { reviews: number; due: number; lessons: number; speakMin: number }): RingValues {
  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  const totalReview = input.reviews + Math.max(0, input.due);
  return {
    review: totalReview === 0 ? 1 : clamp(input.reviews / totalReview),
    lesson: clamp(input.lessons / LESSON_GOAL),
    speak: clamp(input.speakMin / SPEAK_GOAL_MIN),
  };
}

export interface DaySpeak {
  date: string; // yerel YYYY-MM-DD
  label: string; // kısa gün adı (tr)
  min: number;
}

/** Son 7 günün (bugün dahil) Sprechen dakikaları, eskiden yeniye. */
export function weekSpeakMinutes(attempts: { startedAt: number; durationMs: number }[], now: Date = new Date()): DaySpeak[] {
  const days: DaySpeak[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    days.push({ date: todayStr(d), label: d.toLocaleDateString('tr-TR', { weekday: 'short' }), min: 0 });
  }
  const index = new Map(days.map((d, i) => [d.date, i]));
  for (const a of attempts) {
    const i = index.get(todayStr(new Date(a.startedAt)));
    if (i !== undefined) days[i].min += (a.durationMs || 0) / 60_000;
  }
  return days;
}

/** Günlük üç hedefin ortalaması (0–1): yol çizgisinin ne kadar ilerleyeceği. */
export function dayProgress(r: RingValues): number {
  return (r.review + r.lesson + r.speak) / 3;
}
