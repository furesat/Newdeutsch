import { createContext, useContext, useEffect, useId, useMemo, useRef, useState } from 'react';
import { getLang, translate, type MessageKey } from '@/i18n';

/** Alıştırma arayüz metni (dil değişince sayfa yeniden açıldığında güncellenir). */
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);
import { motion } from 'framer-motion';
import { Check, X, Volume2, Lightbulb, Turtle } from 'lucide-react';
import type { Exercise, DialogueComplete, SortItems, SpeakItem, SpotError, WordOrder } from '@/types/content';
import { PronunciationFeedback, PronunciationMicButton, usePronunciationPractice } from '@/components/ui/PronunciationPractice';
import { isBlankLine } from '@/types/content';
import { checkAnswer, sameSentence } from '@/lib/answer';
import { checkSpot, spotCorrected, spotTokens } from '@/lib/spot';
import { Button } from '@/components/ui/primitives';
import { MarkdownLite } from '@/components/ui/MarkdownLite';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { speak } from '@/lib/tts';
import { useStore } from '@/store/useStore';
import { cn, shuffle } from '@/lib/utils';
import { haptic } from '@/lib/haptics';
import { recordMistake, useMistakeSource } from '@/features/mistakes/mistakeSource';
import { mcContentKey, mcSeed, randomSeed, shuffleMc } from '@/lib/mcShuffle';
import { recordAnswer, useAttempt, useEvidenceSource } from './evidenceSource';
import type { Assistance } from '@/lib/evidence';

/** Şu an gösterilen alıştırma (yanlışsa Hata Defteri'ne yazmak için). */
const CurrentItem = createContext<Exercise | null>(null);
/** Kullanılan yardım (ipucu, tekrar/yavaş dinleme): cevap bağımsız kanıt sayılmaz. */
const AssistContext = createContext<(a: Assistance) => void>(() => {});

interface ItemProps {
  item: Exercise;
  onDone: (correct: boolean) => void;
  /** Çoktan seçmeli seçenek sırası için tohum (yoksa her açılışta rastgele). */
  shuffleSeed?: number;
}

interface EvalResult {
  correct: boolean;
  correctText?: string;
}

function Feedback({ result, explanation }: { result: EvalResult; explanation?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'rounded-xl p-3 text-sm',
        result.correct ? 'bg-teal/15 text-teal' : 'bg-danger/15 text-danger',
      )}
    >
      <div className="flex items-center gap-2 font-bold">
        {result.correct ? <Check size={18} /> : <X size={18} />}
        {result.correct ? tt('ex.correct') : tt('ex.wrong')}
      </div>
      {!result.correct && result.correctText && (
        <div className="mt-1">
          {tt('ex.answer')} <strong className="text-text">{result.correctText}</strong>
        </div>
      )}
      {explanation && <div className="mt-1 text-muted">{explanation}</div>}
    </motion.div>
  );
}

/** Generic wrapper: owns submit/continue + feedback; children render the input. */
function Shell({
  canSubmit,
  evaluate,
  explanation,
  onDone,
  shakeOnWrong = true,
  children,
}: {
  canSubmit: boolean;
  evaluate: () => EvalResult;
  explanation?: string;
  onDone: (correct: boolean) => void;
  shakeOnWrong?: boolean;
  children: (submitted: boolean) => React.ReactNode;
}) {
  const [result, setResult] = useState<EvalResult | null>(null);
  const record = useStore((s) => s.recordExercise);
  const item = useContext(CurrentItem);
  const mistakeSource = useMistakeSource();
  const evidenceSource = useEvidenceSource();
  const { firstAttempt } = useAttempt();
  const assist = useRef(new Set<Assistance>());
  const noteAssist = useRef((a: Assistance) => {
    assist.current.add(a);
  }).current;

  function submit() {
    const r = evaluate();
    setResult(r);
    record(r.correct);
    haptic(r.correct ? 'success' : 'error');
    if (!r.correct && item && mistakeSource) recordMistake({ ...mistakeSource, item });
    if (item && evidenceSource) recordAnswer(evidenceSource, item, { correct: r.correct, firstAttempt, assistance: [...assist.current] });
  }

  return (
    <div className="space-y-3">
      <motion.div animate={result && !result.correct && shakeOnWrong ? { x: [0, -6, 6, -4, 4, 0] } : {}}>
        <AssistContext.Provider value={noteAssist}>{children(result !== null)}</AssistContext.Provider>
      </motion.div>
      {result && <Feedback result={result} explanation={explanation} />}
      {result ? (
        <Button full size="lg" onClick={() => onDone(result.correct)}>
          {tt('ex.continue')}
        </Button>
      ) : (
        <Button full size="lg" disabled={!canSubmit} onClick={submit}>
          {tt('ex.check')}
        </Button>
      )}
    </div>
  );
}

