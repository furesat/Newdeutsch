// Glücksrad — game-show look: night purple stage, gold lights, Bungee lettering, SVG wheel.
import { useCallback, useEffect, useMemo, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Lightbulb, Mic, RotateCw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { speak } from '@/lib/tts';
import { usePronunciationPractice } from '@/components/ui/PronunciationPractice';
import { cn } from '@/lib/utils';
import { useGameFonts } from '../fonts';
import { GAME_LEVELS, loadBest, pickRandom, saveBest, wordsFor, type GameLevel, type GameWord } from '../wordBank';
import { useGamesText } from '../copy';
import { GameBackLink } from '../GameShell';
import { useGameSound } from '../sound';
import * as sfx from './sounds';
import {
  CONSONANTS,
  HINT_COST,
  MAX_MISSES,
  PRON_BONUS,
  SEG_DEG,
  VOWELS,
  VOWEL_COST,
  WHEEL,
  applySegment,
  boardRows,
  buyVowel,
  canBuyVowel,
  guessConsonant,
  letterKey,
  newRound,
  segmentAt,
  showHint,
  solve,
  targetRotation,
  type Outcome,
  type RoundState,
} from './logic';

const GAME = 'gluecksrad';
const SPIN_MS = 4200;
const SEG_COLORS = ['#FF4D6D', '#FFC83D', '#4CC9F0', '#9B5DE5', '#06D6A0', '#FF8C42'];
const TITLE_FONT = "'Bungee', 'Plus Jakarta Sans', sans-serif";
const BODY_FONT = "'Rubik', 'Inter', sans-serif";

function reducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

/** Sound for an outcome (win/lose fanfares are played when the round ends). */
function outcomeSound(o: Outcome): void {
  if (o.type === 'hit' || o.type === 'vowelHit') sfx.playLetterHit(o.count);
  else if ((o.type === 'miss' || o.type === 'loseTurn' || o.type === 'wrongSolve') && o.usedJoker) sfx.playJokerUsed();
  else if (o.type === 'miss') sfx.playMiss();
  else if (o.type === 'wrongSolve') sfx.playWrongSolve();
  else if (o.type === 'loseTurn') sfx.playLoseTurn();
  else if (o.type === 'bankrupt') sfx.playBankrupt();
  else if (o.type === 'joker') sfx.playJoker();
}

function fullAnswer(w: GameWord): string {
  return w.de;
}

export default function Gluecksrad() {
  useGameFonts(['Bungee', 'Rubik:wght@400;500;700']);
  const { gt } = useGamesText();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const [level, setLevel] = useState<GameLevel>('A1');
  const pool = useMemo(() => wordsFor(level), [level]);
  const used = useRef(new Set<GameWord>());
  const [word, setWord] = useState<GameWord | undefined>(() => pickRandom(wordsFor('A1')));
  const [round, setRound] = useState<RoundState>(() => newRound(word ? fullAnswer(word) : ''));
  const [roundNo, setRoundNo] = useState(1);
  const [total, setTotal] = useState(0);
  const [best, setBest] = useState(() => loadBest(profileId, GAME));
  const [rotation, setRotation] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'spinning' | 'consonant' | 'vowel' | 'solve'>('idle');
  const [armed, setArmed] = useState(0);
  const [message, setMessage] = useState('');
  const [typed, setTyped] = useState('');
  const [pronAwarded, setPronAwarded] = useState<number | null>(null);
  const banked = useRef(false);
  const spinTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stopTicks = useRef<() => void>(() => undefined);
  const endTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [soundOn, setSoundOn] = useGameSound();

  const ended = round.status !== 'playing';

  const start = useCallback(
    (lv: GameLevel) => {
      const list = wordsFor(lv);
      const next = pickRandom(list, used.current);
      if (next) used.current.add(next);
      setWord(next);
      setRound(newRound(next ? fullAnswer(next) : ''));
      setPhase('idle');
      setMessage('');
      setTyped('');
      setPronAwarded(null);
      banked.current = false;
    },
    [],
  );

  useEffect(() => () => {
    if (spinTimer.current) clearTimeout(spinTimer.current);
    if (endTimer.current) clearTimeout(endTimer.current);
    stopTicks.current();
  }, []);

  // Bank the round once it ends; the best total is stored per profile on this device.
  useEffect(() => {
    if (!ended || banked.current) return;
    banked.current = true;
    if (round.status === 'won') {
      const nt = total + round.roundScore;
      setTotal(nt);
      setBest(saveBest(profileId, GAME, nt));
      // Fanfare first (after the last tile dings), then the answer is read out.
      endTimer.current = setTimeout(() => {
        sfx.playWin();
        if (word) endTimer.current = setTimeout(() => speak(word.article ? `${word.article} ${word.de}` : word.de, { accent: 'de-AT' }), 1700);
      }, 350);
    } else {
      endTimer.current = setTimeout(sfx.playLose, 450);
    }
  }, [ended, round.status, round.roundScore, profileId, word, total]);

  const awardPron = () => {
    if (pronAwarded !== null) return;
    const nt = total + PRON_BONUS;
    setPronAwarded(PRON_BONUS);
    sfx.playBonus();
    setTotal(nt);
    setBest(saveBest(profileId, GAME, nt));
  };

  const say = (o: Outcome) => {
    const text =
      o.type === 'hit' ? gt('hit', { l: o.letter, n: o.count, p: o.points })
      : o.type === 'miss' ? (o.usedJoker ? gt('jokerUsed') : gt('miss', { l: o.letter }))
      : o.type === 'vowelHit' ? gt('vowelHit', { l: o.letter, n: o.count })
      : o.type === 'bankrupt' ? gt('bankrupt')
      : o.type === 'loseTurn' ? (o.usedJoker ? gt('jokerUsed') : gt('loseTurn'))
      : o.type === 'joker' ? gt('extra')
      : o.type === 'solved' ? gt('won')
      : o.usedJoker ? gt('jokerUsed') : gt('wrongSolve');
    setMessage(text);
    outcomeSound(o);
  };

  const spin = () => {
    if (phase !== 'idle' || ended) return;
    const index = Math.floor(Math.random() * WHEEL.length);
    const jitter = (Math.random() - 0.5) * (SEG_DEG - 8);
    const next = targetRotation(rotation, index, reducedMotion() ? 1 : 5, jitter);
    stopTicks.current();
    stopTicks.current = sfx.playSpin(rotation, next, (reducedMotion() ? 700 : SPIN_MS) / 1000);
    setRotation(next);
    setPhase('spinning');
    setMessage(gt('spinning'));
    spinTimer.current = setTimeout(() => {
      const seg = WHEEL[segmentAt(next)];
      if (seg.kind === 'points') {
        setArmed(seg.value);
        sfx.playLandPoints(seg.value);
        setPhase('consonant');
        setMessage(gt('pickConsonant', { v: seg.value }));
        return;
      }
      setRound((r) => {
        const res = applySegment(r, seg);
        if (res.outcome) say(res.outcome);
        return res.s;
      });
      setPhase('idle');
    }, reducedMotion() ? 700 : SPIN_MS);
  };

  const pickLetter = (l: string) => {
    if (phase === 'consonant' && CONSONANTS.includes(l)) {
      const res = guessConsonant(round, l, armed);
      setRound(res.s);
      say(res.outcome);
      setPhase('idle');
    } else if (phase === 'vowel' && VOWELS.includes(l)) {
      sfx.playCoin();
      const res = buyVowel(round, l);
      setRound(res.s);
      say(res.outcome);
      setPhase('idle');
    }
  };

  // Physical keyboard for letters while a letter is expected.
  useEffect(() => {
    if (phase !== 'consonant' && phase !== 'vowel') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
      const l = letterKey(e.key);
      if (round.guessed.has(l)) return;
      pickLetter(l);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const submitSolve = () => {
    const res = solve(round, typed);
    setRound(res.s);
    say(res.outcome);
    setTyped('');
    setPhase('idle');
  };

  const nextRound = () => {
    sfx.playNewRound();
    setRoundNo((n) => n + 1);
    start(level);
  };

  const changeLevel = (lv: GameLevel) => {
    sfx.playNewRound();
    setLevel(lv);
    used.current = new Set();
    setRoundNo(1);
    setTotal(0);
    start(lv);
  };

  const rows = boardRows(round.answer, Math.max(12, ...round.answer.split(' ').map((w) => [...w].length)));
  const letterMode = phase === 'consonant' ? CONSONANTS : phase === 'vowel' ? VOWELS : [];

  if (!word || !pool.length) {
    return (
      <Stage>
        <GameBackLink light />
        <p className="p-6 text-white" style={{ fontFamily: BODY_FONT }}>{gt('noWords')}</p>
      </Stage>
    );
  }

  return (
    <Stage>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <GameBackLink light />
        <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setSoundOn(!soundOn);
            if (!soundOn) sfx.playClick();
          }}
          aria-pressed={soundOn}
          aria-label={soundOn ? gt('soundOff') : gt('soundOn')}
          title={soundOn ? gt('soundOff') : gt('soundOn')}
          className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
        >
          {soundOn ? <Volume2 size={18} aria-hidden /> : <VolumeX size={18} aria-hidden />}
        </button>
        <div role="radiogroup" aria-label={gt('level')} className="flex gap-1 rounded-full bg-white/10 p-1">
          {GAME_LEVELS.map((lv) => (
            <button
              key={lv}
              type="button"
              role="radio"
              aria-checked={level === lv}
              onClick={() => changeLevel(lv)}
              className={cn('rounded-full px-3 py-1 text-sm font-bold transition', level === lv ? 'bg-[#FFC83D] text-[#2A0E61]' : 'text-white/80 hover:text-white')}
              style={{ fontFamily: TITLE_FONT }}
            >
              {lv}
            </button>
          ))}
        </div>
        </div>
      </div>

      <h1 className="mt-4 text-center text-4xl tracking-wide text-[#FFC83D] drop-shadow-[0_3px_0_#7B1FA2] md:text-5xl" style={{ fontFamily: TITLE_FONT }}>
        Glücksrad
      </h1>

      <dl className="mx-auto mt-4 grid max-w-md grid-cols-3 gap-2 text-center" style={{ fontFamily: BODY_FONT }}>
        <Stat label={gt('round', { n: roundNo })} value={`${round.misses}/${MAX_MISSES}`} sub={gt('missesLeft', { n: MAX_MISSES - round.misses })} />
        <Stat label={gt('roundScore')} value={round.roundScore} />
        <Stat label={gt('total')} value={total} sub={gt('best', { n: best })} />
      </dl>

      <div className="mt-6 grid items-center gap-6 lg:grid-cols-[minmax(0,340px)_1fr]">
        <Wheel rotation={rotation} spinning={phase === 'spinning'} />

        <div className="min-w-0 space-y-4">
          <p className="text-center text-sm text-white/80" style={{ fontFamily: BODY_FONT }}>
            <span className="mr-2 rounded-full bg-white/10 px-2 py-0.5 text-[11px] uppercase tracking-widest text-[#FFC83D]">{gt('category')}</span>
            <span lang="de">{word.category}</span>
            {round.jokers > 0 && <span className="ml-2 rounded-full bg-[#FFC83D] px-2 py-0.5 text-xs font-bold text-[#2A0E61]">{gt('joker')} × {round.jokers}</span>}
          </p>

          <Board rows={rows} guessed={round.guessed} revealAll={ended} label={gt('board')} />

          <p aria-live="polite" className="min-h-[1.5rem] text-center text-base font-medium text-white" style={{ fontFamily: BODY_FONT }}>
            {message}
          </p>

          {!ended && (
            <>
              <div className="flex flex-wrap justify-center gap-2" style={{ fontFamily: BODY_FONT }}>
                <ShowButton onClick={spin} disabled={phase !== 'idle'} primary>
                  <RotateCw size={18} className={phase === 'spinning' ? 'animate-spin' : ''} aria-hidden /> {gt('spin')}
                </ShowButton>
                <ShowButton onClick={() => { sfx.playClick(); setPhase('vowel'); }} disabled={phase !== 'idle' || !canBuyVowel(round)}>
                  {gt('buyVowel', { n: VOWEL_COST })}
                </ShowButton>
                <ShowButton onClick={() => { sfx.playOpenSolve(); setPhase('solve'); }} disabled={phase !== 'idle'}>
                  {gt('solve')}
                </ShowButton>
                <ShowButton onClick={() => { sfx.playHint(); setRound((r) => showHint(r)); }} disabled={round.hintShown || phase === 'spinning'}>
                  <Lightbulb size={16} aria-hidden /> {round.misses >= 2 ? gt('hint') : gt('hintCost', { n: HINT_COST })}
                </ShowButton>
              </div>
              {round.hintShown && (
                <p className="text-center text-white" style={{ fontFamily: BODY_FONT }}>
                  <span className="text-white/60">{gt('hint')}: </span>
                  <span lang="tr" className="font-bold">{word.tr}</span>
                </p>
              )}

              {phase === 'solve' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitSolve();
                  }}
                  className="flex flex-wrap justify-center gap-2"
                  style={{ fontFamily: BODY_FONT }}
                >
                  <label className="sr-only" htmlFor="gr-solve">{gt('solvePlaceholder')}</label>
                  <input
                    id="gr-solve"
                    autoFocus
                    lang="de"
                    value={typed}
                    onChange={(e) => setTyped(e.target.value)}
                    placeholder={gt('solvePlaceholder')}
                    className="min-w-0 flex-1 rounded-xl border-2 border-[#FFC83D]/60 bg-[#1A0840] px-4 py-2.5 text-lg text-white placeholder:text-white/40 focus:border-[#FFC83D] focus:outline-none sm:max-w-sm"
                  />
                  <ShowButton type="submit" primary disabled={!typed.trim()}>{gt('solveSubmit')}</ShowButton>
                  <ShowButton onClick={() => { sfx.playClick(); setPhase('idle'); }}>{gt('cancel')}</ShowButton>
                </form>
              )}

              <Keyboard
                label={gt('keyboard')}
                active={letterMode}
                guessed={round.guessed}
                onPick={pickLetter}
                vowelLabel={gt('vowel')}
                consonantLabel={gt('consonant')}
              />
            </>
          )}

          {ended && (
            <div className="mx-auto max-w-lg space-y-3 rounded-3xl border border-[#FFC83D]/40 bg-[#1A0840]/80 p-5 text-center text-white" style={{ fontFamily: BODY_FONT }}>
              <p className="text-2xl text-[#FFC83D]" style={{ fontFamily: TITLE_FONT }}>{round.status === 'won' ? gt('won') : gt('lost')}</p>
              <p>
                <span className="text-white/60">{gt('answer')}: </span>
                <span lang="de" className="text-xl font-bold">{word.article ? `${word.article} ` : ''}{word.de}</span>
                <button type="button" onClick={() => speak(word.article ? `${word.article} ${word.de}` : word.de, { accent: 'de-AT' })} aria-label={`${word.de} – anhören`} className="ml-2 inline-grid h-8 w-8 place-items-center rounded-full bg-white/10 align-middle hover:bg-white/20">
                  <Volume2 size={16} aria-hidden />
                </button>
              </p>
              <p><span className="text-white/60">{gt('meaning')}: </span><span lang="tr">{word.tr}</span></p>
              {round.status === 'won' && <PronBonus key={roundNo} answer={round.answer} awarded={pronAwarded} onAward={awardPron} />}
              <ShowButton onClick={nextRound} primary>{gt('newRound')}</ShowButton>
            </div>
          )}
        </div>
      </div>
    </Stage>
  );
}

