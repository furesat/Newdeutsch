// Sprechtrainer içerik modeli (bkz. docs/SPEAKING_COACH_PLAN.md).
// Enum değerleri İngilizce kalır; kullanıcıya görünen etiketler Türkçe.

export type ChunkCategory =
  | 'checkin'
  | 'checkout'
  | 'phone'
  | 'info'
  | 'kids'
  | 'complaint'
  | 'decline'
  | 'payment'
  | 'repair'
  | 'explain'
  | 'colleague';

/**
 * Hitap: otelde misafire de "du"/"ihr" kullanılır (Sie yok).
 * singular = du (tek kişi), plural = ihr (aile/grup), neutral = hitap zamiri yok.
 */
export type ChunkRegister = 'singular' | 'plural' | 'neutral';

/** Sesli üretim için hazır kalıp (chunk). Elle yazılır ve gözden geçirilir. */
export interface SpeakingChunk {
  id: string; // "rc-checkin-01" — kalıcı, SRS kart id'si bundan türetilir
  category: ChunkCategory;
  register: ChunkRegister;
  /** Türkçe durum ipucu: öğrenci bunu görüp Almancayı sesli üretir. */
  situation: string;
  de: string;
  tr: string;
  en: string;
  /** Doğruluk tuzağı (TR): küçük ama göze batan hata noktası. */
  focus?: string;
}

export type DialectVariety = 'austrian' | 'bavarian-dialect';

/** Sadece anlama (receptive) için: misafir/meslektaştan duyulan Avusturya/Salzburg biçimleri. */
export interface DialectItem {
  id: string;
  heard: string;
  standard: string;
  tr: string;
  en: string;
  variety: DialectVariety;
}
