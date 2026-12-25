// Resim turlarının soruları (saf; testler: src/test/pictures.test.tsx).
import { ANCHORS, PIC_TOPICS, type Article, type PicTopic, type PicWord, type Rel } from '@/content/team/pictures';
import { mulberry32 } from '@/lib/mcShuffle';
import type { Department } from '@/lib/teamAccess';

/** 1 dinle → resim, 2 resim → kelime ve artikel, 3 cümle → resim. */
export type Stage = 1 | 2 | 3;
export const STAGES: Stage[] = [1, 2, 3];
/** Aşama bu yüzdeyle bitmiş sayılır. */
export const PIC_PASS = 80;

export type Scene = { pic: string; n: number } | { pic: string; rel: Rel; at: string };
export type PicQuestion =
  | { kind: 'picture'; say: string; options: Scene[]; answer: number }
  | { kind: 'word' | 'article'; pic: string; /** Cevaptan sonra okunan tam kelime. */ say: string; noun: string; options: string[]; answer: number };

const RELS: Rel[] = ['auf', 'unter', 'neben'];
const NUMBERS = ['', '', 'zwei', 'drei', 'vier', 'fünf'];
const dative = (a: Article) => (a === 'die' ? 'der' : 'dem');
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
export const full = ([, article, word]: PicWord) => `${article} ${word}`;
export const sceneKey = (s: Scene) => ('rel' in s ? `${s.pic} ${s.rel} ${s.at}` : `${s.n} ${s.pic}`);

export const placeSentence = (thing: PicWord, rel: Rel, at: PicWord) => `${cap(thing[1])} ${thing[2]} ist ${rel} ${dative(at[1])} ${at[2]}.`;
export const countSentence = (w: PicWord, n: number) => (n === 1 ? `Das ist ${w[1] === 'die' ? 'eine' : 'ein'} ${w[2]}.` : `Das sind ${NUMBERS[n]} ${w[3]}.`);

function tools(seed: number) {
  const rnd = mulberry32(seed);
  const shuffle = <T,>(xs: readonly T[]): T[] => {
    const a = [...xs];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  /** Doğru cevabı yanlışların arasına karıştırır. */
  const mix = <T,>(right: T, wrong: T[]) => {
    const options = shuffle([right, ...wrong]);
    return { options, answer: options.indexOf(right) };
  };
  return { rnd, shuffle, mix };
}

export function picRound(topic: PicTopic, stage: Stage, seed: number): PicQuestion[] {
  const { rnd, shuffle, mix } = tools(seed);
  const words = shuffle(topic.words);
  const others = (w: PicWord, n: number) => shuffle(topic.words.filter((x) => x !== w)).slice(0, n);

  if (stage === 1) return words.map((w) => ({ kind: 'picture', say: full(w), ...mix<Scene>({ pic: w[0], n: 1 }, others(w, 3).map((x) => ({ pic: x[0], n: 1 }))) }));

  if (stage === 2) {
    const named = words.map((w): PicQuestion => ({ kind: 'word', pic: w[0], say: full(w), noun: w[2], ...mix(full(w), others(w, 2).map(full)) }));
    // Çoğul kelimede artikel hep die'dir, sorulmaz.
    const articles = shuffle(topic.words.filter((w) => w[3] !== '=')).slice(0, 4).map((w): PicQuestion => {
      const options: Article[] = ['der', 'die', 'das'];
      return { kind: 'article', pic: w[0], say: full(w), noun: w[2], options, answer: options.indexOf(w[1]) };
    });
    return [...named, ...articles];
  }

  const find = (id: string) => topic.words.find((w) => w[0] === id) ?? ANCHORS[id];
  const places = topic.places.map(([thing, at]): PicQuestion => {
    const rel = RELS[Math.floor(rnd() * 3)];
    return { kind: 'picture', say: placeSentence(find(thing), rel, find(at)), ...mix<Scene>({ pic: thing, rel, at }, RELS.filter((r) => r !== rel).map((r) => ({ pic: thing, rel: r, at }))) };
  });
  const countable = shuffle(topic.words.filter((w) => w[3] && w[3] !== '='));
  const counts = countable.slice(0, 5).map((w, i): PicQuestion => {
    const n = i === 0 ? 1 : 2 + Math.floor(rnd() * 4);
    const m = n === 1 ? 2 + Math.floor(rnd() * 4) : n === 5 ? 3 : n + 1;
    const x = countable[(i + 1) % countable.length];
    return { kind: 'picture', say: countSentence(w, n), ...mix<Scene>({ pic: w[0], n }, [{ pic: w[0], n: m }, { pic: x[0], n }]) };
  });
  return shuffle([...places, ...counts]);
}

export const picKey = (topic: string, stage: Stage) => `${topic}-${stage}`;
export const picDone = (pics: Record<string, number> | undefined, topic: string, stage: Stage) => (pics?.[picKey(topic, stage)] ?? 0) >= PIC_PASS;
export const stagesDone = (pics: Record<string, number> | undefined, topic: string) => STAGES.filter((s) => picDone(pics, topic, s)).length;
/** Kendi işinin konuları önce. */
export const jobTopics = (dept: Department) => PIC_TOPICS.filter((t) => t.depts.includes(dept));
export const otherTopics = (dept: Department) => PIC_TOPICS.filter((t) => !t.depts.includes(dept));
