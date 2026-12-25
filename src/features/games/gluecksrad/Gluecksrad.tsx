// Glücksrad — game-show look: night purple stage, spotlights, gold bulbs, Bungee lettering, SVG wheel,
// host "Herr Glitzer", confetti. One show = 5 rounds (rising multipliers) + a timed final round.
import { useCallback, useEffect, useMemo, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Lightbulb, Mic, RotateCw, Sparkles, Star, Trophy, Volume2, VolumeX } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { speak } from '@/lib/tts';
import { usePronunciationPractice } from '@/components/ui/PronunciationPractice';
import { cn } from '@/lib/utils';
import { recordGameAnswer } from '../learningEvents';
import { useGameFonts } from '../fonts';
import { GAME_LEVELS, loadBest, pickRandom, saveBest, type GameLevel, type GameWord } from '../wordBank';
import { useGamesText } from '../copy';
import { GameBackLink, useGameMusicButton } from '../GameShell';
import { SHOW_BED, SHOW_FINAL, SHOW_ROUND } from '../sounds/tracks';
import { soundEnabled, useGameSound } from '../sound';
import * as common from '../sounds/common';
import * as sfx from './sounds';
import { HostBar, hostLine, type HostEvent, type HostSay } from './host';
import {
  CONSONANTS,
  DIFFICULTIES,
  DIFFICULTY,
  FINAL_GIVEN,
  PRON_BONUS,
  ROUND_MULT,
  SEG_DEG,
  SHOW_ROUNDS,
  VOWELS,
  applySegment,
  boardRows,
  buyVowel,
  canBuyVowel,
  canPickFinal,
  finalPicksComplete,
  finalPool,
  guessConsonant,
  letterKey,
  lettersIn,
  newFinal,
  newRound,
  roundPool,
  segmentAt,
  showHint,
  solutionMatches,
  solve,
  targetRotation,
  type Difficulty,
  type Outcome,
  type RoundState,
  type Segment,
} from './logic';

const GAME = 'gluecksrad';
const SPIN_MS = 4200;
const SEG_COLORS = ['#FF4D6D', '#FFC83D', '#4CC9F0', '#9B5DE5', '#06D6A0', '#FF8C42'];
const TITLE_FONT = "'Bungee', 'Plus Jakarta Sans Variable', sans-serif";
const BODY_FONT = "'Rubik', 'Inter Variable', sans-serif";
// Host lines that are also read out (others are shown only, so they never talk over the answer).
const VOICED: HostEvent[] = ['roundStart', 'bankrupt', 'joker', 'final', 'finalWin', 'finalLose', 'showEnd', 'record'];

function reducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

const withArticle = (w: GameWord) => (w.article ? `${w.article} ${w.de}` : w.de);
const fmtMult = (m: number, lang: string) => m.toLocaleString(lang === 'en' ? 'en-GB' : lang === 'de' ? 'de-DE' : 'tr-TR');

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

type Screen = 'setup' | 'play' | 'final' | 'over';
type Phase = 'idle' | 'spinning' | 'consonant' | 'vowel' | 'solve';
type FinalStage = 'pick' | 'solve' | 'won' | 'lost';

