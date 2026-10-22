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
  /** Situation sentence as in the official papers (e.g. „Sie nehmen an einer Führung … teil.“). */
  context?: string;
  /** Worked example 0, not scored. */
  example?: string;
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
type Example = { q: string; a: string };
export interface B1Spec {
  number: number;
  title: string;
  photo?: { cell: number; alt: string };
  /** The first paragraph of `text` is the blog title line, the second its date. */
  blog: { text: string; example: Example; items: Tf[] };
  /** Each text ends with its source line („aus einer … Zeitung“); the first item asks for the main idea. */
  articles: [{ text: string; example: Example; items: Mc[] }, { text: string; items: Mc[] }];
  /**
   * Ten adverts a–j (title line, body, web address); each situation names a person and its advert index,
   * or null when no advert fits. The example uses one of the adverts no situation needs.
   */
  ads: { context: string; ads: string[]; example: { q: string; a: number }; situations: { q: string; a: number | null; why: string }[] };
  /** Letters signed „Name, Alter, Ort“; `question` is the yes/no question („Ist die Person für …?“). */
  opinions: {
    context: string;
    question: string;
    example: { name: string; text: string; yes: boolean };
    people: { name: string; text: string; yes: boolean; why: string }[];
  };
  rules: { context: string; text: string; items: Mc[] };
  clips: { audio: string; tf: Tf; mc: Mc }[];
  guide: { context: string; audio: string; items: Mc[] };
  chat: { context: string; audio: string; items: Tf[] };
  debate: {
    context: string;
    audio: string;
    speakers: [string, string, string];
    example: { q: string; who: 0 | 1 | 2 };
    items: { q: string; who: 0 | 1 | 2 }[];
  };
  writing: B1Writing[];
  speaking: B1Test['speaking'];
}

