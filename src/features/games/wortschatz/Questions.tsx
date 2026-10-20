// Wortschatz question cards. Each calls onAnswer(correct, given) exactly once.
import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, type PanInfo } from 'framer-motion';
import { Delete, Mic, Volume2 } from 'lucide-react';
import { speak } from '@/lib/tts';
import { usePronunciationPractice } from '@/components/ui/PronunciationPractice';
import { cn } from '@/lib/utils';
import type { Article } from '@/types/content';
import * as wsS from '../sounds/wortschatz';
import { ARTICLE_COLOR, Gem } from './art';
import { useWsText } from './copy';
import { typedMatches, type Question } from './engine';
import { withArticle, type WordRef } from './words';

export const TITLE_FONT = "'Playfair Display', Georgia, serif";

const say = (w: Pick<WordRef, 'de' | 'article'>) => speak(withArticle(w), { accent: 'de-AT' });

function SpeakBtn({ word, label }: { word: WordRef; label: string }) {
  return (
    <button type="button" onClick={() => say(word)} aria-label={label} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-[#FFE9A3] hover:bg-white/20">
      <Volume2 size={18} aria-hidden />
    </button>
  );
}

function Choices({ choices, answer, lang, onAnswer, deChoices }: { choices: string[]; answer: string; lang?: string; onAnswer: (ok: boolean, given: string) => void; deChoices?: boolean }) {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div className={cn('grid gap-2', choices.length > 2 ? 'sm:grid-cols-2' : 'grid-cols-2')}>
      {choices.map((c) => {
        const state = picked === null ? 'idle' : c === answer ? 'right' : c === picked ? 'wrong' : 'idle';
        return (
          <button
            key={c}
            type="button"
            disabled={picked !== null}
            lang={deChoices ? 'de' : lang}
            onClick={() => {
              setPicked(c);
              onAnswer(c === answer, c);
            }}
            className={cn(
              'ws-choice min-h-14 rounded-2xl border-2 px-4 py-3 text-left text-lg font-semibold transition active:scale-[0.98]',
              state === 'right' && 'border-[#34D399] bg-[#34D399]/20',
              state === 'wrong' && 'border-[#F87171] bg-[#F87171]/20',
              state === 'idle' && 'border-white/15 bg-white/[0.06] hover:border-[#F5B83D]/70 hover:bg-white/10',
            )}
          >
            {c}
          </button>
        );
      })}
    </div>
  );
}

function WordHero({ word, glow, showArticle = true, big }: { word: WordRef; glow: number; showArticle?: boolean; big?: boolean }) {
  const color = ARTICLE_COLOR[word.article ?? 'none'];
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <Gem article={word.article} glow={glow} size={big ? 72 : 52} pulse />
      <p lang="de" className={cn('font-bold leading-tight', big ? 'text-4xl' : 'text-3xl')} style={{ fontFamily: TITLE_FONT }}>
        {showArticle && word.article && <span style={{ color }}>{word.article} </span>}
        {word.de}
      </p>
    </div>
  );
}

export function QuestionCard({ q, glow, onAnswer }: { q: Question; glow: number; onAnswer: (ok: boolean, given: string) => void }) {
  const { w, lang } = useWsText();
  switch (q.kind) {
    case 'intro':
      return <Intro q={q} glow={glow} onAnswer={onAnswer} />;
    case 'pick':
      return (
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm uppercase tracking-widest text-white/60">{w('pickQ')}</p>
            <SpeakBtn word={q.word} label={w('listenAgain')} />
          </div>
          <WordHero word={q.word} glow={glow} />
          <Choices choices={q.choices} answer={q.answer} lang="tr" onAnswer={onAnswer} />
        </div>
      );
    case 'swipe':
      return <Swipe q={q} glow={glow} onAnswer={onAnswer} />;
    case 'build':
      return <Build q={q} onAnswer={onAnswer} />;
    case 'type':
      return <TypeIt q={q} onAnswer={onAnswer} />;
    case 'listen':
      return <Listen q={q} onAnswer={onAnswer} />;
    case 'cloze':
      return (
        <div className="space-y-5">
          <p className="text-sm uppercase tracking-widest text-white/60">{w('clozeQ')}</p>
          <p lang="de" className="text-2xl leading-snug" style={{ fontFamily: TITLE_FONT }}>„{q.sentence}“</p>
          {lang !== 'de' && <p lang="tr" className="text-white/60">{q.tr}</p>}
          <Choices choices={q.choices} answer={q.word.de} deChoices onAnswer={onAnswer} />
        </div>
      );
    case 'duel':
      return (
        <div className="space-y-5">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#EC4899]/20 px-3 py-1 text-sm font-bold uppercase tracking-widest text-[#F9A8D4]">⚔ {w('duelTitle')}</p>
          <p lang="de" className="text-2xl leading-snug" style={{ fontFamily: TITLE_FONT }}>„{q.duel.de}“</p>
          <Choices choices={q.choices} answer={q.duel.answer} deChoices onAnswer={onAnswer} />
        </div>
      );
  }
}

