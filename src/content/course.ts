import type { Course, Module, VocabItem, Lesson, Exercise } from '@/types/content';
import { EXTRA_VOCAB } from './vocab';
import { getSongDictionaryItems } from './songs';
import { C1_VOCABULARY } from './c1-vocabulary';
import { isShortLearnablePair } from '@/lib/lessonVocabulary';
import { foundations } from './foundations';
import { m01 } from './modules/m01';
import { m02 } from './modules/m02';
import { m03 } from './modules/m03';
import { m04 } from './modules/m04';
import { m05 } from './modules/m05';
import { m06 } from './modules/m06';
import { m07 } from './modules/m07';
import { m08 } from './modules/m08';
import { m09 } from './modules/m09';
import { m10 } from './modules/m10';
import { m11 } from './modules/m11';
import { m12 } from './modules/m12';
import { m13 } from './modules/m13';
import { m14 } from './modules/m14';
import { A1_DEPTH } from './a1Depth';
import { COURSE_A2 } from './a2';
import { COURSE_B1 } from './b1';
import { COURSE_EN_A1 } from './en';
import type { CourseLang } from '@/types/progress';

export const COURSE: Course = {
  id: 'a1',
  level: 'A1',
  title: 'Deutsch da! A1',
  modules: [foundations, m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14],
};

// Her ders için varsa derinleştirme bloğunu ilk dil bilgisi bloğunun hemen arkasına koy.
for (const m of COURSE.modules)
  for (const l of m.lessons) {
    const extra = A1_DEPTH[l.id];
    if (!extra) continue;
    const at = l.blocks.findIndex((b) => b.type === 'grammar');
    l.blocks.splice(at < 0 ? 0 : at + 1, 0, extra);
  }

export { COURSE_A2, COURSE_B1, COURSE_EN_A1 };

/** Ders dosyalarıyla yazılmış kurslar (C1 ayrı: public/c1 markdown). /module ve /lesson rotaları hepsini açar.
 *  İngilizce konuşanlar için yazılmış kurslar (lang 'en', modül id'leri en-…) de buradadır.
 *  Personel kursları (eder-…) yalnız gerekince indirilir ve loadTeamCourses() ile eklenir. */
export const TYPED_COURSES: Course[] = [COURSE, COURSE_A2, COURSE_B1, COURSE_EN_A1];

type TeamContent = Pick<typeof import('./team'), 'TEAM_COURSES' | 'REPLIES'>;
let team: TeamContent | undefined;
let teamLoad: Promise<void> | undefined;

/** Personel derslerini indirir ve kurs listesine ekler (bir kez). İndirilemezse sonraki çağrı yeniden dener. */
export function loadTeamCourses(): Promise<void> {
  teamLoad ??= import('./team').then(
    (m) => {
      team = m;
      TYPED_COURSES.push(...Object.values(m.TEAM_COURSES));
    },
    (err: unknown) => {
      teamLoad = undefined;
      throw err;
    },
  );
  return teamLoad;
}
export const teamCoursesReady = (): boolean => !!team;

/** Personel içeriği; yalnız yüklendikten sonra açılan ekranlarda kullanılır (App.tsx bekletir). */
export function teamContent(): TeamContent {
  if (!team) throw new Error('team content not loaded');
  return team;
}

/** Anlamların dilini gösteren kısa etiket (kart yüzü, dinleme sırası). */
export const MEANING_LABEL = { tr: 'review.front', en: 'review.frontEn', es: 'review.frontEs', de: 'review.frontDe' } as const;

/** Kurs dilinde yazılmış bir sürümü olan seviyeler; diğerleri şimdilik Türkçe anlatımla açılır. */
export function hasCourseInLang(level: string, lang: CourseLang | undefined): boolean {
  return (lang ?? 'tr') === 'tr' || TYPED_COURSES.some((c) => !c.team && c.level === level && c.lang === lang);
}

