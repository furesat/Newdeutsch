import type { Progress } from '@/types/progress';

export interface Achievement {
  id: string;
  title: string;
  desc: string;
  icon: string; // lucide
  check: (p: Progress) => boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-lesson',
    title: 'İlk Adım',
    desc: 'İlk dersini tamamladın.',
    icon: 'Footprints',
    check: (p) => Object.values(p.completedLessons).filter(Boolean).length >= 1,
  },
  {
    id: 'streak-7',
    title: 'Haftalık Ateş',
    desc: '7 gün üst üste çalıştın.',
    icon: 'Flame',
    check: (p) => p.streakDays >= 7,
  },
  {
    id: 'first-module',
    title: 'Modül Ustası',
    desc: 'İlk modülünü bitirdin.',
    icon: 'Trophy',
    check: (p) => Object.keys(p.quizScores).length >= 1,
  },
  {
    id: 'first-exam',
    title: 'Sınav Provası',
    desc: 'İlk sınav provanı tamamladın.',
    icon: 'GraduationCap',
    check: (p) => p.quizScores['exam-a1'] !== undefined,
  },
  {
    id: 'words-100',
    title: '100 Kelime',
    desc: '100 kelime öğrendin.',
    icon: 'BookMarked',
    check: (p) => p.wordsLearned >= 100,
  },
  {
    id: 'xp-500',
    title: 'Yükseliş',
    desc: '500 XP topladın.',
    icon: 'Sparkles',
    check: (p) => p.xp >= 500,
  },
  {
    id: 'song-first',
    title: 'İlk Şarkı 🎵',
    desc: 'Müzik ile ilk şarkını tamamladın.',
    icon: 'Music',
    check: (p) => p.songsCompleted.length >= 1,
  },
  {
    id: 'song-master',
    title: 'Müzik Kurdu',
    desc: '3 şarkıyı sözleriyle çalıştın.',
    icon: 'Headphones',
    check: (p) => p.songsCompleted.length >= 3,
  },
  {
    id: 'a1-complete',
    title: 'A1 Tamamlandı! 🇦🇹',
    desc: 'Tüm Can-Do hedeflerini işaretledin.',
    icon: 'Award',
    // Manuel verilir (Can-Do listesi tamamlanınca); otomatik kontrol etmez.
    check: () => false,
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
