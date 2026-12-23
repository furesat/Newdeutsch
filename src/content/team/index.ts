// Eder Hotels personel kursu (özel bağlantıyla açılan /eder bölümü; docs/EDER_TEAM.md).
// Tek yazım, iki anlatım dili: eder-mNN (Türkçe) ve en-eder-mNN (İngilizce).
// Burada yalnızca otellerin herkese açık bilgileri durur: içerik uygulama paketinde olduğu için gizli bilgi EKLEME.
import type { Course } from '@/types/content';
import { buildTeamModule, type TeamLang } from './build';
import { m01, m02, m03, m04 } from './region';
import { m05, m06, m07, m08 } from './departments';
import { m09, m10, m11, m12 } from './team';

const MODULES = [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12];

const course = (lang: TeamLang): Course => ({
  id: lang === 'en' ? 'eder-en' : 'eder',
  level: 'A1',
  lang,
  team: true,
  title: 'Eder Hotels · Team',
  modules: MODULES.map((m) => buildTeamModule(m, lang)),
});

export const COURSE_EDER: Course = course('tr');
export const COURSE_EDER_EN: Course = course('en');

export const isTeamModuleId = (id: string): boolean => /^(en-)?eder-m\d{2}/.test(id);