function Intro({ q, glow, onAnswer }: { q: Extract<Question, { kind: 'intro' }>; glow: number; onAnswer: (ok: boolean, given: string) => void }) {
  const { w } = useWsText();
  useEffect(() => {
    wsS.introReveal();
    const id = setTimeout(() => say(q.word), 350);
    return () => clearTimeout(id);
  }, [q.word]);
  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-2">
        <p className="rounded-full bg-[#F5B83D]/20 px-3 py-1 text-sm font-bold uppercase tracking-widest text-[#FFE9A3]">✦ {w('introTitle')}</p>
        <SpeakBtn word={q.word} label={w('listenAgain')} />
      </div>
      {q.word.image && <img src={q.word.image} alt="" className="mx-auto h-32 w-32 rounded-3xl object-cover shadow-[0_0_30px_rgba(245,184,61,0.35)]" loading="lazy" />}
      <WordHero word={q.word} glow={Math.max(glow, 0.7)} big />
      {q.word.article && <p className="text-center text-sm text-white/60" lang="de">Plural: {q.word.plural ?? '–'}</p>}
      <p className="text-center text-sm uppercase tracking-widest text-white/60">{w('introQ')}</p>
      <Choices choices={q.choices} answer={q.answer} lang="tr" onAnswer={onAnswer} />
    </div>
  );
}

const SWIPE_DIST = 90;

function Swipe({ q, glow, onAnswer }: { q: Extract<Question, { kind: 'swipe' }>; glow: number; onAnswer: (ok: boolean, given: string) => void }) {
  const { w } = useWsText();
  const [done, setDone] = useState<Article | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(x, [-150, 150], [-14, 14]);
  const tint = useTransform(x, [-120, 0, 120], ['rgba(59,130,246,0.35)', 'rgba(255,255,255,0.04)', 'rgba(236,72,153,0.35)']);

  const choose = (a: Article) => {
    if (done) return;
    setDone(a);
    wsS.swipe(a);
    onAnswer(a === q.answer, a);
  };
  const onEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y < -SWIPE_DIST && Math.abs(info.offset.x) < SWIPE_DIST) choose('das');
    else if (info.offset.x < -SWIPE_DIST) choose('der');
    else if (info.offset.x > SWIPE_DIST) choose('die');
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') choose('der');
      if (e.key === 'ArrowUp') choose('das');
      if (e.key === 'ArrowRight') choose('die');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  const fly = done ? (done === 'der' ? { x: -500, rotate: -25, opacity: 0 } : done === 'die' ? { x: 500, rotate: 25, opacity: 0 } : { y: -500, opacity: 0 }) : undefined;
  return (
    <div className="space-y-4">
      <p className="text-center text-sm uppercase tracking-widest text-white/60">{w('swipeQ')}</p>
      <div className="relative mx-auto h-64 max-w-xs">
        <span className="absolute left-0 top-1/2 -translate-y-1/2 text-xl font-bold" style={{ color: ARTICLE_COLOR.der }} aria-hidden>← der</span>
        <span className="absolute right-0 top-1/2 -translate-y-1/2 text-xl font-bold" style={{ color: ARTICLE_COLOR.die }} aria-hidden>die →</span>
        <span className="absolute left-1/2 top-0 -translate-x-1/2 text-xl font-bold" style={{ color: ARTICLE_COLOR.das }} aria-hidden>↑ das</span>
        <motion.div
          drag={!done}
          dragSnapToOrigin
          dragElastic={0.6}
          onDragEnd={onEnd}
          style={{ x, y, rotate, background: tint }}
          animate={fly}
          transition={{ duration: 0.35 }}
          className="absolute inset-x-8 top-10 grid h-44 cursor-grab touch-none place-items-center rounded-3xl border-2 border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.4)] active:cursor-grabbing"
        >
          <WordHero word={q.word} glow={glow} showArticle={false} />
        </motion.div>
      </div>
      <p className="text-center text-xs text-white/50">{w('swipeHint')}</p>
      <div className="grid grid-cols-3 gap-2">
        {(['der', 'das', 'die'] as Article[]).map((a) => (
          <button
            key={a}
            type="button"
            disabled={!!done}
            onClick={() => choose(a)}
            lang="de"
            className="min-h-12 rounded-2xl border-2 text-xl font-bold transition active:scale-95"
            style={{ borderColor: ARTICLE_COLOR[a], color: ARTICLE_COLOR[a], background: done === a ? `${ARTICLE_COLOR[a]}33` : 'rgba(255,255,255,0.04)' }}
          >
            {a}
          </button>
        ))}
      </div>
    </div>
  );
}

