import type { GrammarTopic } from '@/content/grammar';

export const GRAMMAR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;
export const GRAMMAR_CATEGORIES = ['nouns', 'verbs', 'sentence', 'modifiers', 'connections', 'style'] as const;
export type GrammarLevel = typeof GRAMMAR_LEVELS[number];
export type GrammarCategory = typeof GRAMMAR_CATEGORIES[number];
export interface GrammarCheck {
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
}
export interface BankTopic extends GrammarTopic {
  level: GrammarLevel;
  category: GrammarCategory;
  formula: string;
  steps: string[];
  story: string;
  check: GrammarCheck;
  /** Practice set shown one question at a time: `check` first, then the extras. */
  checks: GrammarCheck[];
  /** Examples beyond the reference block (the A1 block is shared with the course and stays unchanged). */
  moreExamples: { de: string; tr: string }[];
  /** Bank topic ids worth reading next. */
  related: string[];
  /** Course module ids (A1 mNN, A2 a2-mNN, B1 b1-mNN) where the topic is practised. */
  modules: string[];
}
export interface TopicExtras {
  examples?: [string, string][];
  checks?: GrammarCheck[];
  related?: string[];
  modules?: string[];
}
/** Fills the derived fields; extras are merged later in index.ts. */
export function withDefaults(t: Omit<BankTopic, 'checks' | 'moreExamples' | 'related' | 'modules'>): BankTopic {
  return { ...t, checks: [t.check], moreExamples: [], related: [], modules: [] };
}

// Compact authoring format; answers are literal text, never display positions.
export type LessonRow = [
  id: string, level: GrammarLevel, category: GrammarCategory, title: string,
  explanation: string, formula: string, steps: string, story: string,
  examples: [string, string][], pitfalls: string[],
  prompt: string, options: string[], answer: string, feedback: string,
];
export function topicFromRow(r: LessonRow): BankTopic {
  const [id, level, category, title, explanationMd, formula, steps, story, examples, pitfalls, prompt, options, answer, feedback] = r;
  return withDefaults({
    id, level, category, title, formula, steps: steps.split('|'), story,
    block: { type: 'grammar', title, explanationMd, examples: examples.map(([de, tr]) => ({ de, tr })), pitfalls },
    check: { prompt, options, answer, explanation: feedback },
  });
}
