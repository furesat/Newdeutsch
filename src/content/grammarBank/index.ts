import { A1_BANK } from './a1';
import { A2_BANK } from './a2';
import { B1_BANK } from './b1';
import { B2_BANK } from './b2';
import { C1_BANK } from './c1';
import { BANK_TABLES } from './tables';
import { A1_EXTRAS } from './extrasA1';
import { A2_EXTRAS } from './extrasA2';
import { B1_EXTRAS } from './extrasB1';
import { B2_C1_EXTRAS } from './extrasB2C1';
import { ADDED_BANK, ADDED_TABLES } from './added';
import { ADDED_EXTRAS } from './extrasAdded';
import type { TopicExtras } from './types';
import type { BankTopic, GrammarCategory, GrammarLevel } from './types';

export { GRAMMAR_LEVELS, GRAMMAR_CATEGORIES } from './types';
export type { BankTopic, GrammarCategory, GrammarLevel } from './types';
const EXTRAS: Record<string, TopicExtras> = { ...A1_EXTRAS, ...A2_EXTRAS, ...B1_EXTRAS, ...B2_C1_EXTRAS, ...ADDED_EXTRAS };
const TABLES = { ...BANK_TABLES, ...ADDED_TABLES };

function enrich(topic: BankTopic): BankTopic {
  const extra = EXTRAS[topic.id];
  const withTables = TABLES[topic.id] ? { ...topic, block: { ...topic.block, tables: TABLES[topic.id] } } : topic;
  if (!extra) return withTables;
  return {
    ...withTables,
    checks: [topic.check, ...(extra.checks ?? [])],
    moreExamples: (extra.examples ?? []).map(([de, tr]) => ({ de, tr })),
    related: extra.related ?? [],
    modules: extra.modules ?? [],
  };
}
export const GRAMMAR_BANK: BankTopic[] = [...A1_BANK, ...A2_BANK, ...B1_BANK, ...B2_BANK, ...C1_BANK, ...ADDED_BANK].map(enrich);

// Searches headings, including German terminology. The lesson prose is deliberately not indexed.
export function normalizeGrammarTitle(text: string): string {
  return text.toLocaleLowerCase('tr').replace(/ß/g, 'ss').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u').replace(/[^a-z0-9]+/g, ' ').trim();
}
export function findGrammarTopics(query: string, level: GrammarLevel | 'all' = 'all', category: GrammarCategory | 'all' = 'all'): BankTopic[] {
  const words = normalizeGrammarTitle(query).split(' ').filter(Boolean);
  return GRAMMAR_BANK.filter((g) => {
    const title = normalizeGrammarTitle(`${g.title} ${g.block.title}`);
    return (level === 'all' || g.level === level) && (category === 'all' || g.category === category) && words.every((word) => title.includes(word));
  });
}
