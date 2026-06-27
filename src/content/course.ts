import type { Course, Level, Module, VocabItem, Lesson } from '@/types/content';
import { EXTRA_VOCAB } from './vocab';
import { getSongDictionaryItems } from './songs';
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
import { C1_MODULES } from './modules/c1';

export const A1_COURSE: Course = {
  id: 'a1',
  level: 'A1',
  title: 'DeutschWeg A1',
  modules: [foundations, m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14],
};

export const C1_COURSE: Course = {
  id: 'c1',
  level: 'C1',
  title: 'DeutschWeg C1',
  modules: C1_MODULES,
};

export const COURSES: Record<Level, Course> = {
  A1: A1_COURSE,
  C1: C1_COURSE,
};

export const LEVELS: Level[] = ['A1', 'C1'];

// A1 geriye dönük uyumluluk (testler ve eski importlar bunu kullanır).
export const COURSE = A1_COURSE;

// ── Aktif seviye (tek doğruluk kaynağı; ayarlardan ayarlanır) ─────────
// db.ts'teki activeProfileId kalıbına benzer: store hydrate/setSettings
// sırasında setActiveLevel çağırır, sayfalar getActiveCourse() ile okur.
let activeLevel: Level = 'A1';

export function setActiveLevel(level: Level): void {
  if (activeLevel !== level) {
    activeLevel = level;
    _dictCache = {} as Record<Level, DictionaryEntry[]>; // sözlük önbelleğini sıfırla
  }
}
export function getActiveLevel(): Level {
  return activeLevel;
}
export function getActiveCourse(): Course {
  return COURSES[activeLevel];
}
export function getCourse(level: Level): Course {
  return COURSES[level];
}

/** Bir seviyenin başlangıçta açık olması gereken ilk modülü. */
export function firstModuleId(level: Level): string {
  return COURSES[level].modules[0]?.id ?? '';
}

export function getModule(id: string): Module | undefined {
  for (const course of Object.values(COURSES)) {
    const found = course.modules.find((m) => m.id === id);
    if (found) return found;
  }
  return undefined;
}

export function getLesson(lessonId: string): { module: Module; lesson: Lesson } | undefined {
  for (const course of Object.values(COURSES)) {
    for (const module of course.modules) {
      const lesson = module.lessons.find((l) => l.id === lessonId);
      if (lesson) return { module, lesson };
    }
  }
  return undefined;
}

export function moduleLessonCount(m: Module): number {
  return m.lessons.length;
}

export interface DictionaryEntry extends VocabItem {
  moduleId: string;
  moduleTitle: string;
}

let _dictCache = {} as Record<Level, DictionaryEntry[]>;

/** Flattened, de-duplicated vocabulary across the active course (for Sözlük). */
export function getDictionary(): DictionaryEntry[] {
  const level = activeLevel;
  if (_dictCache[level]) return _dictCache[level];
  const seen = new Set<string>();
  const out: DictionaryEntry[] = [];
  for (const module of getActiveCourse().modules) {
    for (const lesson of module.lessons) {
      for (const block of lesson.blocks) {
        if (block.type !== 'vocab') continue;
        for (const item of block.items) {
          const key = item.de.toLowerCase();
          if (seen.has(key)) continue;
          seen.add(key);
          out.push({ ...item, moduleId: module.id, moduleTitle: module.title });
        }
      }
    }
  }
  // A1'de Bölüm 5 yüksek frekanslı kelimeler + şarkı sözlüğü eklenir.
  if (level === 'A1') {
    for (const group of EXTRA_VOCAB) {
      for (const item of group.items) {
        const key = item.de.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({ ...item, moduleId: 'top', moduleTitle: group.title });
      }
    }
    for (const item of getSongDictionaryItems()) {
      const key = item.de.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ ...item, moduleId: 'songs', moduleTitle: 'Şarkılar' });
    }
  }
  _dictCache[level] = out;
  return out;
}

export function moduleProgressPct(
  module: Module,
  completed: Record<string, boolean>,
): number {
  if (!module.lessons.length) return 0;
  const done = module.lessons.filter((l) => completed[l.id]).length;
  return Math.round((done / module.lessons.length) * 100);
}
