// Yazma görevi (audit P1-02): öğrenci kendi metnini yazar → taslak kendiliğinden saklanır →
// kısa öz kontrol → ikinci sürüm. Öz kontrol "self-report" kanıtıdır; ustalık saymaz.
import { useEffect, useId, useRef, useState } from 'react';
import { Check, PencilLine } from 'lucide-react';
import { loadOutputs, updateOutputs } from '@/lib/db';
import { adoptLegacyOutput, markSelfChecked, saveOutputDraft, saveRevision, wordCountOf, type LearnerOutput } from '@/lib/outputs';
import { recordSelfReport, useEvidenceSource } from '@/features/exercise/evidenceSource';
import { Button } from '@/components/ui/primitives';
import { AiFeedback } from '@/features/speaking/AiFeedback';
import type { LessonLevel } from '@/lib/labFeedback';
import { useStore } from '@/store/useStore';
import { useT, type MessageKey } from '@/i18n';

/** Course level from the lesson id in the task key: a2-… → A2, b1-… → B1, A1 modules (m00–m14) → A1. */
export function levelOfTaskKey(taskKey: string): LessonLevel {
  return taskKey.startsWith('a2-') ? 'A2' : taskKey.startsWith('b1-') ? 'B1' : 'A1';
}

const CHECKS: MessageKey[] = ['wt.check.task', 'wt.check.verb', 'wt.check.nouns', 'wt.check.punct', 'wt.check.phrase'];
type Phase = 'write' | 'check' | 'revise' | 'done';

export function WritingTask({ taskKey, instruction, legacyKeys }: { taskKey: string; instruction: string; legacyKeys?: string[] }) {
  const { t } = useT();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const evidence = useEvidenceSource();
  const [saved, setSaved] = useState<LearnerOutput | null>(null);
  const [text, setText] = useState('');
  const [phase, setPhase] = useState<Phase>('write');
  const [checked, setChecked] = useState<number[]>([]);
  const [loaded, setLoaded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const areaId = useId();

  useEffect(() => {
    let alive = true;
    const legacy = legacyKeys ?? [];
    void loadOutputs(profileId)
      .then((s) => (adoptLegacyOutput(s, taskKey, legacy) === s ? s : updateOutputs((x) => adoptLegacyOutput(x, taskKey, legacy), profileId)))
      .then((s) => {
        if (!alive) return;
        const o = s.items[taskKey] ?? null;
        setSaved(o);
        setText(o?.text ?? '');
        setChecked(o?.selfCheck ?? []);
        setPhase(o?.checkedAt ? 'done' : 'write');
        setLoaded(true);
      })
      .catch(() => alive && setLoaded(true));
    return () => {
      alive = false;
    };
  }, [profileId, taskKey]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const persist = (fn: Parameters<typeof updateOutputs>[0]) =>
    void updateOutputs(fn, profileId)
      .then((s) => setSaved(s.items[taskKey] ?? null))
      .catch(() => {});

  const saveDraft = (value: string) => {
    if (phase !== 'write' || !value.trim()) return;
    persist((s) => saveOutputDraft(s, taskKey, value));
  };

  const words = wordCountOf(text);
  const editable = phase === 'write' || phase === 'revise';

  function submitCheck() {
    persist((s) => markSelfChecked(s, taskKey, checked));
    if (evidence) recordSelfReport(evidence, taskKey, checked.length / CHECKS.length);
    setPhase('done');
  }

  return (
    <div className="mt-3 space-y-2">
      {phase === 'revise' && saved?.firstText && (
        <div className="rounded-xl bg-surface-2 p-3 text-sm">
          <p className="mb-1 text-xs font-semibold text-muted">{t('wt.first')}</p>
          <p lang="de" className="whitespace-pre-wrap">{saved.firstText}</p>
        </div>
      )}
      <label htmlFor={areaId} className="flex items-center gap-1.5 text-xs font-semibold text-muted">
        <PencilLine size={14} aria-hidden /> {t('wt.label')}
      </label>
      <textarea
        id={areaId}
        lang="de"
        rows={5}
        value={text}
        disabled={!loaded || !editable}
        spellCheck={false}
        autoCapitalize="sentences"
        placeholder={t('wt.placeholder')}
        onChange={(e) => {
          const v = e.target.value;
          setText(v);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => saveDraft(v), 800);
        }}
        onBlur={() => {
          clearTimeout(timer.current);
          saveDraft(text);
        }}
        aria-describedby={`${areaId}-n`}
        className="w-full rounded-xl border border-border bg-surface p-3 text-base focus:border-primary focus:outline-none disabled:opacity-80"
      />
      <p id={`${areaId}-n`} className="text-xs text-muted" aria-live="polite">
        {t('wt.words', { n: words })}
        {saved && phase === 'write' && ` · ${t('wt.saved')}`}
      </p>

      {phase === 'write' && (
        <Button full variant="secondary" disabled={words < 3} onClick={() => {
          clearTimeout(timer.current);
          persist((s) => saveOutputDraft(s, taskKey, text));
          setPhase('check');
        }}>
          {t('wt.toCheck')}
        </Button>
      )}

      {phase === 'check' && (
        <fieldset className="space-y-2 rounded-xl border border-border p-3">
          <legend className="px-1 text-sm font-bold">{t('wt.checkTitle')}</legend>
          <p className="text-xs text-muted">{instruction}</p>
          {CHECKS.map((k, i) => (
            <label key={k} className="flex min-h-[40px] items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="h-5 w-5 shrink-0 accent-[rgb(var(--c-primary))]"
                checked={checked.includes(i)}
                onChange={(e) => setChecked((c) => (e.target.checked ? [...c, i] : c.filter((x) => x !== i)))}
              />
              {t(k)}
            </label>
          ))}
          <Button full onClick={submitCheck}>{t('wt.saveCheck')}</Button>
          <p className="text-[11px] text-muted">{t('wt.selfNote')}</p>
        </fieldset>
      )}

      {phase === 'revise' && (
        <Button full onClick={() => {
          persist((s) => saveRevision(s, taskKey, text));
          setPhase('done');
        }} disabled={words < 3}>
          {t('wt.saveRevision')}
        </Button>
      )}

      {phase === 'done' && (
        <div className="space-y-2">
          <p className="flex items-center gap-1.5 text-xs text-teal">
            <Check size={14} aria-hidden /> {t('wt.done', { n: saved?.selfCheck?.length ?? checked.length, m: CHECKS.length })}
            {saved && saved.revisions > 0 && ` · ${t('wt.revised', { n: saved.revisions })}`}
          </p>
          <Button full variant="secondary" onClick={() => setPhase('revise')}>
            {t('wt.revise')}
          </Button>
          {/* Optional, only on request; hides itself when AI is off or not configured. */}
          {text.trim() && (
            <div className="space-y-1">
              <AiFeedback
                key={saved?.updatedAt ?? 0}
                transcript={text}
                task={{ kind: 'explain', context: 'lesson', level: levelOfTaskKey(taskKey), title: instruction, points: [] }}
              />
              <p className="text-[11px] text-muted only:hidden">{t('wt.aiNote')}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
