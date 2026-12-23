// Okuma soruları (audit P0-05): cevap önce öğrenciden gelir, model cevap sonra görünür.
// richtig/falsch → nesnel; açık soru → kendi cevabı + model karşılaştırma → öz değerlendirme.
import { useId, useState } from 'react';
import { Check, X } from 'lucide-react';
import { mcSeed } from '@/lib/mcShuffle';
import { recordObjective, recordSelfReport, useEvidenceSource } from '@/features/exercise/evidenceSource';
import { useT } from '@/i18n';
import { cn } from '@/lib/utils';

/** "Es ist Abend. (richtig/falsch)" → doğru cevap; değilse null (açık soru). */
export function trueFalseOf(q: { q: string; a: string }): boolean | null {
  if (!/\(richtig\s*\/\s*falsch\)/i.test(q.q)) return null;
  const a = q.a.trim().toLowerCase();
  if (a.startsWith('richtig')) return true;
  if (a.startsWith('falsch')) return false;
  return null;
}

export function ReadingQuestions({ textDe, questions, translationSeen }: { textDe: string; questions: { q: string; a: string }[]; translationSeen: boolean }) {
  return (
    <div className="space-y-2">
      {questions.map((q, i) => (
        <ReadingQuestion key={i} activityId={`read:${mcSeed(textDe, q.q).toString(36)}`} q={q} translationSeen={translationSeen} />
      ))}
    </div>
  );
}

function ReadingQuestion({ q, activityId, translationSeen }: { q: { q: string; a: string }; activityId: string; translationSeen: boolean }) {
  const { t } = useT();
  const ctx = useEvidenceSource();
  const tf = trueFalseOf(q);
  const [revealed, setRevealed] = useState(false);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [own, setOwn] = useState('');
  const [rated, setRated] = useState<number | null>(null);
  const inputId = useId();
  const question = tf === null ? q.q : q.q.replace(/\s*\(richtig\s*\/\s*falsch\)\s*/i, '').trim();

  function pick(v: boolean) {
    if (revealed) return;
    setPicked(v);
    setRevealed(true);
    if (ctx) recordObjective(ctx, activityId, { skill: 'reading', strength: 'recognition' }, { correct: v === tf, assistance: translationSeen ? ['model-shown'] : [] });
  }

  function rate(score: number) {
    setRated(score);
    if (ctx) recordSelfReport(ctx, activityId, score, 'reading');
  }

  return (
    <div className="space-y-2 rounded-xl border border-border bg-surface p-3">
      {tf !== null ? (
        <>
          <p className="font-medium" lang="de">{question}</p>
          <div className="flex gap-2" role="group" aria-label={question}>
            {[true, false].map((v) => (
              <button
                key={String(v)}
                type="button"
                disabled={revealed}
                aria-pressed={picked === v}
                onClick={() => pick(v)}
                lang="de"
                className={cn(
                  'min-h-[44px] flex-1 rounded-xl border px-3 font-semibold',
                  !revealed && 'border-border bg-surface-2 hover:bg-surface',
                  revealed && v === tf && 'border-teal bg-teal/15 text-teal',
                  revealed && picked === v && v !== tf && 'border-danger bg-danger/15 text-danger',
                  revealed && picked !== v && v !== tf && 'border-border opacity-60',
                )}
              >
                {v ? 'richtig' : 'falsch'}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <label htmlFor={inputId} className="block font-medium" lang="de">{q.q}</label>
          <input
            id={inputId}
            lang="de"
            value={own}
            disabled={revealed}
            onChange={(e) => setOwn(e.target.value)}
            placeholder={t('rd.placeholder')}
            autoComplete="off"
            className="input"
          />
          {!revealed && (
            <button type="button" disabled={!own.trim()} onClick={() => setRevealed(true)} className="btn-secondary btn-md w-full disabled:opacity-50">
              {t('rd.compare')}
            </button>
          )}
        </>
      )}

      {revealed ? (
        <div className="space-y-2" aria-live="polite">
          <p className="flex items-start gap-1.5 text-sm text-teal">
            {tf !== null && picked !== null && (picked === tf ? <Check size={16} className="mt-0.5 shrink-0" aria-hidden /> : <X size={16} className="mt-0.5 shrink-0 text-danger" aria-hidden />)}
            <span>
              <span className="font-semibold">{t('rd.model')}</span> <span lang="de">{q.a}</span>
            </span>
          </p>
          {tf === null && own.trim() && (
            rated === null ? (
              <div className="flex flex-wrap gap-2" role="group" aria-label={t('rd.rateAria')}>
                {[
                  [1, t('rd.rate.right')],
                  [0.5, t('rd.rate.partly')],
                  [0, t('rd.rate.wrong')],
                ].map(([v, label]) => (
                  <button key={String(v)} type="button" onClick={() => rate(v as number)} className="min-h-[40px] rounded-xl border border-border px-3 text-sm font-semibold hover:bg-surface-2">
                    {label}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted">{t('rd.rated')}</p>
            )
          )}
        </div>
      ) : (
        <button type="button" onClick={() => setRevealed(true)} className="min-h-[36px] text-xs font-semibold text-muted underline decoration-dotted underline-offset-4">
          {t('rd.show')}
        </button>
      )}
    </div>
  );
}