const TF = ['Richtig', 'Falsch'];
/** „Bettina, 38, Linz“ → „Bettina“. */
const signer = (signature: string) => signature.split(',')[0].trim();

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
  const part = (
    module: 'reading' | 'hearing',
    n: number,
    title: string,
    instruction: string,
    blocks: B1Block[],
    extra: { context?: string; example?: string } = {},
  ): B1Part => ({ module, part: n, title, instruction, ...extra, blocks });
  const letter = (k: number) => String.fromCharCode(97 + k);
  return {
    id,
    number: s.number,
    title: s.title,
    parts: [
      part('reading', 1, 'Lesen Teil 1 · Blog', 'Lesen Sie den Text und die Aufgaben 1 bis 6 dazu. Wählen Sie: Sind die Aussagen Richtig oder Falsch?', [
        { id: `${id}-blog`, text: s.blog.text, document: 'article', ...(s.photo ? { photo: s.photo } : {}), questions: s.blog.items.map((t, k) => tf('reading', k + 1, t)) },
      ], { example: `0 ${s.blog.example.q} → ${s.blog.example.a}` }),
      part('reading', 2, 'Lesen Teil 2 · Presse', 'Lesen Sie die Texte aus der Presse und die Aufgaben 7 bis 12 dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.', [
        { id: `${id}-article-a`, text: s.articles[0].text, document: 'article', questions: s.articles[0].items.map((m, k) => mc('reading', k + 7, m)) },
        { id: `${id}-article-b`, text: s.articles[1].text, document: 'article', questions: s.articles[1].items.map((m, k) => mc('reading', k + 10, m)) },
      ], { example: `0 ${s.articles[0].example.q} → ${s.articles[0].example.a}` }),
      part('reading', 3, 'Lesen Teil 3 · Anzeigen', 'Lesen Sie die Situationen 13 bis 19 und die Anzeigen a bis j aus verschiedenen deutschsprachigen Medien. Wählen Sie: Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Die Anzeige aus dem Beispiel können Sie nicht mehr verwenden. Für eine Situation gibt es keine passende Anzeige. In diesem Fall wählen Sie 0.', [
        {
          id: `${id}-ads`,
          text: s.ads.ads.map((a, k) => `${letter(k)}) ${a}`).join('\n\n'),
          document: 'ads',
          questions: s.ads.situations.map((x, k) => q('reading', k + 13, x.q, [...'abcdefghij', '0'], x.a ?? 10, x.why)),
        },
      ], { context: s.ads.context, example: `0 ${s.ads.example.q} → Anzeige ${letter(s.ads.example.a)}` }),
      part('reading', 4, 'Lesen Teil 4 · Leserbriefe', `Lesen Sie die Texte 20 bis 26. Wählen Sie: ${s.opinions.question}`, [
        {
          id: `${id}-opinions`,
          text: ['Leserbriefe', `Beispiel\n${s.opinions.example.text}\n${s.opinions.example.name}`, ...s.opinions.people.map((p, k) => `${k + 20}\n${p.text}\n${p.name}`)].join('\n\n'),
          document: 'email',
          questions: s.opinions.people.map((p, k) => q('reading', k + 20, signer(p.name), ['Ja', 'Nein'], p.yes ? 0 : 1, p.why)),
        },
      ], { context: s.opinions.context, example: `0 ${signer(s.opinions.example.name)} → ${s.opinions.example.yes ? 'Ja' : 'Nein'}` }),
      part('reading', 5, 'Lesen Teil 5 · Regeln', 'Lesen Sie die Aufgaben 27 bis 30 und den Text dazu. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.', [
        { id: `${id}-rules`, text: s.rules.text, document: 'email', questions: s.rules.items.map((m, k) => mc('reading', k + 27, m)) },
      ], { context: s.rules.context }),
      part('hearing', 1, 'Hören Teil 1 · Kurze Texte', 'Sie hören nun fünf kurze Texte. Sie hören jeden Text zweimal. Zu jedem Text lösen Sie zwei Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung.', s.clips.map((c, k) => ({
        id: `${id}-clip-${k}`,
        audio: c.audio,
        plays: 2,
        questions: [tf('hearing', k * 2 + 1, c.tf), mc('hearing', k * 2 + 2, c.mc)],
      }))),
      part('hearing', 2, 'Hören Teil 2 · Führung', 'Sie hören nun einen Text. Sie hören den Text einmal. Dazu lösen Sie fünf Aufgaben. Wählen Sie bei jeder Aufgabe die richtige Lösung a, b oder c.', [
        { id: `${id}-guide`, audio: s.guide.audio, plays: 1, questions: s.guide.items.map((m, k) => mc('hearing', k + 11, m)) },
      ], { context: s.guide.context }),
      part('hearing', 3, 'Hören Teil 3 · Gespräch', 'Sie hören nun ein Gespräch. Sie hören das Gespräch einmal. Dazu lösen Sie sieben Aufgaben. Wählen Sie: Sind die Aussagen Richtig oder Falsch?', [
        { id: `${id}-chat`, audio: s.chat.audio, plays: 1, questions: s.chat.items.map((t, k) => tf('hearing', k + 16, t)) },
      ], { context: s.chat.context }),
      part('hearing', 4, 'Hören Teil 4 · Diskussion', 'Sie hören nun eine Diskussion. Sie hören die Diskussion zweimal. Dazu lösen Sie acht Aufgaben. Ordnen Sie die Aussagen zu: Wer sagt was?', [
        {
          id: `${id}-debate`,
          audio: s.debate.audio,
          plays: 2,
          questions: s.debate.items.map((x, k) => q('hearing', k + 23, x.q, s.debate.speakers, x.who, `${s.debate.speakers[x.who]}`)),
        },
      ], { context: s.debate.context, example: `0 ${s.debate.example.q} → ${s.debate.speakers[s.debate.example.who]}` }),
    ],
    writing: s.writing,
    speaking: s.speaking,
  };
}