/** Aktif seviyenin ders kursu (C1 → undefined). Kurs dili 'en' ise o dilde yazılmış sürüm (yoksa Türkçe).
 *  Genel kursun İspanyolca ve Almanca anlatımı yok: 'es' / 'de' seçen İngilizce anlatımı alır. */
export function courseForLevel(level: string, lang: CourseLang = 'tr'): Course | undefined {
  const own = (c: Course) => (c.lang ?? 'tr') === 'tr';
  return (
    (lang !== 'tr' ? TYPED_COURSES.find((c) => !c.team && c.level === level && c.lang === 'en') : undefined) ??
    TYPED_COURSES.find((c) => !c.team && c.level === level && own(c))
  );
}

/** Modülün ait olduğu kurs (bilinmeyen id → A1). */
export function courseOfModule(id: string): Course {
  return TYPED_COURSES.find((c) => c.modules.some((m) => m.id === id)) ?? COURSE;
}

/** Modülün anlatım dili (başlık ve açıklamalar bu dilde yazılmıştır). */
export function contentLangOf(moduleId: string): CourseLang {
  return courseOfModule(moduleId).lang ?? 'tr';
}

export function getModule(id: string): Module | undefined {
  for (const c of TYPED_COURSES) {
    const m = c.modules.find((x) => x.id === id);
    if (m) return m;
  }
  return undefined;
}

/** Aynı kurstaki bir sonraki modül (son modülde undefined). */
export function nextModuleOf(id: string): Module | undefined {
  const modules = courseOfModule(id).modules;
  const i = modules.findIndex((m) => m.id === id);
  return i === -1 ? undefined : modules[i + 1];
}

export function getLesson(lessonId: string): { module: Module; lesson: Lesson } | undefined {
  for (const c of TYPED_COURSES)
    for (const module of c.modules) {
      const lesson = module.lessons.find((l) => l.id === lessonId);
      if (lesson) return { module, lesson };
    }
  return undefined;
}

export function moduleLessonCount(m: Module): number {
  return m.lessons.length;
}

export interface DictionaryEntry extends VocabItem {
  id?: string;
  moduleId: string;
  moduleTitle: string;
  level?: 'A1' | 'A2' | 'B1' | 'C1';
}

let _dict: DictionaryEntry[] | null = null;
const LETTER_RE = /\p{L}/u;
const TURKISH_ONLY_MARKERS_RE = /[çğıİşŞ]|(^|\s)(mastar|sonda|hareket|yardımcı|fiili|belirsiz|eril|dişil)(\s|$)/i;

function cleanGermanText(text: string): string {
  return text.replace(/\s*\[[^\]]+\]\s*/g, ' ').replace(/\s+/g, ' ').trim();
}

