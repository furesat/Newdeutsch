import type { Course } from '@/types/content';
import type { Progress, Settings } from '@/types/progress';
import { isTeamModuleId } from '@/content/team/ids';

// Modül kilidi isteğe bağlı (Ayarlar → Modül kilidi). Varsayılan: kapalı, her modüle girilebilir.
// progress.unlockedModules yine tutulur: kilit açılınca sıralı ilerleme kaldığı yerden sürer.

export function moduleLockOn(settings: Pick<Settings, 'moduleLock'>): boolean {
  return settings.moduleLock === true;
}

export function isModuleOpen(
  progress: Pick<Progress, 'unlockedModules'>,
  settings: Pick<Settings, 'moduleLock'>,
  moduleId: string,
): boolean {
  // Üst seviye kursların ilk modülü (a2-m01 …) kilitte de açık: A1'i bitirmek şart değil.
  // İngilizce anlatımlı A1'in başlangıç modülleri (en-m00, en-m01) Türkçe A1'deki m00/m01 gibi hep açık.
  return !moduleLockOn(settings) || progress.unlockedModules.includes(moduleId) || /^[a-z]\d-m01$/.test(moduleId) || /^en-m0[01]$/.test(moduleId) || isTeamModuleId(moduleId);
}

/** Pratik araçları (Artikel, Yolda Almanca) için modüller: açık olanlar + dersi bitirilmiş olanlar. */
export function studiedModuleIds(
  course: Course,
  progress: Pick<Progress, 'unlockedModules' | 'completedLessons'>,
): string[] {
  const ids = new Set(progress.unlockedModules);
  for (const m of course.modules) if (m.lessons.some((l) => progress.completedLessons[l.id])) ids.add(m.id);
  return course.modules.map((m) => m.id).filter((id) => ids.has(id));
}