// ── Sesli dinleme kontrolleri (dikte + boşluklu dinleme) ──────────────
function AudioPrompt({ text, label = tt('ex.listen') }: { text: string; label?: string }) {
  const settings = useStore((s) => s.settings);
  const noteAssist = useContext(AssistContext);
  const played = useRef(false);
  useEffect(() => {
    // Yalnızca ilk montajda bir kez otomatik oynat (tarayıcı izin verirse).
    if (played.current) return;
    played.current = true;
    speak(text, { rate: settings.ttsRate, accent: settings.ttsAccent, vary: settings.ttsVariety !== false });
  }, [text, settings.ttsRate, settings.ttsAccent]);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => {
          noteAssist('repeated-audio');
          speak(text, { rate: settings.ttsRate, accent: settings.ttsAccent, vary: settings.ttsVariety !== false });
        }}
        className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 font-medium"
      >
        <Volume2 size={18} className="text-primary" /> {label}
      </button>
      <button
        type="button"
        aria-label={tt('ex.slowAria')}
        onClick={() => {
          noteAssist('slow-audio');
          speak(text, { rate: 0.6, accent: settings.ttsAccent, vary: settings.ttsVariety !== false });
        }}
        className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 font-medium text-muted"
      >
        <Turtle size={18} /> {tt('ex.slow')}
      </button>
    </div>
  );
}

/** İpucu önce gizli: öğrenci önce kendi başına hatırlamayı dener; açarsa cevap yardımlı sayılır. */
function HintToggle({ hint }: { hint: string }) {
  const [open, setOpen] = useState(false);
  const noteAssist = useContext(AssistContext);
  if (open)
    return (
      <p className="flex items-center gap-1 text-xs text-muted">
        <Lightbulb size={13} /> {tt('ex.hint')} {hint}
      </p>
    );
  return (
    <button
      type="button"
      onClick={() => {
        noteAssist('hint');
        setOpen(true);
      }}
      className="inline-flex min-h-[32px] items-center gap-1 rounded-lg px-2 text-xs font-semibold text-muted hover:bg-surface-2"
    >
      <Lightbulb size={13} /> {tt('ex.showHint')}
    </button>
  );
}

// ── Fill in the blanks ────────────────────────────────────────────────
function FillItem({ item, onDone }: { item: Extract<Exercise, { kind: 'fill' }>; onDone: ItemProps['onDone'] }) {
  const [vals, setVals] = useState<string[]>(() => item.blanks.map(() => ''));
  const parts = item.promptMd.split('___');
  return (
    <Shell
      canSubmit={vals.every((v) => v.trim())}
      explanation={item.explanation}
      evaluate={() => ({
        correct: item.blanks.every((b, i) => checkAnswer(vals[i] ?? '', b.answer, b.alts)),
        correctText: item.blanks.map((b) => b.answer).join(' · '),
      })}
      onDone={onDone}
    >
      {(submitted) => (
        <div className="space-y-2">
          {item.audioText && <AudioPrompt text={item.audioText} />}
          <div className="flex flex-wrap items-center gap-1.5 text-[15px] leading-loose">
            {parts.map((p, i) => (
              <span key={i} className="contents">
                <MarkdownLiteInline text={p} />
                {i < item.blanks.length && (
                  <input
                    value={vals[i]}
                    disabled={submitted}
                    onChange={(e) => setVals((v) => v.map((x, j) => (j === i ? e.target.value : x)))}
                    className="w-28 rounded-lg border border-border bg-surface px-2 py-1 text-center focus:border-primary focus:outline-none"
                    aria-label={`${tt('ex.answerAria')} ${i + 1}`}
                  />
                )}
              </span>
            ))}
          </div>
          {item.hint && <HintToggle hint={item.hint} />}
        </div>
      )}
    </Shell>
  );
}

