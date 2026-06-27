import { create } from 'zustand';
import type { Progress, Settings, Profile } from '@/types/progress';
import { defaultProgress, defaultSettings } from '@/types/progress';
import type { AccentKey } from '@/lib/theme';
import {
  loadProgress,
  saveProgress,
  loadSettings,
  saveSettings,
  resetAll,
  setActiveProfileId,
  deleteProfileData,
} from '@/lib/db';
import { reconcileOnStartup, triggerSync } from '@/lib/sync';
import { newlyEarned } from '@/lib/gamification';
import { todayStr, daysBetween } from '@/lib/utils';
import { getActiveCourse, setActiveLevel, firstModuleId, LEVELS } from '@/content/course';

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
  completeSong: (songId: string) => void;
  unlockModule: (moduleId: string) => void;
  setSettings: (patch: Partial<Settings>) => void;
  toggleFavorite: (de: string) => void;
  toggleCanDo: (id: string, total: number) => void;
  finishOnboarding: (dailyGoalMinutes: number) => void;
  clearCelebrations: () => void;
  hardReset: () => Promise<void>;
  applyImported: (progress: Progress, settings: Settings) => void;
  // Çoklu profil
  switchProfile: (id: string) => Promise<void>;
  addProfile: (partial: Partial<Profile>) => string;
  updateProfile: (id: string, patch: Partial<Profile>) => void;
  deleteProfile: (id: string) => Promise<void>;
  setAccent: (accent: AccentKey) => void;
  activeProfile: () => Profile;
}

function findActive(settings: Settings): Profile {
  return settings.profiles.find((p) => p.id === settings.activeProfileId) ?? settings.profiles[0];
}

function persist(progress: Progress) {
  void saveProgress(progress);
  triggerSync(); // bump local timestamp + debounced cloud backup
}

function persistSettings(settings: Settings) {
  void saveSettings(settings);
  triggerSync();
}

// Always-available starter modules must stay unlocked: A1 Foundations + first
// real module, plus the first module of every other level (e.g. C1) so the
// learner can enter any level from the start.
function ensureStarterUnlocks(p: Progress): Progress {
  const required = ['m00', 'm01', ...LEVELS.map((l) => firstModuleId(l))];
  const missing = required.filter((m) => m && !p.unlockedModules.includes(m));
  return missing.length ? { ...p, unlockedModules: [...missing, ...p.unlockedModules] } : p;
}

