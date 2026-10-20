// One Wortschatz session: the 90-second round, the daily Tagesschatz or the weekly Prüfer exam.
import { useEffect, useMemo, useRef, useState } from 'react';
import { recordGameAnswer } from '../learningEvents';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Timer } from 'lucide-react';
import { speak } from '@/lib/tts';
import { scheduleCard } from '@/lib/srs';
import { cardFromVocabItem } from '@/lib/cards';
import { updateCard, upsertCards } from '@/lib/db';
import { triggerSync } from '@/lib/sync';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import type { SrsCard } from '@/types/progress';
import * as wsS from '../sounds/wortschatz';
import { useWsText } from './copy';
import {
  FIEBER_AT,
  ROUND_SECONDS,
  advance,
  becamePermanent,
  comboSemitone,
  difficultyFor,
  duelQuestion,
  gemGlow,
  isProduction,
  needsMnemonic,
  points,
  questionFor,
  rateAnswer,
  retryOffset,
  stageOf,
  updateAccuracy,
  type Question,
} from './engine';
import { QuestionCard, TITLE_FONT } from './Questions';
import { todayKey, type WortschatzStore } from './store';
import { withArticle, type WordRef } from './words';

export type SessionMode = 'round' | 'tages' | 'boss';

export interface SessionResult {
  mode: SessionMode;
  score: number;
  correct: number;
  answered: number;
  permanent: number;
  words: { word: WordRef; ok: boolean }[];
}

interface Props {
  mode: SessionMode;
  entries: WordRef[];
  pool: WordRef[];
  cards: Map<string, SrsCard>;
  store: WortschatzStore;
  profileId: string;
  onStore: (s: WortschatzStore) => void;
  onFieber: (on: boolean) => void;
  onFinish: (r: SessionResult) => void;
}

type Slot = { word: WordRef; retry?: boolean } | { duel: true };

