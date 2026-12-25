// Eder Hotels personel kursu (özel bağlantıyla açılan /eder bölümü; docs/EDER_TEAM.md).
// Tek yazım, dört anlatım dili: eder-mNN (Türkçe), en-eder-… (İngilizce), es-eder-… (İspanyolca), de-eder-… (Almanca).
// Burada yalnızca otellerin herkese açık bilgileri durur: içerik uygulama paketinde olduğu için gizli bilgi EKLEME.
import type { Course } from '@/types/content';
import { buildTeamModule, type TeamLang } from './build';
import { m00 } from './basics';
import { m01, m02, m03, m04 } from './region';
import { m05, m06, m07, m08 } from './departments';
import { m09, m10, m11, m12 } from './team';
import { m13 } from './arrival';

const MODULES = [m00, m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13];

const course = (lang: TeamLang): Course => ({
  id: lang === 'tr' ? 'eder' : `eder-${lang}`,
  level: 'A1',
  lang,
  team: true,
  title: 'Eder Hotels · Team',
  modules: MODULES.map((m) => buildTeamModule(m, lang)),
});

export const COURSE_EDER: Course = course('tr');
export const COURSE_EDER_EN: Course = course('en');
export const COURSE_EDER_ES: Course = course('es');
export const COURSE_EDER_DE: Course = course('de');
/** Anlatım diline göre personel kursu. */
export const TEAM_COURSES: Record<TeamLang, Course> = { tr: COURSE_EDER, en: COURSE_EDER_EN, es: COURSE_EDER_ES, de: COURSE_EDER_DE };

export { isTeamModuleId } from './ids';
export { REPLIES } from './replies';
