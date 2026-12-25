import type { ThemeMode, AccentKey } from '@/lib/theme';
import type { Article } from '@/types/content';
import type { DailyActivity } from '@/lib/dailyActivity';
import type { GoetheProgress } from '@/lib/goetheA1';
import type { GoetheB1Progress } from '@/lib/goetheB1';
import type { GoetheA2Progress } from '@/lib/goetheA2';

/** Kelime haznesine kaydedilen zengin kelime kaydı (her yerden eklenebilir). */
export interface SavedWord {
  id?: string; // stable structured vocabulary id; fallback is level + source/lesson + German
  de: string;
  tr?: string;
  pron?: string;
  article?: Article;
  plural?: string;
  source?: string; // nereden eklendi (ör. "C1 · Modül 1", "Şarkı: Wunder", "Sözlük")
  addedAt: number;
  level?: string; // A1 | A2 | B1 | B2 | C1
  wordType?: string; // isim | fiil | sıfat | zarf | bağlaç | …
  example?: { de: string; tr: string }; // örnek cümle
  status?: 'complete' | 'incomplete'; // invalid legacy entries are hidden from normal practice
  /** Anlamın dili (İngilizce, İspanyolca ya da Almanca anlatımlı kurstan kaydedildi); yoksa Türkçe. */
  meaningLang?: 'en' | 'es' | 'de';
}

export interface SrsCard {
  id: string; // unique (profileId + de string based)
  front: string; // Türkçe / soru
  back: string; // Almanca / cevap
  pron?: string;
  moduleId: string;
  profileId?: string; // hangi profile ait (çoklu profil desteği)
  ease: number; // SM-2 easiness factor
  intervalDays: number;
  dueAt: number; // epoch ms
  reps: number;
  lapses: number;
  createdAt: number;
}

export interface ExerciseResumeState {
  pos: number;
  correctFirstTry: number[];
  answeredFirst: number[];
  retryOrigIndexes: number[];
  /** MC seçenek sırası tohumu (yenilemede aynı sıra). Eski kayıtlarda yok. */
  seed?: number;
}

export interface LessonResumeState {
  step: number;
  exercises: Record<string, ExerciseResumeState>;
}

export interface Progress {
  c1Activities?: Record<string, import('@/content/c1activities').C1ActivityProgress>;
  completedLessons: Record<string, boolean>;
  lessonResume: Record<string, LessonResumeState>;
  quizScores: Record<string, number>; // best score per quiz id (0-100)
  /** Best score since MC options are shuffled (2026-10-20). quizScores keeps older history,
   *  which may come from unshuffled MC (answer mostly first) — not mastery evidence. */
  assessedQuizScores?: Record<string, number>;
  /** Last attempt per quiz: s = score, n = number of attempts, at = day. Kept since the teacher panel (2026-12-23). */
  quizLog?: Record<string, { s: number; n: number; at: string }>;
  /** Picture rounds of the staff area: "topic-stage" → best score in percent. */
  pics?: Record<string, number>;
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
  songsCompleted: string[]; // 🎵 tamamlanan şarkı id'leri (müzik ile öğrenme)
  perfectQuizCount: number; // 💯 100/100 quiz sayısı
  savedWordsCount: number; // 📚 hazneyekelime ekleme sayacı (settings.savedWords.length ile senkron)
  lessonNotes: Record<string, string>; // 📝 ders id'sine göre kişisel notlar
  /** Bugünün sayaçları (halkalar); eski kayıtlarda yok. */
  today?: DailyActivity;
  /** Original Goethe A1 simulation: profile-scoped draft and self-assessed history. */
  goetheA1?: GoetheProgress;
  /** Original Goethe A2 practice exam: draft + last ten self-assessed results. */
  goetheA2?: GoetheA2Progress;
  /** Original modular B1 practice: profile draft and module results. */
  goetheB1?: GoetheB1Progress;
}

/** Bir kullanıcı kimliği: ad, e-posta, avatar ve kişisel renk teması. */
export interface Profile {
  id: string;
  name: string;
  email: string;
  avatarDataUrl?: string; // base64 data URL (yüklenen profil resmi)
  accent: AccentKey; // kişisel vurgu rengi
  bio?: string;
  romantic?: boolean; // 💕 bu profil aktifken küçük romantik dokunuşlar göster
  createdAt: number;
  /** Bağlı hesap (Supabase Auth kullanıcı kimliği). Yalnızca bu hesapla girince açılır. */
  ownerId?: string;
}

