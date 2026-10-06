// Onboarding v2 seçenekleri (docs/MIGRATION_PROFESSION_PATHWAYS_RESEARCH.md §9). Etiketler i18n'de: jr.<grup>.<id>.
import type { DestinationCountry, ExamProvider, JourneyTargetLevel, MigrationGoal } from '@/types/journey';

export const COUNTRY_OPTIONS: DestinationCountry[] = ['DE', 'AT', 'CH', 'UNDECIDED'];

export const GOAL_OPTIONS: MigrationGoal[] = [
  'exam-only', 'family', 'skilled-work', 'recognition', 'study', 'vocational-training', 'daily-life', 'integration-residence',
];

export type LevelOption = 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'unsure';
export const LEVEL_OPTIONS: LevelOption[] = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'unsure'];

export interface ExamTarget {
  id: string;
  provider?: ExamProvider;
  level?: JourneyTargetLevel;
  /** Yalnız bu ülkelerde (veya ülke kararsızken) gösterilir; boş = her yerde. */
  countries?: DestinationCountry[];
}

// §4: ÖIF Avusturya entegrasyon sınavı, DTZ Almanya entegrasyon kursu sınavı; İsviçre dil kanıtı CH'ye özgü.
export const EXAM_TARGETS: ExamTarget[] = [
  { id: 'goethe-a1', provider: 'goethe', level: 'A1' },
  { id: 'goethe-a2', provider: 'goethe', level: 'A2' },
  { id: 'goethe-b1', provider: 'goethe', level: 'B1' },
  { id: 'oesd', provider: 'oesd' },
  { id: 'oeif-a2', provider: 'oeif', level: 'A2', countries: ['AT'] },
  { id: 'oeif-b1', provider: 'oeif', level: 'B1', countries: ['AT'] },
  { id: 'telc', provider: 'telc' },
  { id: 'dtz', provider: 'dtz', countries: ['DE'] },
  { id: 'swiss', provider: 'swiss-recognized', countries: ['CH'] },
  { id: 'none', provider: 'none' },
  { id: 'unsure' },
];

export function examTargetsFor(country: DestinationCountry): ExamTarget[] {
  return EXAM_TARGETS.filter((e) => !e.countries || country === 'UNDECIDED' || e.countries.includes(country));
}

/** İlk 10 meslek hattı (ürün öncelik sırası, §3) + öğrenci + diğer. */
export const PROFESSIONS = [
  'pflege', 'hotel', 'it', 'medizin', 'gastro', 'technik', 'bau', 'produktion', 'paedagogik', 'logistik', 'student', 'other',
] as const;
export type ProfessionId = (typeof PROFESSIONS)[number];

/** §9 Aşama 7: uzmanlıklar yalnız pilot meslekler için tanımlı. */
export const SPECIALIZATIONS: Partial<Record<ProfessionId, string[]>> = {
  hotel: ['rezeption', 'reservierung', 'restaurant', 'housekeeping', 'spa', 'supervisor'],
  it: ['helpdesk', 'software', 'sysadmin', 'network', 'data', 'project', 'security'],
  pflege: ['krankenhaus', 'altenpflege', 'pflegeheim', 'ambulant', 'op', 'notaufnahme'],
};

export const WORK_CONTEXTS = ['face', 'phone', 'team', 'manager', 'email', 'docs', 'instructions', 'emergency', 'meeting'] as const;

/** Bugün uygulamada gerçekten mesleğe özel içeriği olan hatlar (Speaking Lab resepsiyon). Boş meslek açma. */
export const PROFESSION_CONTENT_READY: ProfessionId[] = ['hotel'];

export const DAILY_GOALS = [10, 20, 30];
