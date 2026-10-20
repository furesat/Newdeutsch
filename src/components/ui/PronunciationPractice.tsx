import { useEffect, useRef, useState } from 'react';
import { Mic, Star } from 'lucide-react';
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
  /** azure = akustik telaffuz analizi; word-match = tanınan kelimelerin hedefle örtüşmesi (fonem analizi değil). */
  scoreKind: 'azure' | 'word-match' | null;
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
  const supported = Boolean(target) && (recognitionSupported() || azurePronunciationSupported());

  async function finishAzureRecording() {
    const active = azureRecRef.current;
    if (!active) return;
    azureRecRef.current = null;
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
        const recording = await startPronunciationRecording({
          maxMs: 8_000,
          onAutoStop: () => void finishAzureRecording(),
        });
        azureRecRef.current = recording;
        setListening(true);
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

  const azureComponentScores = [
    azureResult?.accuracyScore,
    azureResult?.fluencyScore,
    azureResult?.completenessScore,
  ].filter((value): value is number => value !== null && value !== undefined);

  const wordScores = (azureResult?.words ?? [])
    .map((word) => word.accuracyScore)
    .filter((value): value is number => value !== null);

  const fallbackAzureScore = azureComponentScores.length
    ? azureComponentScores.reduce((sum, value) => sum + value, 0) / azureComponentScores.length
    : wordScores.length
      ? wordScores.reduce((sum, value) => sum + value, 0) / wordScores.length
      : null;

  const recognizedTextScore = azureResult?.text.trim()
    ? scorePronunciation(azureResult.text, target).score
    : null;

  const acousticScore = azureResult?.pronunciationScore ?? fallbackAzureScore ?? null;
  const matchScore = recognizedTextScore ?? result?.score ?? null;

  return {
    supported,
    listening,
    analyzing,
    result,
    azureResult,
    azureError,
    score: acousticScore ?? matchScore,
    scoreKind: acousticScore !== null ? 'azure' : matchScore !== null ? 'word-match' : null,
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

function starCountForScore(score: number): number {
  if (score >= 90) return 5;
  if (score >= 80) return 4;
  if (score >= 65) return 3;
  if (score >= 45) return 2;
  return 1;
}

function verdictKeyForScore(score: number): MessageKey {
  if (score >= 90) return 'pron.verdict.excellent';
  if (score >= 80) return 'pron.verdict.veryGood';
  if (score >= 65) return 'pron.verdict.good';
  if (score >= 45) return 'pron.verdict.keepTrying';
  return 'pron.verdict.repeat';
}

function matchVerdictKey(score: number): MessageKey {
  if (score >= 90) return 'pron.match.all';
  if (score >= 65) return 'pron.match.most';
  return 'pron.match.few';
}

function StarRating({ score }: { score: number }) {
  const stars = starCountForScore(score);
  return (
    <div
      className="flex items-center justify-center gap-1"
      role="img"
      aria-label={tt('pron.starsAria', { n: stars })}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={22}
          strokeWidth={2}
          fill={i < stars ? 'currentColor' : 'none'}
          className={i < stars ? 'text-warn' : 'text-muted/35'}
        />
      ))}
    </div>
  );
}

export function PronunciationFeedback({
  state,
  className,
}: {
  state: PronunciationPracticeState;
  className?: string;
}) {
  const { score, scoreKind, result, azureResult, listening, analyzing, azureError } = state;
  const approximate = scoreKind === 'word-match';
  if (score === null && !azureResult && !listening && !analyzing && !azureError) return null;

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
        <div
          className={cn(
            'rounded-xl border px-3 py-3 text-center',
            score >= 80
              ? 'border-success/30 bg-success/10'
              : score >= 60
                ? 'border-warn/30 bg-warn/10'
                : 'border-danger/30 bg-danger/10',
          )}
          aria-live="polite"
        >
          {!approximate && <StarRating score={score} />}
          <div className="mt-1.5 flex items-center justify-center gap-1.5">
            <ScoreRing value={score} />
            <span className="text-sm font-extrabold">
              {tt(approximate ? 'pron.matchScore' : 'pron.azureScore', { p: formatPct(score, getLang()) })}
            </span>
          </div>
          <p className="mt-1 text-xs font-semibold">{tt(approximate ? matchVerdictKey(score) : verdictKeyForScore(score))}</p>
          {approximate && <p className="mt-1 text-[11px] text-muted">{tt('pron.matchNote')}</p>}
        </div>
      )}

      {azureResult && (
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted">
          {azureResult.accuracyScore !== null && <span>{tt('pron.accuracy')} {Math.round(azureResult.accuracyScore)}%</span>}
          {azureResult.fluencyScore !== null && <span>{tt('pron.fluency')} {Math.round(azureResult.fluencyScore)}%</span>}
          {azureResult.completenessScore !== null && <span>{tt('pron.completeness')} {Math.round(azureResult.completenessScore)}%</span>}
          {azureResult.words.some((word) => word.phonemes.length > 0) && (
            <span className="font-medium text-teal">{tt('pron.phoneme')}</span>
          )}
        </div>
      )}

      {azureResult && score === null && !analyzing && (
        <div className="rounded-lg border border-danger/25 bg-danger/10 px-3 py-2 text-xs leading-relaxed text-danger">
          <span className="font-bold">{tt('pron.noScoreTitle')}</span>
          <span className="ml-1">{tt('pron.noScoreHint')}</span>
          <span className="ml-1">{tt('pron.canContinue')}</span>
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
        <div className="rounded-lg border border-danger/25 bg-danger/10 px-3 py-2 text-xs leading-relaxed text-danger">
          <span className="font-bold">{tt('pron.noScoreTitle')}</span>
          <span className="ml-1">{tt('pron.error')}</span>
          <span className="ml-1">{tt('pron.canContinue')}</span>
        </div>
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
