import { useEffect, useRef, useState } from 'react';
import { Mic } from 'lucide-react';
import { listenOnce, recognitionSupported } from '@/lib/tts';
import { scorePronunciation, type PronResult } from '@/lib/pronunciation';
import {
  assessAzurePronunciation,
  azurePronunciationSupported,
  startPronunciationRecording,
  type AzurePronunciationResult,
  type PronunciationRecording,
} from '@/lib/azurePronunciation';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { formatPct, getLang, translate, type MessageKey } from '@/i18n';

const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

export interface PronunciationPracticeState {
  supported: boolean;
  listening: boolean;
  analyzing: boolean;
  result: PronResult | null;
  azureResult: AzurePronunciationResult | null;
  azureError: boolean;
  score: number | null;
  practice: () => Promise<void>;
}

export function cleanPronunciationTarget(text: string): string {
  return text.replace(/\[[^\]]*\]/g, '').replace(/\s+/g, ' ').trim();
}

export function usePronunciationPractice(text: string): PronunciationPracticeState {
  const target = cleanPronunciationTarget(text);
  const accent = useStore((s) => s.settings.ttsAccent);
  const [listening, setListening] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<PronResult | null>(null);
  const [azureResult, setAzureResult] = useState<AzurePronunciationResult | null>(null);
  const [azureError, setAzureError] = useState(false);
  const stopRecRef = useRef<(() => void) | null>(null);
  const azureRecRef = useRef<PronunciationRecording | null>(null);
  const azureTimerRef = useRef<number | null>(null);

  const supported = Boolean(target) && (recognitionSupported() || azurePronunciationSupported());

  function clearAzureTimer() {
    if (azureTimerRef.current !== null) window.clearTimeout(azureTimerRef.current);
    azureTimerRef.current = null;
  }

  async function finishAzureRecording() {
    const active = azureRecRef.current;
    if (!active) return;
    azureRecRef.current = null;
    clearAzureTimer();
    setListening(false);
    setAnalyzing(true);
    try {
      const blob = await active.stop();
      if (blob.size < 1000) throw new Error('empty audio');
      const assessed = await assessAzurePronunciation(target, blob);
      setAzureResult(assessed);
      setAzureError(false);
    } catch {
      setAzureError(true);
    } finally {
      setAnalyzing(false);
    }
  }

  useEffect(() => {
    setResult(null);
    setAzureResult(null);
    setAzureError(false);
    setListening(false);
    setAnalyzing(false);

    return () => {
      stopRecRef.current?.();
      stopRecRef.current = null;
      clearAzureTimer();
      const active = azureRecRef.current;
      azureRecRef.current = null;
      if (active) void active.stop().catch(() => {});
    };
  }, [target]);

  async function practice() {
    if (!target || analyzing) return;

    if (azureRecRef.current) {
      await finishAzureRecording();
      return;
    }

    setResult(null);
    setAzureResult(null);
    setAzureError(false);

    if (azurePronunciationSupported()) {
      try {
        const recording = await startPronunciationRecording();
        azureRecRef.current = recording;
        setListening(true);
        azureTimerRef.current = window.setTimeout(() => void finishAzureRecording(), 7000);
        return;
      } catch {
        setAzureError(true);
      }
    }

    if (!recognitionSupported()) return;
    stopRecRef.current?.();
    setListening(true);
    stopRecRef.current = listenOnce(
      (said) => {
        setResult(scorePronunciation(said, target));
        setListening(false);
        stopRecRef.current = null;
      },
      () => {
        setListening(false);
        stopRecRef.current = null;
      },
      accent,
    );
  }

  return {
    supported,
    listening,
    analyzing,
    result,
    azureResult,
    azureError,
    score: azureResult?.pronunciationScore ?? result?.score ?? null,
    practice,
  };
}

function ScoreRing({ value }: { value: number }) {
  const r = 8;
  const c = 2 * Math.PI * r;
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(value));
    return () => cancelAnimationFrame(id);
  }, [value]);
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden className="-rotate-90">
      <circle cx="10" cy="10" r={r} fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
      <circle
        cx="10"
        cy="10"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - shown / 100)}
        style={{ transition: 'stroke-dashoffset 900ms cubic-bezier(.25,.1,.25,1)' }}
      />
    </svg>
  );
}

