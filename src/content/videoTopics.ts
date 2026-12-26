// Zor konu videoları birden çok yerde işe yarar: aynı konuyu işleyen otel dersi genel kursun videosunu gösterir.
// Böylece her dilde konu başına tek video üretilir. Videonun kendisi src/content/videos.json içinde, dersinin adıyla durur.

/** Zor konu → o konuyu anlatan dersler (videonun sahibi olan ders). Personel dersleri: eder-mNN-lN. */
export const VIDEO_TOPICS: { topic: string; tr: string; en: string; staff: string; bank: string[] }[] = [
  { topic: 'der, die, das', tr: 'm03-l1', en: 'en-m00-l1', staff: 'eder-m00-l4', bank: ['3.5'] },
  { topic: 'Verb auf Platz 2', tr: 'm04-l3', en: 'en-m04-l3', staff: 'eder-m08-l3', bank: ['3.9'] },
  { topic: 'trennbare Verben', tr: 'm04-l2', en: 'en-m04-l2', staff: 'eder-m08-l1', bank: ['3.12'] },
  { topic: 'Akkusativ', tr: 'm05-l1', en: 'en-m05-l1', staff: 'eder-m07-l1', bank: ['3.7', '3.15'] },
  { topic: 'Modalverben', tr: 'm10-l1', en: 'en-m09-l3', staff: 'eder-m08-l2', bank: ['3.11'] },
  { topic: 'Perfekt', tr: 'm13-l2', en: 'en-m13-l2', staff: 'eder-m10-l2', bank: ['3.17'] },
  { topic: 'wo? wohin?', tr: 'a2-m03-l1', en: 'en-m07-l2', staff: 'eder-m03-l2', bank: ['wechselpraepositionen'] },
  { topic: 'weil, dass, wenn', tr: 'a2-m06-l1', en: 'en-m12-l3', staff: 'eder-m10-l1', bank: ['weil-dass-wenn'] },
];

/** Ders → aynı dilde aynı konuyu anlatan videonun dersi. es-/de- otel derslerinin kendi videosu var. */
export const VIDEO_OF: Record<string, string> = Object.fromEntries(
  VIDEO_TOPICS.flatMap(({ tr, en, staff }) => [[staff, tr], [`en-${staff}`, en]]),
);

/** Dil Bilgisi Bankası konusu → ders. */
export const TOPIC_VIDEO: Record<string, string> = Object.fromEntries(
  VIDEO_TOPICS.flatMap(({ tr, bank }) => bank.map((id) => [id, tr])),
);

/** Kendi videosu olan İspanyolca ve Almanca otel dersleri. Dersler kodla üretilir; Singra dersi adından bulsun diye adlar burada açık yazılır. */
export const STAFF_VIDEOS: { id: string }[] = [
  { id: 'es-eder-m00-l4' },
  { id: 'de-eder-m00-l4' },
  { id: 'es-eder-m08-l3' },
  { id: 'de-eder-m08-l3' },
  { id: 'es-eder-m08-l1' },
  { id: 'de-eder-m08-l1' },
  { id: 'es-eder-m07-l1' },
  { id: 'de-eder-m07-l1' },
  { id: 'es-eder-m08-l2' },
  { id: 'de-eder-m08-l2' },
  { id: 'es-eder-m10-l2' },
  { id: 'de-eder-m10-l2' },
  { id: 'es-eder-m03-l2' },
  { id: 'de-eder-m03-l2' },
  { id: 'es-eder-m10-l1' },
  { id: 'de-eder-m10-l1' },
];

/** Otel işini anlatan videolar (docs/hotel-videos): her dilin kendi videosu var, derse aittir, başka yerde paylaşılmaz. */
export const HOTEL_VIDEOS: { id: string }[] = [
  { id: 'eder-m05-l1' },
  { id: 'en-eder-m05-l1' },
  { id: 'es-eder-m05-l1' },
  { id: 'de-eder-m05-l1' },
  { id: 'eder-m05-l2' },
  { id: 'en-eder-m05-l2' },
  { id: 'es-eder-m05-l2' },
  { id: 'de-eder-m05-l2' },
  { id: 'eder-m06-l1' },
  { id: 'en-eder-m06-l1' },
  { id: 'es-eder-m06-l1' },
  { id: 'de-eder-m06-l1' },
];
