import type { Progress } from '@/types/progress';

export interface Achievement {
  id: string;
  title: string;
  desc: string;
  icon: string;
  check: (p: Progress) => boolean;
}

const completedLessonCount = (p: Progress) => Object.values(p.completedLessons).filter(Boolean).length;
const quizCount = (p: Progress) => Object.keys(p.quizScores).length;
const perfectQuizCount = (p: Progress) => Object.values(p.quizScores).filter((score) => score >= 100).length;
const completedLevelLesson = (p: Progress, level: string) => Object.keys(p.completedLessons).some((id) => id.toLowerCase().includes(level.toLowerCase()));

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-lesson', title: 'İlk Ders Tamamlandı', desc: 'İlk dersini başarıyla tamamladın.', icon: 'Footprints', check: (p) => completedLessonCount(p) >= 1 },
  { id: 'first-quiz', title: 'İlk Quiz Tamamlandı', desc: 'İlk kısa kontrolünü veya modül testini bitirdin.', icon: 'CheckCircle2', check: (p) => quizCount(p) >= 1 },
  { id: 'first-word', title: 'İlk Kelime Eklendi', desc: 'Kelime haznene ilk kelimeyi ekledin.', icon: 'BookMarked', check: (p) => p.wordsLearned >= 1 },
  { id: 'words-10', title: '10 Kelime Öğrendin', desc: '10 kelime eşiğini geçtin.', icon: 'BookMarked', check: (p) => p.wordsLearned >= 10 },
  { id: 'words-25', title: '25 Kelime Öğrendin', desc: 'Kelime haznen büyüyor.', icon: 'BookMarked', check: (p) => p.wordsLearned >= 25 },
  { id: 'words-50', title: '50 Kelime Öğrendin', desc: '50 kelimeyle güçlü bir temel kurdun.', icon: 'BookMarked', check: (p) => p.wordsLearned >= 50 },
  { id: 'words-100', title: '100 Kelime Öğrendin', desc: '100 kelime öğrendin.', icon: 'BookMarked', check: (p) => p.wordsLearned >= 100 },
  { id: 'words-250', title: '250 Kelime Öğrendin', desc: 'Artık büyük bir kelime bankan var.', icon: 'BookMarked', check: (p) => p.wordsLearned >= 250 },
  { id: 'words-500', title: '500 Kelime Öğrendin', desc: '500 kelimeyle ileri seviye birikim oluşturdun.', icon: 'BookMarked', check: (p) => p.wordsLearned >= 500 },
  { id: 'streak-3', title: '3 Gün Üst Üste Çalıştın', desc: 'Alışkanlık oluşmaya başladı.', icon: 'Flame', check: (p) => p.streakDays >= 3 },
  { id: 'streak-7', title: '7 Günlük Seri', desc: '7 gün üst üste çalıştın.', icon: 'Flame', check: (p) => p.streakDays >= 7 },
  { id: 'streak-10', title: '10 Gün Üst Üste Çalıştın', desc: 'Disiplinin fark yaratıyor.', icon: 'Flame', check: (p) => p.streakDays >= 10 },
  { id: 'streak-14', title: '14 Günlük Seri', desc: 'İki haftalık güçlü seri.', icon: 'Flame', check: (p) => p.streakDays >= 14 },
  { id: 'streak-30', title: '30 Günlük Seri', desc: 'Bir ay boyunca Almanca yolculuğunu sürdürdün.', icon: 'Flame', check: (p) => p.streakDays >= 30 },
  { id: 'song-first', title: 'İlk Şarkı Tamamlandı', desc: 'Müzikle ilk öğrenme dersini bitirdin.', icon: 'Music', check: (p) => p.songsCompleted.length >= 1 },
  { id: 'song-5', title: '5 Şarkı Tamamlandı', desc: '5 şarkıyı sözleriyle çalıştın.', icon: 'Headphones', check: (p) => p.songsCompleted.length >= 5 },
  { id: 'song-10', title: '10 Şarkı Tamamlandı', desc: 'Şarkılarla öğrenmede çok ilerledin.', icon: 'Headphones', check: (p) => p.songsCompleted.length >= 10 },
  { id: 'first-a1-lesson', title: 'İlk A1 Dersi Tamamlandı', desc: 'A1 seviyesinde ilk ders bitti.', icon: 'GraduationCap', check: (p) => completedLessonCount(p) >= 1 },
  { id: 'first-a2-lesson', title: 'İlk A2 Dersi Tamamlandı', desc: 'A2 yolculuğuna başladın.', icon: 'GraduationCap', check: (p) => completedLevelLesson(p, 'a2') },
  { id: 'first-b1-lesson', title: 'İlk B1 Dersi Tamamlandı', desc: 'Orta seviyeye adım attın.', icon: 'GraduationCap', check: (p) => completedLevelLesson(p, 'b1') },
  { id: 'first-b2-lesson', title: 'İlk B2 Dersi Tamamlandı', desc: 'B2 becerilerini çalışmaya başladın.', icon: 'GraduationCap', check: (p) => completedLevelLesson(p, 'b2') },
  { id: 'first-c1-lesson', title: 'İlk C1 Dersi Tamamlandı', desc: 'C1 seviyesinde ilk ders bitti.', icon: 'GraduationCap', check: (p) => completedLevelLesson(p, 'c1') },
  { id: 'a1-complete', title: 'A1 Seviyesi Tamamlandı', desc: 'Tüm Can-Do hedeflerini işaretledin.', icon: 'Award', check: () => false },
  { id: 'a2-complete', title: 'A2 Seviyesi Tamamlandı', desc: 'A2 hedeflerini tamamladın.', icon: 'Award', check: (p) => p.achievements.includes('a2-complete') },
  { id: 'b1-complete', title: 'B1 Seviyesi Tamamlandı', desc: 'B1 hedeflerini tamamladın.', icon: 'Award', check: (p) => p.achievements.includes('b1-complete') },
  { id: 'b2-complete', title: 'B2 Seviyesi Tamamlandı', desc: 'B2 hedeflerini tamamladın.', icon: 'Award', check: (p) => p.achievements.includes('b2-complete') },
  { id: 'c1-complete', title: 'C1 Seviyesi Tamamlandı', desc: 'C1 hedeflerini tamamladın.', icon: 'Award', check: (p) => p.achievements.includes('c1-complete') },
  { id: 'perfect-quiz', title: 'Hatasız Quiz', desc: 'Bir quizde tüm soruları doğru yaptın.', icon: 'Trophy', check: (p) => perfectQuizCount(p) >= 1 },
  { id: 'perfect-quiz-5', title: '5 Hatasız Quiz', desc: '5 quizde kusursuz sonuç aldın.', icon: 'Trophy', check: (p) => perfectQuizCount(p) >= 5 },
  { id: 'grammar-master', title: 'Gramer Ustası', desc: 'Gramer yolunda istikrarlı ilerliyorsun.', icon: 'PenLine', check: (p) => p.exercisesCorrect >= 30 },
  { id: 'word-hunter', title: 'Kelime Avcısı', desc: 'Kelime hazneni aktif kullanıyorsun.', icon: 'BookOpen', check: (p) => p.wordsLearned >= 30 },
  { id: 'listening-hero', title: 'Dinleme Kahramanı', desc: 'Şarkı ve dinleme çalışmalarında ilerledin.', icon: 'Headphones', check: (p) => p.songsCompleted.length >= 3 },
  { id: 'writing-master', title: 'Yazma Ustası', desc: 'Yazma alıştırmalarında düzenli ilerleme.', icon: 'PenLine', check: (p) => p.exercisesAnswered >= 50 },
  { id: 'song-expert', title: 'Şarkı Uzmanı', desc: 'Şarkılarla öğrenmeyi alışkanlık yaptın.', icon: 'Music', check: (p) => p.songsCompleted.length >= 7 },
  { id: 'sentence-champion', title: 'Cümle Kurma Şampiyonu', desc: 'Cümle alıştırmalarında yüksek performans.', icon: 'Trophy', check: (p) => p.exercisesCorrect >= 75 },
  { id: 'hard-word-won', title: 'Zor Kelimeyi Yendin', desc: 'Zor kelimelerle mücadele ediyorsun.', icon: 'Sparkles', check: (p) => p.wordsLearned >= 75 },
  { id: 'night-learner', title: 'Gece Çalışanı', desc: 'Gece çalışmasıyla ekstra motivasyon kazandın.', icon: 'Moon', check: (p) => p.achievements.includes('night-learner') },
  { id: 'morning-learner', title: 'Sabah Çalışanı', desc: 'Güne Almanca ile başladın.', icon: 'Sunrise', check: (p) => p.achievements.includes('morning-learner') },
  { id: 'review-master', title: 'Tekrar Ustası', desc: 'Tekrar sistemiyle bilgini güçlendirdin.', icon: 'RotateCcw', check: (p) => p.exercisesAnswered >= 100 },
  { id: 'german-traveler', title: 'Almanca Yolcusu', desc: 'DeutschWeg yolculuğunda güçlü bir başlangıç yaptın.', icon: 'Compass', check: (p) => p.xp >= 100 },
  { id: 'xp-500', title: 'Yükseliş', desc: '500 XP topladın.', icon: 'Sparkles', check: (p) => p.xp >= 500 },
];

export function newlyEarned(p: Progress): string[] {
  return ACHIEVEMENTS.filter((a) => a.check(p) && !p.achievements.includes(a.id)).map((a) => a.id);
}

export function levelInfo(xp: number): { level: number; intoLevel: number; needed: number; pct: number } {
  const per = 200;
  const level = Math.floor(xp / per) + 1;
  const intoLevel = xp % per;
  return { level, intoLevel, needed: per, pct: Math.round((intoLevel / per) * 100) };
}