export default function Gluecksrad() {
  useGameFonts(['Bungee', 'Rubik:wght@400;500;700']);
  const { gt, lang } = useGamesText();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const [soundOn, setSoundOn] = useGameSound();

  const [screen, setScreen] = useState<Screen>('setup');
  const [level, setLevel] = useState<GameLevel>('A1');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const rules = DIFFICULTY[difficulty];
  const used = useRef(new Set<GameWord>());

  const [roundNo, setRoundNo] = useState(1);
  const [word, setWord] = useState<GameWord | undefined>();
  const [round, setRound] = useState<RoundState>(() => newRound(''));
  const [roundWins, setRoundWins] = useState(0);
  const [total, setTotal] = useState(0);
  const [best, setBest] = useState(() => loadBest(profileId, GAME));
  const bestAtStart = useRef(best);
  const [rotation, setRotation] = useState(0);
  const [phase, setPhase] = useState<Phase>('idle');
  const [armed, setArmed] = useState(0);
  const [message, setMessage] = useState('');
  const [typed, setTyped] = useState('');
  const [pronAwarded, setPronAwarded] = useState<number | null>(null);

  // Final round
  const [finalWord, setFinalWord] = useState<GameWord | undefined>();
  const [finalRound, setFinalRound] = useState<RoundState>(() => newRound(''));
  const [finalStage, setFinalStage] = useState<FinalStage>('pick');
  const [picks, setPicks] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);

  // Show effects
  const [host, setHost] = useState<HostSay | null>(() => hostLine('welcome'));
  const [talking, setTalking] = useState(false);
  const [confetti, setConfetti] = useState(0);
  const [shake, setShake] = useState(false);
  const [float, setFloat] = useState<{ key: number; text: string; good: boolean } | null>(null);
  const [banner, setBanner] = useState<{ key: number; title: string; sub: string } | null>(null);

  const banked = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const spinTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stopTicks = useRef<() => void>(() => undefined);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      if (spinTimer.current) clearTimeout(spinTimer.current);
      stopTicks.current();
    },
    [],
  );

  const mult = ROUND_MULT[roundNo - 1] ?? 1;
  const ended = round.status !== 'playing';

  const hostSay = useCallback(
    (event: HostEvent, vars: Record<string, string | number> = {}) => {
      const line = hostLine(event, vars);
      setHost(line);
      setTalking(true);
      timers.current.push(setTimeout(() => setTalking(false), 1800));
      if (VOICED.includes(event) && soundEnabled()) speak(line.de, { accent: 'de-AT', gender: 'm', vary: true });
    },
    [],
  );

  const pop = (text: string, good: boolean) => setFloat({ key: Date.now(), text, good });
  const doShake = () => {
    setShake(true);
    later(() => setShake(false), 600);
  };

  const startRound = (n: number, lv = level, diff = difficulty) => {
    const next = pickRandom(roundPool(lv, n), used.current);
    if (next) used.current.add(next);
    setWord(next);
    setRound(newRound(next?.de ?? '', diff));
    setRoundNo(n);
    setPhase('idle');
    setMessage('');
    setTyped('');
    setPronAwarded(null);
    banked.current = false;
    const m = ROUND_MULT[n - 1] ?? 1;
    setBanner({ key: Date.now(), title: gt('roundOf', { n, t: SHOW_ROUNDS }), sub: m > 1 ? gt('multiplier', { m: fmtMult(m, lang) }) : gt(`diff_${diff}`) });
    sfx.playNewRound();
    if (m > 1 && m !== ROUND_MULT[n - 2]) hostSay('multiplier', { m: fmtMult(m, lang) });
    else hostSay('roundStart', { n });
  };

  const startShow = () => {
    used.current = new Set();
    bestAtStart.current = loadBest(profileId, GAME);
    setBest(bestAtStart.current);
    setTotal(0);
    setRoundWins(0);
    setScreen('play');
    startRound(1);
  };

  const addPoints = (n: number) => setTotal((t) => t + n);
  useEffect(() => {
    if (total > 0) setBest(saveBest(profileId, GAME, total));
  }, [total, profileId]);

  // Round ended: bank points, celebrate, read the answer.
  useEffect(() => {
    if (screen !== 'play' || !ended || banked.current) return;
    banked.current = true;
    if (word) recordGameAnswer('wheel', word, { correct: round.status === 'won' });
    if (round.status === 'won') {
      addPoints(round.roundScore);
      setRoundWins((n) => n + 1);
      setConfetti((k) => k + 1);
      hostSay('win');
      later(() => {
        sfx.playWin();
        if (word) later(() => speak(withArticle(word), { accent: 'de-AT' }), 1700);
      }, 350);
    } else {
      hostSay('lose');
      later(sfx.playLose, 450);
    }
  }, [screen, ended, round.status]); // eslint-disable-line react-hooks/exhaustive-deps

  const awardPron = () => {
    if (pronAwarded !== null) return;
    setPronAwarded(PRON_BONUS);
    addPoints(PRON_BONUS);
    pop(`+${PRON_BONUS}`, true);
    sfx.playBonus();
  };

  const say = (o: Outcome, points?: number) => {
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
    if (o.type === 'hit') {
      pop(`+${o.points}`, true);
      if ((points ?? o.points) >= 1500) {
        hostSay('bigHit');
        later(common.sparkle, 300);
      }
    } else if (o.type === 'bankrupt') {
      pop('0', false);
      doShake();
      hostSay('bankrupt');
    } else if (o.type === 'joker') hostSay('joker');
    else if (o.type === 'loseTurn' && !o.usedJoker) hostSay('loseTurn');
    else if (o.type === 'miss' && !o.usedJoker && Math.random() < 0.5) hostSay('miss');
  };

  const spin = () => {
    if (phase !== 'idle' || ended) return;
    const index = Math.floor(Math.random() * rules.wheel.length);
    const jitter = (Math.random() - 0.5) * (SEG_DEG - 8);
    const next = targetRotation(rotation, index, reducedMotion() ? 1 : 5, jitter);
    const ms = reducedMotion() ? 700 : SPIN_MS;
    stopTicks.current();
    stopTicks.current = sfx.playSpin(rotation, next, ms / 1000);
    setRotation(next);
    setPhase('spinning');
    setMessage(gt('spinning'));
    spinTimer.current = setTimeout(() => {
      const seg = rules.wheel[segmentAt(next)];
      if (seg.kind === 'points') {
        const v = Math.round(seg.value * mult);
        setArmed(v);
        sfx.playLandPoints(v);
        setPhase('consonant');
        setMessage(gt('pickConsonant', { v }));
        return;
      }
      setRound((r) => {
        const res = applySegment(r, seg);
        if (res.outcome) say(res.outcome);
        return res.s;
      });
      setPhase('idle');
    }, ms);
  };

  const pickLetter = (l: string) => {
    if (screen === 'final') return pickFinal(l);
    if (phase === 'consonant' && CONSONANTS.includes(l)) {
      const res = guessConsonant(round, l, armed);
      setRound(res.s);
      say(res.outcome);
      setPhase('idle');
    } else if (phase === 'vowel' && VOWELS.includes(l)) {
      sfx.playCoin();
      pop(`−${round.vowelCost}`, false);
      const res = buyVowel(round, l);
      setRound(res.s);
      say(res.outcome);
      setPhase('idle');
    }
  };

  // ── Final round ────────────────────────────────────────────────
  const startFinal = () => {
    const w = pickRandom(finalPool(level), used.current);
    setFinalWord(w);
    setFinalRound(newFinal(w?.de ?? ''));
    setPicks([]);
    setFinalStage('pick');
    setTyped('');
    setScreen('final');
    setBanner({ key: Date.now(), title: gt('finalTitle'), sub: gt('finalPrize', { n: rules.finalPrize }) });
    common.drumroll(1.2);
    hostSay('final');
  };

  const pickFinal = (l: string) => {
    if (finalStage !== 'pick' || !canPickFinal(picks, l)) return;
    common.select();
    const next = [...picks, l];
    setPicks(next);
    if (finalPicksComplete(next)) {
      const guessed = new Set([...finalRound.guessed, ...next]);
      later(() => {
        const hits = next.filter((x) => lettersIn(finalRound.answer).has(x)).length;
        if (hits) sfx.playLetterHit(hits);
        else sfx.playMiss();
        setFinalRound((r) => ({ ...r, guessed }));
        setFinalStage('solve');
        setTimeLeft(rules.finalSeconds);
      }, 400);
    }
  };

  // Final countdown.
  useEffect(() => {
    if (screen !== 'final' || finalStage !== 'solve') return;
    if (timeLeft <= 0) {
      setFinalStage('lost');
      common.timeUp();
      later(common.gameOver, 500);
      hostSay('finalLose');
      return;
    }
    const id = setTimeout(() => {
      if (timeLeft <= 6) common.countdownTick();
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => clearTimeout(id);
  }, [screen, finalStage, timeLeft]); // eslint-disable-line react-hooks/exhaustive-deps

  const submitFinal = () => {
    if (finalStage !== 'solve') return;
    if (solutionMatches(finalRound.answer, typed)) {
      setFinalStage('won');
      addPoints(rules.finalPrize);
      pop(`+${rules.finalPrize}`, true);
      setConfetti((k) => k + 1);
      common.drumroll(0.8);
      later(common.newRecord, 800);
      hostSay('finalWin');
      if (finalWord) later(() => speak(withArticle(finalWord), { accent: 'de-AT' }), 3400);
    } else {
      sfx.playWrongSolve();
      setTyped('');
      setMessage(gt('wrongSolve'));
    }
  };

  const endShow = () => {
    setScreen('over');
    const record = total > bestAtStart.current;
    if (record) {
      setConfetti((k) => k + 1);
      common.newRecord();
      hostSay('record');
    } else {
      common.applause(0, 2);
      hostSay('showEnd');
    }
  };

  // Physical keyboard for letters while a letter is expected.
  const expecting = (screen === 'play' && (phase === 'consonant' || phase === 'vowel')) || (screen === 'final' && finalStage === 'pick');
  useEffect(() => {
    if (!expecting) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
      const l = letterKey(e.key);
      const g = screen === 'final' ? finalRound.guessed : round.guessed;
      if (g.has(l)) return;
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
    if (roundNo >= SHOW_ROUNDS) startFinal();
    else startRound(roundNo + 1);
  };

  const levelPicker = (
    <div role="radiogroup" aria-label={gt('level')} className="flex gap-1 rounded-full bg-white/10 p-1">
      {GAME_LEVELS.map((lv) => (
        <button
          key={lv}
          type="button"
          role="radio"
          aria-checked={level === lv}
          onClick={() => {
            common.click();
            setLevel(lv);
          }}
          className={cn('rounded-full px-3 py-1 text-sm font-bold transition', level === lv ? 'bg-[#FFC83D] text-[#2A0E61]' : 'text-white/80 hover:text-white')}
          style={{ fontFamily: TITLE_FONT }}
        >
          {lv}
        </button>
      ))}
    </div>
  );

  const musicButton = useGameMusicButton(
    screen === 'final' ? SHOW_FINAL : screen === 'play' ? SHOW_ROUND : SHOW_BED,
    soundOn,
    'bg-white/10 text-white hover:bg-white/20',
  );

  const header = (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <GameBackLink light />
      <div className="flex items-center gap-2">
      {musicButton}
      <button
        type="button"
        onClick={() => {
          setSoundOn(!soundOn);
          if (!soundOn) common.click();
        }}
        aria-pressed={soundOn}
        aria-label={soundOn ? gt('soundOff') : gt('soundOn')}
        title={soundOn ? gt('soundOff') : gt('soundOn')}
        className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
      >
        {soundOn ? <Volume2 size={18} aria-hidden /> : <VolumeX size={18} aria-hidden />}
      </button>
      </div>
    </div>
  );

  const title = (
    <h1 className="mt-3 text-center text-4xl tracking-wide text-[#FFC83D] drop-shadow-[0_3px_0_#7B1FA2] md:text-5xl" style={{ fontFamily: TITLE_FONT }}>
      Glücksrad
    </h1>
  );

  const fx = (
    <>
      <Confetti burst={confetti} />
      {banner && <RoundBanner key={banner.key} title={banner.title} sub={banner.sub} />}
    </>
  );

  // ── Setup ──────────────────────────────────────────────────────
  if (screen === 'setup') {
    return (
      <Stage shake={false}>
        {header}
        {title}
        <div className="mx-auto mt-6 max-w-2xl space-y-6 text-white" style={{ fontFamily: BODY_FONT }}>
          <HostBar say={host} lang={lang} talking={talking} label={gt('host')} />
          <section className="space-y-4 rounded-3xl border border-[#FFC83D]/40 bg-[#1A0840]/70 p-5">
            <h2 className="text-xl text-[#FFC83D]" style={{ fontFamily: TITLE_FONT }}>{gt('setupTitle')}</h2>
            <p className="text-white/80">{gt('setupText')}</p>
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-widest text-white/60">{gt('level')}</p>
              {levelPicker}
            </div>
            <div className="space-y-2">
              <p id="gr-diff" className="text-[11px] uppercase tracking-widest text-white/60">{gt('difficulty')}</p>
              <div role="radiogroup" aria-labelledby="gr-diff" className="grid gap-2 sm:grid-cols-3">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    role="radio"
                    aria-checked={difficulty === d}
                    onClick={() => {
                      common.select();
                      setDifficulty(d);
                    }}
                    className={cn(
                      'rounded-2xl border-2 p-3 text-left transition',
                      difficulty === d ? 'border-[#FFC83D] bg-[#FFC83D]/15 shadow-[0_0_24px_rgba(255,200,61,0.3)]' : 'border-white/15 bg-white/5 hover:border-white/40',
                    )}
                  >
                    <span className="flex items-center gap-1 text-lg text-[#FFC83D]" style={{ fontFamily: TITLE_FONT }}>
                      {gt(`diff_${d}`)}
                      <span className="ml-auto flex" aria-hidden>
                        {Array.from({ length: DIFFICULTIES.indexOf(d) + 1 }, (_, i) => <Star key={i} size={14} fill="#FFC83D" />)}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-white/75">{gt(`diffHint_${d}`)}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-sm text-white/70">{gt('best', { n: best })}</span>
              <ShowButton primary onClick={startShow} className="gr-pulse text-base">
                <Sparkles size={18} aria-hidden /> {gt('startShow')}
              </ShowButton>
            </div>
          </section>
        </div>
      </Stage>
    );
  }

  // ── Show over ──────────────────────────────────────────────────
  if (screen === 'over') {
    const stars = Math.min(3, Math.round((roundWins + (finalStage === 'won' ? 1 : 0)) / 2));
    const record = total > bestAtStart.current;
    return (
      <Stage shake={false}>
        {fx}
        {header}
        {title}
        <div className="mx-auto mt-6 max-w-xl space-y-5 text-center text-white" style={{ fontFamily: BODY_FONT }}>
          <HostBar say={host} lang={lang} talking={talking} label={gt('host')} />
          <div className="space-y-3 rounded-3xl border-2 border-[#FFC83D] bg-[#1A0840]/80 p-6 shadow-[0_0_60px_rgba(255,200,61,0.25)]">
            <Trophy size={56} className="mx-auto text-[#FFC83D] drop-shadow-[0_0_18px_rgba(255,200,61,0.7)]" aria-hidden />
            <p className="text-3xl text-[#FFC83D]" style={{ fontFamily: TITLE_FONT }}>{gt('showOver')}</p>
            <div className="flex justify-center gap-1" aria-label={`${stars}/3`}>
              {[0, 1, 2].map((i) => (
                <Star key={i} size={36} className={cn('transition', i < stars ? 'text-[#FFC83D] drop-shadow-[0_0_10px_rgba(255,200,61,0.8)]' : 'text-white/20')} fill={i < stars ? '#FFC83D' : 'none'} aria-hidden />
              ))}
            </div>
            <p className="text-5xl font-bold tabular-nums" style={{ fontFamily: TITLE_FONT }}>{total}</p>
            {record && <p className="inline-block rounded-full bg-[#FF4D6D] px-3 py-1 text-sm font-bold">{gt('newRecord')}</p>}
            <p className="text-white/80">{gt('roundsWon', { n: roundWins, t: SHOW_ROUNDS })} · {gt('best', { n: best })}</p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <ShowButton primary onClick={startShow}>{gt('newShow')}</ShowButton>
              <ShowButton onClick={() => setScreen('setup')}>{gt('setupTitle')}</ShowButton>
            </div>
          </div>
        </div>
      </Stage>
    );
  }

  // ── Final round ────────────────────────────────────────────────
  if (screen === 'final') {
    const fRows = boardRows(finalRound.answer, Math.max(12, [...finalRound.answer].length));
    const cons = picks.filter((l) => CONSONANTS.includes(l)).length;
    const vow = picks.filter((l) => VOWELS.includes(l)).length;
    const active = finalStage === 'pick' ? [...CONSONANTS, ...VOWELS].filter((l) => canPickFinal(picks, l)) : [];
    return (
      <Stage shake={shake}>
        {fx}
        {header}
        {title}
        <div className="mx-auto mt-4 max-w-3xl space-y-4 text-white" style={{ fontFamily: BODY_FONT }}>
          <HostBar say={host} lang={lang} talking={talking} label={gt('host')} />
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="rounded-full bg-[#FFC83D] px-3 py-1 font-bold text-[#2A0E61]" style={{ fontFamily: TITLE_FONT }}>{gt('finalTitle')}</span>
            <span className="rounded-full bg-white/10 px-3 py-1">{gt('finalPrize', { n: rules.finalPrize })}</span>
            <span className="rounded-full bg-white/10 px-3 py-1">{gt('total')}: <b className="tabular-nums">{total}</b></span>
          </div>
          {finalWord && (
            <p className="text-center text-sm text-white/80">
              <span className="mr-2 rounded-full bg-white/10 px-2 py-0.5 text-[11px] uppercase tracking-widest text-[#FFC83D]">{gt('category')}</span>
              <span lang="de">{finalWord.category}</span>
            </p>
          )}
          <div className="relative">
            <Board rows={fRows} guessed={finalRound.guessed} revealAll={finalStage === 'won' || finalStage === 'lost'} label={gt('board')} />
            {float && <FloatScore key={float.key} text={float.text} good={float.good} />}
          </div>
          <p className="text-center text-white/70">{gt('finalGiven')}</p>

          {finalStage === 'pick' && (
            <>
              <p aria-live="polite" className="text-center font-medium">{gt('finalPick', { c: cons, v: vow })}</p>
              <Keyboard label={gt('keyboard')} active={active} guessed={new Set([...FINAL_GIVEN, ...picks])} onPick={pickLetter} vowelLabel={gt('vowel')} consonantLabel={gt('consonant')} />
            </>
          )}

          {finalStage === 'solve' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitFinal();
              }}
              className="space-y-3"
            >
              <Countdown left={timeLeft} total={rules.finalSeconds} label={gt('finalSolve', { s: timeLeft })} />
              <div className="flex flex-wrap justify-center gap-2">
                <label className="sr-only" htmlFor="gr-final">{gt('solvePlaceholder')}</label>
                <input
                  id="gr-final"
                  autoFocus
                  lang="de"
                  value={typed}
                  onChange={(e) => setTyped(e.target.value)}
                  placeholder={gt('solvePlaceholder')}
                  className="min-w-0 flex-1 rounded-xl border-2 border-[#FFC83D]/60 bg-[#1A0840] px-4 py-2.5 text-lg text-white placeholder:text-white/40 focus:border-[#FFC83D] focus:outline-none sm:max-w-sm"
                />
                <ShowButton type="submit" primary disabled={!typed.trim()}>{gt('solveSubmit')}</ShowButton>
              </div>
              <p aria-live="polite" className="min-h-[1.5rem] text-center">{message}</p>
            </form>
          )}

          {(finalStage === 'won' || finalStage === 'lost') && finalWord && (
            <div className="mx-auto max-w-lg space-y-3 rounded-3xl border border-[#FFC83D]/40 bg-[#1A0840]/80 p-5 text-center">
              <p className="text-2xl text-[#FFC83D]" style={{ fontFamily: TITLE_FONT }}>{finalStage === 'won' ? gt('finalWon', { n: rules.finalPrize }) : gt('finalLost')}</p>
              <AnswerLine word={finalWord} gt={gt} />
              <ShowButton primary onClick={endShow}>{gt('showOver')}</ShowButton>
            </div>
          )}
        </div>
      </Stage>
    );
  }

  // ── Round ──────────────────────────────────────────────────────
  if (!word) {
    return (
      <Stage shake={false}>
        <GameBackLink light />
        <p className="p-6 text-white" style={{ fontFamily: BODY_FONT }}>{gt('noWords')}</p>
      </Stage>
    );
  }

  const rows = boardRows(round.answer, Math.max(12, ...round.answer.split(' ').map((w) => [...w].length)));
  const letterMode = phase === 'consonant' ? CONSONANTS : phase === 'vowel' ? VOWELS : [];

  return (
    <Stage shake={shake}>
      {fx}
      {header}
      {title}

      <dl className="mx-auto mt-4 grid max-w-xl grid-cols-3 gap-2 text-center" style={{ fontFamily: BODY_FONT }}>
        <Stat label={gt('roundOf', { n: roundNo, t: SHOW_ROUNDS })} value={`${round.misses}/${round.maxMisses}`} sub={gt('missesLeft', { n: round.maxMisses - round.misses })} />
        <Stat label={gt('roundScore')} value={round.roundScore} sub={mult > 1 ? gt('multiplier', { m: fmtMult(mult, lang) }) : gt(`diff_${difficulty}`)} />
        <Stat label={gt('total')} value={total} sub={gt('best', { n: best })} />
      </dl>

      <div className="mx-auto mt-3 max-w-xl" style={{ fontFamily: BODY_FONT }}>
        <HostBar say={host} lang={lang} talking={talking} label={gt('host')} />
      </div>

      <div className="mt-4 grid items-center gap-6 lg:grid-cols-[minmax(0,340px)_1fr]">
        <Wheel rotation={rotation} spinning={phase === 'spinning'} segments={rules.wheel} />

        <div className="min-w-0 space-y-4">
          <p className="text-center text-sm text-white/80" style={{ fontFamily: BODY_FONT }}>
            <span className="mr-2 rounded-full bg-white/10 px-2 py-0.5 text-[11px] uppercase tracking-widest text-[#FFC83D]">{gt('category')}</span>
            <span lang="de">{word.category}</span>
            {round.jokers > 0 && <span className="ml-2 rounded-full bg-[#FFC83D] px-2 py-0.5 text-xs font-bold text-[#2A0E61]">{gt('joker')} × {round.jokers}</span>}
          </p>

          <div className="relative">
            <Board rows={rows} guessed={round.guessed} revealAll={ended} label={gt('board')} />
            {float && <FloatScore key={float.key} text={float.text} good={float.good} />}
          </div>

          <p aria-live="polite" className="min-h-[1.5rem] text-center text-base font-medium text-white" style={{ fontFamily: BODY_FONT }}>
            {message}
          </p>

          {!ended && (
            <>
              <div className="flex flex-wrap justify-center gap-2" style={{ fontFamily: BODY_FONT }}>
                <ShowButton onClick={spin} disabled={phase !== 'idle'} primary className={phase === 'idle' ? 'gr-pulse' : ''}>
                  <RotateCw size={18} className={phase === 'spinning' ? 'animate-spin' : ''} aria-hidden /> {gt('spin')}
                </ShowButton>
                <ShowButton onClick={() => { common.click(); setPhase('vowel'); }} disabled={phase !== 'idle' || !canBuyVowel(round)}>
                  {gt('buyVowel', { n: round.vowelCost })}
                </ShowButton>
                <ShowButton onClick={() => { sfx.playOpenSolve(); setPhase('solve'); }} disabled={phase !== 'idle'}>
                  {gt('solve')}
                </ShowButton>
                <ShowButton onClick={() => { sfx.playHint(); setRound((r) => showHint(r)); }} disabled={round.hintShown || phase === 'spinning'}>
                  <Lightbulb size={16} aria-hidden /> {round.misses >= 2 || round.hintCost === 0 ? gt('hint') : gt('hintCost', { n: round.hintCost })}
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
                  <ShowButton onClick={() => { common.click(); setPhase('idle'); }}>{gt('cancel')}</ShowButton>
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
              <p className="hidden text-center text-xs text-white/50 md:block" style={{ fontFamily: BODY_FONT }}>{gt('stageHint')}</p>
            </>
          )}

          {ended && (
            <div className="mx-auto max-w-lg space-y-3 rounded-3xl border border-[#FFC83D]/40 bg-[#1A0840]/80 p-5 text-center text-white" style={{ fontFamily: BODY_FONT }}>
              <p className="text-2xl text-[#FFC83D]" style={{ fontFamily: TITLE_FONT }}>{round.status === 'won' ? gt('won') : gt('lost')}</p>
              <AnswerLine word={word} gt={gt} />
              {round.status === 'won' && <PronBonus key={roundNo} answer={round.answer} awarded={pronAwarded} onAward={awardPron} />}
              <ShowButton onClick={nextRound} primary>{roundNo >= SHOW_ROUNDS ? gt('toFinal') : gt('nextRound')}</ShowButton>
            </div>
          )}
        </div>
      </div>
    </Stage>
  );
}

