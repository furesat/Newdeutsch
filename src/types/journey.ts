// Yolculuk profili (docs/MIGRATION_PROFESSION_PATHWAYS_RESEARCH.md §19).
// Profil kapsamlı; göç dosyası değil, öğrenme bağlamı tutar (pasaport, hasta, işveren verisi yok).

export type DestinationCountry = 'DE' | 'AT' | 'CH' | 'UNDECIDED';

export type MigrationGoal =
  | 'exam-only'
  | 'family'
  | 'skilled-work'
  | 'recognition'
  | 'study'
  | 'vocational-training'
  | 'integration-residence'
  | 'daily-life';

export type JourneyStage =
  | 'exploring'
  | 'pre-exam'
  | 'post-exam-pre-arrival'
  | 'newly-arrived'
  | 'job-search'
  | 'employed'
  | 'recognition-in-progress'
  | 'long-term-integration';

export type JourneyLevel = 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type JourneyTargetLevel = Exclude<JourneyLevel, 'A0'>;

export type ExamProvider = 'goethe' | 'oesd' | 'oeif' | 'telc' | 'dtz' | 'swiss-recognized' | 'none';

/** Öğrenme rayları: günlük görev karışımı bu dördünden oluşur. */
export type JourneyRail = 'core' | 'exam' | 'life' | 'work';
export type RailWeights = Record<JourneyRail, number>;

export interface JourneyProfile {
  profileId: string;
  destinationCountry: DestinationCountry;
  destinationRegion?: string;
  primaryGoal: MigrationGoal;
  secondaryGoals: MigrationGoal[];
  currentLevel: JourneyLevel;
  /** Kullanıcı "emin değilim" dedi; seviye testi gelince netleşir. */
  levelUnsure?: boolean;
  targetLevel?: JourneyTargetLevel;
  examProvider?: ExamProvider;
  examId?: string;
  /** YYYY-MM-DD */
  examDate?: string;
  /** YYYY-MM-DD */
  arrivalDate?: string;
  /** YYYY-MM-DD */
  workStartDate?: string;
  professionTrack?: string;
  specialization?: string;
  workContexts: string[];
  journeyStage: JourneyStage;
  dailyGoalMinutes: number;
  /** Eski profillerden otomatik türetildi; onboarding v2 kullanıcıya sormalı. */
  needsSetup?: boolean;
  createdAt: number;
  updatedAt: number;
}
