// "Wort im Bild": soyut kelimeler + kullanıcının hazırladığı akşam şehir görselleri (public/images/words/).
// Günün kelime görseli kartında gösterilir; Türkçe anlamlar elle gözden geçirildi.
import type { Article } from '@/types/content';

export interface WordImage {
  id: string;
  de: string; // artikelli
  article: Article;
  tr: string;
  example: { de: string; tr: string };
  img: string;
}

const base = '/images/words/';

export const WORD_IMAGES: WordImage[] = [
  { id: 'geduld', de: 'die Geduld', article: 'die', tr: 'sabır', example: { de: 'Hab Geduld, die Straßenbahn kommt gleich.', tr: 'Sabırlı ol, tramvay birazdan geliyor.' }, img: `${base}geduld.webp` },
  { id: 'gerechtigkeit', de: 'die Gerechtigkeit', article: 'die', tr: 'adalet', example: { de: 'Gerechtigkeit ist wichtig für alle.', tr: 'Adalet herkes için önemlidir.' }, img: `${base}gerechtigkeit.webp` },
  { id: 'freundschaft', de: 'die Freundschaft', article: 'die', tr: 'dostluk, arkadaşlık', example: { de: 'Auf unsere Freundschaft!', tr: 'Dostluğumuza!' }, img: `${base}freundschaft.webp` },
  { id: 'sehnsucht', de: 'die Sehnsucht', article: 'die', tr: 'özlem', example: { de: 'Ich habe Sehnsucht nach meiner Familie.', tr: 'Ailemi özlüyorum.' }, img: `${base}sehnsucht.webp` },
  { id: 'entscheidung', de: 'die Entscheidung', article: 'die', tr: 'karar', example: { de: 'Das ist eine schwere Entscheidung.', tr: 'Bu zor bir karar.' }, img: `${base}entscheidung.webp` },
  { id: 'fantasie', de: 'die Fantasie', article: 'die', tr: 'hayal gücü', example: { de: 'Kinder haben viel Fantasie.', tr: 'Çocukların hayal gücü çok geniştir.' }, img: `${base}fantasie.webp` },
  { id: 'wahrheit', de: 'die Wahrheit', article: 'die', tr: 'gerçek, doğruluk', example: { de: 'Sag mir bitte die Wahrheit.', tr: 'Lütfen bana gerçeği söyle.' }, img: `${base}wahrheit.webp` },
  { id: 'gemeinschaft', de: 'die Gemeinschaft', article: 'die', tr: 'topluluk, birliktelik', example: { de: 'Wir feiern als Gemeinschaft.', tr: 'Topluluk olarak kutluyoruz.' }, img: `${base}gemeinschaft.webp` },
  { id: 'klarheit', de: 'die Klarheit', article: 'die', tr: 'netlik, açıklık', example: { de: 'Ich brauche Klarheit.', tr: 'Netliğe ihtiyacım var.' }, img: `${base}klarheit.webp` },
];

/** Güne göre sabit kelime görseli. */
export function wordImageOfDay(now: Date = new Date()): WordImage {
  const day = Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 86_400_000);
  return WORD_IMAGES[((day % WORD_IMAGES.length) + WORD_IMAGES.length) % WORD_IMAGES.length];
}