function AnswerLine({ word, gt }: { word: GameWord; gt: ReturnType<typeof useGamesText>['gt'] }) {
  return (
    <>
      <p>
        <span className="text-white/60">{gt('answer')}: </span>
        <span lang="de" className="text-xl font-bold">{withArticle(word)}</span>
        <button type="button" onClick={() => speak(withArticle(word), { accent: 'de-AT' })} aria-label={`${word.de} – anhören`} className="ml-2 inline-grid h-8 w-8 place-items-center rounded-full bg-white/10 align-middle hover:bg-white/20">
          <Volume2 size={16} aria-hidden />
        </button>
      </p>
      <p><span className="text-white/60">{gt('meaning')}: </span><span lang="tr">{word.tr}</span></p>
    </>
  );
}

function Stage({ children, shake }: { children: ReactNode; shake: boolean }) {
  return (
    <div className="relative min-h-[100dvh] overflow-hidden bg-[#160631] px-4 pb-28 pt-5 md:px-8 lg:pb-16">
      {/* Stage lights + sweeping spotlights */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,#7B1FA2_0%,transparent_60%),radial-gradient(ellipse_at_bottom_left,#2A0E61_0%,transparent_55%)] opacity-90" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 flex justify-around">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="gr-beam h-[85vh] w-40 opacity-60"
            style={{ animationDelay: `${i * -3}s`, background: 'linear-gradient(to bottom, rgba(255,240,200,0.22), transparent 80%)', clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)' }}
          />
        ))}
      </div>
      <div aria-hidden className="gr-bulbs pointer-events-none absolute inset-x-0 top-0 h-3" />
      <div className={cn('relative mx-auto max-w-6xl', shake && 'gr-shake')}>{children}</div>
    </div>
  );
}