function Build({ q, onAnswer }: { q: Extract<Question, { kind: 'build' }>; onAnswer: (ok: boolean, given: string) => void }) {
  const { w } = useWsText();
  const target = q.answer.filter((c) => c !== ' ');
  const [used, setUsed] = useState<number[]>(q.first ? [q.tiles.findIndex((t) => t === target[0])].filter((i) => i >= 0) : []);
  const [done, setDone] = useState(false);
  const built = used.map((i) => q.tiles[i]);
  const tap = (i: number) => {
    if (done || used.includes(i)) return;
    wsS.tileTap();
    const next = [...used, i];
    setUsed(next);
    if (next.length === target.length) {
      setDone(true);
      const given = next.map((k) => q.tiles[k]).join('');
      onAnswer(given === target.join(''), given);
    }
  };
  // Show the built word with spaces at the right places.
  let k = 0;
  const display = q.answer.map((c) => (c === ' ' ? ' ' : built[k++] ?? '·'));
  return (
    <div className="space-y-5">
      <p className="text-sm uppercase tracking-widest text-white/60">{w('buildQ')}</p>
      <p lang="tr" className="text-center text-3xl font-bold" style={{ fontFamily: TITLE_FONT }}>{q.word.tr}</p>
      {q.word.article && <p className="text-center text-lg font-bold" style={{ color: ARTICLE_COLOR[q.word.article] }} lang="de">{q.word.article} …</p>}
      <div lang="de" aria-live="polite" className="flex min-h-14 flex-wrap justify-center gap-1">
        {display.map((c, i) =>
          c === ' ' ? (
            <span key={i} className="w-3" />
          ) : (
            <span key={i} className={cn('grid h-12 w-9 place-items-center rounded-lg border-b-4 text-2xl font-bold', c === '·' ? 'border-white/20 text-white/20' : 'ws-tile-in border-[#F5B83D] bg-white/10')}>
              {c}
            </span>
          ),
        )}
      </div>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label={w('buildQ')}>
        {q.tiles.map((t, i) => (
          <button
            key={i}
            type="button"
            disabled={done || used.includes(i)}
            onClick={() => tap(i)}
            lang="de"
            className={cn('ws-gemtile h-14 w-12 rounded-2xl text-2xl font-bold transition active:scale-90', used.includes(i) && 'opacity-20')}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="flex justify-center">
        <button
          type="button"
          disabled={done || used.length === (q.first ? 1 : 0)}
          onClick={() => {
            wsS.tileBack();
            setUsed((u) => u.slice(0, -1));
          }}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 px-4 text-sm disabled:opacity-30"
        >
          <Delete size={16} aria-hidden /> {w('clear')}
        </button>
      </div>
    </div>
  );
}

function TypeIt({ q, onAnswer }: { q: Extract<Question, { kind: 'type' }>; onAnswer: (ok: boolean, given: string) => void }) {
  const { w } = useWsText();
  const [text, setText] = useState(q.first ? q.word.de[0] : '');
  const [done, setDone] = useState(false);
  const submit = () => {
    if (done || !text.trim()) return;
    setDone(true);
    onAnswer(typedMatches(text, q.word), text);
  };
  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <p className="text-sm uppercase tracking-widest text-white/60">{w('typeQ')}</p>
      <p lang="tr" className="text-center text-3xl font-bold" style={{ fontFamily: TITLE_FONT }}>{q.word.tr}</p>
      <label className="sr-only" htmlFor="ws-type">{w('typeQ')}</label>
      <input
        id="ws-type"
        autoFocus
        lang="de"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        value={text}
        disabled={done}
        onChange={(e) => setText(e.target.value)}
        className="w-full rounded-2xl border-2 border-[#F5B83D]/50 bg-[#0B1026] px-4 py-3 text-center text-2xl text-white focus:border-[#F5B83D] focus:outline-none"
      />
      <button type="submit" disabled={done || !text.trim()} className="ws-primary w-full">{w('check')}</button>
    </form>
  );
}

function Listen({ q, onAnswer }: { q: Extract<Question, { kind: 'listen' }>; onAnswer: (ok: boolean, given: string) => void }) {
  const { w } = useWsText();
  const [text, setText] = useState('');
  const [done, setDone] = useState(false);
  const pron = usePronunciationPractice(q.word.de);
  const answered = useRef(false);
  const finish = (ok: boolean, given: string) => {
    if (answered.current) return;
    answered.current = true;
    setDone(true);
    onAnswer(ok, given);
  };
  useEffect(() => {
    const id = setTimeout(() => say(q.word), 300);
    return () => clearTimeout(id);
  }, [q.word]);
  // Speaking counts when the existing pronunciation check scores at least 70.
  useEffect(() => {
    if (pron.score !== null && pron.score >= 70) finish(true, q.word.de);
  }, [pron.score]); // eslint-disable-line react-hooks/exhaustive-deps
  const low = useMemo(() => pron.score !== null && pron.score < 70, [pron.score]);
  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (text.trim()) finish(typedMatches(text, q.word), text);
      }}
    >
      <p className="text-sm uppercase tracking-widest text-white/60">{w('listenQ')}</p>
      <div className="flex justify-center">
        <button type="button" onClick={() => say(q.word)} aria-label={w('listenAgain')} className="ws-pulse-ring grid h-24 w-24 place-items-center rounded-full bg-gradient-to-b from-[#F5B83D] to-[#B7791F] text-[#0B1026] shadow-[0_0_40px_rgba(245,184,61,0.5)]">
          <Volume2 size={40} aria-hidden />
        </button>
      </div>
      <label className="sr-only" htmlFor="ws-listen">{w('listenQ')}</label>
      <input
        id="ws-listen"
        lang="de"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        value={text}
        disabled={done}
        onChange={(e) => setText(e.target.value)}
        className="w-full rounded-2xl border-2 border-[#F5B83D]/50 bg-[#0B1026] px-4 py-3 text-center text-2xl text-white focus:border-[#F5B83D] focus:outline-none"
      />
      <div className="flex gap-2">
        <button type="submit" disabled={done || !text.trim()} className="ws-primary flex-1">{w('check')}</button>
        {pron.supported && (
          <button type="button" disabled={done || pron.listening || pron.analyzing} onClick={() => void pron.practice()} className={cn('inline-flex min-h-12 items-center gap-2 rounded-2xl border-2 border-white/20 px-4 font-bold', pron.listening && 'animate-pulse border-[#F87171]')}>
            <Mic size={18} aria-hidden /> {w('listenSay')}
          </button>
        )}
      </div>
      {low && <p className="text-center text-sm text-white/60">{Math.round(pron.score!)}/100</p>}
    </form>
  );
}
