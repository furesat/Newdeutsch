// Hata Defteri: yanlış cevaplanan sorular burada toplanır ve aralıklı olarak yeniden sorulur.
import { useMemo, useState } from 'react';
import { EvidenceSourceProvider } from '@/features/exercise/evidenceSource';
import { BookOpen, Check, Shapes, GraduationCap, Headphones, ListChecks, MessagesSquare, Music, NotebookPen, PencilLine, Trash2, Volume2, X } from 'lucide-react';
import { PageHeader } from '@/components/Layout';
import { Button, Card, EmptyState, ProgressBar } from '@/components/ui/primitives';
import { SceneImage } from '@/components/ui/SceneImage';
import { ExerciseItemView } from '@/features/exercise/ExerciseItem';
import { updateMistakes } from '@/lib/db';
import { useMistakeStore } from '@/features/mistakes/useMistakes';
import {
  dayStartPlus,
  dueMistakes,
  mistakeSummary,
  openMistakes,
  removeMistake,
  resolvedCount,
  reviewMistake,
  type FixItem,
  type Mistake,
  type MistakeSource,
} from '@/lib/mistakes';
import { checkAnswer } from '@/lib/answer';
import { transferItemFor } from '@/lib/transfer';
import type { Exercise } from '@/types/content';
import { speak } from '@/lib/tts';
import { useCamUI } from '@/lib/camUI';
import { PORTRAITS, PORTRAIT_FOCUS } from '@/lib/scenes';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { haptic } from '@/lib/haptics';
import { useT, type MessageKey } from '@/i18n';

const SOURCE_ICON: Record<MistakeSource, typeof BookOpen> = {
  lesson: BookOpen,
  quiz: ListChecks,
  exam: GraduationCap,
  song: Music,
  writing: PencilLine,
  chat: MessagesSquare,
  article: Shapes,
};

function dueLabel(dueAt: number, now: number, t: ReturnType<typeof useT>['t']): string {
  const days = Math.round((dayStartPlus(dueAt, 0) - dayStartPlus(now, 0)) / 86_400_000);
  if (days <= 0) return t('mist.today');
  if (days === 1) return t('mist.tomorrow');
  return t('mist.inDays', { n: days });
}

export default function Mistakes() {
  const { t } = useT();
  const cam = useCamUI();
  const store = useMistakeStore();
  const [session, setSession] = useState<Mistake[] | null>(null);
  const now = Date.now();

  const open = useMemo(() => (store ? openMistakes(store) : []), [store]);
  const due = useMemo(() => (store ? dueMistakes(store, now) : []), [store, now]);
  const resolved = store ? resolvedCount(store) : 0;

  if (session) return <MistakeSession items={session} onExit={() => setSession(null)} />;

  const nextDue = open.length && !due.length ? Math.min(...open.map((m) => m.dueAt)) : null;

  return (
    <div className="space-y-4 px-4 pb-8 pt-5">
      <PageHeader title={t('mist.title')} subtitle={t('mist.sub', { d: due.length, o: open.length })} right={<NotebookPen className="text-primary" aria-hidden />} />

      {cam && (
        <SceneImage src={PORTRAITS.gNotizbuch} className="photo-tile-static h-44 rounded-[28px]" imgClassName={PORTRAIT_FOCUS} />
      )}

      {store === undefined ? null : open.length === 0 ? (
        <EmptyState icon="📒" title={t('mist.empty')} desc={t('mist.how')} />
      ) : (
        <>
          {due.length > 0 ? (
            <Button full size="lg" onClick={() => setSession(due)}>
              <NotebookPen size={18} className="mr-2" aria-hidden /> {t('mist.start', { n: due.length })}
            </Button>
          ) : (
            <Card className="text-center text-sm">
              <p className="font-semibold">{t('mist.noneDue')}</p>
              {nextDue !== null && <p className="mt-1 text-muted">{t('mist.nextDue', { d: dueLabel(nextDue, now, t) })}</p>}
            </Card>
          )}

          <section aria-labelledby="mist-open" className="space-y-2">
            <h2 id="mist-open" className="flex items-center justify-between px-1 text-[13px] font-semibold uppercase tracking-wide text-muted">
              <span>{t('mist.open')}</span>
              {resolved > 0 && <span className="normal-case tracking-normal text-teal">{t('mist.resolved', { n: resolved })}</span>}
            </h2>
            <ul className="space-y-2">
              {open.map((m) => (
                <MistakeRow key={m.id} m={m} now={now} />
              ))}
            </ul>
          </section>
          <p className="px-1 text-xs text-muted">{t('mist.how')}</p>
        </>
      )}
    </div>
  );
}