const CONFETTI_COLORS = ['#FFC83D', '#FF4D6D', '#4CC9F0', '#06D6A0', '#9B5DE5', '#FFFFFF'];

function Confetti({ burst }: { burst: number }) {
  const [show, setShow] = useState(0);
  useEffect(() => {
    if (!burst) return;
    setShow(burst);
    const id = setTimeout(() => setShow(0), 4200);
    return () => clearTimeout(id);
  }, [burst]);
  const pieces = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        left: Math.random() * 100,
        dx: `${(Math.random() - 0.5) * 30}vw`,
        rot: `${Math.random() * 1080 - 540}deg`,
        dur: `${2.2 + Math.random() * 1.6}s`,
        delay: `${Math.random() * 0.5}s`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        w: 6 + Math.random() * 6,
        round: Math.random() < 0.3,
      })),
    [show], // eslint-disable-line react-hooks/exhaustive-deps
  );
  if (!show) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="gr-confetti"
          style={{ left: `${p.left}%`, width: p.w, height: p.round ? p.w : p.w * 1.6, background: p.color, borderRadius: p.round ? '50%' : 2, ['--dx' as string]: p.dx, ['--rot' as string]: p.rot, ['--dur' as string]: p.dur, ['--delay' as string]: p.delay }}
        />
      ))}
    </div>
  );
}