/** Kurs seviyesi: A1 (sıfırdan) veya doğrudan C1 (ileri). */
export type CourseLevel = 'A1' | 'A2' | 'B1' | 'C1';
/** Derslerin anlatım dili (profil başına). Yoksa 'tr'. */
export type CourseLang = 'tr' | 'en' | 'es' | 'de';

/** Personel bölümü üyeliği: hesapla birlikte taşınır (yeni telefonda bağlantı yeniden gerekmez). */
export interface TeamMembership {
  /** Bağlantı anahtarının etiketi; anahtar değişince geçersiz olur (src/lib/teamAccess.ts). */
  tag: string;
  dept: 'reception' | 'housekeeping' | 'service' | 'kitchen' | 'family' | 'tech';
  /** true: sıfırdan başlıyor, yol temel modülle açılır. */
  basics: boolean;
  /** Kişi "öğretmenin ilerlemeni görür" bilgisini gördü; yoksa öğretmen paneli onu listelemez. */
  share?: boolean;
  /** Çalıştığı otel: öğretmen yalnız kendi otelindekileri görür (yoksa yalnız Eder Collection'ın tamamını gören). */
  hotel?: 'eder' | 'frida' | 'sepp';
}

export interface ProfileLearningSettings {
  favorites: string[];
  savedWords: SavedWord[];
  level: CourseLevel;
  courseLang?: CourseLang;
  team?: TeamMembership;
}

export interface Settings {
  showTranslation: boolean;
  theme: ThemeMode; // light | dark | system
  fontScale: number; // 0.9 - 1.3
  ttsRate: number; // 0.6 - 1.2
  ttsAccent: 'de-AT' | 'de-DE';
  useAzureVoice: boolean; // 🔊 doğal Azure sesi (kapalıysa Web Speech)
  ttsVariety?: boolean; // farklı konuşmacı sesleri (yoksa açık)
  moduleLock?: boolean; // true: modüller sırayla (test geçince) açılır; yoksa hepsi açık
  dailyGoalMinutes: number;
  onboarded: boolean;
  favorites: string[]; // vocab "de" strings (geriye dönük; sözlük yıldızı)
  savedWords: SavedWord[]; // 📚 zengin kelime haznesi (her yerden eklenen kelimeler)
  reduceMotion: boolean;
  level: CourseLevel; // aktif kurs seviyesi (A1 | A2 | C1) — uygulama buna göre açılır
  courseLang?: CourseLang; // derslerin anlatım dili (profil başına; yoksa tr)
  team?: TeamMembership; // personel bölümü (profil başına)
  profiles: Profile[];
  activeProfileId: string;
}

export const defaultProgress: Progress = {
  completedLessons: {},
  lessonResume: {},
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
  songsCompleted: [],
  perfectQuizCount: 0,
  savedWordsCount: 0,
  lessonNotes: {},
};

export const DEFAULT_PROFILE_ID = 'p_default';

/** Yeni cihaz tek, adsız bir profille başlar. Buraya gerçek kişi adı ya da e-posta yazma: her kullanıcıya gider. */
export const defaultProfiles: Profile[] = [{ id: DEFAULT_PROFILE_ID, name: 'Profil', email: '', accent: 'rose', createdAt: 0 }];

/** Hazır gelen profil kimlikleri (p_furkan: 2026-12-25 öncesi kurulumlar). Her cihazda aynıdır, hesaba kendi kimliğiyle bağlanmaz. */
export const SEED_PROFILE_IDS: readonly string[] = [DEFAULT_PROFILE_ID, 'p_furkan'];

export const defaultProfileLearningSettings: ProfileLearningSettings = {
  favorites: [],
  savedWords: [],
  level: 'A1',
  courseLang: 'tr',
  team: undefined, // profil değişince öncekinin üyeliği taşınmasın
};

export const defaultSettings: Settings = {
  showTranslation: true,
  theme: 'dark',
  fontScale: 1,
  ttsRate: 0.9,
  ttsAccent: 'de-AT',
  useAzureVoice: true,
  dailyGoalMinutes: 20,
  onboarded: false,
  favorites: [],
  savedWords: [],
  reduceMotion: false,
  level: 'A1',
  profiles: defaultProfiles,
  activeProfileId: DEFAULT_PROFILE_ID,
};
