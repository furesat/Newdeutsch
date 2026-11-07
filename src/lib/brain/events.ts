// Tek beyin — yazma tarafı. Öğrenme kaydı yazan her yol (SRS kartı, akıllı pratik, Artikel-Trainer, Hata Defteri,
// öğrenme kanıtı = oyunlar + dersler + sınav provası, Sprechen denemesi/beceri modeli) kaydı yerinde güncelledikten
// sonra buradan tek bir "öğrenme oldu" olayı bildirir. Beyni dinleyenler (ana sayfa planı) yeniden kurar.
// Kayıtların biçimi değişmez; olay yalnız bellek içinde, cihazdan çıkmaz.
export type LearningSource = 'srs' | 'practice' | 'article' | 'mistake' | 'evidence' | 'lab';

export interface LearningEvent {
  source: LearningSource;
  profileId: string;
  at: number;
}

type Listener = (e: LearningEvent) => void;
const listeners = new Set<Listener>();

/** Tek giriş noktası: kayıt yazıldıktan sonra çağrılır. Dinleyici hatası yazanı asla bozmaz. */
export function reportLearning(source: LearningSource, profileId: string, at: number = Date.now()): void {
  const e: LearningEvent = { source, profileId, at };
  for (const fn of [...listeners]) {
    try {
      fn(e);
    } catch {
      /* dinleyici hatası öğrenme kaydını etkilemez */
    }
  }
}

export function onLearning(fn: Listener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
