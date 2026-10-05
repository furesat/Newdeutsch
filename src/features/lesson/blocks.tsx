import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, AlertTriangle, RotateCcw, Target, Mic, MessageSquareQuote, MessagesSquare, BookOpen, Layers } from 'lucide-react';
import type {
  VocabBlock,
  GrammarBlock,
  GrammarTable,
  DialogueBlock,
  ReadingBlock,
  CultureNote,
  FlashcardBlock,
  SpeakingBlock,
  TaskBlock,
} from '@/types/content';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { MarkdownLite } from '@/components/ui/MarkdownLite';
import { Card, Chip } from '@/components/ui/primitives';
import { articleColor, cn } from '@/lib/utils';
import { listenOnce, recognitionSupported } from '@/lib/tts';
import { scorePronunciation, type PronResult } from '@/lib/pronunciation';
import {
  assessAzurePronunciation,
  azurePronunciationSupported,
  startPronunciationRecording,
  type AzurePronunciationResult,
  type PronunciationCaptureError,
  type PronunciationRecording,
} from '@/lib/azurePronunciation';
import { useStore } from '@/store/useStore';
import { cardFromVocabItem } from '@/lib/cards';
import { upsertCards } from '@/lib/db';
import { WordActionMenu, type WordActionMenuState } from '@/components/WordActionMenu';
import { TappableText } from '@/components/ui/TappableText';
import { safeVocabularyId } from '@/lib/vocabulary';
import { formatPct, getLang, translate, type MessageKey } from '@/i18n';
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

/** Başlık başındaki dekoratif emoji (🟦, 🟩 …) yerine tasarımın renk çubuğu kullanılır. */
function stripLeadingEmoji(s: string): string {
  return s.replace(/^(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|[\u{1F7E0}-\u{1F7EB}\u2B1B\u2B1C\uFE0F\u200D])+\s*/u, '');
}

function TranslationText({ children }: { children: string }) {
  const show = useStore((s) => s.settings.showTranslation);
  const [reveal, setReveal] = useState(false);
  if (show) return <span className="text-sm text-muted">{children}</span>;
  return (
    <button
      type="button"
      onClick={() => setReveal((r) => !r)}
      className="text-left text-sm text-muted underline decoration-dotted underline-offset-4"
    >
      {reveal ? children : tt('blk.showTr')}
    </button>
  );
}

export function VocabBlockView({ block, moduleId }: { block: VocabBlock; moduleId: string }) {
  const favorites = useStore((s) => s.settings.favorites);
  const saveToVocabulary = useStore((s) => s.saveWord);
  const removeWord = useStore((s) => s.removeWord);
  const [menuWord, setMenuWord] = useState<WordActionMenuState | null>(null);
  const longPressTimer = useRef<number>();
  function saveWord(de: string, isFavorite: boolean) {
    const item = block.items.find((it) => it.de === de);
    if (!item?.tr) return;
    if (isFavorite) {
      removeWord(de);
      return;
    }
    saveToVocabulary({
      id: safeVocabularyId('A1', moduleId, item.de),
      de: item.de,
      tr: item.tr,
      pron: item.pron,
      article: item.article,
      plural: item.plural,
      source: `A1 · ${moduleId}`,
      level: 'A1',
      example: item.example,
    });
    void upsertCards([cardFromVocabItem(item, moduleId)]);
  }

  function cancelLongPress() {
    if (longPressTimer.current) window.clearTimeout(longPressTimer.current);
    longPressTimer.current = undefined;
  }

  return (
    <section>
      {block.title && (
        <h3 className="mb-2 flex items-center gap-2 text-lg font-bold">
          <span className="block-accent h-5 w-1.5 rounded-full bg-primary" aria-hidden /> {stripLeadingEmoji(block.title)}
        </h3>
      )}
      <ul className="space-y-2">
        {block.items.map((it) => {
          const fav = favorites.some((f) => f.trim().toLowerCase() === it.de.trim().toLowerCase());
          return (
            <Card
              key={it.de}
              className="flex items-center gap-3 p-3"
              onContextMenu={(e) => {
                e.preventDefault();
                cancelLongPress();
                setMenuWord({ de: it.de, tr: it.tr, pron: it.pron, article: it.article, source: `A1 · ${moduleId}`, example: it.example, level: 'A1', isFavorite: fav });
              }}
              onPointerDown={(e) => {
                if (e.pointerType === 'mouse' && e.button !== 0) return;
                cancelLongPress();
                longPressTimer.current = window.setTimeout(
                  () => setMenuWord({ de: it.de, tr: it.tr, pron: it.pron, article: it.article, source: `A1 · ${moduleId}`, example: it.example, level: 'A1', isFavorite: fav }),
                  450,
                );
              }}
              onPointerUp={cancelLongPress}
              onPointerCancel={cancelLongPress}
              onPointerLeave={cancelLongPress}
            >
              <SpeakButton text={it.example?.de ?? it.de} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  {it.article && (
                    <span className={cn('text-sm font-bold', articleColor(it.article))}>{it.article}</span>
                  )}
                  <span className="font-semibold">{it.de.replace(/^(der|die|das)\s/, '')}</span>
                  {it.pron && <span className="text-xs text-muted">[{it.pron}]</span>}
                </div>
                <div className="text-sm text-muted">{it.tr}</div>
                {it.example && (
                  <div className="mt-1 text-xs italic text-muted">
                    {it.example.de} — {it.example.tr}
                  </div>
                )}
                {it.plural && <div className="text-xs text-muted">{tt('blk.plural', { p: it.plural })}</div>}
              </div>
              <button
                type="button"
                aria-label={fav ? tt('song.favRemove') : tt('song.favAdd')}
                onClick={() => saveWord(it.de, fav)}
                className={cn('p-1 transition-colors', fav ? 'text-warn' : 'text-muted hover:text-warn')}
              >
                <Star size={18} fill={fav ? 'currentColor' : 'none'} />
              </button>
            </Card>
          );
        })}
      </ul>
      <WordActionMenu
        word={menuWord}
        onClose={() => setMenuWord(null)}
        onAdd={(word) => {
          saveWord(word.de, favorites.some((f) => f.trim().toLowerCase() === word.de.trim().toLowerCase()));
          setMenuWord(null);
        }}
      />
    </section>
  );
}