function MistakeRow({ m, now }: { m: Mistake; now: number }) {
  const { t } = useT();
  const Icon = SOURCE_ICON[m.source];
  const { prompt, answer } = mistakeSummary(m.item);
  const answerText = typeof answer === 'boolean' ? t(answer ? 'ex.trueTr' : 'ex.falseTr') : answer;
  return (
    <li>
      <Card className="flex items-start gap-3 p-3">
        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
          <Icon size={16} aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] font-semibold uppercase tracking-wide text-muted">
            {t(`mist.src.${m.source}` as MessageKey)}{m.label ? ` · ${m.label}` : ''}
          </p>
          {prompt && <p className="text-sm font-semibold leading-snug">{prompt}</p>}
          <p className="mt-0.5 text-sm text-teal" lang="de">{t('mist.correct', { a: answerText })}</p>
          <p className="mt-1 text-[11px] text-muted">
            {dueLabel(m.dueAt, now, t)} · {t('mist.wrongN', { n: m.wrongCount })}
          </p>
        </div>
        <button
          type="button"
          aria-label={t('mist.delete')}
          onClick={() => void updateMistakes((s) => removeMistake(s, m.id))}
          className="rounded-full p-1.5 text-muted hover:text-danger"
        >
          <Trash2 size={16} />
        </button>
      </Card>
    </li>
  );
}

export function MistakeSession({ items, onExit }: { items: Mistake[]; onExit: () => void }) {
  const { t } = useT();
  const [idx, setIdx] = useState(0);
  const [results, setResults] = useState<{ cleared: number; later: number; again: number }>({ cleared: 0, later: 0, again: 0 });
  const [transfer, setTransfer] = useState<{ item: Exercise; ref: string } | null>(null);
  const day = Math.floor(Date.now() / 86_400_000);

  async function answer(m: Mistake, correct: boolean) {
    const next = await updateMistakes((s) => reviewMistake(s, m.id, correct)).catch(() => null);
    const after = next?.items.find((x) => x.id === m.id);
    setResults((r) =>
      !correct ? { ...r, again: r.again + 1 } : after?.resolvedAt ? { ...r, cleared: r.cleared + 1 } : { ...r, later: r.later + 1 },
    );
    // Doğruysa aynı konudan yeni bir soru: aynı sorunun ezberi değil, konunun kendisi.
    const t = correct ? transferItemFor(m, day) : null;
    if (t) setTransfer(t);
    else setIdx((i) => i + 1);
  }

  if (idx >= items.length) {
    return (
      <div className="grid min-h-[70dvh] place-items-center px-4">
        <Card className="w-full max-w-sm space-y-3 text-center">
          <NotebookPen size={40} className="mx-auto text-primary" aria-hidden />
          <h2 className="text-2xl font-extrabold">{t('mist.doneTitle')}</h2>
          <ul className="space-y-1 text-sm">
            {results.cleared > 0 && <li className="font-semibold text-teal">{t('mist.doneFixed', { n: results.cleared })}</li>}
            {results.later > 0 && <li>{t('mist.doneLater', { n: results.later })}</li>}
            {results.again > 0 && <li className="text-muted">{t('mist.doneAgain', { n: results.again })}</li>}
          </ul>
          <Button full onClick={onExit}>
            {t('mist.back')}
          </Button>
        </Card>
      </div>
    );
  }

  const m = items[idx];
  const Icon = SOURCE_ICON[m.source];
  if (transfer)
    return (
      <div className="space-y-4 px-4 pb-8 pt-4">
        <header className="flex items-center gap-3">
          <button type="button" onClick={onExit} aria-label={t('mist.back')} className="rounded-full p-1.5 text-muted hover:bg-surface-2">
            <X size={22} />
          </button>
          <p className="flex-1 text-[11px] font-semibold uppercase tracking-wide text-muted">{t('mist.transferTitle')}</p>
        </header>
        <p className="text-sm text-muted">{t('mist.transferLead')}</p>
        <EvidenceSourceProvider value={{ source: 'transfer', ref: transfer.ref }}>
          <ExerciseItemView
            key={`t:${m.id}`}
            item={transfer.item}
            onDone={() => {
              setTransfer(null);
              setIdx((i) => i + 1);
            }}
          />
        </EvidenceSourceProvider>
      </div>
    );
  return (
    <div className="space-y-4 px-4 pb-8 pt-4">
      <header className="flex items-center gap-3">
        <button type="button" onClick={onExit} aria-label={t('mist.back')} className="rounded-full p-1.5 text-muted hover:bg-surface-2">
          <X size={22} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">{t('mist.session')}</p>
          <ProgressBar value={(idx / items.length) * 100} />
        </div>
        <span className="text-xs font-semibold tabular-nums text-muted">
          {idx + 1}/{items.length}
        </span>
      </header>
      <p className="flex items-center gap-1.5 text-[12px] font-semibold text-muted">
        <Icon size={14} aria-hidden /> {t(`mist.src.${m.source}` as MessageKey)}
        {m.label ? ` · ${m.label}` : ''}
      </p>
      {m.audioText && <ListenButton text={m.audioText} />}
      {m.item.kind === 'fix' ? (
        <FixItemView key={m.id} item={m.item} onDone={(c) => void answer(m, c)} />
      ) : (
        <EvidenceSourceProvider value={{ source: 'mistake-review', ref: m.ref }}>
          <ExerciseItemView key={m.id} item={m.item} onDone={(c) => void answer(m, c)} />
        </EvidenceSourceProvider>
      )}
    </div>
  );
}

