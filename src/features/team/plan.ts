// Personel yolu: bölüme göre ders sırası, ilerleme, cümle arama ve lehçe soruları (saf; testler: src/test/team.test.tsx).
import type { Course, Lesson, Module } from '@/types/content';
import type { Department } from '@/lib/teamAccess';
import type { CourseLang } from '@/types/progress';
import { teamContent } from '@/content/course';
import { mcSeed, mulberry32 } from '@/lib/mcShuffle';

export const teamCourse = (lang: CourseLang | undefined): Course => teamContent().TEAM_COURSES[lang ?? 'tr'];

/** Bölüm → modül sırası (6'sı da resepsiyon/kat/servis/mutfak/aile-teknik modüllerine bağlı). */
export const DEPT_MODULE: Record<Department, number> = { reception: 5, housekeeping: 6, service: 7, kitchen: 8, family: 9, tech: 9 };
export const BASICS = [0];
export const PLACE = [1, 2, 3, 4];
export const TALK = [11, 12];
/** Avusturya'da ilk haftalar: kendi işinden hemen sonra. */
export const ARRIVAL = [13];
const JOBS = [5, 6, 7, 8, 9];

export const jobModules = (d: Department) => [DEPT_MODULE[d], 10];
export const otherModules = (d: Department) => JOBS.filter((n) => n !== DEPT_MODULE[d]);

/** Yeni başlayanda temel modül en başta, bilende en sonda. Önce otel, sonra kendi işi, ilk haftalar, selamlaşma ve ekip; çevre ve diğer bölümler sonra. */
export const teamPath = (d: Department, basics = true): number[] => {
  const path = [1, DEPT_MODULE[d], ...ARRIVAL, 11, 10, 2, 3, 4, 12, ...otherModules(d)];
  return basics ? [...BASICS, ...path] : [...path, ...BASICS];
};

export const moduleByOrder = (course: Course, n: number): Module => course.modules.find((m) => m.order === n)!;

/** Ders hangi anlatım dilinde bitirildiyse bitmiş sayılır (dil değiştirince ilerleme kaybolmasın). */
export function lessonDone(id: string, completed: Record<string, boolean>): boolean {
  const own = id.replace(/^(en|es|de)-/, '');
  return ['', 'en-', 'es-', 'de-'].some((p) => completed[p + own]);
}
export const doneCount = (m: Module, completed: Record<string, boolean>) => m.lessons.filter((l) => lessonDone(l.id, completed)).length;

/** Modül sınavının en iyi puanı; hangi dilde çözüldüyse sayılır. */
export function testBest(module: Module, scores: Record<string, number>): number | undefined {
  const own = module.test.id.replace(/^(en|es|de)-/, '');
  const found = ['', 'en-', 'es-', 'de-'].map((p) => scores[p + own]).filter((v) => v !== undefined);
  return found.length ? Math.max(...found) : undefined;
}

export const testPassed = (module: Module, scores: Record<string, number>) => (testBest(module, scores) ?? -1) >= module.test.passScore;

/** Bölüm yolunda dersleri bitmiş ama sınavı geçilmemiş ilk modül. */
export function pendingTest(course: Course, d: Department, completed: Record<string, boolean>, scores: Record<string, number>, basics = true): Module | undefined {
  return teamPath(d, basics)
    .map((n) => moduleByOrder(course, n))
    .find((m) => doneCount(m, completed) === m.lessons.length && !testPassed(m, scores));
}

export function nextLesson(course: Course, d: Department, completed: Record<string, boolean>, basics = true): { module: Module; lesson: Lesson } | undefined {
  for (const n of teamPath(d, basics)) {
    const module = moduleByOrder(course, n);
    const lesson = module.lessons.find((l) => !lessonDone(l.id, completed));
    if (lesson) return { module, lesson };
  }
  return undefined;
}

/** Bölüm yolunda bu modülden sonra bitmemiş ilk modül (kurs sırası değil: resepsiyoncu mutfağa yollanmaz). */
export function nextTeamModule(course: Course, id: string, d: Department, completed: Record<string, boolean>, basics = true): Module | undefined {
  const path = teamPath(d, basics).map((n) => moduleByOrder(course, n));
  const at = path.findIndex((m) => m.id === id);
  const open = (m: Module) => m.id !== id && doneCount(m, completed) < m.lessons.length;
  return path.slice(at + 1).find(open) ?? path.find(open);
}

