import videos from '@/content/videos.json';
import { HOTEL_VIDEOS, TOPIC_VIDEO, VIDEO_OF, VIDEO_TOPICS } from '@/content/videoTopics';
import type { CourseLang } from '@/types/progress';

// Çizgi anlatımlı ders videoları. Singra üretir ve buraya koyar (docs/LESSON_VIDEOS.md):
// public/videos/lessons/<dersId>.mp4 + .vtt (altyazı) + .webp (kapak), kaydı src/content/videos.json içinde.
export type Chapter = { at: number; title: string };

export type VideoLang = 'tr' | 'en' | 'es' | 'de';

export interface LessonVideoInfo {
  title: string;
  seconds: number;
  /** Anlatımın dili (altyazı da bu dildedir). */
  lang: VideoLang;
  /** Videonun bölümleri: başladığı saniye ve adı. */
  chapters: Chapter[];
  src: string;
  captions: string;
  poster: string;
}

type Entry = { title: string; seconds: number; version: string; chapters?: Chapter[] };

/** en-…, es-… ve de-… dersleri kendi dilinde, geri kalan hepsi Türkçe anlatılır. */
export function videoLang(lessonId: string): VideoLang {
  const lang = /^(en|es|de)-/.exec(lessonId)?.[1];
  return (lang as VideoLang | undefined) ?? 'tr';
}

/** Dersin videosu, kendi yoksa aynı konuyu anlatan başka dersinki; o da yoksa undefined. `v` değişince yenilenen video eski önbellekten gelmez. */
export function lessonVideo(lessonId: string, list: Record<string, Entry> = videos.lessons): LessonVideoInfo | undefined {
  const has = (id: string) => Object.prototype.hasOwnProperty.call(list, id);
  const shared = Object.prototype.hasOwnProperty.call(VIDEO_OF, lessonId) ? VIDEO_OF[lessonId] : undefined;
  const id = has(lessonId) ? lessonId : shared;
  if (!id || !has(id)) return undefined;
  const { title, seconds, version, chapters = [] } = list[id];
  const file = (end: string) => `/videos/lessons/${id}.${end}?v=${encodeURIComponent(version)}`;
  return { title, seconds, lang: videoLang(id), chapters, src: file('mp4'), captions: file('vtt'), poster: file('webp') };
}

/** Dil Bilgisi Bankası konusunun videosu (banka Türkçe anlatır). */
export function topicVideo(topicId: string, list: Record<string, Entry> = videos.lessons): LessonVideoInfo | undefined {
  return Object.prototype.hasOwnProperty.call(TOPIC_VIDEO, topicId) ? lessonVideo(TOPIC_VIDEO[topicId], list) : undefined;
}

/** Genel kursun İspanyolca/Almanca anlatımı yok, İngilizce dersler açılır; konunun seçilen dilde videosu varsa o gösterilir. */
export function videoInLang(lessonId: string, lang: CourseLang = 'tr', list: Record<string, Entry> = videos.lessons): LessonVideoInfo | undefined {
  const topic = lang === 'es' || lang === 'de' ? VIDEO_TOPICS.find((x) => x.en === lessonId) : undefined;
  return (topic && lessonVideo(`${lang}-${topic.staff}`, list)) ?? lessonVideo(lessonId, list);
}

/** Seçilen kurs dilinde videosu olan dersler, kurs sırasıyla. team: otel dersleri, yoksa genel kurs. */
export function videoLessons(lang: CourseLang = 'tr', team = false, list: Record<string, Entry> = videos.lessons): { lessonId: string; video: LessonVideoInfo }[] {
  const ids = team
    ? [...HOTEL_VIDEOS.map((x) => x.id).filter((id) => videoLang(id) === lang), ...VIDEO_TOPICS.map((x) => (lang === 'tr' ? x.staff : `${lang}-${x.staff}`))]
    : lang === 'tr'
      ? ['m01-l1', ...VIDEO_TOPICS.map((x) => x.tr)]
      : VIDEO_TOPICS.map((x) => x.en);
  return ids
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
    // A2 dersleri A1'den sonra gelir.
    .sort((a, b) => Number(a.startsWith('a2-')) - Number(b.startsWith('a2-')))
    .flatMap((lessonId) => {
      const video = videoInLang(lessonId, lang, list);
      return video ? [{ lessonId, video }] : [];
    });
}

export function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(Math.round(seconds) % 60).padStart(2, '0')}`;
}
