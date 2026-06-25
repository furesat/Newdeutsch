// Basit SM-2 türevi aralıklı tekrar algoritması.
// Değerlendirme: 'again' | 'hard' | 'good' | 'easy'.
import type { SrsCard } from '@/types/progress';

export type SrsRating = 'again' | 'hard' | 'good' | 'easy';

const DAY = 86_400_000;
const MIN_EASE = 1.3;

export interface SrsReviewResult {
  ease: number;
  intervalDays: number;
  dueAt: number;
  reps: number;
  lapses: number;
}

/**
 * Pure SM-2-style scheduler. Given a card's current state and a rating,
 * returns the next scheduling state. Time is injectable for testing.
 */
export function scheduleCard(
  card: Pick<SrsCard, 'ease' | 'intervalDays' | 'reps' | 'lapses'>,
  rating: SrsRating,
  now: number = Date.now(),
): SrsReviewResult {
  let { ease, intervalDays, reps, lapses } = card;

  if (rating === 'again') {
    lapses += 1;
    reps = 0;
    ease = Math.max(MIN_EASE, ease - 0.2);
    intervalDays = 0; // tekrar bugün gör (10 dk sonrası gibi)
    return { ease, intervalDays, reps, lapses, dueAt: now + 10 * 60_000 };
  }

  reps += 1;

  if (rating === 'hard') {
    ease = Math.max(MIN_EASE, ease - 0.15);
    intervalDays = intervalDays <= 1 ? 1 : Math.round(intervalDays * 1.2);
  } else if (rating === 'good') {
    if (reps === 1) intervalDays = 1;
    else if (reps === 2) intervalDays = 3;
    else intervalDays = Math.round(intervalDays * ease);
  } else {
    // easy
    ease = ease + 0.15;
    if (reps === 1) intervalDays = 2;
    else intervalDays = Math.round(intervalDays * ease * 1.3);
  }

  intervalDays = Math.max(1, intervalDays);
  return { ease, intervalDays, reps, lapses, dueAt: now + intervalDays * DAY };
}

export function newCard(
  partial: Omit<SrsCard, 'ease' | 'intervalDays' | 'dueAt' | 'reps' | 'lapses' | 'createdAt'>,
  now: number = Date.now(),
): SrsCard {
  return {
    ...partial,
    ease: 2.5,
    intervalDays: 0,
    dueAt: now, // hemen vadesi gelir (yeni kart)
    reps: 0,
    lapses: 0,
    createdAt: now,
  };
}

export function isDue(card: SrsCard, now: number = Date.now()): boolean {
  return card.dueAt <= now;
}
