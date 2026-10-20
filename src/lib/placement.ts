// Uyarlanabilir seviye kontrolü (audit P1-03): A1 bloğuyla başlar; ≥4/5 doğruysa bir üst seviye.
// Sonuç bir tahmindir (az madde → düşük güven); konuşma/yazma ölçülmez.
import { PLACEMENT_ITEMS, PLACEMENT_LEVELS, type PlacementLevel, type PlacementSkill } from '@/content/placement';

export interface PlacementAnswer {
  id: string;
  level: PlacementLevel;
  skill: PlacementSkill;
  correct: boolean;
}

export type SkillEstimate = 'below-A1' | PlacementLevel | 'not-assessed';

export interface PlacementResult {
  at: number;
  overall: 'A0' | PlacementLevel;
  course: 'A1' | 'A2' | 'B1';
  bySkill: Record<PlacementSkill | 'speaking' | 'writing', SkillEstimate>;
  confidence: 'low';
  answered: number;
}

export const PASS_IN_BLOCK = 4;

export const placementBlock = (level: PlacementLevel) => PLACEMENT_ITEMS.filter((i) => i.level === level);

function blockScore(answers: PlacementAnswer[], level: PlacementLevel) {
  const own = answers.filter((a) => a.level === level);
  return { done: own.length >= placementBlock(level).length, right: own.filter((a) => a.correct).length };
}

export function nextPlacementStep(answers: PlacementAnswer[]): { kind: 'block'; level: PlacementLevel } | { kind: 'done' } {
  for (const level of PLACEMENT_LEVELS) {
    const s = blockScore(answers, level);
    if (!s.done) return { kind: 'block', level };
    if (s.right < PASS_IN_BLOCK) return { kind: 'done' };
  }
  return { kind: 'done' };
}

export function estimatePlacement(answers: PlacementAnswer[], now: number = Date.now()): PlacementResult {
  let overall: PlacementResult['overall'] = 'A0';
  for (const level of PLACEMENT_LEVELS) {
    const s = blockScore(answers, level);
    if (s.done && s.right >= PASS_IN_BLOCK) overall = level;
    else break;
  }
  const skill = (k: PlacementSkill): SkillEstimate => {
    let est: SkillEstimate = 'below-A1';
    for (const level of PLACEMENT_LEVELS) {
      const own = answers.filter((a) => a.skill === k && a.level === level);
      if (!own.length || !own.every((a) => a.correct)) break;
      est = level;
    }
    return est;
  };
  return {
    at: now,
    overall,
    course: overall === 'A0' ? 'A1' : overall,
    bySkill: { grammar: skill('grammar'), reading: skill('reading'), listening: skill('listening'), speaking: 'not-assessed', writing: 'not-assessed' },
    confidence: 'low',
    answered: answers.length,
  };
}

const LEVELS = new Set(['A0', 'A1', 'A2', 'B1']);
const SKILL_VALUES = new Set(['below-A1', 'A1', 'A2', 'B1', 'not-assessed']);

export function normalizePlacement(v: unknown): PlacementResult | null {
  if (!v || typeof v !== 'object') return null;
  const r = v as Record<string, unknown>;
  if (typeof r.at !== 'number' || !LEVELS.has(r.overall as string)) return null;
  const by = (r.bySkill ?? {}) as Record<string, unknown>;
  const pick = (k: string): SkillEstimate => (SKILL_VALUES.has(by[k] as string) ? (by[k] as SkillEstimate) : 'not-assessed');
  const overall = r.overall as PlacementResult['overall'];
  return {
    at: r.at,
    overall,
    course: overall === 'A0' ? 'A1' : overall,
    bySkill: { grammar: pick('grammar'), reading: pick('reading'), listening: pick('listening'), speaking: 'not-assessed', writing: 'not-assessed' },
    confidence: 'low',
    answered: typeof r.answered === 'number' ? r.answered : 0,
  };
}
