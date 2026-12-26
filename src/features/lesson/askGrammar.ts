// What the AI teacher reads before it answers: the three topics of the Grammar Bank that fit the question best.
// A small local model alone gets German rules wrong; with the page of the book in front of it, it does not have to guess.
import { GRAMMAR_BANK, type BankTopic } from '@/content/grammarBank';

const words = (text: string) => text.toLocaleLowerCase('tr').normalize('NFC').match(/[\p{L}]{3,}/gu) ?? [];
const COMMON = new Set(words('ich sie wir ihr und ist der die das nicht ein eine bir ile için nasıl neden doğru yanlış when what how why the and que como cuando por para una los las was wie bitte bana benim ama çok daha var mı midir cümle cümlesi almanca deutsch heute gestern'));
/** The basic page explains more to most learners than the rare case that mentions the same words. */
const BASIC = { A1: 1.35, A2: 1.2, B1: 1.05, B2: 0.9, C1: 0.8 } as const;
/** Names of rules in the languages of the learners, as the bank writes them. */
const NAMES: [RegExp, string][] = [
  [/past|geçmiş|pasado|vergangen/i, 'Perfekt Partizip'],
  [/word order|söz dizimi|sıra|orden/i, 'fiil konum'],
  [/plural|çoğul/i, 'çoğul'],
  [/article|artikel|artículo/i, 'artikel'],
  [/accusative|dative|belirtme|yönelme|acusativo/i, 'Akkusativ Dativ temel'],
  [/\b(weil|denn|çünkü|because|porque)\b/i, 'weil denn Nebensatz neden bağlaç'],
  [/polite|kibar|cortés|höflich/i, 'nezaket kibar Konjunktiv'],
];

/** Akkusativ and Dativ, the basic page of each. */
const BOTH = ['Nominativ ve Akkusativ', 'Dativ (temel)'];

const text = (g: BankTopic) =>
  [g.title, g.formula, g.steps.join(' '), g.block.explanationMd, g.story, ...[...g.block.examples, ...g.moreExamples].map((e) => `${e.de} = ${e.tr}`), ...(g.block.pitfalls ?? []), ...g.checks.map((c) => `${c.answer} ${c.explanation}`)].join('\n');

let index: { topic: BankTopic; title: Set<string>; all: Set<string> }[] | null = null;

export function grammarFor(question: string, most = 3): BankTopic[] {
  index ??= GRAMMAR_BANK.map((topic) => ({ topic, title: new Set(words(topic.title)), all: new Set(words(text(topic))) }));
  const more = NAMES.filter(([re]) => re.test(question)).map(([, w]) => w).join(' ');
  const ask = [...new Set(words(`${question} ${more}`))].filter((w) => !COMMON.has(w));
  const rare = (w: string) => Math.log(index!.length / (1 + index!.filter((x) => x.all.has(w)).length));
  // "den or dem?" asks for two cases at once: the learner needs the page of each, not three pages on one of them.
  const both = /\bdem\b.*\bde[nr]\b|\bde[nr]\b.*\bdem\b/i.test(question) ? BOTH.flatMap((id) => index!.filter((x) => x.topic.title === id).slice(0, 1).map((x) => x.topic)) : [];
  if (both.length) return both.slice(0, most);
  return index
    .map((x) => ({ topic: x.topic, score: ask.reduce((n, w) => n + (x.all.has(w) ? rare(w) * (x.title.has(w) ? 2.5 : 1) : 0), 0) * BASIC[x.topic.level] }))
    .filter((x) => x.score > 1.5)
    .sort((a, b) => b.score - a.score)
    .slice(0, most)
    .map((x) => x.topic);
}

export function grammarNotes(question: string): string {
  return grammarFor(question)
    .map((g) =>
      [
        `RULE ${g.title}: ${g.formula}`,
        g.steps.join(' | '),
        g.block.explanationMd.slice(0, 500),
        ...[...g.block.examples, ...g.moreExamples].slice(0, 5).map((e) => `${e.de} = ${e.tr}`),
        ...(g.block.pitfalls ?? []).slice(0, 2),
        ...g.checks.slice(0, 2).map((c) => `${c.prompt.replace('___', c.answer)}: ${c.explanation}`),
      ].join('\n').slice(0, 1400),
    )
    .join('\n\n');
}