export const useStore = create<StoreState>((set, get) => ({
  progress: defaultProgress,
  settings: defaultSettings,
  hydrated: false,
  celebrations: [],

  hydrate: async () => {
    // Cloud-first: önce buluttan en güncel veriyi almayı dene; yerel veri
    // çevrimdışı önbellek olarak kullanılır. reconcileOnStartup bulutu
    // otoriter kabul eder ve yereli buna göre günceller. Yavaş ağda arayüzü
    // bloklamamak için kısa bir zaman aşımıyla yarıştırılır (sonra arka planda
    // senkron devam eder).
    const reconcile = reconcileOnStartup();
    let timedOut = false;
    const timeout = new Promise<null>((resolve) =>
      setTimeout(() => {
        timedOut = true;
        resolve(null);
      }, 6000),
    );
    await Promise.race([reconcile, timeout]);

    const applyLocal = async () => {
      const settings = await loadSettings();
      setActiveProfileId(settings.activeProfileId);
      setActiveLevel(settings.level);
      const progress = ensureStarterUnlocks(await loadProgress());
      set({ progress, settings, hydrated: true });
      return progress;
    };
    const migrated = await applyLocal();
    void saveProgress(migrated);

    // If the cloud copy lost the race but arrives later, re-apply once it lands.
    if (timedOut) void reconcile.then((remote) => remote && applyLocal());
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
    const modules = getActiveCourse().modules;
    const mod = modules.find((m) => m.test.id === quizId);
    if (mod && score >= mod.test.passScore) {
      const idx = modules.findIndex((m) => m.id === mod.id);
      const nextMod = modules[idx + 1];
      if (nextMod && !next.unlockedModules.includes(nextMod.id)) {
        next.unlockedModules = [...next.unlockedModules, nextMod.id];
      }
    }
    const earned = newlyEarned(next);
    next.achievements = [...next.achievements, ...earned];
    set((s) => ({ progress: next, celebrations: [...s.celebrations, ...earned] }));
    persist(next);
  },

  completeSong: (songId) => {
    const { progress } = get();
    if (progress.songsCompleted.includes(songId)) return;
    const next: Progress = {
      ...progress,
      songsCompleted: [...progress.songsCompleted, songId],
      xp: progress.xp + 25,
    };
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
    // Seviye değişince aktif kursu güncelle ve ilk modülün açık olduğundan
    // emin ol (yeni seviyeye giriş yapılabilsin).
    if (patch.level && patch.level !== get().settings.level) {
      setActiveLevel(patch.level);
      const p = ensureStarterUnlocks(get().progress);
      if (p !== get().progress) {
        set({ progress: p });
        persist(p);
      }
    }
    set({ settings: next });
    persistSettings(next);
  },

  toggleFavorite: (de) => {
    const { settings } = get();
    const has = settings.favorites.includes(de);
    const favorites = has ? settings.favorites.filter((f) => f !== de) : [...settings.favorites, de];
    const next = { ...settings, favorites };
    set({ settings: next });
    persistSettings(next);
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
    persistSettings(next);
    get().markActiveToday();
  },

  // Remove only the first celebration so multiple earned badges show one by
  // one rather than being dropped together.
  clearCelebrations: () => set((s) => ({ celebrations: s.celebrations.slice(1) })),

  hardReset: async () => {
    await resetAll();
    const settings = { ...defaultSettings, onboarded: true };
    setActiveProfileId(settings.activeProfileId);
    const progress = { ...defaultProgress };
    set({ progress, settings });
    await Promise.all([saveSettings(settings), saveProgress(progress)]);
    triggerSync(); // back up the reset state to the cloud too
  },

  applyImported: (progress, settings) => {
    set({ progress, settings });
    triggerSync();
  },

  // ── Çoklu profil ───────────────────────────────────────────────────
  activeProfile: () => findActive(get().settings),

  switchProfile: async (id) => {
    const { settings } = get();
    if (!settings.profiles.some((p) => p.id === id) || settings.activeProfileId === id) return;
    const nextSettings = { ...settings, activeProfileId: id };
    setActiveProfileId(id);
    const progress = ensureStarterUnlocks(await loadProgress(id));
    set({ settings: nextSettings, progress });
    persistSettings(nextSettings);
  },

  addProfile: (partial) => {
    const id = partial.id ?? `p_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    const profile: Profile = {
      id,
      name: partial.name?.trim() || 'Yeni Profil',
      email: partial.email ?? '',
      avatarDataUrl: partial.avatarDataUrl,
      accent: partial.accent ?? 'teal',
      bio: partial.bio,
      createdAt: Date.now(),
    };
    const next = { ...get().settings, profiles: [...get().settings.profiles, profile] };
    set({ settings: next });
    persistSettings(next);
    return id;
  },

  updateProfile: (id, patch) => {
    const next = {
      ...get().settings,
      profiles: get().settings.profiles.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    };
    set({ settings: next });
    persistSettings(next);
  },

  deleteProfile: async (id) => {
    const { settings } = get();
    if (settings.profiles.length <= 1) return; // en az bir profil kalmalı
    const profiles = settings.profiles.filter((p) => p.id !== id);
    let activeProfileId = settings.activeProfileId;
    let progress = get().progress;
    if (activeProfileId === id) {
      activeProfileId = profiles[0].id;
      setActiveProfileId(activeProfileId);
      progress = ensureStarterUnlocks(await loadProgress(activeProfileId));
    }
    const next = { ...settings, profiles, activeProfileId };
    set({ settings: next, progress });
    // Önce DB'yi temizle, ardından persist et — sıra önemli: sync çalışmadan
    // önce silinen verinin DB'de kalmadığından emin ol.
    await deleteProfileData(id);
    persistSettings(next);
  },

  setAccent: (accent) => {
    const { settings } = get();
    const next = {
      ...settings,
      profiles: settings.profiles.map((p) => (p.id === settings.activeProfileId ? { ...p, accent } : p)),
    };
    set({ settings: next });
    persistSettings(next);
  },
}));
