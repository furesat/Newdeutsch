// Galgenmännchen — chalkboard look: wooden frame, chalk dust, hand-drawn letters (Gochi Hand + Kalam).
// One game = 10 words; German hints from the course entry, the article after solving.
import { useEffect, useMemo, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { recordGameAnswer } from '../learningEvents';
import { Lightbulb, Star, Volume2, VolumeX } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { speak } from '@/lib/tts';
import { cn } from '@/lib/utils';
import type { Article } from '@/types/content';
import { useGameFonts } from '../fonts';
import { GAME_LEVELS, loadBest, pickRandom, saveBest, type GameLevel, type GameWord } from '../wordBank';
import { useGamesText } from '../copy';
import { GameBackLink, useGameMusicButton } from '../GameShell';
import { CHALK_GUITAR } from '../sounds/tracks';
import { useGameSound } from '../sound';
import * as common from '../sounds/common';
import * as gmS from '../sounds/galgenmaennchen';
import {
  ARTICLES,
  ARTICLE_BONUS,
  DIFFICULTIES,
  HINT_COST,
  RULES,
  SESSION_WORDS,
  germanHints,
  guess,
  letterKey,
  newWord,
  sessionPool,
  wordScore,
  type Difficulty,
  type Hint,
  type WordState,
} from './logic';

const GAME = 'galgenmaennchen';
const TITLE_FONT = "'Gochi Hand', cursive";
const BODY_FONT = "'Kalam', 'Comic Sans MS', cursive";
const CHALK = '#F5F1E3';
const KEYS = [...'QWERTZUIOPÜ', ...'ASDFGHJKLÖÄ', ...'YXCVBNMß'];
const ARTICLE_COLORS: Record<Article, string> = { der: '#60A5FA', die: '#F87171', das: '#4ADE80' };

const withArticle = (w: GameWord) => (w.article ? `${w.article} ${w.de}` : w.de);

type Screen = 'setup' | 'play' | 'over';
interface Played {
  word: GameWord;
  won: boolean;
  points: number;
}

export default function Galgenmaennchen() {
  useGameFonts(['Gochi Hand', 'Kalam:wght@400;700']);
  const { gt, lang } = useGamesText();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const [soundOn, setSoundOn] = useGameSound();

  const [screen, setScreen] = useState<Screen>('setup');
  const [level, setLevel] = useState<GameLevel>('A1');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const rules = RULES[difficulty];
  const used = useRef(new Set<GameWord>());

  const [wordNo, setWordNo] = useState(1);
  const [word, setWord] = useState<GameWord | undefined>();
  const [state, setState] = useState<WordState>(() => newWord(''));
  const [shownHints, setShownHints] = useState(1);
  const [article, setArticle] = useState<Article | null>(null);
  const [played, setPlayed] = useState<Played[]>([]);
  const [total, setTotal] = useState(0);
  const [best, setBest] = useState(() => loadBest(profileId, GAME));
  const bestAtStart = useRef(best);
  const [lastHit, setLastHit] = useState<string | null>(null);
  const banked = useRef(false);

  const hints = useMemo<Hint[]>(() => (word ? germanHints(word, rules) : []), [word, rules]);
  const ended = state.status !== 'playing';
  const needsArticle = ended && state.status === 'won' && !!word?.article && article === null;

  useEffect(() => {
    if (total > 0) setBest(saveBest(profileId, GAME, total));
  }, [total, profileId]);

  const startWord = (n: number, lv = level, diff = difficulty) => {
    const next = pickRandom(sessionPool(lv), used.current);
    if (next) used.current.add(next);
    setWord(next);
    setState(newWord(next?.de ?? '', diff));
    setShownHints(1);
    setArticle(null);
    setWordNo(n);
    setLastHit(null);
    banked.current = false;
    common.whoosh();
  };

  const start = () => {
    used.current = new Set();
    bestAtStart.current = loadBest(profileId, GAME);
    setBest(bestAtStart.current);
    setPlayed([]);
    setTotal(0);
    setScreen('play');
    startWord(1);
  };

  // Word ended: score it, cheer or comfort, read the answer.
  useEffect(() => {
    if (screen !== 'play' || !ended || banked.current || !word) return;
    banked.current = true;
    const points = wordScore(state, level);
    recordGameAnswer('spell', word, { correct: state.status === 'won', extraAssistance: state.hintsUsed > 0 ? ['hint'] : [] });
    setPlayed((p) => [...p, { word, won: state.status === 'won', points }]);
    if (state.status === 'won') {
      setTotal((t) => t + points);
      gmS.saved();
      common.applause(0.3, 1.2, 25);
      if (!word.article) speak(word.de, { accent: 'de-AT' });
    } else {
      gmS.lost();
      setTimeout(() => speak(withArticle(word), { accent: 'de-AT' }), 900);
    }
  }, [screen, ended]); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (l: string) => {
    if (screen !== 'play' || ended) return;
    const res = guess(state, l);
    if (res.hit < 0) return;
    setState(res.s);
    setLastHit(l);
    if (res.hit > 0) gmS.letterWrite();
    else {
      gmS.wrongLetter();
      setTimeout(gmS.chalkStroke, 140);
    }
  };

  useEffect(() => {
    if (screen !== 'play' || ended) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
      const l = letterKey(e.key);
      if (KEYS.includes(l)) pick(l);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const moreHint = () => {
    if (shownHints >= hints.length || ended) return;
    gmS.hintFlip();
    setShownHints((n) => n + 1);
    setState((s) => ({ ...s, hintsUsed: s.hintsUsed + 1 }));
  };

  const chooseArticle = (a: Article) => {
    if (!word?.article || article) return;
    setArticle(a);
    recordGameAnswer('article', word, { correct: a === word.article });
    gmS.articleStamp();
    if (a === word.article) {
      common.correct();
      setTotal((t) => t + ARTICLE_BONUS);
      setPlayed((p) => p.map((x, i) => (i === p.length - 1 ? { ...x, points: x.points + ARTICLE_BONUS } : x)));
    } else common.wrong();
    setTimeout(() => speak(withArticle(word), { accent: 'de-AT' }), 450);
  };

  const next = () => {
    if (wordNo >= SESSION_WORDS) {
      setScreen('over');
      if (total > bestAtStart.current) common.newRecord();
      else common.fanfare();
    } else startWord(wordNo + 1);
  };

  const musicButton = useGameMusicButton(CHALK_GUITAR, soundOn, 'bg-black/25 text-[#F5F1E3] hover:bg-black/40');

  const header = (
    <div className="flex items-center justify-between gap-3">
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
        className="grid h-9 w-9 place-items-center rounded-full bg-black/25 text-[#F5F1E3] hover:bg-black/40"
      >
        {soundOn ? <Volume2 size={18} aria-hidden /> : <VolumeX size={18} aria-hidden />}
      </button>
      </div>
    </div>
  );

  const title = (
    <h1 className="gm-chalk mt-2 text-center text-5xl md:text-6xl" style={{ fontFamily: TITLE_FONT, color: CHALK }}>
      Galgenmännchen
    </h1>
  );

  // ── Setup ──────────────────────────────────────────────────────
  if (screen === 'setup') {
    return (
      <Board>
        {header}
        {title}
        <div className="mx-auto mt-4 grid max-w-3xl items-center gap-6 md:grid-cols-[200px_1fr]" style={{ fontFamily: BODY_FONT, color: CHALK }}>
          <Gallows parts={10} total={10} mood="happy" label={gt('gm_drawing', { n: 0, m: rules.maxMisses })} />
          <section className="space-y-4">
            <h2 className="gm-chalk text-3xl" style={{ fontFamily: TITLE_FONT }}>{gt('gm_setupTitle')}</h2>
            <p className="text-lg opacity-90">{gt('gm_setupText')}</p>
            <div className="space-y-1">
              <p id="gm-level" className="text-sm uppercase tracking-widest opacity-70">{gt('level')}</p>
              <div role="radiogroup" aria-labelledby="gm-level" className="flex flex-wrap gap-2">
                {GAME_LEVELS.map((lv) => (
                  <ChalkChip key={lv} active={level === lv} onClick={() => { common.click(); setLevel(lv); }}>{lv}</ChalkChip>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <p id="gm-diff" className="text-sm uppercase tracking-widest opacity-70">{gt('difficulty')}</p>
              <div role="radiogroup" aria-labelledby="gm-diff" className="grid gap-2 sm:grid-cols-3">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    role="radio"
                    aria-checked={difficulty === d}
                    onClick={() => { common.select(); setDifficulty(d); }}
                    className={cn('gm-key rounded-xl border-2 border-dashed p-3 text-left transition', difficulty === d ? 'border-[#FDE68A] bg-white/10' : 'border-white/30 hover:border-white/60')}
                  >
                    <span className="flex items-center gap-1 text-2xl" style={{ fontFamily: TITLE_FONT }}>
                      {gt(`diff_${d}`)}
                      <span className="ml-auto flex" aria-hidden>
                        {Array.from({ length: DIFFICULTIES.indexOf(d) + 1 }, (_, i) => <Star key={i} size={14} fill={CHALK} />)}
                      </span>
                    </span>
                    <span className="block text-sm leading-snug opacity-80">{gt(`gm_diffHint_${d}`)}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="opacity-80">{gt('best', { n: best })}</span>
              <ChalkButton primary onClick={start}>{gt('gm_start')}</ChalkButton>
            </div>
          </section>
        </div>
      </Board>
    );
  }

  // ── Summary ────────────────────────────────────────────────────
  if (screen === 'over') {
    const wins = played.filter((p) => p.won).length;
    const stars = wins >= 9 ? 3 : wins >= 6 ? 2 : wins >= 3 ? 1 : 0;
    const record = total > bestAtStart.current;
    return (
      <Board>
        {header}
        {title}
        <div className="mx-auto mt-4 max-w-2xl space-y-5 text-center" style={{ fontFamily: BODY_FONT, color: CHALK }}>
          <p className="gm-chalk text-4xl" style={{ fontFamily: TITLE_FONT }}>{gt('gm_summary')}</p>
          <div className="flex justify-center gap-1" aria-label={`${stars}/3`}>
            {[0, 1, 2].map((i) => <Star key={i} size={38} fill={i < stars ? '#FDE68A' : 'none'} className={i < stars ? 'text-[#FDE68A]' : 'opacity-30'} aria-hidden />)}
          </div>
          <p className="gm-chalk text-6xl tabular-nums" style={{ fontFamily: TITLE_FONT }}>{total}</p>
          {record && <p className="inline-block -rotate-2 rounded border-2 border-[#FDE68A] px-3 py-1 text-xl text-[#FDE68A]" style={{ fontFamily: TITLE_FONT }}>{gt('newRecord')}</p>}
          <p className="text-lg">{gt('gm_wordsSaved', { n: wins, t: played.length })} · {gt('best', { n: best })}</p>
          <section aria-labelledby="gm-learned" className="rounded-2xl bg-[#FEF3C7] p-4 text-left text-[#3F2D14] shadow-[4px_6px_0_rgba(0,0,0,0.35)]">
            <h2 id="gm-learned" className="mb-2 text-2xl" style={{ fontFamily: TITLE_FONT }}>{gt('gm_learned')}</h2>
            <ul className="divide-y divide-[#3F2D14]/15">
              {played.map((p, i) => (
                <li key={i} className="flex items-center gap-2 py-1.5">
                  <span aria-hidden className={cn('text-xl', p.won ? 'text-green-700' : 'text-red-700')}>{p.won ? '✓' : '✗'}</span>
                  <span lang="de" className="font-bold">{withArticle(p.word)}</span>
                  <span lang="tr" className="min-w-0 flex-1 truncate opacity-75">— {p.word.tr}</span>
                  <button type="button" onClick={() => speak(withArticle(p.word), { accent: 'de-AT' })} aria-label={`${p.word.de} – anhören`} className="grid h-8 w-8 shrink-0 place-items-center rounded-full hover:bg-black/10">
                    <Volume2 size={16} aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          </section>
          <div className="flex flex-wrap justify-center gap-2">
            <ChalkButton primary onClick={start}>{gt('gm_again')}</ChalkButton>
            <ChalkButton onClick={() => setScreen('setup')}>{gt('gm_setupTitle')}</ChalkButton>
          </div>
        </div>
      </Board>
    );
  }

  if (!word) {
    return (
      <Board>
        {header}
        <p className="p-6 text-xl" style={{ fontFamily: BODY_FONT, color: CHALK }}>{gt('noWords')}</p>
      </Board>
    );
  }

  // ── Play ───────────────────────────────────────────────────────
  const total10 = 10;
  const drawn = Math.min(total10, Math.ceil((state.misses / state.maxMisses) * total10));
  const lives = state.maxMisses - state.misses;
  const points = wordScore(state, level);
  return (
    <Board>
      {header}
      {title}
      <dl className="mx-auto mt-2 flex max-w-xl flex-wrap justify-center gap-x-6 gap-y-1 text-lg" style={{ fontFamily: BODY_FONT, color: CHALK }}>
        <div className="flex gap-2"><dt className="opacity-70">{gt('gm_wordOf', { n: wordNo, t: SESSION_WORDS })}</dt></div>
        <div className="flex items-center gap-2">
          <dt className="opacity-70">{gt('gm_lives')}:</dt>
          <dd className="flex gap-0.5" aria-label={String(lives)}>
            {Array.from({ length: state.maxMisses }, (_, i) => (
              <span key={i} aria-hidden className={cn('inline-block h-3 w-3 rounded-full border-2 border-[#F5F1E3]', i < lives ? 'bg-[#F5F1E3]' : 'opacity-30')} />
            ))}
          </dd>
        </div>
        <div className="flex gap-2"><dt className="opacity-70">{gt('total')}:</dt><dd className="font-bold tabular-nums">{total}</dd></div>
      </dl>

      <div className="mx-auto mt-4 grid max-w-5xl items-start gap-6 md:grid-cols-[220px_1fr]">
        <div className="mx-auto w-44 md:w-full">
          <Gallows parts={drawn} total={total10} mood={state.status === 'won' ? 'happy' : state.status === 'lost' ? 'sad' : 'worried'} label={gt('gm_drawing', { n: state.misses, m: state.maxMisses })} />
        </div>

        <div className="min-w-0 space-y-4" style={{ fontFamily: BODY_FONT, color: CHALK }}>
          <Slots answer={state.answer} guessed={state.guessed} revealAll={ended} lost={state.status === 'lost'} lastHit={lastHit} label={gt('board')} />

          {state.wrong.length > 0 && (
            <p className="text-center text-lg">
              <span className="opacity-70">{gt('gm_wrongLetters')}: </span>
              {state.wrong.map((l) => (
                <span key={l} className="mx-1 inline-block line-through decoration-[#F87171] decoration-2" style={{ fontFamily: TITLE_FONT }}>{l}</span>
              ))}
            </p>
          )}

          <HintNote hints={hints.slice(0, shownHints)} lang={lang} gt={gt} />
          {!ended && (
            <div className="flex justify-center">
              <ChalkButton onClick={moreHint} disabled={shownHints >= hints.length}>
                <Lightbulb size={16} aria-hidden /> {shownHints >= hints.length ? gt('gm_noMoreHints') : gt('gm_moreHint', { n: HINT_COST })}
              </ChalkButton>
            </div>
          )}

          {!ended && (
            <div role="group" aria-label={gt('keyboard')} className="mx-auto flex max-w-xl flex-wrap justify-center gap-1.5">
              {KEYS.map((k) => {
                const usedKey = state.guessed.has(k);
                const hit = usedKey && !state.wrong.includes(k);
                return (
                  <button
                    key={k}
                    type="button"
                    disabled={usedKey}
                    onClick={() => pick(k)}
                    aria-label={k}
                    className={cn(
                      'gm-key h-11 w-9 rounded-lg border-2 text-xl transition active:scale-90 sm:w-10',
                      !usedKey && 'border-[#F5F1E3]/60 bg-white/5 hover:bg-white/15',
                      hit && 'border-[#4ADE80] bg-[#4ADE80]/20 text-[#BBF7D0]',
                      usedKey && !hit && 'border-white/10 text-white/25 line-through',
                    )}
                    style={{ fontFamily: TITLE_FONT }}
                  >
                    {k}
                  </button>
                );
              })}
            </div>
          )}

          {ended && (
            <div className="mx-auto max-w-lg space-y-3 rounded-2xl bg-[#FEF3C7] p-5 text-center text-[#3F2D14] shadow-[4px_6px_0_rgba(0,0,0,0.35)]">
              <p className="text-3xl" style={{ fontFamily: TITLE_FONT }}>{state.status === 'won' ? gt('gm_saved') : gt('gm_lost')}</p>
              {needsArticle ? (
                <div className="space-y-2">
                  <p className="text-lg font-bold">{gt('gm_articleQ')}</p>
                  <div className="flex justify-center gap-2">
                    {ARTICLES.map((a) => (
                      <button
                        key={a}
                        type="button"
                        onClick={() => chooseArticle(a)}
                        className="min-h-12 min-w-20 rounded-xl border-4 bg-white px-4 text-2xl font-bold transition hover:-translate-y-0.5 active:scale-95"
                        style={{ fontFamily: TITLE_FONT, borderColor: ARTICLE_COLORS[a], color: '#3F2D14' }}
                        lang="de"
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                  <p lang="de" className="text-2xl font-bold">… {word.de}</p>
                </div>
              ) : (
                <>
                  {article && word.article && (
                    <p className={cn('gm-stamp mx-auto inline-block -rotate-3 rounded-lg border-4 px-3 py-0.5 text-xl', article === word.article ? 'border-green-700 text-green-800' : 'border-red-700 text-red-800')} style={{ fontFamily: TITLE_FONT }}>
                      {article === word.article ? gt('gm_articleRight', { n: ARTICLE_BONUS }) : gt('gm_articleWrong', { a: word.article })}
                    </p>
                  )}
                  <p>
                    <span lang="de" className="text-2xl font-bold" style={{ color: word.article ? ARTICLE_COLORS[word.article] : undefined, textShadow: '0 1px 0 rgba(0,0,0,0.35)' }}>{withArticle(word)}</span>
                    <button type="button" onClick={() => speak(withArticle(word), { accent: 'de-AT' })} aria-label={`${word.de} – anhören`} className="ml-2 inline-grid h-8 w-8 place-items-center rounded-full bg-black/10 align-middle hover:bg-black/20">
                      <Volume2 size={16} aria-hidden />
                    </button>
                  </p>
                  {word.plural && word.article && <p lang="de" className="text-sm opacity-75">Plural: {word.plural}</p>}
                  <p><span className="opacity-70">{gt('meaning')}: </span><span lang="tr" className="font-bold">{word.tr}</span></p>
                  {state.status === 'won' && <p className="font-bold text-green-800">{gt('gm_points', { n: played[played.length - 1]?.points ?? points })}</p>}
                  <ChalkButton primary onClick={next}>{wordNo >= SESSION_WORDS ? gt('gm_finish') : gt('gm_next')}</ChalkButton>
                </>
              )}
            </div>
          )}
          {!ended && <p className="hidden text-center text-sm opacity-60 md:block">{gt('stageHint')}</p>}
        </div>
      </div>
    </Board>
  );
}

function Board({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] bg-[#5B3A1E] p-2 pb-24 md:p-4 lg:pb-4" style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,0,0,0.08) 0 3px, transparent 3px 22px), linear-gradient(180deg, #7A4E2A, #4E3017)' }}>
      <div className="gm-board relative min-h-[calc(100dvh-1rem)] rounded-2xl border-[6px] border-[#3B2412] px-4 pb-10 pt-4 shadow-[inset_0_0_80px_rgba(0,0,0,0.55),0_10px_30px_rgba(0,0,0,0.5)] md:px-8">
        {children}
        {/* Chalk tray */}
        <div aria-hidden className="pointer-events-none absolute inset-x-6 bottom-2 flex h-3 items-center gap-3 rounded bg-[#3B2412]/80 px-3">
          <span className="h-1.5 w-8 rounded-full bg-[#F5F1E3]" />
          <span className="h-1.5 w-5 rounded-full bg-[#FDE68A]" />
          <span className="h-2 w-10 rounded-sm bg-[#9CA3AF]" />
        </div>
      </div>
    </div>
  );
}

function ChalkChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={cn('gm-key min-h-10 min-w-14 rounded-full border-2 px-3 text-xl transition', active ? 'border-[#FDE68A] bg-[#FDE68A] text-[#2F4F3E]' : 'border-[#F5F1E3]/50 hover:border-[#F5F1E3]')}
      style={{ fontFamily: TITLE_FONT }}
    >
      {children}
    </button>
  );
}

function ChalkButton({ children, primary, className, type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean }) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-xl transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40',
        primary ? 'bg-[#FDE68A] text-[#2F4F3E] shadow-[0_5px_0_#B45309] hover:brightness-105' : 'border-2 border-dashed border-[#F5F1E3]/60 text-[#F5F1E3] hover:bg-white/10',
        className,
      )}
      style={{ fontFamily: TITLE_FONT }}
      {...rest}
    >
      {children}
    </button>
  );
}

function Slots({ answer, guessed, revealAll, lost, lastHit, label }: { answer: string; guessed: ReadonlySet<string>; revealAll: boolean; lost: boolean; lastHit: string | null; label: string }) {
  const words = answer.split(' ');
  const pattern = words.map((w) => [...w].map((c) => (/[A-Za-zÄÖÜäöüß]/.test(c) ? (revealAll || guessed.has(letterKey(c)) ? c : '_') : c)).join(' ')).join('  /  ');
  return (
    <div role="img" aria-label={`${label}: ${pattern}`} className="flex flex-wrap justify-center gap-x-6 gap-y-3 py-2">
      {words.map((w, wi) => (
        <div key={wi} className="flex gap-1.5">
          {[...w].map((c, ci) => {
            const isLetter = /[A-Za-zÄÖÜäöüß]/.test(c);
            const k = isLetter ? letterKey(c) : c;
            const shown = !isLetter || guessed.has(k) || revealAll;
            const missed = lost && isLetter && !guessed.has(k);
            return (
              <span key={ci} className="flex w-[clamp(1.4rem,7vw,2.4rem)] flex-col items-center">
                <span
                  key={shown ? 'on' : 'off'}
                  className={cn('gm-chalk h-[1.3em] text-[clamp(1.6rem,8vw,2.8rem)] leading-none', shown && (lastHit === k || revealAll) && 'gm-write', missed && 'text-[#FCA5A5]')}
                  style={{ fontFamily: "'Gochi Hand', cursive" }}
                >
                  {shown ? (c === 'ß' ? 'ß' : c.toLocaleUpperCase('de-DE')) : ''}
                </span>
                {isLetter && <span aria-hidden className="h-1 w-full rounded-full bg-[#F5F1E3]/80" />}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function HintNote({ hints, lang, gt }: { hints: Hint[]; lang: string; gt: ReturnType<typeof useGamesText>['gt'] }) {
  return (
    <section aria-label={gt('gm_hints')} aria-live="polite" className="relative mx-auto max-w-lg -rotate-1 rounded-sm bg-[#FEF9C3] px-4 pb-3 pt-5 text-[#3F2D14] shadow-[4px_6px_0_rgba(0,0,0,0.35)]">
      <span aria-hidden className="absolute left-1/2 top-1 h-3 w-3 -translate-x-1/2 rounded-full bg-[#DC2626] shadow" />
      <p className="text-sm font-bold uppercase tracking-widest opacity-60">{gt('gm_hints')}</p>
      <ul className="mt-1 space-y-1.5 text-lg leading-snug">
        {hints.map((h, i) => (
          <li key={i} className="gm-flip" style={{ animationDelay: '0s' }}>
            {h.kind === 'turkish' ? (
              <span><span className="opacity-60">{gt('gm_trHint')}: </span><b lang="tr">{h.tr}</b></span>
            ) : h.kind === 'example' ? (
              <span>
                <span lang="de">„{h.de}“</span>
                {lang !== 'de' && <span className="block text-sm opacity-60">{gt('gm_exampleTr')}: <span lang="tr">{h.tr}</span></span>}
              </span>
            ) : (
              <span lang="de">{h.de}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Chalk gallows: `parts` of `total` strokes drawn (newest animates in). */
function Gallows({ parts, total, mood, label }: { parts: number; total: number; mood: 'worried' | 'happy' | 'sad'; label: string }) {
  const strokes: ReactNode[] = [
    <path key="ground" d="M10 190 H130" />,
    <path key="pole" d="M40 190 V20" />,
    <path key="beam" d="M40 20 H120" />,
    <path key="brace" d="M40 50 L70 20" />,
    <path key="rope" d="M120 20 V42" />,
    <circle key="head" cx={120} cy={56} r={14} />,
    <path key="body" d="M120 70 V120" />,
    <path key="arms" d="M120 84 L100 104 M120 84 L140 104" />,
    <path key="legL" d="M120 120 L104 152" />,
    <path key="legR" d="M120 120 L136 152" />,
  ].slice(0, Math.max(0, Math.round((parts / total) * 10)));
  const showFace = parts >= 6;
  const free = mood === 'happy';
  return (
    <svg viewBox="0 0 160 200" role="img" aria-label={label} className="h-auto w-full">
      <defs>
        <filter id="gm-chalk-f">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={2.2} />
        </filter>
      </defs>
      <g filter="url(#gm-chalk-f)" fill="none" stroke={CHALK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        {free ? (
          // Setup / rescued: an empty gallows and a cheering figure next to it.
          <>
            {strokes.slice(0, 4)}
            <g className="gm-jump">
              <circle cx={115} cy={110} r={13} />
              <path d="M109 108 h0 M121 108 h0" strokeWidth={4} />
              <path d="M108 115 Q115 122 122 115" strokeWidth={3} />
              <path d="M115 123 V160 M115 133 L98 112 M115 133 L132 112 M115 160 L102 188 M115 160 L128 188" />
            </g>
          </>
        ) : (
          <>
            {strokes.map((s, i) => (
              <g key={i} className={i === strokes.length - 1 ? 'gm-draw' : undefined}>{s}</g>
            ))}
            {showFace && (
              <g strokeWidth={3}>
                {mood === 'sad' ? (
                  <path d="M113 51 l4 4 m0 -4 l-4 4 M123 51 l4 4 m0 -4 l-4 4 M114 64 Q120 59 126 64" />
                ) : (
                  <path d="M115 53 h0 M125 53 h0 M115 63 Q120 61 125 63" strokeWidth={4} />
                )}
              </g>
            )}
          </>
        )}
      </g>
    </svg>
  );
}
