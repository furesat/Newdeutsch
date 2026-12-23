import type { Progress } from '@/types/progress';

export interface Achievement {
  id: string;
  title: string;
  desc: string;
  icon: string; // lucide icon name
  check: (p: Progress) => boolean;
}

const lessonCount = (p: Progress) => Object.values(p.completedLessons).filter(Boolean).length;
const c1LessonCount = (p: Progress) => Object.keys(p.completedLessons).filter((id) => id.startsWith('c1-') && p.completedLessons[id]).length;
const accuracy = (p: Progress) => p.exercisesAnswered >= 20 ? p.exercisesCorrect / p.exercisesAnswered : 0;

export const ACHIEVEMENTS: Achievement[] = [
  // ── Ders milestones ────────────────────────────────────────────────────
  {
    id: 'first-lesson',
    title: 'İlk Adım',
    desc: 'İlk dersini tamamladın.',
    icon: 'Footprints',
    check: (p) => lessonCount(p) >= 1,
  },
  {
    id: 'lesson-5',
    title: 'Başlangıç',
    desc: '5 ders tamamladın.',
    icon: 'BookOpen',
    check: (p) => lessonCount(p) >= 5,
  },
  {
    id: 'lesson-10',
    title: 'Kararlı Öğrenci',
    desc: '10 ders tamamladın.',
    icon: 'BookMarked',
    check: (p) => lessonCount(p) >= 10,
  },
  {
    id: 'lesson-25',
    title: 'Ders Aşığı',
    desc: '25 ders tamamladın.',
    icon: 'Library',
    check: (p) => lessonCount(p) >= 25,
  },
  {
    id: 'c1-first',
    title: 'C1 Yolcusu',
    desc: 'İlk C1 dersini tamamladın.',
    icon: 'GraduationCap',
    check: (p) => c1LessonCount(p) >= 1,
  },
  {
    id: 'c1-lesson-10',
    title: 'C1 Ustası',
    desc: '10 C1 dersi tamamladın.',
    icon: 'Award',
    check: (p) => c1LessonCount(p) >= 10,
  },

  // ── Quiz / egzersiz ────────────────────────────────────────────────────
  {
    id: 'first-module',
    title: 'Modül Ustası',
    desc: 'İlk modül testini geçtin.',
    icon: 'Trophy',
    // Personel testleri %70, genel kursun testleri %60 ile geçilir; deneme sınavının kendi rozeti var.
    check: (p) => Object.entries(p.quizScores).some(([id, s]) => id !== 'exam-a1' && s >= (id.includes('eder-') ? 70 : 60)),
  },
  {
    id: 'first-exam',
    title: 'Sınav Provası',
    desc: 'İlk sınav provanı tamamladın.',
    icon: 'GraduationCap',
    check: (p) => p.quizScores['exam-a1'] !== undefined,
  },
  {
    id: 'perfect-quiz',
    title: 'Hatasız! 💯',
    desc: 'Bir sınavdan tam puan aldın.',
    icon: 'Star',
    check: (p) => (p.perfectQuizCount ?? 0) >= 1,
  },
  {
    id: 'perfect-quiz-5',
    title: 'Mükemmeliyetçi',
    desc: '5 sınavdan tam puan aldın.',
    icon: 'Sparkles',
    check: (p) => (p.perfectQuizCount ?? 0) >= 5,
  },
  {
    id: 'exercises-50',
    title: 'Pratik Sever',
    desc: '50 alıştırma yaptın.',
    icon: 'Dumbbell',
    check: (p) => p.exercisesAnswered >= 50,
  },
  {
    id: 'exercises-200',
    title: 'Tekrar Ustası',
    desc: '200 alıştırma yaptın.',
    icon: 'RefreshCw',
    check: (p) => p.exercisesAnswered >= 200,
  },
  {
    id: 'accuracy-90',
    title: 'Keskin Zeka',
    desc: '%90 üzeri doğruluk oranı.',
    icon: 'Target',
    check: (p) => accuracy(p) >= 0.90,
  },
  {
    id: 'accuracy-95',
    title: 'Alman Zekası',
    desc: '%95 üzeri doğruluk oranı (20+ alıştırma).',
    icon: 'Brain',
    check: (p) => accuracy(p) >= 0.95,
  },

  // ── Kelime milestone ───────────────────────────────────────────────────
  {
    id: 'word-first',
    title: 'İlk Kelime',
    desc: 'İlk kelimeni hazneye ekledin.',
    icon: 'Plus',
    check: (p) => (p.savedWordsCount ?? 0) >= 1,
  },
  {
    id: 'word-10',
    title: 'Kelime Toplayıcı',
    desc: '10 kelime hazneye ekledin.',
    icon: 'BookOpenCheck',
    check: (p) => (p.savedWordsCount ?? 0) >= 10,
  },
  {
    id: 'word-50',
    title: 'Kelime Avcısı',
    desc: '50 kelime hazneye ekledin.',
    icon: 'Search',
    check: (p) => (p.savedWordsCount ?? 0) >= 50,
  },
  {
    id: 'word-100',
    title: '100 Kelime',
    desc: '100 kelime öğrendin.',
    icon: 'BookMarked',
    check: (p) => p.wordsLearned >= 100,
  },
  {
    id: 'word-250',
    title: 'Geniş Kelime Hazinesi',
    desc: '250 kelime öğrendin.',
    icon: 'Library',
    check: (p) => p.wordsLearned >= 250,
  },
  {
    id: 'word-500',
    title: 'Kelime Şampiyonu',
    desc: '500 kelime öğrendin.',
    icon: 'Crown',
    check: (p) => p.wordsLearned >= 500,
  },

  // ── Seri ──────────────────────────────────────────────────────────────
  {
    id: 'streak-3',
    title: '3 Günlük Ateş',
    desc: '3 gün üst üste çalıştın.',
    icon: 'Flame',
    check: (p) => p.streakDays >= 3,
  },
  {
    id: 'streak-7',
    title: 'Haftalık Ateş',
    desc: '7 gün üst üste çalıştın.',
    icon: 'Flame',
    check: (p) => p.streakDays >= 7,
  },
  {
    id: 'streak-14',
    title: '2 Haftalık Dedikasyon',
    desc: '14 gün üst üste çalıştın.',
    icon: 'Zap',
    check: (p) => p.streakDays >= 14,
  },
  {
    id: 'streak-30',
    title: 'Aylık Maratoner',
    desc: '30 gün üst üste çalıştın.',
    icon: 'Medal',
    check: (p) => p.streakDays >= 30,
  },
  {
    id: 'active-7',
    title: 'Düzenli Öğrenci',
    desc: '7 farklı günde çalıştın.',
    icon: 'Calendar',
    check: (p) => (p.activeDates?.length ?? 0) >= 7,
  },
  {
    id: 'active-30',
    title: 'Aylık Öğrenci',
    desc: '30 farklı günde çalıştın.',
    icon: 'CalendarCheck',
    check: (p) => (p.activeDates?.length ?? 0) >= 30,
  },

  // ── XP milestone ──────────────────────────────────────────────────────
  {
    id: 'xp-500',
    title: 'Yükseliş',
    desc: '500 XP topladın.',
    icon: 'Sparkles',
    check: (p) => p.xp >= 500,
  },
  {
    id: 'xp-1000',
    title: 'Bin XP Kulübü',
    desc: '1000 XP topladın.',
    icon: 'Zap',
    check: (p) => p.xp >= 1000,
  },
  {
    id: 'xp-2000',
    title: 'XP Avcısı',
    desc: '2000 XP topladın.',
    icon: 'TrendingUp',
    check: (p) => p.xp >= 2000,
  },
  {
    id: 'xp-5000',
    title: 'XP Efsanesi',
    desc: '5000 XP topladın.',
    icon: 'Trophy',
    check: (p) => p.xp >= 5000,
  },
  {
    id: 'xp-10000',
    title: 'Almanca Yolcusu',
    desc: '10.000 XP — gerçek bir usta!',
    icon: 'Crown',
    check: (p) => p.xp >= 10000,
  },

  // ── Şarkı ─────────────────────────────────────────────────────────────
  {
    id: 'song-first',
    title: 'İlk Şarkı 🎵',
    desc: 'Müzik ile ilk şarkını tamamladın.',
    icon: 'Music',
    check: (p) => p.songsCompleted.length >= 1,
  },
  {
    id: 'song-master',
    title: 'Şarkı Uzmanı',
    desc: '3 şarkıyı sözleriyle çalıştın.',
    icon: 'Headphones',
    check: (p) => p.songsCompleted.length >= 3,
  },
  {
    id: 'song-5',
    title: 'Müzik Kurdu',
    desc: '5 şarkı tamamladın.',
    icon: 'Radio',
    check: (p) => p.songsCompleted.length >= 5,
  },
  {
    id: 'song-all',
    title: 'Playlist Tamamlandı',
    desc: '8 şarkının tamamını çalıştın.',
    icon: 'ListMusic',
    check: (p) => p.songsCompleted.length >= 8,
  },

  // ── Özel ──────────────────────────────────────────────────────────────
  {
    id: 'note-first',
    title: 'Not Defteri',
    desc: 'Bir derse ilk notunu yazdın.',
    icon: 'NotebookPen',
    check: (p) => Object.keys(p.lessonNotes ?? {}).some((k) => (p.lessonNotes[k] ?? '').trim().length > 0),
  },
  {
    id: 'a1-complete',
    title: 'A1 Tamamlandı! 🇦🇹',
    desc: 'Tüm Can-Do hedeflerini işaretledin.',
    icon: 'Award',
    // Manuel verilir (Can-Do listesi tamamlanınca).
    check: () => false,
  },
  {
    id: 'gramer-ustasi',
    title: 'Gramer Ustası',
    desc: 'Dil Bilgisi sayfasını ziyaret ettin (10+ ders tamamla).',
    icon: 'BookType',
    check: (p) => lessonCount(p) >= 10,
  },
  {
    id: 'dinleme-kahramani',
    title: 'Dinleme Kahramanı',
    desc: 'Bir şarkıyı bitirdin ve 10 alıştırma yaptın.',
    icon: 'Ear',
    check: (p) => p.songsCompleted.length >= 1 && p.exercisesAnswered >= 10,
  },
  {
    id: 'cumle-sampiyonu',
    title: 'Cümle Kurma Şampiyonu',
    desc: '100 alıştırma yaptın.',
    icon: 'MessageSquare',
    check: (p) => p.exercisesAnswered >= 100,
  },
  {
    id: 'sabah-calisan',
    title: 'Sabah Çalışanı',
    desc: '30 günlük çalışma takvimi doldur (30 aktif gün).',
    icon: 'Sun',
    check: (p) => (p.activeDates?.length ?? 0) >= 30,
  },
];

export function newlyEarned(p: Progress): string[] {
  return ACHIEVEMENTS.filter((a) => a.check(p) && !p.achievements.includes(a.id)).map((a) => a.id);
}

// XP -> level mapping (Avusturya yolculuğu hissi)
export function levelInfo(xp: number): { level: number; intoLevel: number; needed: number; pct: number } {
  const per = 200;
  const level = Math.floor(xp / per) + 1;
  const intoLevel = xp % per;
  return { level, intoLevel, needed: per, pct: Math.round((intoLevel / per) * 100) };
}
