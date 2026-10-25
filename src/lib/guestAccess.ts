// Misafir modu: kurs sırasındaki ilk 3 ders + bir Goethe A1 deneme sınavı. Geri kalan her şey hesap ister.
import { COURSE, COURSE_EN_A1 } from '@/content/course';
import { GOETHE_TESTS } from '@/content/goetheTests';

export const GUEST_LESSON_COUNT = 3;
const firstLessons = (modules: typeof COURSE.modules) => modules.flatMap((m) => m.lessons.map((l) => l.id)).slice(0, GUEST_LESSON_COUNT);
/** Her kurs dilinde (Türkçe ve İngilizce anlatım) kursun ilk 3 dersi. */
export const GUEST_LESSONS: string[] = [...firstLessons(COURSE.modules), ...firstLessons(COURSE_EN_A1.modules)];
export const GUEST_GOETHE_TEST = GOETHE_TESTS[0].id;
const GUEST_MODULES = new Set([...COURSE.modules, ...COURSE_EN_A1.modules].filter((m) => m.lessons.some((l) => GUEST_LESSONS.includes(l.id))).map((m) => m.id));

/** Misafir bu adresi açabilir mi? (Ana sayfa, kurulum, müfredat listesi, ayarlar serbest.) */
export function guestCanOpen(pathname: string, search = ''): boolean {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (['/', '/app', '/onboarding', '/curriculum', '/settings', '/profile', '/more', '/path'].includes(path)) return true;
  const mod = path.match(/^\/module\/([^/]+)$/);
  if (mod) return GUEST_MODULES.has(decodeURIComponent(mod[1]));
  const lesson = path.match(/^\/lesson\/([^/]+)$/);
  if (lesson) return GUEST_LESSONS.includes(decodeURIComponent(lesson[1]));
  if (path === '/exam') return new URLSearchParams(search).get('mode') === 'goethe-a1';
  return false;
}
