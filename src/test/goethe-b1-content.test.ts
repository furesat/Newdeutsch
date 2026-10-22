import { describe, expect, it } from 'vitest';
import { GOETHE_B1_TESTS, type B1Block, type B1Question } from '@/content/goetheB1';

// Teacher review (docs/GOETHE_B1_BRANCH_REVIEW.md): a B1 test must check
// understanding, not finding the same sentence. Correct answers paraphrase
// their source, and no text or situation is reused between tests.

const words = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);

function grams(s: string, n = 6): Set<string> {
  const w = words(s);
  const out = new Set<string>();
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(' '));
  return out;
}

/** The first run of six words that `answer` copies from `source`, if any. */
function copied(answer: string, source: string): string | undefined {
  const src = grams(source);
  for (const g of grams(answer)) if (src.has(g)) return g;
  const a = words(answer).join(' ');
  return a.length > 0 && words(source).join(' ').includes(a) && words(answer).length >= 3 ? a : undefined;
}

const source = (b: B1Block) => b.text ?? b.audio ?? '';
const isTrueFalse = (q: B1Question) => q.options.join() === 'Richtig,Falsch';
const isMc = (q: B1Question) => q.options.length === 3 && !isTrueFalse(q);
const blocks = (t: (typeof GOETHE_B1_TESTS)[number], module: 'reading' | 'hearing', part: number) =>
  t.parts.find((p) => p.module === module && p.part === part)!.blocks;

describe('B1 mock exams: answers paraphrase their source', () => {
  it.each(GOETHE_B1_TESTS)('test $number: no correct option or true statement copies six words', (t) => {
    const hits: string[] = [];
    for (const p of t.parts)
      for (const b of p.blocks)
        for (const q of b.questions) {
          let answer: string | undefined;
          if (isMc(q)) answer = q.options[q.answer];
          else if (isTrueFalse(q) && q.answer === 0) answer = q.prompt;
          else if (p.module === 'hearing' && p.part === 4) answer = q.prompt;
          if (!answer) continue;
          const c = copied(answer, source(b));
          if (c) hits.push(`${q.id}: „${c}“`);
        }
    expect(hits).toEqual([]);
  });

  it.each(GOETHE_B1_TESTS)('test $number: ad situations do not copy their ad', (t) => {
    const ads = source(blocks(t, 'reading', 3)[0]).split('\n\n');
    const hits = blocks(t, 'reading', 3)[0]
      .questions.filter((q) => q.answer < 10)
      .flatMap((q) => {
        const c = copied(q.prompt, ads[q.answer]);
        return c ? [`${q.id}: „${c}“`] : [];
      });
    expect(hits).toEqual([]);
  });
});

describe('B1 mock exams: every test is its own test', () => {
  it('no reading text or listening script repeats in the bank', () => {
    const texts = GOETHE_B1_TESTS.flatMap((t) => t.parts.flatMap((p) => p.blocks.map(source)));
    expect(new Set(texts).size).toBe(texts.length);
  });

  it('no advert and no no-match situation repeats in the bank', () => {
    const ads = GOETHE_B1_TESTS.flatMap((t) =>
      source(blocks(t, 'reading', 3)[0])
        .split('\n\n')
        .map((a) => a.replace(/^[a-j]\)\s*/, '')),
    );
    expect(new Set(ads).size).toBe(ads.length);
    const none = GOETHE_B1_TESTS.map((t) => blocks(t, 'reading', 3)[0].questions.find((q) => q.answer === 10)!.prompt);
    expect(new Set(none).size).toBe(none.length);
  });

  it('writing tasks, planning tasks and presentation topics differ between tests', () => {
    for (const pick of [
      (t: (typeof GOETHE_B1_TESTS)[number]) => t.writing.map((w) => w.situation),
      (t: (typeof GOETHE_B1_TESTS)[number]) => [t.speaking.plan],
      (t: (typeof GOETHE_B1_TESTS)[number]) => t.speaking.topics,
    ]) {
      const all = GOETHE_B1_TESTS.flatMap(pick);
      expect(new Set(all).size).toBe(all.length);
    }
  });

  it.each(GOETHE_B1_TESTS)('test $number: keys are spread over every position', (t) => {
    const qs = t.parts.flatMap((p) => p.blocks.flatMap((b) => b.questions));
    expect(new Set(qs.filter(isMc).map((q) => q.answer))).toEqual(new Set([0, 1, 2]));
    expect(new Set(qs.filter(isTrueFalse).map((q) => q.answer))).toEqual(new Set([0, 1]));
    const opinions = blocks(t, 'reading', 4)[0].questions.map((q) => q.answer);
    expect(new Set(opinions)).toEqual(new Set([0, 1]));
    const who = blocks(t, 'hearing', 4)[0].questions.map((q) => q.answer);
    for (const s of [0, 1, 2]) expect(who.filter((w) => w === s).length).toBeGreaterThanOrEqual(2);
  });

  it.each(GOETHE_B1_TESTS)('test $number: the no-match situation is not always in the same place', (t) => {
    const k = blocks(t, 'reading', 3)[0].questions.findIndex((q) => q.answer === 10);
    expect(k).toBeGreaterThanOrEqual(0);
    if (t.number > 1) {
      const prev = GOETHE_B1_TESTS[t.number - 2];
      expect(blocks(prev, 'reading', 3)[0].questions.findIndex((q) => q.answer === 10)).not.toBe(k);
    }
  });
});
