// Landing görselleri tek yerde (docs/LANDING_IMAGES.md). Orijinal PNG'ler docs/image-originals/landing/ içinde;
// burada yalnızca küçültülmüş WebP'ler. Paylaşım görseli /images/landing/og.jpg (index.html og:image).
export const LANDING_IMAGES = {
  hero: '/images/landing/hero.webp',
  path: '/images/landing/how.webp',
  journey: '/images/landing/cta.webp',
} as const;

/** Özellik kartlarının üst görselleri (index = copy.features sırası: 1 konuşma, 2 sınav, 3 şarkılar). Dekoratif. */
export const LANDING_FEATURE_IMAGES: Partial<Record<number, string>> = {
  1: '/images/landing/feature-speak.webp',
  2: '/images/landing/feature-exam.webp',
  3: '/images/landing/feature-music.webp',
};
