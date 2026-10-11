// Landing'de kayan ifadeler ve der/die/das mini oyunu. Hepsi A1 içeriğinden bilinen, gözden geçirilmiş ifadeler;
// ürün Türkçe konuşanlar için olduğundan anlamlar Türkçe (oyunda EN arayüzde İngilizce).
export const LANDING_PHRASES: readonly { de: string; tr: string }[] = [
  { de: 'Grüß Gott!', tr: 'merhaba (Avusturya)' },
  { de: 'Servus!', tr: 'selam' },
  { de: 'Wie geht’s?', tr: 'nasılsın?' },
  { de: 'Ich hätte gern einen Kaffee.', tr: 'bir kahve rica ediyorum' },
  { de: 'Wo ist der Bahnhof?', tr: 'tren istasyonu nerede?' },
  { de: 'Danke schön!', tr: 'çok teşekkürler' },
  { de: 'Bis morgen!', tr: 'yarın görüşürüz' },
  { de: 'Kannst du das wiederholen?', tr: 'tekrarlar mısın?' },
  { de: 'Ich lerne Deutsch.', tr: 'Almanca öğreniyorum' },
  { de: 'Einen Moment, bitte.', tr: 'bir dakika lütfen' },
  { de: 'Gern geschehen.', tr: 'rica ederim' },
  { de: 'Schönen Tag noch!', tr: 'iyi günler' },
  { de: 'Wie spät ist es?', tr: 'saat kaç?' },
  { de: 'Ich verstehe das nicht.', tr: 'bunu anlamıyorum' },
];

export type Article = 'der' | 'die' | 'das';
export const ARTICLE_DEMO: readonly { noun: string; article: Article; tr: string; en: string }[] = [
  { noun: 'Brot', article: 'das', tr: 'ekmek', en: 'bread' },
  { noun: 'Bahnhof', article: 'der', tr: 'tren istasyonu', en: 'train station' },
  { noun: 'Wohnung', article: 'die', tr: 'daire, ev', en: 'flat' },
  { noun: 'Kaffee', article: 'der', tr: 'kahve', en: 'coffee' },
  { noun: 'Fenster', article: 'das', tr: 'pencere', en: 'window' },
  { noun: 'Tasche', article: 'die', tr: 'çanta', en: 'bag' },
];
