// Personel kursu (Eder Hotels) — kısa yazım biçiminden normal ders modülü üretir.
// Her ders bir kez yazılır; Türkçe, İngilizce, İspanyolca ve Almanca anlatımlı sürümler buradan çıkar. Böylece mevcut ders
// motoru (kartlar, telaffuz, hata defteri, test, akıllı pratik) değişmeden kullanılır.
import type { Article, Block, Exercise, Lesson, Module, SortItems, VocabItem } from '@/types/content';
import { EXTRA_WORDS, FILL_WRONG, READING_WRONG, SPOT_WRONG } from './choices';
import { DE_STANDARD, DE_TEXT, DE_WORD } from './de';
import { ES } from './es';
import { ORDER_ALTS } from './orders';
import { REPLIES, type Reply } from './replies';
import { TIPS } from './tips';

export type TeamLang = 'tr' | 'en' | 'es' | 'de';
/** [Türkçe, English, Español?, Deutsch?] — son ikisi yoksa es.ts / de.ts'ten İngilizce metinle bulunur. */
export type Bi = readonly [string, string, string?, string?];
/** [Deutsch, Türkçe, English, Español?] — İspanyolca yoksa es.ts'ten Almanca metinle bulunur. */
export type Tri = readonly [string, string, string, string?];
/** Kelime: çoğul ve örnek cümle isteğe bağlı. Lehçe kelimelerinde örnek cümle standart Almancadır. */
/** d: Almanca anlatım için kelimenin tarifi (yoksa de.ts). */
export interface TeamWord { w: Tri; pl?: string; ex?: Tri; d?: string }

export type TeamExercise =
  | { k: 'mc'; q: Bi; o: readonly string[]; why?: Bi }
  /** Seçenekleri de öğrencinin dilinde olan soru (ilk seçenek doğru). */
  | { k: 'mcb'; q: Bi; o: readonly Bi[]; audio?: string; why?: Bi }
  | { k: 'fill'; q: string; a: string; alts?: string[]; hint?: Bi }
  | { k: 'tf'; text: string; s: string; a: boolean }
  | { k: 'order'; s: Tri }
  | { k: 'say'; s: Tri }
  | { k: 'dict'; s: Tri };

export interface TeamLesson {
  title: Bi;
  can: Bi;
  min: number;
  words: TeamWord[];
  grammar: { title: Bi; md: Bi; ex: Tri[]; pit?: Bi[] };
  /** formal: Amt oder Arzt (Sie). */
  dialogue: { at: Bi; formal?: boolean; lines: readonly (readonly [string, string, string, string, string?])[] };
  reading: { title: Bi; text: Tri; qa: readonly (readonly [string, string])[] };
  note: { title: Bi; md: Bi };
  ex: TeamExercise[];
  /** [cümle, yanlış kelimenin sırası, doğrusu, açıklama] */
  spot: readonly (readonly [string, number, string, Bi])[];
  speak: Tri[];
  /** Yalnızca lehçe derslerinde: isim artikeli yerine bu gruplama kullanılır. */
  sort?: { q: Bi; buckets: readonly Bi[]; items: readonly (readonly [string, number])[] };
}

export interface TeamModule {
  n: number;
  title: Bi;
  de: string;
  goal: Bi;
  icon: string;
  lessons: TeamLesson[];
}

