// Yerel akıcılık metrikleri (SPEAKING_LAB_SPEC §7): VAD çerçevelerinden (20 ms, dBFS)
// konuşma oranı, duraksama sıklığı ve akış uzunluğu. Transkript gerektirmez.
import { VAD_FRAME_MS } from './vad';

/** Sessiz duraksama sayılacak en kısa süre (literatürde yaygın eşik 250 ms). */
export const PAUSE_MIN_MS = 250;

export interface FluencyMetrics {
  /** İlk konuşma başlangıcından son konuşmaya kadar geçen süre. */
  spanMs: number;
  /** Sesli (eşik üstü) toplam süre. */
  speechMs: number;
  /** speechMs / spanMs (0–1). */
  phonationRatio: number;
  /** ≥250 ms sessiz duraksama sayısı. */
  pauses: number;
  pausesPerMin: number;
  /** İki duraksama arası ortalama kesintisiz konuşma süresi. */
  meanRunMs: number;
  longestPauseMs: number;
}

/**
 * Çerçeve dizisinden metrik: yalnızca ilk ve son sesli çerçeve arası değerlendirilir
 * (baştaki düşünme ve sondaki sessizlik akıcılık değil, tepki/bitiş sayılır).
 */
export function fluencyFromFrames(framesDb: number[], thresholdDb: number, frameMs = VAD_FRAME_MS): FluencyMetrics | null {
  const voiced = framesDb.map((d) => d >= thresholdDb);
  const first = voiced.indexOf(true);
  const last = voiced.lastIndexOf(true);
  if (first < 0) return null;
  const minPauseFrames = Math.ceil(PAUSE_MIN_MS / frameMs);
  let speechFrames = 0;
  let pauses = 0;
  let longestPause = 0;
  const runs: number[] = [];
  let run = 0;
  let gap = 0;
  for (let i = first; i <= last; i++) {
    if (voiced[i]) {
      if (gap >= minPauseFrames) {
        pauses += 1;
        longestPause = Math.max(longestPause, gap);
        runs.push(run);
        run = 0;
      } else {
        run += gap; // kısa boşluklar akışın parçası
      }
      gap = 0;
      run += 1;
      speechFrames += 1;
    } else {
      gap += 1;
    }
  }
  runs.push(run);
  const spanMs = (last - first + 1) * frameMs;
  const speechMs = speechFrames * frameMs;
  return {
    spanMs,
    speechMs,
    phonationRatio: spanMs ? speechMs / spanMs : 0,
    pauses,
    pausesPerMin: spanMs ? (pauses / spanMs) * 60_000 : 0,
    meanRunMs: (runs.reduce((a, b) => a + b, 0) / runs.length) * frameMs,
    longestPauseMs: longestPause * frameMs,
  };
}

/** Anlatım puanı (0–100): içerik kapsamı ile konuşma oranının ortalaması. */
export function explainScore(coverage: number, phonationRatio: number | null): number {
  const cov = Math.min(1, Math.max(0, coverage)) * 100;
  if (phonationRatio === null) return Math.round(cov);
  return Math.round(0.5 * cov + 0.5 * Math.min(1, Math.max(0, phonationRatio)) * 100);
}
