// Wortschatz progress per profile (device-local kv `wortschatz:<profileId>`; SRS state stays in the cards table).
import { db } from '@/lib/db';

export interface WordMeta {
  /** 1 Tanış · 2 Tanı · 3 Artikel · 4 Üret · 5 Duy ve söyle. */
  stage: number;
  /** Local date (YYYY-MM-DD) of the last stage step — at most one step per day. */
  stepDay?: string;
  /** Lifetime wrong answers (Eselsbrücke after the second). */
  wrong: number;
  mnemonic?: string;
}

export interface WortschatzStore {
  v: 1;
  words: Record<string, WordMeta>;
  day: { date: string; newWords: number; permanent: number; rounds: number };
  articles: { right: number; total: number };
  album: string[];
  /** Map landmarks already celebrated ("A1:3"). */
  seenLandmarks: string[];
  bestRound: number;
  bestCorrect: number;
  tages?: { date: string; score: number; correct: number };
  boss: { week: string; done: boolean; won: boolean; badges: string[] };
  /** Recent answer accuracy (EWMA) for the 85 % difficulty target. */
  accuracy: number;
}

export const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** ISO week key like 2026-W43. */
export function weekKey(d = new Date()): string {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = t.getUTCFullYear();
  const week = Math.ceil(((t.getTime() - Date.UTC(y, 0, 1)) / 86_400_000 + 1) / 7);
  return `${y}-W${String(week).padStart(2, '0')}`;
}

export function emptyStore(today = todayKey()): WortschatzStore {
  return {
    v: 1,
    words: {},
    day: { date: today, newWords: 0, permanent: 0, rounds: 0 },
    articles: { right: 0, total: 0 },
    album: [],
    seenLandmarks: [],
    bestRound: 0,
    bestCorrect: 0,
    boss: { week: weekKey(), done: false, won: false, badges: [] },
    accuracy: 0.85,
  };
}

const num = (v: unknown, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);

/** Validate a stored value; unknown/corrupt parts fall back to defaults. Rolls the day/week over. */
export function normalizeStore(raw: unknown, now = new Date()): WortschatzStore {
  const base = emptyStore(todayKey(now));
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<WortschatzStore>;
  const words: Record<string, WordMeta> = {};
  if (r.words && typeof r.words === 'object')
    for (const [id, m] of Object.entries(r.words)) {
      if (!m || typeof m !== 'object') continue;
      const stage = Math.min(5, Math.max(1, Math.round(num((m as WordMeta).stage, 1))));
      words[id] = {
        stage,
        stepDay: typeof m.stepDay === 'string' ? m.stepDay : undefined,
        wrong: Math.max(0, num(m.wrong)),
        mnemonic: typeof m.mnemonic === 'string' ? m.mnemonic.slice(0, 200) : undefined,
      };
    }
  const today = todayKey(now);
  const day = r.day && r.day.date === today ? { date: today, newWords: num(r.day.newWords), permanent: num(r.day.permanent), rounds: num(r.day.rounds) } : base.day;
  const wk = weekKey(now);
  const badges = Array.isArray(r.boss?.badges) ? r.boss!.badges.filter((b) => typeof b === 'string') : [];
  const boss = r.boss && r.boss.week === wk ? { week: wk, done: !!r.boss.done, won: !!r.boss.won, badges } : { week: wk, done: false, won: false, badges };
  return {
    v: 1,
    words,
    day,
    articles: { right: num(r.articles?.right), total: num(r.articles?.total) },
    album: Array.isArray(r.album) ? r.album.filter((a) => typeof a === 'string') : [],
    seenLandmarks: Array.isArray(r.seenLandmarks) ? r.seenLandmarks.filter((a) => typeof a === 'string') : [],
    bestRound: num(r.bestRound),
    bestCorrect: num(r.bestCorrect),
    tages: r.tages && typeof r.tages.date === 'string' ? { date: r.tages.date, score: num(r.tages.score), correct: num(r.tages.correct) } : undefined,
    boss,
    accuracy: Math.min(1, Math.max(0, num(r.accuracy, 0.85))),
  };
}

const key = (profileId: string) => `wortschatz:${profileId}`;

export async function loadStore(profileId: string): Promise<WortschatzStore> {
  try {
    const row = await db.kv.get(key(profileId));
    return normalizeStore(row?.value);
  } catch {
    return emptyStore();
  }
}

export async function saveStore(profileId: string, store: WortschatzStore): Promise<void> {
  try {
    await db.kv.put({ key: key(profileId), value: store });
  } catch {
    /* storage unavailable: the session still works */
  }
}
