export type B1Module = 'reading' | 'hearing' | 'writing' | 'speaking';
export const B1_MODULES: B1Module[] = ['reading', 'hearing', 'writing', 'speaking'];
export interface B1Question {
  id: string;
  number: number;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}
export interface B1Block {
  id: string;
  text?: string;
  audio?: string;
  plays?: number;
  document?: 'article' | 'email' | 'ads' | 'board';
  photo?: { cell: number; alt: string };
  questions: B1Question[];
}
export interface B1Part {
  module: 'reading' | 'hearing';
  part: number;
  title: string;
  instruction: string;
  blocks: B1Block[];
}
export interface B1Writing {
  part: number;
  title: string;
  situation: string;
  points: string[];
  words: number;
  model: string;
}
export interface B1Test {
  id: string;
  number: number;
  title: string;
  parts: B1Part[];
  writing: B1Writing[];
  speaking: {
    plan: string;
    points: string[];
    topics: [string, string];
    partner: string;
    followUp: string;
    model: string;
    alternativeModel: string;
  };
}
export function b1Questions(t: B1Test, module?: B1Module) {
  return t.parts
    .filter((p) => !module || p.module === module)
    .flatMap((p) => p.blocks.flatMap((b) => b.questions));
}

/**
 * Hand-written test content. Every text, script and answer is authored for
 * one test only; answers are written as paraphrases (guarded by
 * src/test/goethe-b1-content.test.ts). `answer` is the index of the correct
 * option as listed, so the authored order is the order learners see.
 */
type Mc = { q: string; o: [string, string, string]; a: 0 | 1 | 2; why: string };
type Tf = { q: string; ok: boolean; why: string };
export interface B1Spec {
  number: number;
  title: string;
  photo?: { cell: number; alt: string };
  blog: { text: string; items: Tf[] };
  articles: [{ text: string; items: Mc[] }, { text: string; items: Mc[] }];
  /** Ten adverts a–j; each situation names its advert index or null (no advert fits). */
  ads: { ads: string[]; situations: { q: string; a: number | null; why: string }[] };
  opinions: { question: string; people: { name: string; text: string; yes: boolean; why: string }[] };
  rules: { text: string; items: Mc[] };
  clips: { audio: string; tf: Tf; mc: Mc }[];
  guide: { audio: string; items: Mc[] };
  chat: { audio: string; items: Tf[] };
  debate: { topic: string; audio: string; speakers: [string, string, string]; items: { q: string; who: 0 | 1 | 2 }[] };
  writing: B1Writing[];
  speaking: B1Test['speaking'];
}

const TF = ['Richtig', 'Falsch'];

