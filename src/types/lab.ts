// Speaking Lab veri modeli (docs/SPEAKING_LAB_SPEC.md §9). Enum değerleri İngilizce.

export type LabExerciseType = 'reflex-situation' | 'reflex-function' | 'reflex-interrupt' | 'noise-sentence' | 'explain-repeat' | 'explain-calm' | 'shadow-rebuild' | 'speaker-ear';

export type LabMetricId =
  | 'latencyMs'
  | 'snrDb'
  | 'phonationRatio'
  | 'pausesPerMin'
  | 'meanRunMs'
  | 'longestPauseMs'
  | 'spanMs'
  | 'coverage';

/** Tek bir egzersiz denemesi — ham ölçüm; türetilmiş puanlar bundan hesaplanır. */
export interface LabAttempt {
  id: string;
  profileId: string;
  exerciseType: LabExerciseType;
  contentId: string;
  startedAt: number;
  durationMs: number;
  metrics: Partial<Record<LabMetricId, number>>;
  /** Tepki süresi nasıl ölçüldü: mikrofon (yerel VAD) ya da dokunma yedeği. */
  latencySource?: 'vad' | 'tap';
  /** Pencere içinde konuşma algılanmadı. */
  timedOut?: boolean;
  selfRating?: 'again' | 'hard' | 'good' | 'easy';
  /** Anlama görevlerinde ilk cevap doğru mu. */
  correct?: boolean;
  /** Konuşmacı kulağı: ilk dinlenen sesin aksanı ve görev türü (uyarlanan zorluk için). */
  accent?: 'de-AT' | 'de-DE' | 'de-CH';
  earTask?: 'meaning' | 'detail' | 'accent';
}

/** Cihazda saklanan konuşma kaydı (buluta/yedeğe gitmez; 30 gün / 200 MB sınırı). */
export interface LabRecording {
  id: string;
  profileId: string;
  createdAt: number;
  taskId: string;
  round: number;
  mimeType: string;
  durationMs: number;
  blob: Blob;
}
