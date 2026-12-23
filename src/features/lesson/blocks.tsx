import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, AlertTriangle, RotateCcw, Target, MessageSquareQuote, MessagesSquare, BookOpen, Layers } from 'lucide-react';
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
import { recognitionSupported } from '@/lib/tts';
import { azurePronunciationSupported } from '@/lib/azurePronunciation';
import {
  PronunciationFeedback,
  PronunciationMicButton,
  PronunciationPractice,
  usePronunciationPractice,
} from '@/components/ui/PronunciationPractice';
import { useStore } from '@/store/useStore';
import { cardFromVocabItem } from '@/lib/cards';
import { upsertCards } from '@/lib/db';
import { WordActionMenu, type WordActionMenuState } from '@/components/WordActionMenu';
import { TappableText } from '@/components/ui/TappableText';
import { contentLangOf } from '@/content/course';
import type { CourseLang } from '@/types/progress';
import { safeVocabularyId } from '@/lib/vocabulary';
import { vocabImage } from '@/content/vocabImages';
import { dialogueSpeakerGender, textGender } from '@/content/speakerGenders';
import { dialogueVoices, type SpeakerGender } from '@/lib/azureSpeech';
import { getLang, translate, type MessageKey } from '@/i18n';
import { WritingTask } from './WritingTask';
import { SpeakOwn } from './SpeakOwn';
import { InteriorSlot } from '@/features/district/InteriorSlot';
import { ReadingQuestions } from './ReadingQuestions';
const meaningLangOf = (moduleId: string) => {
  const l = contentLangOf(moduleId);
  return l === 'tr' ? undefined : l;
};
const tt = (key: MessageKey, vars?: Record<string, string | number>) => translate(getLang(), key, vars);

/** Başlık başındaki dekoratif emoji (🟦, 🟩 …) yerine tasarımın renk çubuğu kullanılır. */
function stripLeadingEmoji(s: string): string {
  return s.replace(/^(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|[\u{1F7E0}-\u{1F7EB}\u2B1B\u2B1C\uFE0F\u200D])+\s*/u, '');
}

function TranslationText({ children, onReveal, alwaysAsk = false }: { children: string; onReveal?: () => void; alwaysAsk?: boolean }) {
  const show = useStore((s) => s.settings.showTranslation) && !alwaysAsk;
  const [reveal, setReveal] = useState(false);
  if (show) return <span className="text-sm text-muted">{children}</span>;
  return (
    <button
      type="button"
      onClick={() => {
        if (!reveal) onReveal?.();
        setReveal((r) => !r);
      }}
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
      meaningLang: meaningLangOf(moduleId),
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
        <h2 className="mb-2 flex items-center gap-2 text-lg font-bold">
          <span className="block-accent h-5 w-1.5 rounded-full bg-primary" aria-hidden /> {stripLeadingEmoji(block.title)}
        </h2>
      )}
      <div role="list" className="space-y-2">
        {block.items.map((it) => {
          const fav = favorites.some((f) => f.trim().toLowerCase() === it.de.trim().toLowerCase());
          return (
            <Card
              key={it.de}
              role="listitem"
              className="flex flex-wrap items-center gap-3 p-3"
              onContextMenu={(e) => {
                e.preventDefault();
                cancelLongPress();
                setMenuWord({ de: it.de, tr: it.tr, pron: it.pron, article: it.article, source: `A1 · ${moduleId}`, example: it.example, level: 'A1', meaningLang: meaningLangOf(moduleId), isFavorite: fav });
              }}
              onPointerDown={(e) => {
                if (e.pointerType === 'mouse' && e.button !== 0) return;
                cancelLongPress();
                longPressTimer.current = window.setTimeout(
                  () => setMenuWord({ de: it.de, tr: it.tr, pron: it.pron, article: it.article, source: `A1 · ${moduleId}`, example: it.example, level: 'A1', meaningLang: meaningLangOf(moduleId), isFavorite: fav }),
                  450,
                );
              }}
              onPointerUp={cancelLongPress}
              onPointerCancel={cancelLongPress}
              onPointerLeave={cancelLongPress}
            >
              <SpeakButton text={it.example?.de ?? it.de} />
              {vocabImage(it.de) && (
                <img
                  src={vocabImage(it.de)}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  decoding="async"
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-xl object-cover"
                />
              )}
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
                    {it.example.de}{it.example.tr && ` — ${it.example.tr}`}
                  </div>
                )}
                {it.plural && <div className="text-xs text-muted">{tt('blk.plural', { p: it.plural })}</div>}
              </div>
              <button
                type="button"
                aria-label={fav ? tt('song.favRemove') : tt('song.favAdd')}
                onClick={() => saveWord(it.de, fav)}
                className={cn('-m-1.5 p-2.5 transition-colors', fav ? 'text-warn' : 'text-muted hover:text-warn')}
              >
                <Star size={18} fill={fav ? 'currentColor' : 'none'} />
              </button>
              <PronunciationPractice
                text={it.example?.de ?? it.de}
                className="contents"
                buttonClassName="h-9 w-9"
                feedbackClassName="ml-9 basis-full"
                size={18}
              />
            </Card>
          );
        })}
      </div>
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