function cleanPromptTranslation(prompt: string): string {
  return prompt
    .replace(/^["“”'`]+|["“”'`]+$/g, '')
    .replace(/\s*\([^)]*\)\s*$/g, '')
    .trim();
}

function addDictionaryEntry(
  out: DictionaryEntry[],
  seen: Set<string>,
  item: VocabItem & Partial<Pick<DictionaryEntry, 'id' | 'level'>>,
  moduleId: string,
  moduleTitle: string,
) {
  const de = cleanGermanText(item.de ?? '');
  const tr = item.tr?.trim() ?? '';
  if (!de || !tr) return;
  if (!LETTER_RE.test(de) || !LETTER_RE.test(tr)) return;
  if (TURKISH_ONLY_MARKERS_RE.test(de)) return;
  const key = de
    .toLowerCase()
    .replace(/[^a-z0-9äöüß]+/gi, ' ')
    .trim();
  if (seen.has(key)) return;
  seen.add(key);
  out.push({ ...item, de, tr, moduleId, moduleTitle });
}

function addEducationDictionaryEntry(out: DictionaryEntry[], seen: Set<string>, item: VocabItem, moduleId: string, moduleTitle: string) {
  if (!isShortLearnablePair(item.de)) return;
  addDictionaryEntry(out, seen, item, moduleId, moduleTitle);
}

function addExerciseDictionaryEntries(
  out: DictionaryEntry[],
  seen: Set<string>,
  exercise: Exercise,
  moduleId: string,
  moduleTitle: string,
) {
  if (exercise.kind === 'match') {
    for (const pair of exercise.pairs) {
      addEducationDictionaryEntry(out, seen, { de: pair.left, tr: pair.right }, moduleId, moduleTitle);
    }
    return;
  }
  if (exercise.kind === 'translate') {
    if (exercise.direction === 'tr-de' && !/^["“”'`]/.test(exercise.prompt.trim())) return;
    const tr = cleanPromptTranslation(exercise.direction === 'tr-de' ? exercise.prompt : exercise.answer);
    const de = exercise.direction === 'tr-de' ? exercise.answer : exercise.prompt;
    addEducationDictionaryEntry(out, seen, { de, tr }, moduleId, moduleTitle);
    return;
  }
  if (exercise.kind === 'dialogue-complete') {
    for (const line of exercise.lines) {
      if ('blank' in line) addEducationDictionaryEntry(out, seen, { de: line.answer, tr: line.tr ?? cleanPromptTranslation(line.answer) }, moduleId, moduleTitle);
      else addEducationDictionaryEntry(out, seen, { de: line.de, tr: line.tr }, moduleId, moduleTitle);
    }
    return;
  }
  if (exercise.kind === 'dictation' && exercise.tr) {
    addEducationDictionaryEntry(out, seen, { de: exercise.audioText, tr: exercise.tr }, moduleId, moduleTitle);
  }
}

// Eğitim dokümanlarında zaten Türkçe karşılığı bulunan Almanca örnekleri,
// diyalogları, okuma parçalarını, flashcardları ve çeviri/dinleme alıştırmalarını
// "phrase" olarak sözlüğe eklenebilir hale getir. Bu otomatik kelime bölme
// yapmaz; yalnızca mevcut Almanca↔Türkçe eşleşmeleri kullanır.
function addEducationEntries(out: DictionaryEntry[], seen: Set<string>, modules: Module[], sourceSuffix: string) {
  for (const module of modules) {
    const sourceTitle = `${module.title} · ${sourceSuffix}`;
    for (const lesson of module.lessons) {
      for (const block of lesson.blocks) {
        if (block.type === 'grammar') {
          for (const example of block.examples) addEducationDictionaryEntry(out, seen, { de: example.de, tr: example.tr }, module.id, sourceTitle);
          for (const table of block.tables ?? []) {
            const trIndex = table.headers.findIndex((h) => /türkçe/i.test(h));
            const deIndex = trIndex === 0 ? 1 : 0;
            if (trIndex >= 0) {
              for (const row of table.rows) {
                if (row[deIndex] && row[trIndex]) addEducationDictionaryEntry(out, seen, { de: row[deIndex], tr: row[trIndex] }, module.id, sourceTitle);
              }
            }
          }
        } else if (block.type === 'dialogue') {
          for (const line of block.lines) addEducationDictionaryEntry(out, seen, { de: line.de, tr: line.tr }, module.id, sourceTitle);
        } else if (block.type === 'reading' && block.textTr) {
          addEducationDictionaryEntry(out, seen, { de: block.textDe, tr: block.textTr }, module.id, sourceTitle);
        } else if (block.type === 'flashcards') {
          for (const card of block.cards) addEducationDictionaryEntry(out, seen, { de: card.back, tr: card.front }, module.id, sourceTitle);
        } else if (block.type === 'exercise') {
          for (const exercise of block.items) addExerciseDictionaryEntries(out, seen, exercise, module.id, sourceTitle);
        }
      }
    }
    for (const exercise of module.test.items) addExerciseDictionaryEntries(out, seen, exercise, module.id, sourceTitle);
  }
}

/** Flattened, de-duplicated vocabulary across all modules (for Sözlük). */
export function getDictionary(): DictionaryEntry[] {
  if (_dict) return _dict;
  const seen = new Set<string>();
  const out: DictionaryEntry[] = [];
  for (const module of COURSE.modules) {
    for (const lesson of module.lessons) {
      for (const block of lesson.blocks) {
        if (block.type !== 'vocab') continue;
        for (const item of block.items) {
          addDictionaryEntry(out, seen, item, module.id, module.title);
        }
      }
    }
  }
  for (const course of [COURSE_A2, COURSE_B1])
    for (const module of course.modules)
      for (const lesson of module.lessons)
        for (const block of lesson.blocks) {
          if (block.type !== 'vocab') continue;
          for (const item of block.items) addDictionaryEntry(out, seen, { ...item, level: course.level }, module.id, `${course.level} · ${module.title}`);
        }
  // Bölüm 5 yüksek frekanslı kelimeler (modüllerde olmayanlar)
  for (const group of EXTRA_VOCAB) {
    for (const item of group.items) {
      addDictionaryEntry(out, seen, item, 'top', group.title);
    }
  }
  for (const item of getSongDictionaryItems()) {
    addDictionaryEntry(out, seen, item, 'songs', 'Şarkılar');
  }
  for (const item of C1_VOCABULARY) {
    addDictionaryEntry(out, seen, item, 'c1', item.source);
  }
  addEducationEntries(out, seen, COURSE.modules, 'Eğitim ifadeleri');
  _dict = out;
  return out;
}

/** Personel kursunun kelimeleri: yalnız metindeki kelime menüsü için, herkese açık Sözlük'e karışmaz. */
export function getTeamDictionary(lang: CourseLang): DictionaryEntry[] {
  const seen = new Set<string>();
  const out: DictionaryEntry[] = [];
  if (!team) return out;
  for (const module of team.TEAM_COURSES[lang].modules)
    for (const lesson of module.lessons)
      for (const block of lesson.blocks)
        if (block.type === 'vocab') for (const item of block.items) addDictionaryEntry(out, seen, item, module.id, module.title);
  return out;
}

let _dictEn: DictionaryEntry[] | null = null;
/** Kelime menüsü için İngilizce anlatımlı kursun sözlüğü (anlamlar İngilizce); Türkçe Sözlük'e karışmaz. */
export function getCourseDictionary(lang: CourseLang): DictionaryEntry[] {
  if (lang === 'tr') return getDictionary();
  if (lang !== 'en') return []; // İspanyolca / Almanca anlamlar yalnız personel kursunda (getTeamDictionary)
  if (_dictEn) return _dictEn;
  const seen = new Set<string>();
  const out: DictionaryEntry[] = [];
  for (const module of COURSE_EN_A1.modules)
    for (const lesson of module.lessons)
      for (const block of lesson.blocks) {
        if (block.type !== 'vocab') continue;
        for (const item of block.items) addDictionaryEntry(out, seen, item, module.id, module.title);
      }
  addEducationEntries(out, seen, COURSE_EN_A1.modules, 'Lesson phrases');
  _dictEn = out;
  return out;
}

/** Pratik araçlarının (Artikel, Yolda Almanca) kelime kaynağı: anlamları öğrencinin dilinde olan modüller. */
export function practiceCourse(lang: CourseLang = 'tr', member = false): Course {
  if (lang === 'tr') return COURSE;
  if (lang !== 'en') return team?.TEAM_COURSES[lang] ?? COURSE_EN_A1;
  return member && team ? { ...COURSE_EN_A1, modules: [...team.TEAM_COURSES.en.modules, ...COURSE_EN_A1.modules] } : COURSE_EN_A1;
}
/** Hiç ders bitirmemişken de çalışılabilen ilk modüller (Türkçe kursta m00/m01 zaten açık gelir). */
export const practiceStarters = (course: Course): string[] => (course === COURSE ? [] : course.modules.slice(0, 2).map((m) => m.id));

export function moduleProgressPct(
  module: Module,
  completed: Record<string, boolean>,
): number {
  if (!module.lessons.length) return 0;
  const done = module.lessons.filter((l) => completed[l.id]).length;
  return Math.round((done / module.lessons.length) * 100);
}