function MarkdownLiteInline({ text }: { text: string }) {
  // bold-only inline for fill prompts
  const nodes = text.split(/(\*\*[^*]+\*\*)/g).map((t, i) =>
    t.startsWith('**') ? <strong key={i}>{t.slice(2, -2)}</strong> : <span key={i}>{t}</span>,
  );
  return <>{nodes}</>;
}

// ── Multiple choice ───────────────────────────────────────────────────
function MCItem({ item, onDone, shuffleSeed }: { item: Extract<Exercise, { kind: 'mc' }>; onDone: ItemProps['onDone']; shuffleSeed?: number }) {
  // sel = orijinal seçenek indeksi; görünen sıra yalnızca gösterim içindir.
  const [sel, setSel] = useState<number | null>(null);
  const [mountSeed] = useState(randomSeed);
  const seed = shuffleSeed ?? mountSeed;
  const { order } = useMemo(() => shuffleMc(item.options.length, item.correctIndex, mcSeed(mcContentKey(item), seed)), [item, seed]);
  const promptId = useId();
  return (
    <Shell
      canSubmit={sel !== null}
      explanation={item.explanation}
      evaluate={() => ({ correct: sel === item.correctIndex, correctText: item.options[item.correctIndex] })}
      onDone={onDone}
    >
      {(submitted) => (
        <div className="space-y-2">
          {item.audioText && <AudioPrompt text={item.audioText} />}
          <div id={promptId}>
            <MarkdownLite text={item.promptMd} className="text-[15px] font-medium" />
          </div>
          <div role="group" aria-labelledby={promptId} className="grid gap-2">
            {order.map((i) => {
              const opt = item.options[i];
              const chosen = sel === i;
              const showCorrect = submitted && i === item.correctIndex;
              const showWrong = submitted && chosen && i !== item.correctIndex;
              return (
                <button
                  key={i}
                  type="button"
                  disabled={submitted}
                  aria-pressed={chosen}
                  onClick={() => setSel(i)}
                  className={cn(
                    'flex items-center justify-between rounded-xl border px-4 py-3 text-left font-medium transition-colors',
                    chosen && !submitted && 'border-primary bg-primary-soft',
                    !chosen && !submitted && 'border-border bg-surface hover:bg-surface-2',
                    showCorrect && 'border-teal bg-teal/15 text-teal',
                    showWrong && 'border-danger bg-danger/15 text-danger',
                    submitted && !showCorrect && !showWrong && 'border-border opacity-60',
                  )}
                >
                  <span>{opt}</span>
                  {showCorrect && <Check size={18} />}
                  {showWrong && <X size={18} />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </Shell>
  );
}

// ── True / False ──────────────────────────────────────────────────────
function TFItem({ item, onDone }: { item: Extract<Exercise, { kind: 'tf' }>; onDone: ItemProps['onDone'] }) {
  const [sel, setSel] = useState<boolean | null>(null);
  return (
    <Shell
      canSubmit={sel !== null}
      explanation={item.explanation}
      evaluate={() => ({ correct: sel === item.answer, correctText: item.answer ? tt('ex.trueTr') : tt('ex.falseTr') })}
      onDone={onDone}
    >
      {(submitted) => (
        <div className="space-y-3">
          {item.textDe && (
            <div className="flex items-start gap-2 rounded-xl bg-surface-2 p-3">
              <SpeakButton text={item.textDe} size={16} />
              <p className="text-sm font-medium">{item.textDe}</p>
            </div>
          )}
          <p className="text-[15px] font-medium">{item.statement}</p>
          <div className="grid grid-cols-2 gap-2">
            {[true, false].map((val) => (
              <button
                key={String(val)}
                type="button"
                disabled={submitted}
                aria-pressed={sel === val}
                onClick={() => setSel(val)}
                className={cn(
                  'rounded-xl border px-4 py-3 font-semibold transition-colors',
                  sel === val && !submitted && 'border-primary bg-primary-soft',
                  sel !== val && !submitted && 'border-border bg-surface hover:bg-surface-2',
                  submitted && val === item.answer && 'border-teal bg-teal/15 text-teal',
                  submitted && sel === val && val !== item.answer && 'border-danger bg-danger/15 text-danger',
                )}
              >
                {val ? tt('ex.trueTr') : tt('ex.falseTr')}
              </button>
            ))}
          </div>
        </div>
      )}
    </Shell>
  );
}

// ── Translation / Dictation (text input) ──────────────────────────────
function TextInputItem({
  prompt,
  answer,
  alts,
  hint,
  audioText,
  tr,
  onDone,
}: {
  prompt: React.ReactNode;
  answer: string;
  alts?: string[];
  hint?: string;
  audioText?: string;
  tr?: string;
  onDone: ItemProps['onDone'];
}) {
  const [val, setVal] = useState('');
  return (
    <Shell
      canSubmit={!!val.trim()}
      evaluate={() => ({ correct: checkAnswer(val, answer, alts), correctText: answer })}
      onDone={onDone}
    >
      {(submitted) => (
        <div className="space-y-2">
          {prompt}
          {audioText && <AudioPrompt text={audioText} label={tt('ex.listenAgain')} />}
          <input
            value={val}
            disabled={submitted}
            autoComplete="off"
            autoCapitalize="off"
            onChange={(e) => setVal(e.target.value)}
            placeholder={tt('ex.typeAnswer')}
            className="input"
            aria-label={tt('ex.answerAria')}
          />
          {hint && <HintToggle hint={hint} />}
          {submitted && tr && (
            <p className="text-sm text-muted">{tt('ex.meaning', { t: tr })}</p>
          )}
        </div>
      )}
    </Shell>
  );
}

// ── Matching (tap to connect) ─────────────────────────────────────────
function MatchItem({ item, onDone }: { item: Extract<Exercise, { kind: 'match' }>; onDone: ItemProps['onDone'] }) {
  const rights = useMemo(() => shuffle(item.pairs.map((p) => p.right)), [item]);
  const [selLeft, setSelLeft] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({});

  function pick(left: string, right: string) {
    setMatches((m) => {
      const next = { ...m };
      // remove any existing pairing that used this right
      for (const k of Object.keys(next)) if (next[k] === right) delete next[k];
      next[left] = right;
      return next;
    });
    setSelLeft(null);
  }

  return (
    <Shell
      canSubmit={Object.keys(matches).length === item.pairs.length}
      evaluate={() => ({
        correct: item.pairs.every((p) => matches[p.left] === p.right),
        correctText: item.pairs.map((p) => `${p.left} = ${p.right}`).join(' · '),
      })}
      onDone={onDone}
    >
      {(submitted) => (
        <div className="space-y-2">
          {item.promptMd && <MarkdownLite text={item.promptMd} className="text-sm font-medium" />}
          <p className="text-xs text-muted">{tt('ex.matchHint')}</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-2">
              {item.pairs.map((p) => {
                const matched = matches[p.left];
                const ok = submitted && matched === p.right;
                const bad = submitted && matched && matched !== p.right;
                return (
                  <button
                    key={p.left}
                    type="button"
                    disabled={submitted}
                    aria-pressed={selLeft === p.left}
                    onClick={() => setSelLeft(p.left)}
                    className={cn(
                      'flex w-full items-center justify-between gap-1 rounded-xl border px-3 py-2.5 text-left text-sm font-medium transition-colors',
                      selLeft === p.left && 'border-primary bg-primary-soft',
                      selLeft !== p.left && !matched && 'border-border bg-surface',
                      matched && !submitted && 'border-info bg-info/10',
                      ok && 'border-teal bg-teal/15 text-teal',
                      bad && 'border-danger bg-danger/15 text-danger',
                    )}
                  >
                    <span>{p.left}</span>
                    {matched && <span className="text-xs text-muted">→ {matched}</span>}
                  </button>
                );
              })}
            </div>
            <div className="space-y-2">
              {rights.map((r) => {
                const used = Object.values(matches).includes(r);
                return (
                  <button
                    key={r}
                    type="button"
                    disabled={submitted || !selLeft}
                    onClick={() => selLeft && pick(selLeft, r)}
                    className={cn(
                      'w-full rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors',
                      used ? 'border-border bg-surface-2 text-muted' : 'border-border bg-surface hover:bg-surface-2',
                      !selLeft && !submitted && 'opacity-70',
                    )}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}

// ── Word order ────────────────────────────────────────────────────────
function OrderItem({ item, onDone }: { item: Extract<Exercise, { kind: 'order' }>; onDone: ItemProps['onDone'] }) {
  const pool = useMemo(() => shuffle([...item.words, ...(item.extra ?? [])].map((w, i) => ({ w, i }))), [item]);
  const [chosen, setChosen] = useState<{ w: string; i: number }[]>([]);
  const remaining = pool.filter((p) => !chosen.some((c) => c.i === p.i));

  return (
    <Shell
      canSubmit={chosen.length === item.words.length}
      evaluate={() => ({ correct: [item.answer, ...(item.alts ?? [])].some((a) => sameSentence(chosen.map((c) => c.w).join(' '), a)), correctText: item.answer })}
      onDone={onDone}
    >
      {(submitted) => (
        <div className="space-y-3">
          {item.promptMd && <MarkdownLite text={item.promptMd} className="text-sm font-medium" />}
          {item.audioText && <AudioPrompt text={item.audioText} />}
          <div className="flex min-h-[62px] flex-wrap gap-2 rounded-xl border border-dashed border-border bg-surface-2 p-2">
            {chosen.length === 0 && <span className="self-center px-2 text-sm text-muted">{tt('ex.orderHint')}</span>}
            {chosen.map((c, idx) => (
              <button
                key={c.i}
                type="button"
                disabled={submitted}
                onClick={() => setChosen((cs) => cs.filter((_, j) => j !== idx))}
                className="min-h-[44px] rounded-lg border border-primary/40 bg-primary-soft px-3.5 text-base font-medium"
              >
                {c.w}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {remaining.map((p) => (
              <button
                key={p.i}
                type="button"
                disabled={submitted || chosen.length === item.words.length}
                onClick={() => setChosen((cs) => [...cs, p])}
                className="min-h-[44px] rounded-lg border border-border bg-surface px-3.5 text-base font-medium hover:bg-surface-2 disabled:opacity-50"
              >
                {p.w}
              </button>
            ))}
          </div>
        </div>
      )}
    </Shell>
  );
}

// ── Hata avcısı: yanlış kelimeyi bul, düzelt ──────────────────────────
function SpotItem({ item, onDone }: { item: SpotError; onDone: ItemProps['onDone'] }) {
  const tokens = useMemo(() => spotTokens(item.sentence), [item]);
  const [picked, setPicked] = useState<number | null>(null);
  const [fix, setFix] = useState('');
  const options = useMemo(() => item.wrong && shuffle([item.fix, ...item.wrong]), [item]);
  const inputId = useId();
  return (
    <Shell
      canSubmit={picked !== null && fix.trim().length > 0}
      evaluate={() => ({ correct: checkSpot(item, picked, fix), correctText: spotCorrected(item) })}
      explanation={item.explanation}
      onDone={onDone}
    >
      {(submitted) => (
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">{tt('ex.spotTitle')}</p>
          {item.promptMd && <MarkdownLite text={item.promptMd} className="text-sm font-medium" />}
          <p className="text-xs text-muted">{tt(options ? 'ex.spotPick' : 'ex.spotHint')}</p>
          <div lang="de" className="flex flex-wrap gap-1.5 rounded-xl bg-surface-2 p-3">
            {tokens.map((t, i) => {
              const isPicked = picked === i;
              const ok = submitted && i === item.wrongIndex;
              const bad = submitted && isPicked && i !== item.wrongIndex;
              return (
                <button
                  key={i}
                  type="button"
                  disabled={submitted}
                  aria-pressed={isPicked}
                  onClick={() => {
                    setPicked(i);
                    if (!options) setFix(t.word);
                  }}
                  className={cn(
                    'rounded-lg border px-2.5 py-1.5 text-base font-medium transition-colors',
                    !isPicked && !ok && 'border-border bg-surface hover:bg-surface-2',
                    isPicked && !submitted && 'border-primary bg-primary-soft',
                    ok && 'border-teal bg-teal/15 text-teal',
                    bad && 'border-danger bg-danger/15 text-danger line-through',
                  )}
                >
                  {t.lead}
                  {ok ? (
                    <>
                      <span className="line-through opacity-70">{t.word}</span> → {item.fix}
                    </>
                  ) : (
                    t.word
                  )}
                  {t.trail}
                </button>
              );
            })}
          </div>
          {picked !== null && options && (
            <div role="group" aria-labelledby={inputId} className="space-y-1.5">
              <p id={inputId} className="text-xs font-semibold text-muted">{tt('ex.spotFix')}</p>
              <div className="flex flex-wrap gap-2">
                {options.map((o) => (
                  <button key={o} type="button" lang="de" disabled={submitted} aria-pressed={fix === o} onClick={() => setFix(o)} className={cn('min-h-[44px] rounded-lg border px-4 text-base font-medium', fix === o ? 'border-primary bg-primary-soft' : 'border-border bg-surface hover:bg-surface-2')}>
                    {o}
                  </button>
                ))}
              </div>
            </div>
          )}
          {picked !== null && !options && (
            <div className="space-y-1">
              <label htmlFor={inputId} className="text-xs font-semibold text-muted">
                {tt('ex.spotFix')}
              </label>
              <input
                id={inputId}
                lang="de"
                value={fix}
                disabled={submitted}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                onChange={(e) => setFix(e.target.value)}
                className="input"
              />
            </div>
          )}
        </div>
      )}
    </Shell>
  );
}

// ── Kategorilere ayır ─────────────────────────────────────────────────
function SortItemView({ item, onDone }: { item: SortItems; onDone: ItemProps['onDone'] }) {
  const pool = useMemo(() => shuffle(item.items.map((x, i) => ({ ...x, i }))), [item]);
  const [sel, setSel] = useState<number | null>(null);
  const [placed, setPlaced] = useState<Record<number, number>>({});
  const unplaced = pool.filter((p) => placed[p.i] === undefined);
  return (
    <Shell
      canSubmit={Object.keys(placed).length === item.items.length}
      evaluate={() => ({
        correct: item.items.every((x, i) => placed[i] === x.bucket),
        correctText: item.buckets.map((b, bi) => `${b}: ${item.items.filter((x) => x.bucket === bi).map((x) => x.text).join(', ')}`).join(' · '),
      })}
      explanation={item.explanation}
      onDone={onDone}
    >
      {(submitted) => (
        <div className="space-y-3">
          {item.promptMd && <MarkdownLite text={item.promptMd} className="text-sm font-medium" />}
          <p className="text-xs text-muted">{tt('ex.sortHint')}</p>
          <div className="flex min-h-[44px] flex-wrap gap-2">
            {unplaced.map((p) => (
              <button
                key={p.i}
                type="button"
                disabled={submitted}
                aria-pressed={sel === p.i}
                onClick={() => setSel(p.i)}
                className={cn(
                  'rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors',
                  sel === p.i ? 'border-primary bg-primary-soft' : 'border-border bg-surface hover:bg-surface-2',
                )}
              >
                {p.text}
              </button>
            ))}
          </div>
          <div className={cn('grid gap-2', item.buckets.length === 2 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-3')}>
            {item.buckets.map((b, bi) => (
              <div key={bi} className="rounded-xl border border-border bg-surface-2 p-2">
                <button
                  type="button"
                  disabled={submitted || sel === null}
                  onClick={() => {
                    if (sel === null) return;
                    setPlaced((m) => ({ ...m, [sel]: bi }));
                    setSel(null);
                  }}
                  className={cn(
                    'mb-2 w-full rounded-lg border px-2 py-2 text-sm font-bold',
                    sel !== null && !submitted ? 'border-primary bg-primary-soft' : 'border-border bg-surface',
                  )}
                >
                  {b}
                </button>
                <div className="flex flex-wrap gap-1.5">
                  {pool
                    .filter((p) => placed[p.i] === bi)
                    .map((p) => {
                      const ok = submitted && p.bucket === bi;
                      const bad = submitted && p.bucket !== bi;
                      return (
                        <button
                          key={p.i}
                          type="button"
                          disabled={submitted}
                          aria-label={tt('ex.sortUndo', { w: p.text })}
                          onClick={() =>
                            setPlaced((m) => {
                              const next = { ...m };
                              delete next[p.i];
                              return next;
                            })
                          }
                          className={cn(
                            'rounded-md border px-2 py-1 text-sm',
                            !submitted && 'border-info bg-info/10',
                            ok && 'border-teal bg-teal/15 text-teal',
                            bad && 'border-danger bg-danger/15 text-danger',
                          )}
                        >
                          {p.text}
                        </button>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Shell>
  );
}

// ── Dinle ve söyle ────────────────────────────────────────────────────
/** Telaffuz puanı bu eşiğin üstündeyse cevap doğru sayılır (kelime eşleşmesi kaba olduğu için yumuşak). */
export const SPEAK_PASS = 60;

function SpeakItemView({ item, onDone }: { item: SpeakItem; onDone: ItemProps['onDone'] }) {
  const pron = usePronunciationPractice(item.text);
  const [typed, setTyped] = useState(false);
  const sentence = useMemo<WordOrder>(
    () => ({ kind: 'order', promptMd: item.tr ? `"${item.tr}"` : undefined, words: item.text.split(' '), answer: item.text, audioText: item.fromMemory ? undefined : item.text }),
    [item],
  );
  if ((!pron.supported || typed) && item.tiles) return <OrderItem item={sentence} onDone={onDone} />;
  if (!pron.supported || typed) {
    // Mikrofon/konuşma tanıma yoksa: aynı cümleyi yazarak üret (nesnel kontrol).
    return (
      <TextInputItem
        prompt={
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{tt('ex.speakTypeTitle')}</p>
            {item.tr && <p className="text-lg font-semibold">{item.tr}</p>}
          </div>
        }
        answer={item.text}
        audioText={item.fromMemory ? undefined : item.text}
        onDone={onDone}
      />
    );
  }
  const done = pron.score !== null;
  const passed = done && (pron.score ?? 0) >= SPEAK_PASS;
  const showText = !item.fromMemory || done;
  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{tt(item.fromMemory ? 'ex.speakMemoryTitle' : 'ex.speakTitle')}</p>
      {item.tr && <p className="text-sm text-muted">{item.tr}</p>}
      <div className="flex items-center gap-3 rounded-xl bg-surface-2 p-3">
        {showText ? (
          <>
            <SpeakButton text={item.text} size={18} />
            <p lang="de" className="flex-1 text-lg font-semibold">
              {item.text}
            </p>
          </>
        ) : (
          <p className="flex-1 text-sm text-muted">{tt('ex.speakMemoryHint')}</p>
        )}
        <PronunciationMicButton state={pron} />
      </div>
      <PronunciationFeedback state={pron} />
      {done ? (
        <Button full size="lg" onClick={() => onDone(passed)}>
          {tt('ex.continue')}
        </Button>
      ) : (
        <button type="button" onClick={() => setTyped(true)} className="w-full text-center text-sm font-medium text-muted underline">
          {tt(item.tiles ? 'ex.speakTilesInstead' : 'ex.speakTypeInstead')}
        </button>
      )}
    </div>
  );
}

// ── Dialogue complete ─────────────────────────────────────────────────
function DialogueCompleteItem({ item, onDone }: { item: DialogueComplete; onDone: ItemProps['onDone'] }) {
  const blanks = item.lines.filter(isBlankLine);
  const [vals, setVals] = useState<string[]>(() => blanks.map(() => ''));
  let blankIdx = -1;
  return (
    <Shell
      canSubmit={vals.every((v) => v.trim())}
      evaluate={() => ({
        correct: blanks.every((b, i) => checkAnswer(vals[i] ?? '', b.answer, b.alts)),
        correctText: blanks.map((b) => b.answer).join(' · '),
      })}
      onDone={onDone}
    >
      {(submitted) => (
        <div className="space-y-2">
          {item.promptMd && <MarkdownLite text={item.promptMd} className="text-sm font-medium" />}
          <div className="space-y-2 rounded-xl bg-surface-2 p-3">
            {item.lines.map((l, i) => {
              if (isBlankLine(l)) {
                blankIdx += 1;
                const bi = blankIdx;
                return (
                  <div key={i} className="space-y-1">
                    <input
                      value={vals[bi]}
                      disabled={submitted}
                      onChange={(e) => setVals((v) => v.map((x, j) => (j === bi ? e.target.value : x)))}
                      placeholder={tt('ex.typeAnswer')}
                      className="input py-2"
                      aria-label={tt('ex.dialogAria')}
                    />
                    {l.tr && <p className="text-xs text-muted">({l.tr})</p>}
                  </div>
                );
              }
              return (
                <div key={i} className="flex items-start gap-2">
                  <SpeakButton text={l.de} size={15} />
                  <div>
                    <span className="text-xs font-bold uppercase text-primary">{l.speaker}: </span>
                    <span className="font-medium">{l.de}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </Shell>
  );
}

export function ExerciseItemView({ item, onDone, shuffleSeed }: ItemProps) {
  return (
    <CurrentItem.Provider value={item}>
      <ExerciseSwitch item={item} onDone={onDone} shuffleSeed={shuffleSeed} />
    </CurrentItem.Provider>
  );
}

function ExerciseSwitch({ item, onDone, shuffleSeed }: ItemProps) {
  switch (item.kind) {
    case 'fill':
      return <FillItem item={item} onDone={onDone} />;
    case 'mc':
      return <MCItem item={item} onDone={onDone} shuffleSeed={shuffleSeed} />;
    case 'tf':
      return <TFItem item={item} onDone={onDone} />;
    case 'match':
      return <MatchItem item={item} onDone={onDone} />;
    case 'order':
      return <OrderItem item={item} onDone={onDone} />;
    case 'dialogue-complete':
      return <DialogueCompleteItem item={item} onDone={onDone} />;
    case 'spot':
      return <SpotItem item={item} onDone={onDone} />;
    case 'sort':
      return <SortItemView item={item} onDone={onDone} />;
    case 'speak':
      return <SpeakItemView item={item} onDone={onDone} />;
    case 'translate':
      return (
        <TextInputItem
          prompt={
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                {item.direction === 'tr-de' ? tt('ex.toDe') : tt('ex.toTr')}
              </p>
              <p className="text-lg font-semibold">{item.prompt}</p>
            </div>
          }
          answer={item.answer}
          alts={item.alts}
          hint={item.hint}
          onDone={onDone}
        />
      );
    case 'dictation':
      return (
        <TextInputItem
          prompt={
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{tt('ex.dictation')}</p>
            </div>
          }
          answer={item.answer}
          audioText={item.audioText}
          tr={item.tr}
          onDone={onDone}
        />
      );
    default:
      return null;
  }
}