function TableView({ table }: { table: GrammarTable }) {
  return (
    <div className="grammar-table overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-surface-2">
            {table.headers.map((h, i) => (
              <th key={i} className="px-3 py-2 text-left font-bold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, ri) => (
            <tr key={ri} className="border-t border-border">
              {row.map((cell, ci) => (
                <td key={ci} className={cn('px-3 py-2', ci === 0 && 'font-medium')}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function GrammarBlockView({ block, source }: { block: GrammarBlock; source?: string }) {
  return (
    <section className="space-y-3">
      <h3 className="flex items-center gap-2 text-lg font-bold text-info">
        <span className="block-accent h-5 w-1.5 shrink-0 rounded-full bg-info" aria-hidden /> {stripLeadingEmoji(block.title)}
      </h3>
      <MarkdownLite text={block.explanationMd} className="text-[15px]" />
      {block.tables?.map((t, i) => <TableView key={i} table={t} />)}
      {block.examples.length > 0 && (
        <Card className="space-y-2 bg-surface-2">
          {block.examples.map((ex, i) => (
            <div key={i} className="flex items-start gap-2">
              <SpeakButton text={ex.de} size={16} />
              <div>
                <div className="font-medium"><TappableText text={ex.de} source={source} /></div>
                <TranslationText>{ex.tr}</TranslationText>
              </div>
            </div>
          ))}
        </Card>
      )}
      {block.pitfalls && block.pitfalls.length > 0 && (
        <div className="rounded-xl border border-warn/40 bg-warn/10 p-3">
          <div className="mb-1 flex items-center gap-1.5 font-bold text-warn">
            <AlertTriangle size={16} /> {tt('blk.pitfalls')}
          </div>
          <ul className="space-y-1 text-sm">
            {block.pitfalls.map((p, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-warn" aria-hidden />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export function DialogueBlockView({ block, source }: { block: DialogueBlock; source?: string }) {
  const speakers = [...new Set(block.lines.map((l) => l.speaker))];
  return (
    <section className="space-y-2">
      <h3 className="flex items-center gap-2 text-lg font-bold">
        <MessagesSquare size={20} className="text-muted" aria-hidden /> Diyalog
      </h3>
      {block.situation && (
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <Chip className="bg-surface-2">{block.situation}</Chip>
          {block.register && (
            <Chip className={block.register === 'formell' ? 'bg-info/15 text-info' : 'bg-teal/15 text-teal'}>
              {block.register === 'formell' ? tt('blk.formal') : tt('blk.informal')}
            </Chip>
          )}
        </div>
      )}
      <ol className="space-y-2.5 pt-1">
        {block.lines.map((l, i) => {
          const right = speakers.indexOf(l.speaker) % 2 === 1;
          return (
            <li key={i} className={cn('flex items-end gap-2', right && 'flex-row-reverse')}>
              <span
                className={cn('dialogue-avatar grid h-8 w-8 shrink-0 place-items-center rounded-full text-[12px] font-bold text-white', right ? 'dialogue-avatar-b' : 'dialogue-avatar-a')}
                aria-hidden
              >
                {l.speaker.trim().charAt(0).toUpperCase()}
              </span>
              <div className={cn('dialogue-bubble min-w-0 max-w-[85%] rounded-2xl border border-border bg-surface px-3.5 py-2.5', right ? 'dialogue-bubble-b rounded-br-md' : 'rounded-bl-md')}>
                <div className="flex items-center justify-between gap-2">
                  <span lang="de" className="text-[11px] font-bold uppercase tracking-wide text-muted">{l.speaker}</span>
                  <SpeakButton text={l.de} size={15} className="-my-1 -mr-1.5" />
                </div>
                <div lang="de" className="font-medium"><TappableText text={l.de} source={source} /></div>
                <TranslationText>{l.tr}</TranslationText>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function ReadingBlockView({ block, source }: { block: ReadingBlock; source?: string }) {
  return (
    <section className="space-y-3">
      <h3 className="flex items-center gap-2 text-lg font-bold">
        <BookOpen size={20} className="text-muted" aria-hidden /> {block.title ?? tt('blk.reading')}
      </h3>
      <Card className="space-y-2">
        <div className="flex items-start gap-2">
          <SpeakButton text={block.textDe} size={16} />
          <p className="font-medium leading-relaxed"><TappableText text={block.textDe} source={source} /></p>
        </div>
        {block.textTr && <TranslationText>{block.textTr}</TranslationText>}
      </Card>
      <div className="space-y-2">
        {block.questions.map((q, i) => (
          <details key={i} className="rounded-xl border border-border bg-surface p-3">
            <summary className="cursor-pointer font-medium">{q.q}</summary>
            <p className="mt-2 text-sm text-teal">{q.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function CultureNoteView({ block }: { block: CultureNote }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-info/30 bg-info/10">
      <div className="flex items-center gap-2 bg-info/15 px-4 py-2">
        <span className="flex h-4 w-6 shrink-0 flex-col overflow-hidden rounded-[3px] ring-1 ring-black/10" role="img" aria-label={tt('blk.austria')}>
          <span className="flex-1 bg-[#C8102E]" />
          <span className="flex-1 bg-white" />
          <span className="flex-1 bg-[#C8102E]" />
        </span>
        <span className="font-bold text-info">{tt('blk.austriaNote', { t: block.title })}</span>
      </div>
      <div className="p-4">
        <MarkdownLite text={block.bodyMd} className="text-sm" />
      </div>
    </section>
  );
}

export function FlashcardBlockView({ block }: { block: FlashcardBlock }) {
  return (
    <section className="space-y-2">
      <h3 className="flex items-center gap-2 text-lg font-bold">
        <Layers size={20} className="text-muted" aria-hidden /> {tt('blk.cards')}
      </h3>
      <div className="grid gap-2">
        {block.cards.map((c, i) => (
          <FlipCard key={i} front={c.front} back={c.back} />
        ))}
      </div>
    </section>
  );
}

function FlipCard({ front, back }: { front: string; back: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className="relative h-24 w-full text-left [perspective:1000px]"
      aria-label={`Kart: ${front}`}
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="absolute inset-0 flex items-center justify-between gap-2 rounded-2xl border border-border bg-surface p-4 [backface-visibility:hidden]">
          <span className="font-semibold">{front}</span>
          <RotateCcw size={16} className="text-muted" />
        </div>
        <div className="absolute inset-0 flex items-center gap-2 rounded-2xl border border-primary/40 bg-primary-soft p-4 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <SpeakButton text={back.replace(/\[.*?\]/g, '')} size={16} />
          <span className="font-medium">{back}</span>
        </div>
      </motion.div>
    </button>
  );
}

export function TaskBlockView({ block }: { block: TaskBlock }) {
  return (
    <section className="rounded-2xl border border-primary/30 bg-primary-soft p-4">
      <div className="mb-1 flex items-center gap-2 font-bold text-primary">
        <Target size={18} /> {tt('blk.task')}
      </div>
      <p className="text-sm">{block.instruction}</p>
    </section>
  );
}

export function SpeakingBlockView({ block }: { block: SpeakingBlock }) {
  const supported = recognitionSupported() || azurePronunciationSupported();
  return (
    <section className="space-y-3">
      <h3 className="flex items-center gap-2 text-lg font-bold text-teal">
        <MessageSquareQuote size={20} /> {tt('blk.speaking')}
      </h3>
      <Card className="space-y-3 border-teal/30 bg-teal/5">
        <p className="text-[15px]">{block.prompt}</p>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            {tt('blk.examples')}{supported && tt('blk.micHint')}
          </p>
          {block.modelPhrases.map((p, i) => {
            const eq = p.indexOf(' = ');
            const de = eq === -1 ? p : p.slice(0, eq).trim();
            const tr = eq === -1 ? null : p.slice(eq + 3).trim();
            return <ModelPhraseRow key={i} de={de} tr={tr} supported={supported} />;
          })}
        </div>
        {!supported && (
          <p className="text-xs text-muted">
            {tt('blk.noMic')}
          </p>
        )}
      </Card>
    </section>
  );
}

/** Küçük dolan halka (0–100), puan rengini taşır. */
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

function ModelPhraseRow({ de, tr, supported }: { de: string; tr: string | null; supported: boolean }) {
  const accent = useStore((st) => st.settings.ttsAccent);
  const [listening, setListening] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<PronResult | null>(null);
  const [azureResult, setAzureResult] = useState<AzurePronunciationResult | null>(null);
  const [captureError, setCaptureError] = useState<PronunciationCaptureError['code'] | 'azure' | null>(null);
  const stopRecRef = useRef<(() => void) | null>(null);
  const azureRecRef = useRef<PronunciationRecording | null>(null);
  const azureUnavailableRef = useRef(false);
  const finishRunningRef = useRef(false);

  async function finishAzureRecording() {
    const active = azureRecRef.current;
    if (!active || finishRunningRef.current) return;
    finishRunningRef.current = true;
    azureRecRef.current = null;
    setListening(false);
    setAnalyzing(true);
    try {
      const blob = await active.stop();
      if (blob.size < 1000) throw new Error('empty audio');
      const assessed = await assessAzurePronunciation(de, blob);
      setAzureResult(assessed);
      setCaptureError(null);
    } catch {
      // If the server/Azure path fails, keep the lesson usable. The next tap
      // uses the existing device/Web Speech text-match scorer instead.
      azureUnavailableRef.current = true;
      setCaptureError('azure');
    } finally {
      finishRunningRef.current = false;
      setAnalyzing(false);
    }
  }

  useEffect(() => () => {
    stopRecRef.current?.();
    const active = azureRecRef.current;
    azureRecRef.current = null;
    if (active) void active.stop().catch(() => {});
  }, []);

  function startFallbackRecognition() {
    stopRecRef.current?.();
    setListening(true);
    stopRecRef.current = listenOnce(
      (said) => {
        setResult(scorePronunciation(said, de));
        setCaptureError(null);
        setListening(false);
        stopRecRef.current = null;
      },
      () => {
        setCaptureError('unsupported');
        setListening(false);
        stopRecRef.current = null;
      },
      accent,
    );
  }

  async function practice() {
    if (analyzing) return;

    if (azureRecRef.current) {
      await finishAzureRecording();
      return;
    }

    setResult(null);
    setAzureResult(null);
    setCaptureError(null);

    if (azurePronunciationSupported() && !azureUnavailableRef.current) {
      try {
        const recording = await startPronunciationRecording({
          maxMs: 8_000,
          onAutoStop: () => void finishAzureRecording(),
        });
        azureRecRef.current = recording;
        setListening(true);
        return;
      } catch (error) {
        const code = (error as PronunciationCaptureError | null)?.code;
        setCaptureError(code ?? 'unsupported');
        if (code === 'permission-denied' || code === 'no-device' || code === 'device-busy') return;
        azureUnavailableRef.current = true;
      }
    }

    if (recognitionSupported()) {
      startFallbackRecognition();
    } else {
      setCaptureError('unsupported');
    }
  }

  const score = azureResult?.pronunciationScore ?? result?.score ?? null;
  const micLabel = analyzing
    ? tt('blk.pronAnalyzing')
    : listening
      ? tt('blk.pronStop')
      : tt('song.sayScore');

  return (
    <div className="rounded-xl bg-surface p-2.5 md:p-3">
      <div className="flex items-start gap-2.5">
        <SpeakButton text={de} size={16} />
        <span className="min-w-0 flex-1">
          <span className="font-medium">
            {azureResult?.words?.length ? (
              azureResult.words.map((w, i) => {
                const ok = (w.accuracyScore ?? 0) >= 70 && w.errorType !== 'Mispronunciation';
                return (
                  <span
                    key={`${w.word}-${i}`}
                    title={w.accuracyScore === null ? undefined : `${w.accuracyScore}/100`}
                    className={cn(
                      ok ? 'text-text' : 'text-danger underline decoration-wavy underline-offset-2',
                    )}
                  >
                    {w.word}
                    {i < azureResult.words.length - 1 ? ' ' : ''}
                  </span>
                );
              })
            ) : result ? (
              result.words.map((w, i) => (
                <span
                  key={i}
                  className={cn(
                    w.matched ? 'text-text' : 'text-danger underline decoration-wavy underline-offset-2',
                  )}
                >
                  {w.word}
                  {i < result.words.length - 1 ? ' ' : ''}
                </span>
              ))
            ) : (
              de
            )}
          </span>
          {tr && <span className="block text-sm text-muted">{tr}</span>}
        </span>

        {supported && (
          <button
            type="button"
            aria-label={micLabel}
            title={micLabel}
            onClick={practice}
            disabled={analyzing}
            className={cn(
              'grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/50',
              listening
                ? 'animate-pulse border-danger/40 bg-danger/10 text-danger'
                : analyzing
                  ? 'cursor-wait border-info/40 bg-info/10 text-info'
                  : 'bg-surface-2 text-muted hover:border-teal/40 hover:bg-teal/10 hover:text-teal',
            )}
          >
            <Mic size={18} />
          </button>
        )}
      </div>

      {(score !== null || listening || analyzing || captureError) && (
        <div className="ml-8 mt-2 space-y-2 md:ml-9">
          {listening && <p className="text-xs text-muted">{tt('blk.pronRecording')}</p>}
          {analyzing && <p className="text-xs text-muted">{tt('blk.pronAnalyzing')}</p>}

          {score !== null && (
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full py-0.5 pl-0.5 pr-2.5 text-xs font-bold',
                score >= 80 ? 'bg-success/15 text-success' : score >= 60 ? 'bg-warn/15 text-warn' : 'bg-danger/15 text-danger',
              )}
            >
              <ScoreRing value={score} /> {tt('song.pron', { p: formatPct(score, getLang()) })} · {score >= 80 ? tt('blk.great') : score >= 60 ? tt('blk.good') : tt('blk.again')}
            </span>
          )}

          {azureResult && (
            <div className="grid grid-cols-2 gap-1.5 text-[11px] text-muted sm:flex sm:flex-wrap sm:gap-x-3 sm:gap-y-1">
              {azureResult.accuracyScore !== null && <span>{tt('blk.pronAccuracy')} {Math.round(azureResult.accuracyScore)}%</span>}
              {azureResult.fluencyScore !== null && <span>{tt('blk.pronFluency')} {Math.round(azureResult.fluencyScore)}%</span>}
              {azureResult.completenessScore !== null && <span>{tt('blk.pronCompleteness')} {Math.round(azureResult.completenessScore)}%</span>}
              <span className="font-medium text-teal">{tt('blk.pronPhoneme')}</span>
            </div>
          )}

          {azureResult?.words.some((w) => (w.accuracyScore ?? 100) < 70 || w.errorType === 'Mispronunciation') && (
            <div className="space-y-1">
              <p className="text-xs text-muted">{tt('blk.pronWeakHint')}</p>
              {azureResult.words
                .filter((w) => (w.accuracyScore ?? 100) < 70 || w.errorType === 'Mispronunciation')
                .map((w, wi) => (
                  <div key={`${w.word}-weak-${wi}`} className="rounded-lg bg-surface-2 px-2.5 py-2 text-[11px] md:max-w-xl">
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

          {captureError === 'permission-denied' && (
            <p className="text-xs text-danger">{tt('blk.pronPermission')}</p>
          )}
          {captureError === 'no-device' && (
            <p className="text-xs text-danger">{tt('blk.pronNoDevice')}</p>
          )}
          {captureError === 'device-busy' && (
            <p className="text-xs text-warn">{tt('blk.pronBusy')}</p>
          )}
          {captureError === 'azure' && (
            <p className="text-xs text-muted">{tt('blk.pronFallback')}</p>
          )}
          {captureError === 'unsupported' && !result && (
            <p className="text-xs text-muted">{tt('blk.noMic')}</p>
          )}
        </div>
      )}
    </div>
  );
}