function RoundBanner({ title, sub }: { title: string; sub: string }) {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const id = setTimeout(() => setOn(false), 2300);
    return () => clearTimeout(id);
  }, []);
  if (!on) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-1/3 z-30 flex justify-center">
      <div className="gr-banner rounded-2xl border-4 border-[#FFC83D] bg-gradient-to-r from-[#7B1FA2] via-[#9B5DE5] to-[#7B1FA2] px-8 py-3 text-center shadow-[0_0_60px_rgba(255,200,61,0.5)]">
        <p className="text-3xl text-[#FFC83D] md:text-4xl" style={{ fontFamily: TITLE_FONT }}>{title}</p>
        <p className="text-sm font-bold uppercase tracking-widest text-white" style={{ fontFamily: BODY_FONT }}>{sub}</p>
      </div>
    </div>
  );
}

function FloatScore({ text, good }: { text: string; good: boolean }) {
  return (
    <span
      aria-hidden
      className={cn('gr-float pointer-events-none absolute left-1/2 top-1/3 z-20 text-4xl drop-shadow-[0_3px_0_rgba(0,0,0,0.4)]', good ? 'text-[#FFC83D]' : 'text-[#FF4D6D]')}
      style={{ fontFamily: TITLE_FONT }}
    >
      {text}
    </span>
  );
}

