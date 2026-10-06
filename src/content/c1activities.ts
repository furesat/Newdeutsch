// C1 activities remain runtime markdown content, never bundled course prose.
export interface C1Activity {
  id: string;
  kind: 'choice' | 'output';
  title: string;
  prompt: string;
  stimulusDe?: string;
  listen?: boolean;
  options?: string[];
  correct?: number;
  explanation?: string;
  modelDe?: string;
  rubric?: string[];
  minWords?: number;
  seconds?: number;
  scenarioId?: string;
}

const text = (v: unknown, max = 6000): v is string => typeof v === 'string' && !!v.trim() && v.length <= max;
const texts = (v: unknown, max: number): v is string[] => Array.isArray(v) && v.length > 0 && v.length <= max && v.every((s) => text(s));

export function validActivity(v: unknown): v is C1Activity {
  if (!v || typeof v !== 'object') return false;
  const a = v as C1Activity;
  if (!text(a.id, 100) || !/^c1-[a-z0-9-]+$/.test(a.id) || !text(a.title, 200) || !text(a.prompt)) return false;
  if (a.stimulusDe !== undefined && !text(a.stimulusDe)) return false;
  if (a.listen !== undefined && typeof a.listen !== 'boolean') return false;
  if (a.listen && !a.stimulusDe) return false;
  if (a.scenarioId !== undefined && !text(a.scenarioId, 100)) return false;
  if (a.seconds !== undefined && (!Number.isInteger(a.seconds) || a.seconds < 30 || a.seconds > 180)) return false;
  if (a.kind === 'choice') return texts(a.options, 6) && Number.isInteger(a.correct) && a.correct! >= 0 && a.correct! < a.options.length && text(a.explanation);
  return a.kind === 'output' && text(a.modelDe) && texts(a.rubric, 8) && Number.isInteger(a.minWords) && a.minWords! >= 10 && a.minWords! <= 300;
}

export function parseC1Activities(md: string): { prose: string; activities: C1Activity[]; invalid: boolean } {
  const activities: C1Activity[] = [];
  let invalid = false;
  const prose = md.replace(/```c1-activity\s*\n([\s\S]*?)```/g, (_, json: string) => {
    try {
      const value: unknown = JSON.parse(json);
      if (!validActivity(value) || activities.some((a) => a.id === value.id)) invalid = true;
      else activities.push(value);
    } catch { invalid = true; }
    return '';
  }).trim();
  if (prose.includes('```c1-activity')) invalid = true;
  return { prose, activities, invalid };
}

export interface C1ActivityProgress {
  answer: string;
  revision: string;
  checked: boolean[];
  completed: boolean;
  reviewed?: boolean;
  // Objective comprehension result only. Production is self-assessed.
  selected?: number;
}

export const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
export function outputReady(a: C1Activity, p: C1ActivityProgress): boolean {
  return a.kind === 'output' && wordCount(p.answer) >= a.minWords! && wordCount(p.revision) >= a.minWords!
    && p.answer.trim() !== p.revision.trim() && a.rubric!.every((_, i) => p.checked[i] === true);
}
