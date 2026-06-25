export interface SrsCard {
  id: string; // unique (de string based)
  front: string; // Türkçe / soru
  back: string; // Almanca / cevap
  pron?: string;
  moduleId: string;
  ease: number; // SM-2 easiness factor
  intervalDays: number;
  dueAt: number; // epoch ms
  reps: number;
  lapses: number;
  createdAt: number;
}

export interface Progress {
  completedLessons: Record<string, boolean>;
  quizScores: Record<string, number>; // best score per quiz id (0-100)
  xp: number;
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  activeDates: string[]; // streak takvimi için
  unlockedModules: string[];
  achievements: string[];
  wordsLearned: number;
  exercisesAnswered: number;
  exercisesCorrect: number;
  canDo: Record<string, boolean>; // ⭐ A1 bitirme öz-değerlendirmesi
}

export interface Settings {
  showTranslation: boolean;
  theme: 'light' | 'dark';
  fontScale: number; // 0.9 - 1.3
  ttsRate: number; // 0.6 - 1.2
  ttsAccent: 'de-AT' | 'de-DE';
  dailyGoalMinutes: number;
  onboarded: boolean;
  favorites: string[]; // vocab "de" strings
  reduceMotion: boolean;
}

export const defaultProgress: Progress = {
  completedLessons: {},
  quizScores: {},
  xp: 0,
  streakDays: 0,
  lastActiveDate: '',
  activeDates: [],
  unlockedModules: ['m00', 'm01'],
  achievements: [],
  wordsLearned: 0,
  exercisesAnswered: 0,
  exercisesCorrect: 0,
  canDo: {},
};

export const defaultSettings: Settings = {
  showTranslation: true,
  theme: 'dark',
  fontScale: 1,
  ttsRate: 0.9,
  ttsAccent: 'de-AT',
  dailyGoalMinutes: 20,
  onboarded: false,
  favorites: [],
  reduceMotion: false,
};