export interface Phrase { de: string; tr: string; module: number; word: boolean }

/** Derslerdeki bütün cümle ve kelimeler (tekrarsız). Lehçe modülleri aramaya katılmaz. */
export function phrases(course: Course): Phrase[] {
  const seen = new Set<string>();
  const out: Phrase[] = [];
  const add = (de: string, tr: string, module: number, word = false) => {
    if (seen.has(de)) return;
    seen.add(de);
    out.push({ de, tr, module, word });
  };
  for (const m of course.modules) {
    if (TALK.includes(m.order)) continue;
    for (const l of m.lessons)
      for (const b of l.blocks) {
        if (b.type === 'exercise') for (const it of b.items) if (it.kind === 'speak') add(it.text, it.tr, m.order);
        if (b.type === 'dialogue') for (const x of b.lines) add(x.de, x.tr, m.order);
        if (b.type === 'grammar') for (const x of b.examples) add(x.de, x.tr, m.order);
        if (b.type === 'vocab')
          for (const v of b.items) {
            add(v.de, v.tr, m.order, true);
            if (v.example) add(v.example.de, v.example.tr, m.order);
          }
      }
  }
  return out;
}

const fold = (s: string) =>
  s.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[’']/g, '');

export function searchPhrases(list: Phrase[], query: string, dept?: Department, limit = 12): Phrase[] {
  const terms = fold(query).split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return [];
  const own = dept ? DEPT_MODULE[dept] : 0;
  return list
    .filter((p) => {
      const hay = `${fold(p.de)} ${fold(p.tr)}`;
      return terms.every((t) => hay.includes(t));
    })
    .sort((a, b) => Number(b.word) - Number(a.word) || Number(b.module === own) - Number(a.module === own))
    .slice(0, limit);
}

/** Güne bağlı sabit cümle: otel, yöre ve kendi bölümünden. */
export function sentenceOfDay(course: Course, d: Department, day: string): Phrase {
  const pool = phrases(course).filter((p) => !p.word && p.de.split(' ').length >= 4 && !p.de.includes('?') && [...PLACE, DEPT_MODULE[d]].includes(p.module));
  return pool[mcSeed('eder', day) % pool.length];
}

export interface DialectQuestion { de: string; standard: string; answer: string; options: string[] }

export function dialectQuestion(course: Course, seed: number): DialectQuestion {
  const words = TALK.flatMap((n) => moduleByOrder(course, n).lessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'vocab' ? b.items : []))));
  const rnd = mulberry32(seed);
  const pick = words[Math.floor(rnd() * words.length)];
  const options = [pick.tr];
  while (options.length < 3) {
    const o = words[Math.floor(rnd() * words.length)].tr;
    if (!options.includes(o)) options.push(o);
  }
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return { de: pick.de, standard: pick.example?.de ?? '', answer: pick.tr, options };
}

/** Lehçe yazımlı metni yalnızca Avusturya sesi okur (Konuşmacı kulağı ile aynı kural). */
export const AT_VOICE = 'de-AT-IngridNeural';

export interface EarQuestion { heard: string; answer: string; options: string[]; lessonId: string; dialect: boolean }

/** Kulak turu: yalnız bitirilen derslerin konuşma cümleleri; en az yarısı (varsa) kendi işinden. Bitmiş ders yoksa boş. */
export function earRound(d: Department, completed: Record<string, boolean>, seed: number, size = 8): EarQuestion[] {
  const rnd = mulberry32(seed);
  const shuffle = <T,>(list: readonly T[]): T[] => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const jobs = jobModules(d);
  const own: EarQuestion[] = [];
  const rest: EarQuestion[] = [];
  for (const [key, rows] of Object.entries(teamContent().REPLIES)) {
    const [n, l] = key.split('-').map(Number);
    const lessonId = `eder-m${String(n).padStart(2, '0')}-l${l}`;
    if (!lessonDone(lessonId, completed)) continue;
    for (const [heard, answer, ...wrong] of rows) (jobs.includes(n) ? own : rest).push({ heard, answer, options: shuffle([answer, ...wrong]), lessonId, dialect: TALK.includes(n) });
  }
  const a = shuffle(own);
  const b = shuffle(rest);
  const nOwn = Math.min(a.length, Math.max(Math.ceil(size / 2), size - b.length));
  return shuffle([...a.slice(0, nOwn), ...b.slice(0, size - nOwn)]);
}
