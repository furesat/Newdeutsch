// Landing "rakamlarla" şeridi: alt sınırlar (gösterim "140+" gibi). src/test/landing.test.tsx gerçek içerikle
// karşılaştırır — içerik bu sayıların altına düşerse test kırılır. Abartma yok; yalnızca sayılabilir içerik.
export const LANDING_STATS = {
  /** A1 + A2 + B1 + C1 dersleri (C1: public/c1/modules.md "Lektion" başlıkları). */
  lessons: 140,
  /** Sözlükteki yapılandırılmış kelime ve kalıplar (getDictionary). */
  words: 2000,
  /** Goethe A1 + A2 + B1 biçimindeki özgün deneme sınavları (tam sayı). */
  exams: 49,
  levels: 4,
} as const;

/** Uygulama ekran görüntüleri (scripts/landing-screens.mjs ile üretilir). */
export const LANDING_SCREENS = ['home', 'lesson', 'speak', 'exam'] as const;
export const screenSrc = (name: (typeof LANDING_SCREENS)[number], lang: string) => `/images/landing/screens/${name}-${lang}.webp`;