export function buildB1(s: B1Spec): B1Test {
  const id = `b1-${s.number}`;
  const q = (module: 'reading' | 'hearing', number: number, prompt: string, options: string[], answer: number, explanation: string): B1Question => ({
    id: `${id}-${module === 'reading' ? 'l' : 'h'}${number}`,
    number,
    prompt,
    options,
    answer,
    explanation,
  });
  const tf = (module: 'reading' | 'hearing', n: number, t: Tf) => q(module, n, t.q, TF, t.ok ? 0 : 1, t.why);
  const mc = (module: 'reading' | 'hearing', n: number, m: Mc) => q(module, n, m.q, m.o, m.a, m.why);
  const part = (module: 'reading' | 'hearing', n: number, title: string, instruction: string, blocks: B1Block[]): B1Part => ({
    module,
    part: n,
    title,
    instruction,
    blocks,
  });
  const letter = (k: number) => String.fromCharCode(97 + k);
  return {
    id,
    number: s.number,
    title: s.title,
    parts: [
      part('reading', 1, 'Lesen Teil 1 · Blog', 'Lesen Sie den Text. Sind die Aussagen 1–6 richtig oder falsch?', [
        { id: `${id}-blog`, text: s.blog.text, document: 'article', ...(s.photo ? { photo: s.photo } : {}), questions: s.blog.items.map((t, k) => tf('reading', k + 1, t)) },
      ]),
      part('reading', 2, 'Lesen Teil 2 · Zeitungsartikel', 'Lesen Sie die beiden Texte. Wählen Sie für 7–12 die richtige Lösung a, b oder c.', [
        { id: `${id}-article-a`, text: s.articles[0].text, document: 'article', questions: s.articles[0].items.map((m, k) => mc('reading', k + 7, m)) },
        { id: `${id}-article-b`, text: s.articles[1].text, document: 'article', questions: s.articles[1].items.map((m, k) => mc('reading', k + 10, m)) },
      ]),
      part('reading', 3, 'Lesen Teil 3 · Anzeigen', 'Lesen Sie die Situationen 13–19 und die Anzeigen a–j. Welche Anzeige passt? Jede Anzeige passt höchstens einmal. Für eine Situation gibt es keine passende Anzeige: Wählen Sie 0.', [
        {
          id: `${id}-ads`,
          text: s.ads.ads.map((a, k) => `${letter(k)}) ${a}`).join('\n\n'),
          document: 'ads',
          questions: s.ads.situations.map((x, k) => q('reading', k + 13, x.q, [...'abcdefghij', '0'], x.a ?? 10, x.why)),
        },
      ]),
      part('reading', 4, 'Lesen Teil 4 · Leserbriefe', `Lesen Sie die Texte 20–26. ${s.opinions.question} Wählen Sie Ja oder Nein.`, [
        {
          id: `${id}-opinions`,
          text: s.opinions.people.map((p) => `${p.name}: ${p.text}`).join('\n\n'),
          document: 'email',
          questions: s.opinions.people.map((p, k) => q('reading', k + 20, p.name, ['Ja', 'Nein'], p.yes ? 0 : 1, p.why)),
        },
      ]),
      part('reading', 5, 'Lesen Teil 5 · Regeln', 'Lesen Sie den Text. Wählen Sie für 27–30 die richtige Lösung a, b oder c.', [
        { id: `${id}-rules`, text: s.rules.text, document: 'email', questions: s.rules.items.map((m, k) => mc('reading', k + 27, m)) },
      ]),
      part('hearing', 1, 'Hören Teil 1 · Kurze Texte', 'Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Zu jedem Text lösen Sie zwei Aufgaben.', s.clips.map((c, k) => ({
        id: `${id}-clip-${k}`,
        audio: c.audio,
        plays: 2,
        questions: [tf('hearing', k * 2 + 1, c.tf), mc('hearing', k * 2 + 2, c.mc)],
      }))),
      part('hearing', 2, 'Hören Teil 2 · Führung', 'Sie hören einen Text. Sie hören den Text einmal. Wählen Sie für 11–15 die richtige Lösung a, b oder c.', [
        { id: `${id}-guide`, audio: s.guide.audio, plays: 1, questions: s.guide.items.map((m, k) => mc('hearing', k + 11, m)) },
      ]),
      part('hearing', 3, 'Hören Teil 3 · Gespräch', 'Sie hören ein Gespräch. Sie hören das Gespräch einmal. Sind die Aussagen 16–22 richtig oder falsch?', [
        { id: `${id}-chat`, audio: s.chat.audio, plays: 1, questions: s.chat.items.map((t, k) => tf('hearing', k + 16, t)) },
      ]),
      part('hearing', 4, 'Hören Teil 4 · Diskussion', `Sie hören eine Diskussion zum Thema „${s.debate.topic}“. Sie hören die Diskussion zweimal. Wer sagt was? Wählen Sie für 23–30.`, [
        {
          id: `${id}-debate`,
          audio: s.debate.audio,
          plays: 2,
          questions: s.debate.items.map((x, k) => q('hearing', k + 23, x.q, s.debate.speakers, x.who, `${s.debate.speakers[x.who]}`)),
        },
      ]),
    ],
    writing: s.writing,
    speaking: s.speaking,
  };
}
