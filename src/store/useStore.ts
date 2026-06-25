import { create } from 'zustand';
import type { Progress, Settings } from '@/types/progress';
import { defaultProgress, defaultSettings } from '@/types/progress';
import {
  loadProgress,
  saveProgress,
  loadSettings,
  saveSettings,
  resetAll,
} from '@/lib/db';
import { newlyEarned } from '@/lib/gamification';
import { todayStr, daysBetween } from '@/lib/utils';
import { COURSE } from '@/content/course';

interface StoreState {
  progress: Progress;
  settings: Settings;
  hydrated: boolean;
  // transient celebration queue (achievement ids just earned)
  celebrations: string[];

  hydrate: () => Promise<void>;
  markActiveToday: () => void;
  addXp: (amount: number) => void;
  completeLesson: (lessonId: string, vocabCount: number) => void;
  recordExercise: (correct: boolean) => void;
  recordQuiz: (quizId: string, score: number) => void;
  unlockModule: (moduleId: string) => void;
  setSettings: (patch: Partial<Settings>) => void;
  toggleFavorite: (de: string) => void;
  toggleCanDo: (id: string, total: number) => void;
  finishOnboarding: (dailyGoalMinutes: number) => void;
  clearCelebrations: () => void;
  hardReset: () => Promise<void>;
  applyImported: (progress: Progress, settings: Settings) => void;
}

function persist(progress: Progress) {
  void saveProgress(progress);
}

export const useStore = create<StoreState>((set, get) => ({
  progress: defaultProgress,
  settings: defaultSettings,
  hydrated: false,
  celebrations: [],

  hydrate: async () => {
    const [progress, settings] = await Promise.all([loadProgress(), loadSettings()]);
    // Migration: ensure the always-available starter modules are unlocked even
    // for users whose saved progress predates m00 (Foundations) being added.
    const required = ['m00', 'm01'];
    const missing = required.filter((m) => !progress.unlockedModules.includes(m));
    if (missing.length) {
      progress.unlockedModules = [...missing, ...progress.unlockedModules];
      void saveProgress(progress);
    }
    set({ progress, settings, hydrated: true });
  },

  markActiveToday: () => {
    const { progress } = get();
    const today = todayStr();
    if (progress.lastActiveDate === today) return;
    let streak = progress.streakDays;
    if (progress.lastActiveDate) {
      const gap = daysBetween(progress.lastActiveDate, today);
      streak = gap === 1 ? streak + 1 : gap > 1 ? 1 : streak;
    } else {
      streak = 1;
    }
    const activeDates = progress.activeDates.includes(today)
      ? progress.activeDates
      : [...progress.activeDates, today].slice(-120);
    const next = { ...progress, streakDays: Math.max(1, streak), lastActiveDate: today, activeDates };
    set({ progress: next });
    persist(next);
    get().addXp(0); // trigger achievement check (streak)
  },

  addXp: (amount) => {
    const { progress } = get();
    const next = { ...progress, xp: progress.xp + Math.max(0, amount) };
    const earned = newlyEarned(next);
    next.achievements = [...next.achievements, ...earned];
    set((s) => ({ progress: next, celebrations: [...s.celebrations, ...earned] }));
    persist(next);
  },

  completeLesson: (lessonId, vocabCount) => {
    const { progress } = get();
    const already = progress.completedLessons[lessonId];
    const next: Progress = {
      ...progress,
      completedLessons: { ...progress.completedLessons, [lessonId]: true },
      wordsLearned: already ? progress.wordsLearned : progress.wordsLearned + vocabCount,
      xp: progress.xp + (already ? 5 : 20),
    };
    const earned = newlyEarned(next);
    next.achievements = [...next.achievements, ...earned];
    set((s) => ({ progress: next, celebrations: [...s.celebrations, ...earned] }));
    persist(next);
  },

  recordExercise: (correct) => {
    const { progress } = get();
    const next: Progress = {
      ...progress,
      exercisesAnswered: progress.exercisesAnswered + 1,
      exercisesCorrect: progress.exercisesCorrect + (correct ? 1 : 0),
      xp: progress.xp + (correct ? 2 : 0),
    };
    set({ progress: next });
    persist(next);
  },

  recordQuiz: (quizId, score) => {
    const { progress } = get();
    const best = Math.max(progress.quizScores[quizId] ?? 0, score);
    const next: Progress = {
      ...progress,
      quizScores: { ...progress.quizScores, [quizId]: best },
      xp: progress.xp + 30,
    };
    // Unlock next module if this is a passing module test
    const mod = COURSE.modules.find((m) => m.test.id === quizId);
    if (mod && score >= mod.test.passScore) {
      const idx = COURSE.modules.findIndex((m) => m.id === mod.id);
      const nextMod = COURSE.modules[idx + 1];
      if (nextMod && !next.unlockedModules.includes(nextMod.id)) {
        next.unlockedModules = [...next.unlockedModules, nextMod.id];
      }
    }
    const earned = newlyEarned(next);
    next.achievements = [...next.achievements, ...earned];
    set((s) => ({ progress: next, celebrations: [...s.celebrations, ...earned] }));
    persist(next);
  },

  unlockModule: (moduleId) => {
    const { progress } = get();
    if (progress.unlockedModules.includes(moduleId)) return;
    const next = { ...progress, unlockedModules: [...progress.unlockedModules, moduleId] };
    set({ progress: next });
    persist(next);
  },

  setSettings: (patch) => {
    const next = { ...get().settings, ...patch };
    set({ settings: next });
    void saveSettings(next);
  },

  toggleFavorite: (de) => {
    const { settings } = get();
    const has = settings.favorites.includes(de);
    const favorites = has ? settings.favorites.filter((f) => f !== de) : [...settings.favorites, de];
    const next = { ...settings, favorites };
    set({ settings: next });
    void saveSettings(next);
  },

  toggleCanDo: (id, total) => {
    const { progress } = get();
    const value = !progress.canDo[id];
    const canDo = { ...progress.canDo, [id]: value };
    const completedCount = Object.values(canDo).filter(Boolean).length;
    const wasComplete = Object.values(progress.canDo).filter(Boolean).length >= total;
    const next = { ...progress, canDo };
    // Hepsi işaretlenince A1 bitirme rozeti + kutlama
    if (completedCount >= total && !wasComplete && !next.achievements.includes('a1-complete')) {
      next.achievements = [...next.achievements, 'a1-complete'];
      set((s) => ({ progress: next, celebrations: [...s.celebrations, 'a1-complete'] }));
    } else {
      set({ progress: next });
    }
    persist(next);
  },

  finishOnboarding: (dailyGoalMinutes) => {
    const next = { ...get().settings, onboarded: true, dailyGoalMinutes };
    set({ settings: next });
    void saveSettings(next);
    get().markActiveToday();
  },

  // Remove only the first celebration so multiple earned badges show one by
  // one rather than being dropped together.
  clearCelebrations: () => set((s) => ({ celebrations: s.celebrations.slice(1) })),

  hardReset: async () => {
    await resetAll();
    set({ progress: { ...defaultProgress }, settings: { ...defaultSettings, onboarded: true } });
    await saveSettings({ ...defaultSettings, onboarded: true });
  },

  applyImported: (progress, settings) => {
    set({ progress, settings });
  },
}));