/** Pronunciation bonus with a fresh check per round (keyed by round): real score from the existing
 *  pronunciation practice (Azure assessment or speech recognition); hidden when unsupported. */
function PronBonus({ answer, awarded, onAward }: { answer: string; awarded: number | null; onAward: () => void }) {
  const { gt } = useGamesText();
  const pron = usePronunciationPractice(answer);
  const score = pron.score;
  useEffect(() => {
    if (score !== null && score >= 70) onAward();
  }, [score]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!pron.supported) return null;
  return (
    <div className="space-y-2 rounded-2xl bg-white/5 p-3">
      {awarded ? (
        <p className="font-bold text-[#06D6A0]"><Sparkles size={16} className="mr-1 inline" aria-hidden />{gt('pronGot', { n: awarded })}</p>
      ) : (
        <>
          <p className="text-sm text-white/80">{gt('pronBonus', { n: PRON_BONUS })}</p>
          <button type="button" onClick={() => void pron.practice()} disabled={pron.listening || pron.analyzing} className={cn('mx-auto grid h-14 w-14 place-items-center rounded-full text-[#2A0E61] shadow-[0_0_24px_rgba(255,200,61,0.6)]', pron.listening ? 'animate-pulse bg-[#FF4D6D] text-white' : 'bg-[#FFC83D]')} aria-label={gt('pronBonus', { n: PRON_BONUS })}>
            <Mic size={24} aria-hidden />
          </button>
          {score !== null && score < 70 && <p className="text-sm text-white/80">{gt('pronLow', { s: Math.round(score) })}</p>}
        </>
      )}
    </div>
  );
}

