import videos from '@/content/videos.json';

// Çizgi anlatımlı ders videoları. Singra üretir ve buraya koyar (docs/LESSON_VIDEOS.md):
// public/videos/lessons/<dersId>.mp4 + .vtt (altyazı) + .webp (kapak), kaydı src/content/videos.json içinde.
export type Chapter = { at: number; title: string };

export interface LessonVideoInfo {
  title: string;
  seconds: number;
  /** Anlatımın dili (altyazı da bu dildedir). */
  lang: 'tr' | 'en';
  /** Videonun bölümleri: başladığı saniye ve adı. */
  chapters: Chapter[];
  src: string;
  captions: string;
  poster: string;
}

type Entry = { title: string; seconds: number; version: string; chapters?: Chapter[] };

/** Dersin videosu; yoksa undefined. `v` değişince yenilenen video eski önbellekten gelmez. */
export function lessonVideo(lessonId: string, list: Record<string, Entry> = videos.lessons): LessonVideoInfo | undefined {
  if (!Object.prototype.hasOwnProperty.call(list, lessonId)) return undefined;
  const { title, seconds, version, chapters = [] } = list[lessonId];
  const file = (end: string) => `/videos/lessons/${lessonId}.${end}?v=${encodeURIComponent(version)}`;
  return { title, seconds, lang: lessonId.startsWith('en-') ? 'en' : 'tr', chapters, src: file('mp4'), captions: file('vtt'), poster: file('webp') };
}

export function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(Math.round(seconds) % 60).padStart(2, '0')}`;
}
