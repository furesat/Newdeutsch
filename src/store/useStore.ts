import { create } from 'zustand';
import type { Progress, Settings, Profile, SavedWord, ExerciseResumeState } from '@/types/progress';
import { defaultProgress, defaultSettings } from '@/types/progress';
import type { AccentKey } from '@/lib/theme';
import {
  loadProgress,
  saveProgress,
  loadSettings,
  saveSettings,
  loadProfileLearningSettings,
  saveProfileLearningSettings,
  pickProfileLearningSettings,
  resetAll,
  setActiveProfileId,
  deleteProfileData,
} from '@/lib/db';
import { reconcileOnStartup, triggerSync } from '@/lib/sync';
import { newlyEarned } from '@/lib/gamification';
import { todayStr, daysBetween } from '@/lib/utils';
import { courseOfModule, getDictionary, TYPED_COURSES } from '@/content/course';
import { fixSavedWordLevel, isValidSavedWord, safeVocabularyId } from '@/lib/vocabulary';
import { bumpToday } from '@/lib/dailyActivity';
import type { GoetheProgress } from '@/lib/goetheA1';
import type { GoetheB1Progress } from '@/lib/goetheB1';
import type { GoetheA2Progress } from '@/lib/goetheA2';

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
  setLessonStep: (lessonId: string, step: number) => void;
  setLessonExerciseResume: (lessonId: string, blockIndex: number, value: ExerciseResumeState) => void;
  clearLessonResume: (lessonId: string) => void;
  recordExercise: (correct: boolean) => void;
  /** SRS kartı puanlandı (bugünün tekrar sayacı). */
  recordReview: () => void;
  recordQuiz: (quizId: string, score: number) => void;
  recordPics: (key: string, score: number) => void;
  saveC1Activity: (profileId: string, id: string, value: import('@/content/c1activities').C1ActivityProgress) => void;
  saveGoethe: (profileId: string, value: GoetheProgress) => void;
  saveGoetheA2: (profileId: string, value: GoetheA2Progress) => void;
  saveGoetheB1: (profileId: string, value: GoetheB1Progress) => void;
  completeSong: (songId: string) => void;
  unlockModule: (moduleId: string) => void;
  setSettings: (patch: Partial<Settings>) => void;
  toggleFavorite: (de: string) => void;
  saveWord: (w: Omit<SavedWord, 'addedAt'> & { addedAt?: number }) => void;
  removeWord: (de: string) => void;
  setLessonNote: (lessonId: string, note: string) => void;
  toggleCanDo: (id: string, total: number) => void;
  finishOnboarding: (dailyGoalMinutes: number) => void;
  clearCelebrations: () => void;
  hardReset: () => Promise<void>;
  applyImported: (progress: Progress, settings: Settings) => void;
  // Çoklu profil
  switchProfile: (id: string) => Promise<void>;
  /** Buluttan yüklenen / hesaba bağlanan profilleri listeye ekler ya da günceller; activeId verilirse ona geçer (verileri Dexie'den okur). */
  adoptProfiles: (profiles: Profile[], activeId?: string) => Promise<void>;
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
  void saveProfileLearningSettings(pickProfileLearningSettings(settings), settings.activeProfileId);
  triggerSync();
}

// Always-available starter modules (m00 Foundations, m01) must stay unlocked.
function ensureStarterUnlocks(p: Progress): Progress {
  const required = ['m00', 'm01'];
  const missing = required.filter((m) => !p.unlockedModules.includes(m));
  return missing.length ? { ...p, unlockedModules: [...missing, ...p.unlockedModules] } : p;
}

const wordKey = (de: string) => de.trim().toLowerCase();

// Eski "favorites" (sadece de string) listesini zengin savedWords'e taşı.
function migrateVocab(settings: Settings): Settings {
  if (!settings) return settings;
  const valid = (settings.savedWords ?? []).filter(isValidSavedWord);
  const fixed = valid.map(fixSavedWordLevel);
  const savedWords = fixed.some((w, i) => w !== valid[i]) ? fixed : valid;
  const favorites = settings.favorites ?? [];
  if (savedWords.length || !favorites.length) {
    return savedWords === settings.savedWords ? settings : { ...settings, savedWords };
  }
  const dict = getDictionary();
  const migrated: SavedWord[] = favorites.map((de) => {
    const e = dict.find((d) => d.de === de || wordKey(d.de) === wordKey(de));
    const level = e?.level ?? 'A1';
    return { id: e?.id ?? safeVocabularyId(level, e?.moduleId ?? e?.moduleTitle, de), de: e?.de ?? de, tr: e?.tr, pron: e?.pron, article: e?.article, plural: e?.plural, source: e?.moduleTitle ?? 'Sözlük', level, example: e?.example, status: e?.tr ? 'complete' : 'incomplete', addedAt: 0 };
  });
  return { ...settings, savedWords: migrated.filter(isValidSavedWord), favorites };
}