function ListenButton({ text }: { text: string }) {
  const { t } = useT();
  const rate = useStore((s) => s.settings.ttsRate);
  const accent = useStore((s) => s.settings.ttsAccent);
  return (
    <button
      type="button"
      onClick={() => speak(text, { rate, accent })}
      className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 font-medium"
    >
      <Headphones size={18} className="text-primary" aria-hidden /> {t('mist.listen')}
    </button>
  );
}

/** Yapay zekâ düzeltmesi tekrar kartı: yanlış ifadeyi gör, doğrusunu yaz. */
export function FixItemView({ item, onDone }: { item: FixItem; onDone: (correct: boolean) => void }) {
  const { t } = useT();
  const [val, setVal] = useState('');
  const [result, setResult] = useState<boolean | null>(null);

  function check() {
    const ok = checkAnswer(val, item.correct);
    setResult(ok);
    haptic(ok ? 'success' : 'error');
  }

  return (
    <div className="space-y-3">
      <Card className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{t('mist.fixPrompt')}</p>
        <p className="text-sm">
          <span className="text-muted">{t('mist.yourText')} </span>
          <span className="font-semibold text-danger line-through decoration-danger/60" lang="de">
            {item.wrong}
          </span>
        </p>
        {item.hintTr && <p className="text-sm text-muted">{item.hintTr}</p>}
      </Card>
      <label className="block">
        <span className="sr-only">{t('mist.fixPrompt')}</span>
        <input
          lang="de"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && result === null && val.trim() && check()}
          disabled={result !== null}
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className="input"
        />
      </label>
      {result !== null && (
        <div className={cn('rounded-xl p-3 text-sm', result ? 'bg-teal/15 text-teal' : 'bg-danger/15 text-danger')}>
          <p className="flex items-center gap-2 font-bold">
            {result ? <Check size={18} /> : <X size={18} />} {result ? t('ex.correct') : t('ex.wrong')}
          </p>
          <p className="mt-1 flex items-center gap-2 text-text" lang="de">
            <strong>{item.correct}</strong>
            <button type="button" aria-label={t('mist.listen')} onClick={() => speak(item.correct)} className="text-primary">
              <Volume2 size={16} />
            </button>
          </p>
        </div>
      )}
      {result === null ? (
        <Button full size="lg" disabled={!val.trim()} onClick={check}>
          {t('ex.check')}
        </Button>
      ) : (
        <Button full size="lg" onClick={() => onDone(result)}>
          {t('ex.continue')}
        </Button>
      )}
    </div>
  );
}