const pick = (lang: TeamLang) => (b: Bi): string => (lang === 'tr' ? b[0] : lang === 'en' ? b[1] : lang === 'de' ? (b[3] ?? DE_TEXT[b[1]] ?? b[1]) : (b[2] ?? ES[b[1]] ?? b[1]));
/** Almanca cümlenin öğrencinin dilindeki karşılığı. Almanca anlatımda kelimenin tarifi; düz cümlede boş. */
const meaning = (lang: TeamLang) => (s: Tri): string => (lang === 'tr' ? s[1] : lang === 'en' ? s[2] : lang === 'de' ? (DE_WORD[s[0]] ?? DE_STANDARD[s[0]] ?? '') : (s[3] ?? ES[s[0]] ?? s[2]));
const wordMeaning = (x: TeamWord, lang: TeamLang): string => (lang === 'de' && x.d) || meaning(lang)(x.w);
/** Dersin sabit yönergeleri. */
const FIXED = {
  sort: ['Kelimeleri artikeline göre ayır.', 'Sort the nouns by article.', 'Ordena los sustantivos por artículo.', 'Sortier die Nomen nach dem Artikel.'],
  match: ['Anlamıyla eşleştir.', 'Match each word with its meaning.', 'Une cada palabra con su significado.', 'Was passt zusammen?'],
  speak: ['Dinle ve sesli söyle. Sonra bakmadan tekrar et.', 'Listen and say it aloud. Then repeat without looking.', 'Escucha y dilo en voz alta. Después repite sin mirar.', 'Hör zu und sprich laut nach. Dann wiederhole, ohne hinzuschauen.'],
  practice: ['Pekiştirme: iş başında', 'Practice: on the job', 'Práctica: en el trabajo', 'Übung: bei der Arbeit'],
  reply: ['Dinle ve oku: Ne cevap verirsin?', 'Listen and read: what do you answer?', 'Escucha y lee: ¿qué contestas?', 'Hör zu und lies: Was antwortest du?'],
  replies: ['Şimdi sen: konuşma', 'Your turn: conversation', 'Ahora tú: conversación', 'Jetzt du: Gespräch'],
  order: ['', '', '', 'Bring die Wörter in die richtige Reihenfolge.'],
  heard: ['Dinle ve kelimeleri sıraya koy.', 'Listen and put the words in order.', 'Escucha y ordena las palabras.', 'Hör zu und bring die Wörter in die richtige Reihenfolge.'],
} as const;
const fixed = (key: keyof typeof FIXED, lang: TeamLang): string => FIXED[key][(['tr', 'en', 'es', 'de'] as const).indexOf(lang)];
const PREFIX: Record<TeamLang, string> = { tr: '', en: 'en-', es: 'es-', de: 'de-' };
/** MarkdownLite iç içe vurguyu bilmez: içinde **kalın** olan *italik* parçanın dış yıldızları kaldırılır. */
const flat = (md: string) => md.replace(/(?<!\*)\*(?!\*)((?:\*\*[^*]+\*\*|[^*])+)\*(?!\*)/g, (all, inner: string) => (inner.includes('**') ? inner : all));
const art = (de: string) => /^(der|die|das)\s/.exec(de)?.[1] as Article | undefined;
const bare = (de: string) => de.replace(/^(der|die|das)\s+/, '');

/** Cümleyi kararlı biçimde karıştırır (sıra her derlemede aynı; ekranda ayrıca karıştırılır). */
function scramble(s: string): string[] {
  const words = s.split(' ');
  return words.map((w, i) => ({ w, k: (i * 7 + w.length * 3) % 11 })).sort((a, b) => a.k - b.k).map((x) => x.w);
}

/** Kelimeleri dokunarak cümle kurma; heard: cümle önce dinlenir (Almanca anlatımda çeviri olmadığı için hep dinlenir). */
function tiles(s: Tri, lang: TeamLang, heard: boolean): Exercise {
  const de = s[0];
  const alts = heard ? undefined : ORDER_ALTS[de];
  return {
    kind: 'order',
    promptMd: heard ? fixed('heard', lang) : lang === 'de' ? fixed('order', lang) : `"${meaning(lang)(s)}"`,
    words: scramble(de),
    answer: de,
    ...(alts && { alts: [...alts] }),
    ...(EXTRA_WORDS[de] && { extra: EXTRA_WORDS[de] }),
    ...(heard && { audioText: de }),
  };
}

function exercise(e: TeamExercise, lang: TeamLang): Exercise {
  const p = pick(lang);
  switch (e.k) {
    case 'mc':
      return { kind: 'mc', promptMd: p(e.q), options: [...e.o], correctIndex: 0, explanation: e.why && p(e.why) };
    case 'mcb':
      return { kind: 'mc', promptMd: p(e.q), options: e.o.map(p), correctIndex: 0, audioText: e.audio, explanation: e.why && p(e.why) };
    case 'fill':
      return { kind: 'mc', promptMd: e.hint ? `${e.q} (${p(e.hint)})` : e.q, options: [e.a, ...(FILL_WRONG[e.q] ?? [])], correctIndex: 0 };
    case 'tf':
      return { kind: 'tf', textDe: e.text, statement: e.s, answer: e.a };
    case 'order':
      return tiles(e.s, lang, false);
    case 'say':
      return tiles(e.s, lang, lang === 'de');
    case 'dict':
      return tiles(e.s, lang, true);
  }
}

function vocab(words: TeamWord[], lang: TeamLang): VocabItem[] {
  const m = meaning(lang);
  return words.map(({ w, pl, ex, d }) => ({
    de: w[0],
    tr: wordMeaning({ w, d }, lang),
    article: art(w[0]),
    plural: pl,
    example: ex && { de: ex[0], tr: m(ex) },
  }));
}