export function PronunciationMicButton({
  state,
  className,
  size = 20,
}: {
  state: PronunciationPracticeState;
  className?: string;
  size?: number;
}) {
  if (!state.supported) return null;
  const label = state.analyzing
    ? tt('blk.micAnalyzing')
    : state.listening
      ? tt('pron.stop')
      : tt('pron.try');

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={state.analyzing}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        void state.practice();
      }}
      className={cn(
        'grid h-10 w-10 shrink-0 place-items-center rounded-full border shadow-sm transition-all',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/50',
        state.listening
          ? 'animate-pulse border-danger/50 bg-danger/15 text-danger'
          : state.analyzing
            ? 'border-info/50 bg-info/15 text-info'
            : 'border-teal/45 bg-teal/12 text-teal hover:scale-105 hover:bg-teal/20',
        className,
      )}
    >
      <Mic size={size} strokeWidth={2.2} />
    </button>
  );
}

export function PronunciationFeedback({
  state,
  className,
}: {
  state: PronunciationPracticeState;
  className?: string;
}) {
  const { score, result, azureResult, listening, analyzing, azureError } = state;
  if (score === null && !listening && !analyzing && !azureError) return null;

  return (
    <div className={cn('space-y-1.5', className)}>
      {listening && (
        <div className="rounded-lg border border-teal/25 bg-teal/10 px-3 py-2 text-xs leading-relaxed text-text">
          <span className="font-semibold text-teal">{tt('blk.micListeningTitle')}</span>
          <span className="ml-1">{tt('blk.micListeningHint')}</span>
        </div>
      )}
      {analyzing && <p className="text-xs text-muted">{tt('blk.micAnalyzing')}</p>}

      {score !== null && (
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full py-0.5 pl-0.5 pr-2.5 text-xs font-bold',
            score >= 80 ? 'bg-success/15 text-success' : score >= 60 ? 'bg-warn/15 text-warn' : 'bg-danger/15 text-danger',
          )}
        >
          <ScoreRing value={score} />
          {tt('song.pron', { p: formatPct(score, getLang()) })} · {score >= 80 ? tt('blk.great') : score >= 60 ? tt('blk.good') : tt('blk.again')}
        </span>
      )}

      {azureResult && (
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted">
          {azureResult.accuracyScore !== null && <span>{tt('pron.accuracy')} {Math.round(azureResult.accuracyScore)}%</span>}
          {azureResult.fluencyScore !== null && <span>{tt('pron.fluency')} {Math.round(azureResult.fluencyScore)}%</span>}
          {azureResult.completenessScore !== null && <span>{tt('pron.completeness')} {Math.round(azureResult.completenessScore)}%</span>}
          <span className="font-medium text-teal">{tt('pron.phoneme')}</span>
        </div>
      )}

      {azureResult?.words.some((w) => (w.accuracyScore ?? 100) < 70 || w.errorType === 'Mispronunciation') && (
        <div className="space-y-1">
          <p className="text-xs text-muted">{tt('pron.weak')}</p>
          {azureResult.words
            .filter((w) => (w.accuracyScore ?? 100) < 70 || w.errorType === 'Mispronunciation')
            .map((w, wi) => (
              <div key={`${w.word}-weak-${wi}`} className="rounded-lg bg-surface-2 px-2.5 py-2 text-[11px]">
                <span className="font-semibold">{w.word}</span>
                {w.accuracyScore !== null && <span className="ml-1 text-muted">{Math.round(w.accuracyScore)}%</span>}
                {w.phonemes.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {w.phonemes.map((p, pi) => (
                      <span
                        key={`${p.phoneme}-${pi}`}
                        className={cn(
                          'rounded px-1.5 py-0.5 font-mono',
                          (p.accuracyScore ?? 100) < 70 ? 'bg-danger/10 text-danger' : 'bg-success/10 text-success',
                        )}
                      >
                        {p.phoneme}{p.accuracyScore !== null ? ` ${Math.round(p.accuracyScore)}` : ''}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
        </div>
      )}

      {!azureResult && score !== null && result && score < 100 && result.words.some((w) => !w.matched) && (
        <p className="text-xs text-muted">{tt('blk.redWords')}</p>
      )}

      {azureError && !azureResult && (
        <p className="text-[11px] text-muted">{tt('pron.error')}</p>
      )}
    </div>
  );
}

export function PronunciationPractice({
  text,
  className,
  buttonClassName,
  feedbackClassName,
  size = 20,
}: {
  text: string;
  className?: string;
  buttonClassName?: string;
  feedbackClassName?: string;
  size?: number;
}) {
  const state = usePronunciationPractice(text);
  if (!state.supported) return null;

  return (
    <div className={cn('space-y-2', className)}>
      <PronunciationMicButton state={state} className={buttonClassName} size={size} />
      <PronunciationFeedback state={state} className={feedbackClassName} />
    </div>
  );
}