function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-[100dvh] overflow-hidden bg-[#160631] px-4 pb-16 pt-5 md:px-8">
      {/* Stage lights */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,#7B1FA2_0%,transparent_60%),radial-gradient(ellipse_at_bottom_left,#2A0E61_0%,transparent_55%)] opacity-90" />
      <div aria-hidden className="gr-bulbs pointer-events-none absolute inset-x-0 top-0 h-3" />
      <div className="relative mx-auto max-w-6xl">{children}</div>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-2 py-2">
      <dt className="text-[11px] uppercase tracking-widest text-white/60">{label}</dt>
      <dd className="text-xl font-bold tabular-nums text-white">{value}</dd>
      {sub && <dd className="text-[11px] text-white/50">{sub}</dd>}
    </div>
  );
}

function ShowButton({ children, primary, className, type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean }) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-bold transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40',
        primary ? 'bg-gradient-to-b from-[#FFD966] to-[#F5A300] text-[#2A0E61] shadow-[0_6px_0_#B26B00] hover:brightness-105 active:translate-y-0.5 active:shadow-[0_3px_0_#B26B00]' : 'border border-white/25 bg-white/10 text-white hover:bg-white/20',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

function Wheel({ rotation, spinning }: { rotation: number; spinning: boolean }) {
  const R = 150;
  const segs = WHEEL.map((seg, i) => {
    const a0 = ((i * SEG_DEG - 90) * Math.PI) / 180;
    const a1 = (((i + 1) * SEG_DEG - 90) * Math.PI) / 180;
    const d = `M0 0 L${R * Math.cos(a0)} ${R * Math.sin(a0)} A${R} ${R} 0 0 1 ${R * Math.cos(a1)} ${R * Math.sin(a1)} Z`;
    const fill = seg.kind === 'bankrupt' ? '#111111' : seg.kind === 'loseTurn' ? '#F8F8F8' : seg.kind === 'joker' ? 'url(#gr-gold)' : SEG_COLORS[i % SEG_COLORS.length];
    const label = seg.kind === 'points' ? String(seg.value) : seg.kind === 'bankrupt' ? 'BANKROTT' : seg.kind === 'loseTurn' ? 'AUSSETZEN' : 'JOKER';
    const ink = seg.kind === 'bankrupt' ? '#FFFFFF' : seg.kind === 'loseTurn' ? '#2A0E61' : '#1A0840';
    const mid = i * SEG_DEG + SEG_DEG / 2;
    return (
      <g key={i}>
        <path d={d} fill={fill} stroke="#FFF3C4" strokeWidth={2} />
        <text
          transform={`rotate(${mid}) translate(0 ${-R + 16}) rotate(90)`}
          textAnchor="start"
          dominantBaseline="middle"
          fontFamily={TITLE_FONT}
          fontSize={seg.kind === 'points' ? 17 : 10.5}
          fill={ink}
        >
          {label}
        </text>
      </g>
    );
  });
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px]" aria-hidden>
      {/* Pointer */}
      <svg viewBox="0 0 40 40" className="absolute left-1/2 top-[-6px] z-10 h-10 w-10 -translate-x-1/2 drop-shadow-[0_3px_4px_rgba(0,0,0,0.5)]">
        <path d="M20 38 L6 8 Q20 -2 34 8 Z" fill="#FFC83D" stroke="#7B1FA2" strokeWidth={3} />
      </svg>
      <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#FFC83D,#FF8C42,#FFC83D,#FFF3C4,#FFC83D)] p-2 shadow-[0_0_60px_rgba(255,200,61,0.35)]">
        <svg
          viewBox="-160 -160 320 320"
          className="h-full w-full rounded-full"
          style={{ transform: `rotate(${rotation}deg)`, transition: spinning ? `transform ${SPIN_MS}ms cubic-bezier(0.12, 0.67, 0.12, 1)` : 'none' }}
        >
          <defs>
            <linearGradient id="gr-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF3C4" />
              <stop offset="100%" stopColor="#F5A300" />
            </linearGradient>
          </defs>
          {segs}
          <circle r={28} fill="#2A0E61" stroke="#FFC83D" strokeWidth={5} />
          <text textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={14} fill="#FFC83D">DA!</text>
        </svg>
      </div>
    </div>
  );
}