function sortItem(l: TeamLesson, lang: TeamLang): SortItems | undefined {
  const p = pick(lang);
  if (l.sort) return { kind: 'sort', promptMd: p(l.sort.q), buckets: l.sort.buckets.map(p), items: l.sort.items.map(([text, bucket]) => ({ text, bucket })) };
  const nouns = l.words.map((x) => x.w[0]).filter(art);
  const buckets = (['der', 'die', 'das'] as const).filter((a) => nouns.some((n) => art(n) === a));
  if (buckets.length < 2 || nouns.length < 3) return undefined;
  return {
    kind: 'sort',
    promptMd: fixed('sort', lang),
    buckets: [...buckets],
    items: nouns.slice(0, 8).filter((n, i, a) => a.indexOf(n) === i).map((n) => ({ text: bare(n), bucket: buckets.indexOf(art(n)!) })),
  };
}

const matchItem = (words: TeamWord[], lang: TeamLang): Exercise => ({
  kind: 'match',
  promptMd: fixed('match', lang),
  pairs: words.map((x) => ({ left: x.w[0], right: wordMeaning(x, lang) })),
});

/** Konuşma sorusu: duyulan cümle hem okunur hem dinlenir. */
function reply([heard, right, ...wrong]: Reply, lang: TeamLang): Exercise {
  return { kind: 'mc', promptMd: `${fixed('reply', lang)}\n\n**„${heard}“**`, options: [right, ...wrong], correctIndex: 0, audioText: heard };
}

function lesson(l: TeamLesson, moduleId: string, i: number, lang: TeamLang, n: number): Lesson {
  const p = pick(lang);
  const tip = lang === 'tr' || lang === 'de' ? undefined : TIPS[`${n}-${i + 1}`]?.[lang];
  const m = (s: Tri) => ({ de: s[0], tr: meaning(lang)(s) });
  const sorted = sortItem(l, lang);
  const replies = (REPLIES[`${n}-${i + 1}`] ?? []).map((r) => reply(r, lang));
  const blocks: Block[] = [
    { type: 'vocab', title: p(l.title), items: vocab(l.words, lang) },
    { type: 'dialogue', situation: p(l.dialogue.at), register: l.dialogue.formal ? 'formell' : 'informell', lines: l.dialogue.lines.map(([speaker, ...line]) => ({ speaker, ...m(line) })) },
    ...(replies.length ? [{ type: 'exercise' as const, title: fixed('replies', lang), items: replies }] : []),
    { type: 'grammar', title: p(l.grammar.title), explanationMd: flat(p(l.grammar.md)), examples: l.grammar.ex.map(m), pitfalls: tip ? [...(l.grammar.pit?.map(p) ?? []), tip] : l.grammar.pit?.map(p) },
    { type: 'reading', title: p(l.reading.title), textDe: l.reading.text[0], textTr: m(l.reading.text).tr, questions: l.reading.qa.map(([q, a], k) => ({ q, a, wrong: READING_WRONG[`${n}-${i + 1}`]?.[k] })) },
    { type: 'culture', title: p(l.note.title), bodyMd: flat(p(l.note.md)), austria: true },
    { type: 'speaking', prompt: fixed('speak', lang), modelPhrases: l.speak.map((s) => s[0]), repeatOnly: true },
    {
      type: 'exercise',
      title: fixed('practice', lang),
      items: [
        matchItem(l.words.slice(0, 5), lang),
        ...(sorted ? [sorted] : []),
        ...l.ex.map((e) => exercise(e, lang)),
        ...l.spot.map(([sentence, wrongIndex, fix, why]): Exercise => ({ kind: 'spot', sentence, wrongIndex, fix, wrong: SPOT_WRONG[sentence], explanation: p(why) })),
        ...l.speak.slice(0, 2).map((s, k): Exercise => ({ kind: 'speak', text: s[0], tr: m(s).tr, fromMemory: k === 1 && lang !== 'de', tiles: true })),
      ],
    },
  ];
  return { id: `${moduleId}-l${i + 1}`, order: i + 1, title: p(l.title), canDo: p(l.can), estMinutes: l.min, blocks };
}

export function buildTeamModule(m: TeamModule, lang: TeamLang): Module {
  const id = `${PREFIX[lang]}eder-m${String(m.n).padStart(2, '0')}`;
  const p = pick(lang);
  const lessons = m.lessons.map((l, i) => lesson(l, id, i, lang, m.n));
  // Test: her dersten eşleştirme (ders sonunda görülmeyen kelimeler) + bilgi ve cümle soruları.
  const items = m.lessons.flatMap((l): Exercise[] => [
    matchItem(l.words.slice(-5), lang),
    ...l.ex.filter((_, i) => i !== 1).map((e) => exercise(e, lang)),
  ]);
  return {
    id,
    order: m.n,
    title: lang === 'de' ? m.de : p(m.title),
    titleDe: m.de,
    goal: p(m.goal),
    icon: m.icon,
    lessons,
    test: { id: `${id}-test`, title: `${lang === 'de' ? m.de : p(m.title)} · ${lang === 'de' ? 'Test' : 'test'}`, items, passScore: 70 },
  };
}