export function GrammarBlockView({ block, source, lang }: { block: GrammarBlock; source?: string; lang?: CourseLang }) {
  return (
    <section className="space-y-3">
      <h2 className="flex items-center gap-2 text-lg font-bold text-info">
        <span className="block-accent h-5 w-1.5 shrink-0 rounded-full bg-info" aria-hidden /> {stripLeadingEmoji(block.title)}
      </h2>
      <MarkdownLite text={block.explanationMd} className="text-[15px]" />
      {block.tables?.map((t, i) => <TableView key={i} table={t} />)}
      {block.examples.length > 0 && (
        <Card className="space-y-2 bg-surface-2">
          {block.examples.map((ex, i) => (
            <div key={i} className="flex flex-wrap items-start gap-2">
              <SpeakButton text={ex.de} size={16} />
              <div className="min-w-0 flex-1">
                <div className="font-medium"><TappableText text={ex.de} source={source} lang={lang} /></div>
                {ex.tr && <TranslationText>{ex.tr}</TranslationText>}
              </div>
              <PronunciationPractice
                text={ex.de}
                className="contents"
                buttonClassName="h-8 w-8"
                feedbackClassName="ml-8 basis-full"
                size={16}
              />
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

export function DialogueBlockView({ block, source, lang, moduleId }: { block: DialogueBlock; source?: string; lang?: CourseLang; moduleId?: string }) {
  const speakers = [...new Set(block.lines.map((l) => l.speaker))];
  // Mahalle görünümünde seçilen/dinlenen satırın konuşanı iç mekân sahnesinde öne çıkar.
  const [activeSpeaker, setActiveSpeaker] = useState<string | undefined>();
  const accent = useStore((s) => s.settings.ttsAccent);
  const vary = useStore((s) => s.settings.ttsVariety !== false);
  const voices = vary ? dialogueVoices(speakers, accent, (sp) => dialogueSpeakerGender(sp, block.lines)) : {};
  return (
    <section className="space-y-2">
      <h2 className="flex items-center gap-2 text-lg font-bold">
        <MessagesSquare size={20} className="text-muted" aria-hidden /> {tt('block.dialogue')}
      </h2>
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
      <InteriorSlot moduleId={moduleId} block={block} active={activeSpeaker} />
      <ol className="space-y-2.5 pt-1">
        {block.lines.map((l, i) => {
          const right = speakers.indexOf(l.speaker) % 2 === 1;
          return (
            <li
              key={i}
              className={cn('flex items-end gap-2', right && 'flex-row-reverse')}
              onClickCapture={() => setActiveSpeaker(l.speaker)}
              onFocusCapture={() => setActiveSpeaker(l.speaker)}
            >
              <span
                className={cn('dialogue-avatar grid h-8 w-8 shrink-0 place-items-center rounded-full text-[12px] font-bold text-white', right ? 'dialogue-avatar-b' : 'dialogue-avatar-a')}
                aria-hidden
              >
                {l.speaker.trim().charAt(0).toUpperCase()}
              </span>
              <div className={cn('dialogue-bubble min-w-0 max-w-[85%] rounded-2xl border border-border bg-surface px-3.5 py-2.5', right ? 'dialogue-bubble-b rounded-br-md' : 'rounded-bl-md')}>
                <div className="flex items-center justify-between gap-2">
                  <span lang="de" className="text-[11px] font-bold uppercase tracking-wide text-muted">{l.speaker}</span>
                  <SpeakButton text={l.de} voice={voices[l.speaker]} size={15} className="-my-1 -mr-1.5" />
                </div>
                <div lang="de" className="font-medium"><TappableText text={l.de} source={source} lang={lang} /></div>
                {l.tr && <TranslationText>{l.tr}</TranslationText>}
                <PronunciationPractice
                  text={l.de}
                  buttonClassName="mt-1 h-8 w-8"
                  feedbackClassName="mt-1"
                  size={16}
                />
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function ReadingBlockView({ block, source, lang }: { block: ReadingBlock; source?: string; lang?: CourseLang }) {
  // Okuma anlamayı ölçer: çeviri her zaman dokunarak açılır (genel "çeviriyi göster" ayarından bağımsız).
  const [trSeen, setTrSeen] = useState(false);
  return (
    <section className="space-y-3">
      <h2 className="flex items-center gap-2 text-lg font-bold">
        <BookOpen size={20} className="text-muted" aria-hidden /> {block.title ?? tt('blk.reading')}
      </h2>
      <Card className="space-y-2">
        <div className="flex items-start gap-2">
          <SpeakButton text={block.textDe} size={16} />
          <p className="font-medium leading-relaxed"><TappableText text={block.textDe} source={source} lang={lang} /></p>
        </div>
        {block.textTr && <TranslationText alwaysAsk onReveal={() => setTrSeen(true)}>{block.textTr}</TranslationText>}
        {block.textDe.length <= 180 && (
          <PronunciationPractice
            text={block.textDe}
            buttonClassName="mt-1 h-8 w-8"
            feedbackClassName="mt-1"
            size={16}
          />
        )}
      </Card>
      <ReadingQuestions textDe={block.textDe} questions={block.questions} translationSeen={Boolean(block.textTr) && trSeen} />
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
      <h2 className="flex items-center gap-2 text-lg font-bold">
        <Layers size={20} className="text-muted" aria-hidden /> {tt('blk.cards')}
      </h2>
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
    <div
      role="button"
      tabIndex={0}
      onClick={() => setFlipped((f) => !f)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setFlipped((f) => !f);
        }
      }}
      className="relative h-28 w-full cursor-pointer text-left [perspective:1000px]"
      aria-label={front}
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
        <div className="absolute inset-0 flex flex-wrap items-center gap-2 rounded-2xl border border-primary/40 bg-primary-soft p-4 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <SpeakButton text={back.replace(/\[.*?\]/g, '')} size={16} />
          <span className="min-w-0 flex-1 font-medium">{back}</span>
          <PronunciationPractice
            text={back}
            className="contents"
            buttonClassName="h-8 w-8"
            feedbackClassName="basis-full"
            size={16}
          />
        </div>
      </motion.div>
    </div>
  );
}

export function TaskBlockView({ block, taskKey, legacyKeys }: { block: TaskBlock; taskKey?: string; legacyKeys?: string[] }) {
  return (
    <section className="rounded-2xl border border-primary/30 bg-primary-soft p-4">
      <div className="mb-1 flex items-center gap-2 font-bold text-primary">
        <Target size={18} /> {tt('blk.task')}
      </div>
      <p className="text-sm">{block.instruction}</p>
      {taskKey && <WritingTask taskKey={taskKey} instruction={block.instruction} legacyKeys={legacyKeys} />}
    </section>
  );
}

export function SpeakingBlockView({ block, speakKey }: { block: SpeakingBlock; speakKey?: string }) {
  const supported = recognitionSupported() || azurePronunciationSupported();
  // Örnek cümleler tek kişiden: "Ich heiße Gülben" varsa harf harf hecelemeyi de aynı ses okur.
  const gender = block.modelPhrases.map((p) => textGender(p.split(' = ')[0])).find(Boolean);
  return (
    <section className="space-y-3">
      <h2 className="flex items-center gap-2 text-lg font-bold text-teal">
        <MessageSquareQuote size={20} /> {tt('blk.speaking')}
      </h2>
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
            return <ModelPhraseRow key={i} de={de} tr={tr} supported={supported} gender={gender} />;
          })}
        </div>
        {!supported && (
          <p className="text-xs text-muted">
            {tt('blk.noMic')}
          </p>
        )}
        {speakKey && !block.repeatOnly && <SpeakOwn speakKey={speakKey} prompt={block.prompt} />}
      </Card>
    </section>
  );
}

function ModelPhraseRow({
  de,
  tr,
  supported,
  gender,
}: {
  de: string;
  tr: string | null;
  supported: boolean;
  gender?: SpeakerGender;
}) {
  const state = usePronunciationPractice(de);
  return (
    <div className="rounded-xl bg-surface p-2.5">
      <div className="flex items-start gap-2">
        <SpeakButton text={de} size={16} gender={gender} />
        <span className="min-w-0 flex-1">
          <span className="font-medium">{de}</span>
          {tr && <span className="block text-sm text-muted">{tr}</span>}
        </span>
        {supported && <PronunciationMicButton state={state} />}
      </div>
      <PronunciationFeedback state={state} className="ml-8 mt-2" />
    </div>
  );
}