function Board({ rows, guessed, revealAll, label }: { rows: string[][]; guessed: ReadonlySet<string>; revealAll: boolean; label: string }) {
  const pattern = rows.map((r) => r.map((c) => (c === ' ' ? '/' : /[A-Za-zÄÖÜäöüß]/.test(c) ? (revealAll || guessed.has(letterKey(c)) ? c : '_') : c)).join(' ')).join(' / ');
  const width = Math.max(...rows.map((r) => r.length));
  return (
    <div role="img" aria-label={`${label}: ${pattern}`} className="mx-auto w-full max-w-2xl space-y-1.5 rounded-3xl border-4 border-[#FFC83D]/70 bg-[#0B3D2E] p-3 shadow-[inset_0_0_30px_rgba(0,0,0,0.5)]">
      {rows.map((r, ri) => (
        <div key={ri} className="grid justify-center gap-1" style={{ gridTemplateColumns: `repeat(${width}, minmax(0, 2.6rem))` }}>
          {r.map((c, ci) => {
            if (c === ' ') return <span key={ci} />;
            const isLetter = /[A-Za-zÄÖÜäöüß]/.test(c);
            const shown = !isLetter || revealAll || guessed.has(letterKey(c));
            return (
              <span
                key={ci}
                className={cn(
                  'grid aspect-[3/4] place-items-center rounded-md border text-[clamp(0.8rem,3.4vw,1.6rem)] leading-none',
                  shown ? 'gr-flip border-[#C9D6CF] bg-[#F8FFF9] text-[#0B3D2E]' : 'border-[#2E8B68] bg-[#13A374] shadow-[inset_0_-4px_0_rgba(0,0,0,0.2)]',
                )}
                style={{ fontFamily: TITLE_FONT }}
              >
                {shown ? (c === 'ß' ? 'ß' : c.toLocaleUpperCase('de-DE')) : ''}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function Keyboard({ label, active, guessed, onPick, vowelLabel, consonantLabel }: { label: string; active: string[]; guessed: ReadonlySet<string>; onPick: (l: string) => void; vowelLabel: string; consonantLabel: string }) {
  const keys = [...'QWERTZUIOPÜ', ...'ASDFGHJKLÖÄ', ...'YXCVBNMß'];
  return (
    <div role="group" aria-label={label} className="mx-auto flex max-w-xl flex-wrap justify-center gap-1.5">
      {keys.map((k) => {
        const used = guessed.has(k);
        const enabled = active.includes(k) && !used;
        const isVowel = VOWELS.includes(k);
        return (
          <button
            key={k}
            type="button"
            disabled={!enabled}
            onClick={() => onPick(k)}
            aria-label={`${k} (${isVowel ? vowelLabel : consonantLabel})`}
            className={cn(
              'h-11 w-9 rounded-lg text-base transition active:scale-90 sm:w-10',
              used ? 'bg-white/5 text-white/25 line-through' : enabled ? (isVowel ? 'bg-[#4CC9F0] text-[#1A0840] shadow-[0_4px_0_#1B7FA0]' : 'bg-[#FFF3C4] text-[#2A0E61] shadow-[0_4px_0_#C9A227]') : 'bg-white/10 text-white/50',
            )}
            style={{ fontFamily: TITLE_FONT }}
          >
            {k}
          </button>
        );
      })}
    </div>
  );
}
