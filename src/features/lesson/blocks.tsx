import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, AlertTriangle, RotateCcw, Target, Mic, MessageSquareQuote } from 'lucide-react';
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
import { useStore } from '@/store/useStore';
import { cardFromVocabItem } from '@/lib/cards';
import { upsertCards } from '@/lib/db';
import { WordActionMenu, type WordActionMenuState } from '@/components/WordActionMenu';
import { TappableText } from '@/components/ui/TappableText';
import { safeVocabularyId } from '@/lib/vocabulary';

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
      {reveal ? children : 'çeviriyi göster'}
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
      {block.title && <h3 className="mb-2 flex items-center gap-2 text-lg font-bold">🟩 {block.title}</h3>}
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
                {it.plural && <div className="text-xs text-muted">çoğul: {it.plural}</div>}
              </div>
              <button
                type="button"
                aria-label={fav ? 'Favoriden çıkar' : 'Favoriye ekle'}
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
    <div className="overflow-x-auto rounded-xl border border-border">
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
      <h3 className="text-lg font-bold text-info">{block.title}</h3>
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
            <AlertTriangle size={16} /> Sık Hatalar
          </div>
          <ul className="space-y-1 text-sm">
            {block.pitfalls.map((p, i) => (
              <li key={i}>⚠️ {p}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export function DialogueBlockView({ block, source }: { block: DialogueBlock; source?: string }) {
  return (
    <section className="space-y-2">
      <h3 className="flex items-center gap-2 text-lg font-bold">💬 Diyalog</h3>
      {block.situation && (
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <Chip className="bg-surface-2">{block.situation}</Chip>
          {block.register && (
            <Chip className={block.register === 'formell' ? 'bg-info/15 text-info' : 'bg-teal/15 text-teal'}>
              {block.register === 'formell' ? 'resmî' : 'samimi'}
            </Chip>
          )}
        </div>
      )}
      <Card className="space-y-3">
        {block.lines.map((l, i) => (
          <div key={i} className="flex items-start gap-2">
            <SpeakButton text={l.de} size={16} />
            <div className="min-w-0">
              <div className="text-xs font-bold uppercase tracking-wide text-primary">{l.speaker}</div>
              <div className="font-medium"><TappableText text={l.de} source={source} /></div>
              <TranslationText>{l.tr}</TranslationText>
            </div>
          </div>
        ))}
      </Card>
    </section>
  );
}

export function ReadingBlockView({ block, source }: { block: ReadingBlock; source?: string }) {
  return (
    <section className="space-y-3">
      <h3 className="flex items-center gap-2 text-lg font-bold">📖 {block.title ?? 'Okuma'}</h3>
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
        <span className="text-lg">🇦🇹</span>
        <span className="font-bold text-info">Avusturya Notu · {block.title}</span>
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
      <h3 className="flex items-center gap-2 text-lg font-bold">🧠 Hatırlatma Kartları</h3>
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
        <Target size={18} /> Mini Görev
      </div>
      <p className="text-sm">{block.instruction}</p>
    </section>
  );
}

export function SpeakingBlockView({ block }: { block: SpeakingBlock }) {
  const supported = recognitionSupported();
  return (
    <section className="space-y-3">
      <h3 className="flex items-center gap-2 text-lg font-bold text-teal">
        <MessageSquareQuote size={20} /> Konuşma Alıştırması
      </h3>
      <Card className="space-y-3 border-teal/30 bg-teal/5">
        <p className="text-[15px]">{block.prompt}</p>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Örnek cümleler{supported && ' · 🎤 söyle, telaffuz puanı al'}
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
            🎤 Telaffuz puanı için Chrome, Edge veya Android tarayıcısını kullan. Yine de 🔊 ile model sesi dinleyebilirsin.
          </p>
        )}
      </Card>
    </section>
  );
}

function ModelPhraseRow({ de, tr, supported }: { de: string; tr: string | null; supported: boolean }) {
  const accent = useStore((s) => s.settings.ttsAccent);
  const [listening, setListening] = useState(false);
  const [result, setResult] = useState<PronResult | null>(null);
  const stopRecRef = useRef<(() => void) | null>(null);

  // Tanımayı bileşen kalkınca / ders değişince durdur.
  useEffect(() => () => stopRecRef.current?.(), []);

  function practice() {
    if (listening) return;
    stopRecRef.current?.();
    setResult(null);
    setListening(true);
    stopRecRef.current = listenOnce(
      (said) => {
        setResult(scorePronunciation(said, de));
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

  const score = result?.score ?? null;
  return (
    <div className="rounded-xl bg-surface p-2.5">
      <div className="flex items-start gap-2">
        <SpeakButton text={de} size={16} />
        <span className="min-w-0 flex-1">
          <span className="font-medium">
            {result ? (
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
            aria-label={listening ? 'Dinleniyor' : 'Söyle ve puan al'}
            onClick={practice}
            className={cn('mt-0.5 shrink-0 p-1', listening ? 'animate-pulse text-danger' : 'text-muted hover:text-teal')}
          >
            <Mic size={16} />
          </button>
        )}
      </div>
      {score !== null && (
        <div className="ml-8 mt-1.5 space-y-1">
          <span
            className={cn(
              'inline-block rounded-lg px-2 py-0.5 text-xs font-bold',
              score >= 80 ? 'bg-success/15 text-success' : score >= 50 ? 'bg-warn/15 text-warn' : 'bg-danger/15 text-danger',
            )}
          >
            {score >= 80 ? '😍' : score >= 50 ? '🙂' : '🔁'} Telaffuz: %{score}
          </span>
          {score < 100 && result && result.words.some((w) => !w.matched) && (
            <p className="text-xs text-muted">Kırmızı kelimeleri 🔊 dinleyip tekrar dene.</p>
          )}
        </div>
      )}
    </div>
  );
}