function Countdown({ left, total, label }: { left: number; total: number; label: string }) {
  const pct = Math.max(0, left / total);
  return (
    <div className="mx-auto max-w-md space-y-1 text-center">
      <p className={cn('font-bold', left <= 5 && 'animate-pulse text-[#FF4D6D]')}>{label}</p>
      <div className="h-3 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={left} aria-label={label}>
        <div className={cn('h-full rounded-full transition-[width] duration-1000 ease-linear', left <= 5 ? 'bg-[#FF4D6D]' : 'bg-gradient-to-r from-[#FFC83D] to-[#FF8C42]')} style={{ width: `${pct * 100}%` }} />
      </div>
    </div>
  );
}

function Wheel({ rotation, spinning, segments }: { rotation: number; spinning: boolean; segments: Segment[] }) {
  const R = 150;
  const segs = segments.map((seg, i) => {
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
    <div className={cn('relative mx-auto aspect-square w-full max-w-[340px]', spinning && 'gr-chase')} aria-hidden>
      {/* Pointer */}
      <svg viewBox="0 0 40 40" className="absolute left-1/2 top-[-6px] z-10 h-10 w-10 -translate-x-1/2 drop-shadow-[0_3px_4px_rgba(0,0,0,0.5)]">
        <path d="M20 38 L6 8 Q20 -2 34 8 Z" fill="#FFC83D" stroke="#7B1FA2" strokeWidth={3} />
      </svg>
      <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#FFC83D,#FF8C42,#FFC83D,#FFF3C4,#FFC83D)] p-3 shadow-[0_0_60px_rgba(255,200,61,0.35)]">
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
      {/* Rim bulbs (chase while spinning) */}
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i * 15 * Math.PI) / 180;
        return (
          <span
            key={i}
            className="gr-bulb absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF7D6]"
            style={{ left: `${50 + 48.6 * Math.sin(a)}%`, top: `${50 - 48.6 * Math.cos(a)}%`, animationDelay: `${(i % 2) * 0.6}s` }}
          />
        );
      })}
    </div>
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