export const useStore = create<StoreState>((set, get) => ({
  progress: defaultProgress,
  settings: defaultSettings,
  hydrated: false,
  celebrations: [],

  hydrate: async () => {
    const baseSettings = await loadSettings();
    setActiveProfileId(baseSettings.activeProfileId);
    const profileLearning = await loadProfileLearningSettings(baseSettings.activeProfileId);
    const settings = migrateVocab({ ...baseSettings, ...profileLearning });
    const progress = await loadProgress();
    const migrated = ensureStarterUnlocks(progress);
    if (migrated !== progress) void saveProgress(migrated);
    // Render immediately from local (offline-first), then reconcile with cloud.
    set({ progress: migrated, settings, hydrated: true });

    void reconcileOnStartup().then(async (remote) => {
      if (!remote) return; // local was newer (or no cloud) → nothing to adopt
      // The bundle was written to Dexie by reconcileOnStartup; re-read the
      // active profile's progress so the per-profile namespace is respected.
      const importedSettings = { ...defaultSettings, ...remote.settings };
      if (!importedSettings.profiles?.length) importedSettings.profiles = defaultSettings.profiles;
      if (!importedSettings.profiles.some((pr) => pr.id === importedSettings.activeProfileId)) importedSettings.activeProfileId = importedSettings.profiles[0].id;
      setActiveProfileId(importedSettings.activeProfileId);
      const profileLearning = await loadProfileLearningSettings(importedSettings.activeProfileId);
      const s = migrateVocab({ ...importedSettings, ...profileLearning });
      const p = ensureStarterUnlocks(await loadProgress());
      set({ progress: p, settings: s });
    });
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

  recordReview: () => {
    const { progress } = get();
    const next = { ...progress, today: bumpToday(progress.today, 'reviews') };
    set({ progress: next });
    persist(next);
  },

  completeLesson: (lessonId, vocabCount) => {
    const { progress } = get();
    const already = progress.completedLessons[lessonId];
    const lessonResume = { ...(progress.lessonResume ?? {}) };
    delete lessonResume[lessonId];
    const next: Progress = {
      ...progress,
      completedLessons: { ...progress.completedLessons, [lessonId]: true },
      lessonResume,
      today: already ? progress.today : bumpToday(progress.today, 'lessons'),
      wordsLearned: already ? progress.wordsLearned : progress.wordsLearned + vocabCount,
      xp: progress.xp + (already ? 5 : 20),
    };
    const earned = newlyEarned(next);
    next.achievements = [...next.achievements, ...earned];
    set((s) => ({ progress: next, celebrations: [...s.celebrations, ...earned] }));
    persist(next);
  },

  setLessonStep: (lessonId, step) => {
    const { progress } = get();
    const current = progress.lessonResume?.[lessonId];
    const next: Progress = {
      ...progress,
      lessonResume: {
        ...(progress.lessonResume ?? {}),
        [lessonId]: {
          step: Math.max(0, Math.floor(step)),
          exercises: current?.exercises ?? {},
        },
      },
    };
    set({ progress: next });
    persist(next);
  },

  setLessonExerciseResume: (lessonId, blockIndex, value) => {
    const { progress } = get();
    const current = progress.lessonResume?.[lessonId];
    const next: Progress = {
      ...progress,
      lessonResume: {
        ...(progress.lessonResume ?? {}),
        [lessonId]: {
          step: current?.step ?? blockIndex,
          exercises: {
            ...(current?.exercises ?? {}),
            [String(blockIndex)]: value,
          },
        },
      },
    };
    set({ progress: next });
    persist(next);
  },

  clearLessonResume: (lessonId) => {
    const { progress } = get();
    if (!progress.lessonResume?.[lessonId]) return;
    const lessonResume = { ...progress.lessonResume };
    delete lessonResume[lessonId];
    const next: Progress = { ...progress, lessonResume };
    set({ progress: next });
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

  saveC1Activity: (profileId, id, value) => {
    if (get().settings.activeProfileId !== profileId) return;
    const next = { ...get().progress, c1Activities: { ...get().progress.c1Activities, [id]: value } };
    set({ progress: next });
    persist(next);
  },

  saveGoethe: (profileId, value) => {
    // A delayed recording / unmount must never write into the next profile.
    if (get().settings.activeProfileId !== profileId) return;
    const next = { ...get().progress, goetheA1: value };
    set({ progress: next });
    persist(next);
  },

  saveGoetheA2: (profileId, value) => {
    if (get().settings.activeProfileId !== profileId) return;
    const next = { ...get().progress, goetheA2: value };
    set({ progress: next });
    persist(next);
  },

  saveGoetheB1: (profileId, value) => {
    if (get().settings.activeProfileId !== profileId) return;
    const next = { ...get().progress, goetheB1: value };
    set({ progress: next });
    persist(next);
  },

  recordQuiz: (quizId, score) => {
    const { progress } = get();
    const best = Math.max(progress.quizScores[quizId] ?? 0, score);
    const prevBest = progress.quizScores[quizId] ?? 0;
    const isPerfect = score === 100 && prevBest < 100; // count only first perfect
    const next: Progress = {
      ...progress,
      quizScores: { ...progress.quizScores, [quizId]: best },
      assessedQuizScores: { ...progress.assessedQuizScores, [quizId]: Math.max(progress.assessedQuizScores?.[quizId] ?? 0, score) },
      quizLog: { ...progress.quizLog, [quizId]: { s: score, n: (progress.quizLog?.[quizId]?.n ?? 0) + 1, at: todayStr() } },
      xp: progress.xp + 30,
      perfectQuizCount: (progress.perfectQuizCount ?? 0) + (isPerfect ? 1 : 0),
    };
    // Unlock next module if this is a passing module test
    const mod = TYPED_COURSES.flatMap((c) => c.modules).find((m) => m.test.id === quizId);
    if (mod && score >= mod.test.passScore) {
      const modules = courseOfModule(mod.id).modules;
      const nextMod = modules[modules.findIndex((m) => m.id === mod.id) + 1];
      if (nextMod && !next.unlockedModules.includes(nextMod.id)) {
        next.unlockedModules = [...next.unlockedModules, nextMod.id];
      }
    }
    const earned = newlyEarned(next);
    next.achievements = [...next.achievements, ...earned];
    set((s) => ({ progress: next, celebrations: [...s.celebrations, ...earned] }));
    persist(next);
  },

  recordPics: (key, score) => {
    const { progress } = get();
    const next: Progress = { ...progress, pics: { ...progress.pics, [key]: Math.max(progress.pics?.[key] ?? 0, score) } };
    set({ progress: next });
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
    set({ settings: next });
    persistSettings(next);
  },

  // Zengin kelime ekleme: yalnızca yapılandırılmış, Türkçe anlamı olan Almanca kelimeler kaydedilir.
  saveWord: (w) => {
    const normalized = {
      ...w,
      id: w.id || safeVocabularyId(w.level || 'A1', w.source, w.de),
      tr: w.tr?.trim(),
      de: w.de?.trim(),
      level: w.level || 'A1',
      status: 'complete' as const,
      addedAt: w.addedAt ?? Date.now(),
    };
    if (!isValidSavedWord(normalized)) return;
    const key = wordKey(normalized.de);
    const idKey = normalized.id;
    const { settings, progress } = get();
    const cleanExisting = (settings.savedWords ?? []).filter(isValidSavedWord);
    const exists = cleanExisting.some((s) => s.id === idKey || wordKey(s.de) === key);
    const savedWords = exists
      ? cleanExisting.map((s) =>
          s.id === idKey || wordKey(s.de) === key
            ? { ...s, ...normalized, addedAt: s.addedAt || normalized.addedAt }
            : s,
        )
      : [...cleanExisting, normalized];
    const favorites = settings.favorites.some((f) => wordKey(f) === key) ? settings.favorites : [...settings.favorites, normalized.de];
    const nextSettings = { ...settings, savedWords, favorites };
    set({ settings: nextSettings });
    persistSettings(nextSettings);
    // Track savedWordsCount in progress for badge checks.
    if (!exists) {
      const nextProgress: Progress = { ...progress, savedWordsCount: (progress.savedWordsCount ?? 0) + 1 };
      const earned = newlyEarned(nextProgress);
      nextProgress.achievements = [...nextProgress.achievements, ...earned];
      set((s) => ({ progress: nextProgress, celebrations: [...s.celebrations, ...earned] }));
      persist(nextProgress);
    }
  },

  removeWord: (de) => {
    const key = wordKey(de);
    const { settings } = get();
    const savedWords = settings.savedWords.filter((s) => wordKey(s.de) !== key && s.id !== de);
    const favorites = settings.favorites.filter((f) => wordKey(f) !== key);
    const next = { ...settings, savedWords, favorites };
    set({ settings: next });
    persistSettings(next);
  },

  // Geriye dönük: sözlük yıldızı vb. Kayıtlıysa çıkar, değilse sözlükten
  // zenginleştirip ekle.
  toggleFavorite: (de) => {
    const key = wordKey(de);
    const { settings } = get();
    const has = settings.savedWords.some((s) => wordKey(s.de) === key) || settings.favorites.some((f) => wordKey(f) === key);
    if (has) {
      get().removeWord(de);
      return;
    }
    const e = getDictionary().find((d) => d.de === de || wordKey(d.de) === key);
    if (!e?.tr) return;
    const level = e.level ?? 'A1';
    get().saveWord({ id: e.id ?? safeVocabularyId(level, e.moduleId ?? e.moduleTitle, e.de), de: e.de, tr: e.tr, pron: e.pron, article: e.article, plural: e.plural, source: e.moduleTitle ?? 'Sözlük', level, example: e.example });
  },

  setLessonNote: (lessonId, note) => {
    const { progress } = get();
    const lessonNotes = { ...(progress.lessonNotes ?? {}), [lessonId]: note };
    const next = { ...progress, lessonNotes };
    set({ progress: next });
    persist(next);
    // Check note-first badge
    const earned = newlyEarned(next).filter((id) => !progress.achievements.includes(id));
    if (earned.length) {
      next.achievements = [...next.achievements, ...earned];
      set((s) => ({ progress: next, celebrations: [...s.celebrations, ...earned] }));
      persist(next);
    }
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

  adoptProfiles: async (incoming, activeId) => {
    const { settings } = get();
    const byId = new Map(settings.profiles.map((p) => [p.id, p]));
    for (const p of incoming) byId.set(p.id, { ...byId.get(p.id), ...p });
    const profiles = [...byId.values()];
    const targetId = activeId && byId.has(activeId) ? activeId : settings.activeProfileId;
    const reloadActive = targetId !== settings.activeProfileId || incoming.some((p) => p.id === targetId);
    if (!reloadActive) {
      const next = { ...settings, profiles };
      set({ settings: next });
      void saveSettings(next);
      return;
    }
    if (targetId !== settings.activeProfileId) {
      // Keep the profile we are leaving as it is on disk.
      await saveProfileLearningSettings(pickProfileLearningSettings(settings), settings.activeProfileId);
    }
    setActiveProfileId(targetId);
    const [progress, profileLearning] = await Promise.all([loadProgress(targetId), loadProfileLearningSettings(targetId)]);
    const next = migrateVocab({ ...settings, profiles, activeProfileId: targetId, ...profileLearning });
    set({ settings: next, progress: ensureStarterUnlocks(progress) });
    await saveSettings(next);
  },

  switchProfile: async (id) => {
    const { settings } = get();
    if (!settings.profiles.some((p) => p.id === id) || settings.activeProfileId === id) return;
    await Promise.all([
      saveProfileLearningSettings(pickProfileLearningSettings(settings), settings.activeProfileId),
      saveSettings(settings),
    ]);
    setActiveProfileId(id);
    const [progress, profileLearning] = await Promise.all([
      loadProgress(id),
      loadProfileLearningSettings(id),
    ]);
    const nextSettings = migrateVocab({ ...settings, activeProfileId: id, ...profileLearning });
    set({ settings: nextSettings, progress: ensureStarterUnlocks(progress) });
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
      ownerId: partial.ownerId,
      createdAt: Date.now(),
    };
    const next = { ...get().settings, profiles: [...get().settings.profiles, profile] };
    set({ settings: next });
    void saveProfileLearningSettings(pickProfileLearningSettings({ ...next, favorites: [], savedWords: [], level: 'A1', team: undefined }), id);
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