export function Round({ mode, entries, pool, cards, store, profileId, onStore, onFieber, onFinish }: Props) {
  const { w, lang } = useWsText();
  const recordReview = useStore((s) => s.recordReview);
  const markActive = useStore((s) => s.markActiveToday);
  const today = todayKey();

  const [slots, setSlots] = useState<Slot[]>(() => {
    if (mode !== 'round') return entries.map((word) => ({ word }));
    // A Doppelgänger duel after every 8 words.
    const out: Slot[] = [];
    entries.forEach((word, i) => {
      out.push({ word });
      if (i % 8 === 7) out.push({ duel: true });
    });
    return out;
  });
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [fieber, setFieber] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [left, setLeft] = useState(ROUND_SECONDS);
  const [feedback, setFeedback] = useState<null | { ok: boolean; text: string; bridge?: string; points?: number }>(null);
  const [mnemonicFor, setMnemonicFor] = useState<WordRef | null>(null);
  const [bridge, setBridge] = useState('');
  const [shake, setShake] = useState(false);
  const graded = useRef(new Set<string>());
  const missed = useRef(new Set<string>());
  const results = useRef(new Map<string, { word: WordRef; ok: boolean }>());
  const permanent = useRef(0);
  const storeRef = useRef(store);
  storeRef.current = store;
  const qStart = useRef(Date.now());
  const ended = useRef(false);

  const slot = slots[idx];
  const question = useMemo<Question | null>(() => {
    if (!slot) return null;
    if ('duel' in slot) return duelQuestion();
    const card = cards.get(slot.word.id);
    const stage = mode === 'boss' ? Math.max(4, stageOf(slot.word, storeRef.current, card)) : mode === 'tages' ? Math.max(2, stageOf(slot.word, storeRef.current, card)) : stageOf(slot.word, storeRef.current, card);
    return questionFor(slot.word, slot.retry ? Math.min(stage, 2) : stage, card, difficultyFor(storeRef.current.accuracy), pool);
  }, [slot, idx]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    qStart.current = Date.now();
  }, [idx]);

  const finish = () => {
    if (ended.current) return;
    ended.current = true;
    onFieber(false);
    triggerSync();
    onFinish({ mode, score, correct, answered, permanent: permanent.current, words: [...results.current.values()] });
  };

  // Round timer on a wall-clock deadline; paused while feedback or the Eselsbrücke workshop is open.
  const paused = !!feedback || !!mnemonicFor;
  const endsAt = useRef(Date.now() + ROUND_SECONDS * 1000);
  const pausedAt = useRef<number | null>(null);
  useEffect(() => {
    if (mode !== 'round') return;
    if (paused) {
      pausedAt.current = Date.now();
      return;
    }
    if (pausedAt.current) {
      endsAt.current += Date.now() - pausedAt.current;
      pausedAt.current = null;
    }
    const id = setInterval(() => {
      const s = Math.max(0, Math.ceil((endsAt.current - Date.now()) / 1000));
      setLeft((prev) => {
        if (s !== prev && s <= 10 && s > 0) wsS.tick(s <= 5);
        return s;
      });
    }, 250);
    return () => clearInterval(id);
  }, [mode, paused]);
  useEffect(() => {
    if (mode === 'round' && left <= 0) finish();
  }, [left]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!slot && !ended.current) finish();
  }); // queue exhausted

  /** New words become SRS cards the first time they appear. */
  const ensureCard = async (word: WordRef): Promise<SrsCard> => {
    const have = cards.get(word.id);
    if (have) return have;
    const fresh = cardFromVocabItem(word.item, word.moduleId);
    await upsertCards([fresh]).catch(() => undefined);
    const stored: SrsCard = { ...fresh, id: `${profileId}::${fresh.id}`, profileId };
    cards.set(word.id, stored);
    const s = storeRef.current;
    onStore({ ...s, day: { ...s.day, newWords: s.day.newWords + 1 } });
    return stored;
  };

  const answer = async (ok: boolean, given: string) => {
    if (!question || feedback) return;
    const ms = Date.now() - qStart.current;
    setAnswered((n) => n + 1);
    let s = storeRef.current;
    let bridgeText: string | undefined;
    if (question.kind !== 'duel') {
      const word = question.word;
      const card = await ensureCard(word);
      s = storeRef.current;
      const stage = stageOf(word, s, card);
      // A word counts as "forgotten" once per session (a retry miss is not a second forgetting).
      const repeatMiss = !ok && missed.current.has(word.id);
      if (!ok) missed.current.add(word.id);
      const meta = repeatMiss ? s.words[word.id] ?? advance(undefined, stage, false, today) : advance(s.words[word.id], stage, ok, today);
      bridgeText = s.words[word.id]?.mnemonic;
      const articles = question.kind === 'swipe' ? { right: s.articles.right + (ok ? 1 : 0), total: s.articles.total + 1 } : s.articles;
      s = { ...s, words: { ...s.words, [word.id]: meta }, articles, accuracy: updateAccuracy(s.accuracy, ok) };
      // SRS: grade once per word and session (re-tries after a mistake do not reschedule again).
      if (!graded.current.has(word.id)) {
        graded.current.add(word.id);
        const sched = scheduleCard(card, rateAnswer(ok, ms, isProduction(question)));
        const next = { ...card, ...sched };
        if (becamePermanent(card, next)) {
          permanent.current += 1;
          s = { ...s, day: { ...s.day, permanent: s.day.permanent + 1 } };
        }
        cards.set(word.id, next);
        void updateCard(next).catch(() => undefined);
        recordReview();
        if (results.current.size === 0) markActive();
      }
      recordGameAnswer(question.kind, word, { correct: ok, firstAttempt: !repeatMiss && !results.current.has(word.id) });
      const prev = results.current.get(word.id);
      results.current.set(word.id, { word, ok: prev ? prev.ok && ok : ok });
      if (!ok && !repeatMiss && needsMnemonic(meta)) setMnemonicFor(word);
      onStore(s);
    }
    if (ok) {
      const nc = combo + 1;
      const fe = fieber || nc >= FIEBER_AT;
      if (!fieber && fe) {
        wsS.fieberStart();
        onFieber(true);
      }
      wsS.gemChime(comboSemitone(nc));
      const stage = question.kind === 'duel' ? 2 : stageOf(question.word, s, cards.get(question.word.id));
      const p = points(stage, nc, fe);
      setCombo(nc);
      setFieber(fe);
      setScore((x) => x + p);
      setCorrect((x) => x + 1);
      setShake(true);
      setTimeout(() => setShake(false), 320);
      setFeedback({ ok: true, text: w('correct'), points: p });
      setTimeout(() => next(), 650);
    } else {
      if (fieber) {
        wsS.fieberEnd();
        onFieber(false);
      }
      wsS.softWrong();
      setCombo(0);
      setFieber(false);
      if (question.kind === 'duel') {
        setFeedback({ ok: false, text: `${w('wrongWas', { w: question.duel.answer })} — ${question.duel.why[lang]}` });
      } else {
        const word = question.word;
        setTimeout(() => speak(withArticle(word), { accent: 'de-AT' }), 250);
        setFeedback({ ok: false, text: w('wrongWas', { w: `${withArticle(word)} = ${word.tr}` }), bridge: bridgeText });
        // The same word returns 3–4 cards later: recalling right after a mistake is the strongest moment.
        setSlots((list) => {
          const copy = [...list];
          copy.splice(Math.min(copy.length, idx + 1 + retryOffset()), 0, { word, retry: true });
          return copy;
        });
      }
    }
    void given;
  };

  const next = () => {
    setFeedback(null);
    setIdx((i) => i + 1);
  };

  const saveBridge = () => {
    if (!mnemonicFor) return;
    const s = storeRef.current;
    const meta = s.words[mnemonicFor.id];
    if (bridge.trim() && meta) onStore({ ...s, words: { ...s.words, [mnemonicFor.id]: { ...meta, mnemonic: bridge.trim().slice(0, 200) } } });
    setBridge('');
    setMnemonicFor(null);
  };

  const total = mode === 'round' ? null : slots.length;
  const card = question && question.kind !== 'duel' ? cards.get(question.word.id) : undefined;
  const glow = gemGlow(card, Date.now());
  const stageNow = question && question.kind !== 'duel' ? stageOf(question.word, store, card) : null;

  return (
    <div className="mx-auto w-full max-w-xl space-y-4">
      <div className="flex items-center justify-between gap-3 text-white">
        {mode === 'round' ? (
          <div className="flex items-center gap-2">
            <Timer size={18} aria-hidden className="text-[#FFE9A3]" />
            <span className={cn('min-w-12 text-2xl font-bold tabular-nums', left <= 10 && 'animate-pulse text-[#F87171]')} aria-label={`${w('time')}: ${left}`}>{left}</span>
          </div>
        ) : (
          <span className="text-sm text-white/70">{w('question', { n: Math.min(idx + 1, total!), t: total! })}</span>
        )}
        <div className="flex items-center gap-3">
          <span className={cn('flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold', combo >= 3 ? 'bg-[#F5B83D]/25 text-[#FFE9A3]' : 'bg-white/10')}>
            <Flame size={15} aria-hidden className={combo >= 3 ? 'text-[#F59E0B]' : 'opacity-50'} /> {w('combo')} {combo}
          </span>
          <span className="text-2xl font-bold tabular-nums" style={{ fontFamily: TITLE_FONT }} aria-label={`${w('score')}: ${score}`}>{score}</span>
        </div>
      </div>
      {mode === 'round' && <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-[#F5B83D] to-[#EC4899] transition-[width] duration-1000 ease-linear" style={{ width: `${(left / ROUND_SECONDS) * 100}%` }} /></div>}

      <AnimatePresence>
        {fieber && (
          <motion.p initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} className="ws-fieber-banner rounded-2xl px-4 py-2 text-center text-lg font-bold" style={{ fontFamily: TITLE_FONT }} role="status">
            ✦ {w('fieber')} ✦
          </motion.p>
        )}
      </AnimatePresence>

      <div className={cn('ws-card relative rounded-[28px] p-5 text-white', shake && 'ws-shake', fieber && 'ws-card-fieber')}>
        {stageNow !== null && (
          <div className="mb-3 flex gap-1" aria-label={w('stage', { n: stageNow })}>
            {[1, 2, 3, 4, 5].map((n) => <span key={n} className={cn('h-1.5 flex-1 rounded-full', n <= stageNow ? 'bg-[#F5B83D]' : 'bg-white/15')} />)}
          </div>
        )}
        {question && (
          // No exit animation: an exiting card could block the next one (swipe cards animate themselves).
          <motion.div key={idx} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.22 }}>
            <QuestionCard q={question} glow={glow} onAnswer={(ok, given) => void answer(ok, given)} />
          </motion.div>
        )}
        {feedback && (
          <div role="status" className={cn('mt-4 rounded-2xl p-3 text-center', feedback.ok ? 'bg-[#34D399]/15 text-[#A7F3D0]' : 'bg-[#F87171]/15 text-[#FECACA]')}>
            <p className="font-bold">{feedback.text}{feedback.points ? `  +${feedback.points}` : ''}</p>
            {feedback.bridge && <p className="mt-1 text-sm text-[#FFE9A3]">💡 {w('yourBridge', { m: feedback.bridge })}</p>}
            {!feedback.ok && !mnemonicFor && (
              <button type="button" autoFocus onClick={next} className="ws-primary mt-3 w-full">{w('next')}</button>
            )}
          </div>
        )}
      </div>

      {mnemonicFor && (
        <div role="dialog" aria-modal="true" aria-labelledby="ws-esel" className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveBridge();
            }}
            className="w-full max-w-md space-y-3 rounded-3xl border border-[#F5B83D]/50 bg-[#141A3A] p-5 text-white shadow-2xl"
          >
            <h2 id="ws-esel" className="text-2xl text-[#FFE9A3]" style={{ fontFamily: TITLE_FONT }}>🫏 {w('eselsTitle')}</h2>
            <p className="text-white/80">{w('eselsText')}</p>
            <p lang="de" className="text-xl font-bold">{withArticle(mnemonicFor)} = <span lang="tr">{mnemonicFor.tr}</span></p>
            <p className="text-sm text-white/60">{w('eselsExample')}</p>
            <label className="sr-only" htmlFor="ws-bridge">{w('eselsPlaceholder')}</label>
            <textarea id="ws-bridge" autoFocus maxLength={200} rows={3} value={bridge} onChange={(e) => setBridge(e.target.value)} placeholder={w('eselsPlaceholder')} className="w-full rounded-2xl border-2 border-white/15 bg-[#0B1026] p-3 text-white focus:border-[#F5B83D] focus:outline-none" />
            <div className="flex gap-2">
              <button type="submit" disabled={!bridge.trim()} className="ws-primary flex-1">{w('eselsSave')}</button>
              <button type="button" onClick={() => { setBridge(''); setMnemonicFor(null); }} className="rounded-2xl border border-white/20 px-4">{w('eselsSkip')}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
