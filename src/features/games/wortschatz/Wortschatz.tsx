// Wortschatz — "Kelime Hazinesi": every word is a gem whose glow is its memory strength.
// Plays on the app's SRS cards (shared with /review); progress lights up Vienna at night.
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { BookHeart, Crown, Map as MapIcon, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { db } from '@/lib/db';
import { cn } from '@/lib/utils';
import { formatPct } from '@/i18n';
import type { SrsCard } from '@/types/progress';
import { useGameFonts } from '../fonts';
import { GameBackLink, useGameMusicButton } from '../GameShell';
import { useGamesText } from '../copy';
import { useGameSound } from '../sound';
import * as common from '../sounds/common';
import * as wsS from '../sounds/wortschatz';
import { WALTZ, WALTZ_FIEBER } from '../sounds/tracks';
import { saveBest } from '../wordBank';
import { Gem, LandmarkIcon, NightSky } from './art';
import { LANDMARKS, LEGENDS } from './content';
import { useWsText } from './copy';
import { BOSS_PASS, BOSS_WORDS, DAILY_NEW, PERMANENT_DAYS, buildQueue, dailyWords, weakestWords } from './engine';
import { TITLE_FONT } from './Questions';
import { Round, type SessionMode, type SessionResult } from './Round';
import { emptyStore, loadStore, saveStore, todayKey, type WortschatzStore } from './store';
import { AlbumView, EndView, MapView, districtStats } from './Views';
import { levelDistricts, type MapLevel, type WordRef } from './words';

const GAME = 'wortschatz';
const BOSS_MIN = 8;

type Screen = 'menu' | 'session' | 'end' | 'map' | 'album';

function poolFor(level: string): WordRef[] {
  const levels: MapLevel[] = level === 'A1' ? ['A1'] : level === 'A2' ? ['A1', 'A2'] : ['A1', 'A2', 'B1'];
  return levels.flatMap((lv) => levelDistricts(lv).flatMap((d) => d.words));
}

async function loadCards(profileId: string): Promise<Map<string, SrsCard>> {
  const out = new Map<string, SrsCard>();
  try {
    const list = await db.cards.where('profileId').equals(profileId).toArray();
    for (const c of list) {
      const sep = c.id.indexOf('::');
      const raw = sep === -1 ? c.id : c.id.slice(sep + 2);
      if (raw.startsWith('v:')) out.set(raw, c);
    }
  } catch {
    /* no IndexedDB: play without history */
  }
  return out;
}

export default function Wortschatz() {
  useGameFonts(['Playfair Display:wght@600;800', 'Inter:wght@400;600;700']);
  const { w, lang } = useWsText();
  const { gt } = useGamesText();
  const profileId = useStore((s) => s.settings.activeProfileId);
  const level = useStore((s) => s.settings.level);
  const [soundOn, setSoundOn] = useGameSound();
  const [screen, setScreen] = useState<Screen>('menu');
  const [cards, setCards] = useState<Map<string, SrsCard> | null>(null);
  const [store, setStore] = useState<WortschatzStore>(() => emptyStore());
  const [session, setSession] = useState<{ mode: SessionMode; entries: WordRef[]; key: number } | null>(null);
  const [result, setResult] = useState<SessionResult | null>(null);
  const [prevBest, setPrevBest] = useState(0);
  const [fieber, setFieber] = useState(false);
  const storeRef = useRef(store);
  storeRef.current = store;

  useEffect(() => {
    let alive = true;
    setCards(null);
    void Promise.all([loadCards(profileId), loadStore(profileId)]).then(([c, s]) => {
      if (!alive) return;
      setCards(c);
      setStore(s);
    });
    return () => {
      alive = false;
    };
  }, [profileId]);

  const updateStore = useCallback(
    (s: WortschatzStore) => {
      storeRef.current = s;
      setStore(s);
      void saveStore(profileId, s);
    },
    [profileId],
  );

  const pool = useMemo(() => poolFor(level), [level]);
  const all = useMemo(() => poolFor('B1'), []);
  const musicButton = useGameMusicButton(fieber ? WALTZ_FIEBER : WALTZ, soundOn, 'bg-white/10 text-[#FFE9A3] hover:bg-white/20');

  const now = Date.now();
  const permanentTotal = useMemo(() => (cards ? [...cards.values()].filter((c) => c.intervalDays >= PERMANENT_DAYS).length : 0), [cards, result]); // eslint-disable-line react-hooks/exhaustive-deps
  const mapLevel: MapLevel = level === 'A2' ? 'A2' : level === 'B1' || level === 'C1' ? 'B1' : 'A1';
  const districts = useMemo(() => (cards ? districtStats(mapLevel, cards, now) : []), [cards, mapLevel, result]); // eslint-disable-line react-hooks/exhaustive-deps
  const lit = districts.reduce((n, d) => n + d.lit, 0);
  const totalWindows = districts.reduce((n, d) => n + d.words.length, 0);
  const weakest = useMemo(() => (cards ? weakestWords(all, cards, BOSS_WORDS) : []), [cards, all, result]); // eslint-disable-line react-hooks/exhaustive-deps
  const today = todayKey();
  const tagesDone = store.tages?.date === today;
  const newLeft = Math.max(0, DAILY_NEW - store.day.newWords);

  const start = (mode: SessionMode) => {
    if (!cards) return;
    let entries: WordRef[] = [];
    if (mode === 'round') entries = buildQueue({ words: pool, cards, store, now: Date.now() }).queue;
    else if (mode === 'tages') entries = dailyWords(today);
    else {
      entries = weakest;
      wsS.bossIntro();
    }
    if (!entries.length) return;
    common.select();
    setPrevBest(store.bestCorrect);
    setSession({ mode, entries, key: Date.now() });
    setScreen('session');
  };

  const onFinish = (r: SessionResult) => {
    wsS.roundEnd();
    const s = storeRef.current;
    let next: WortschatzStore = { ...s, day: { ...s.day, rounds: s.day.rounds + 1 } };
    if (r.mode === 'round') next = { ...next, bestRound: Math.max(s.bestRound, r.score), bestCorrect: Math.max(s.bestCorrect, r.correct) };
    if (r.mode === 'tages') next = { ...next, tages: { date: today, score: r.score, correct: r.words.filter((x) => x.ok).length } };
    if (r.mode === 'boss') {
      const won = r.words.length > 0 && r.words.filter((x) => x.ok).length / r.words.length >= BOSS_PASS;
      next = { ...next, boss: { ...s.boss, done: true, won, badges: won ? [...new Set([...s.boss.badges, s.boss.week])] : s.boss.badges } };
      if (won) wsS.bossWin();
      else common.gameOver();
    }
    updateStore(next);
    saveBest(profileId, GAME, r.score);
    setResult(r);
    setFieber(false);
    setScreen('end');
  };

  const header = (
    <div className="relative flex items-center justify-between gap-3">
      {screen === 'menu' ? (
        <GameBackLink light />
      ) : (
        <button type="button" onClick={() => setScreen('menu')} className="text-sm font-semibold text-white/85 hover:text-white">← {w('menu')}</button>
      )}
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
          className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-[#FFE9A3] hover:bg-white/20"
        >
          {soundOn ? <Volume2 size={18} aria-hidden /> : <VolumeX size={18} aria-hidden />}
        </button>
      </div>
    </div>
  );

  return (
    <Stage fieber={fieber}>
      {header}
      {!cards ? (
        <p className="mt-16 text-center text-white/70">{w('loading')}</p>
      ) : screen === 'session' && session ? (
        <div className="mt-4">
          <Round
            key={session.key}
            mode={session.mode}
            entries={session.entries}
            pool={pool}
            cards={cards}
            store={store}
            profileId={profileId}
            onStore={updateStore}
            onFieber={setFieber}
            onFinish={onFinish}
          />
        </div>
      ) : screen === 'end' && result ? (
        <div className="mt-4">
          <EndView
            result={result}
            store={store}
            prevBestCorrect={prevBest}
            permanentTotal={permanentTotal}
            onStore={updateStore}
            onAgain={() => start('round')}
            onMenu={() => setScreen('menu')}
            bossPassed={store.boss.won}
          />
        </div>
      ) : screen === 'map' ? (
        <div className="mt-4"><MapView cards={cards} store={store} onStore={updateStore} initial={mapLevel} /></div>
      ) : screen === 'album' ? (
        <div className="mt-4"><AlbumView store={store} /></div>
      ) : (
        menu()
      )}
    </Stage>
  );

  function menu() {
    const acc = store.articles.total ? Math.round((store.articles.right / store.articles.total) * 100) : null;
    const unlocked = districts.filter((d) => d.complete).length;
    return (
      <div className="mx-auto mt-4 max-w-3xl space-y-4 text-white">
        <section className="text-center">
          <div className="flex justify-center gap-2" aria-hidden>
            <Gem article="der" size={34} glow={0.9} pulse />
            <Gem article="die" size={46} glow={1} pulse className="-mt-2" />
            <Gem article="das" size={34} glow={0.9} pulse />
          </div>
          <h1 className="ws-title mt-2 text-5xl font-extrabold md:text-6xl" style={{ fontFamily: TITLE_FONT }}>Wortschatz</h1>
          <p className="mx-auto mt-2 max-w-md text-white/75">{w('subtitle')}</p>
        </section>

        <button type="button" onClick={() => start('round')} disabled={!pool.length} className="ws-play group relative w-full overflow-hidden rounded-[28px] p-5 text-left">
          <span className="relative flex items-center gap-4">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#0B1026] text-[#FFE9A3] shadow-[0_0_30px_rgba(245,184,61,0.6)] transition group-hover:scale-105">
              <Play size={30} fill="currentColor" aria-hidden />
            </span>
            <span>
              <span className="block text-2xl font-extrabold text-[#0B1026]" style={{ fontFamily: TITLE_FONT }}>{w('play')}</span>
              <span className="block text-sm font-semibold text-[#0B1026]/75">{w('playSub')}</span>
            </span>
          </span>
        </button>
        <p className="text-center text-sm text-white/70">{newLeft > 0 ? w('newToday', { n: store.day.newWords, t: DAILY_NEW }) : w('brainFull')}</p>

        <div className="grid gap-3 sm:grid-cols-2">
          <Tile onClick={() => start('tages')} disabled={tagesDone} icon={<Sparkles size={22} aria-hidden />} title={w('tages')} text={tagesDone ? w('tagesDone', { n: store.tages!.correct }) : w('tagesSub')} accent="#F5B83D" />
          <Tile
            onClick={() => start('boss')}
            disabled={store.boss.done || weakest.length < BOSS_MIN}
            icon={<Crown size={22} aria-hidden />}
            title={w('boss')}
            text={store.boss.done ? `${store.boss.won ? w('bossWon') : w('bossDone')} · ${w('bossBadges', { n: store.boss.badges.length })}` : weakest.length < BOSS_MIN ? w('bossLocked', { n: weakest.length, m: BOSS_MIN }) : `${w('bossSub', { n: weakest.length })} · ${w('bossPass', { n: Math.round(BOSS_PASS * 100) })}`}
            accent="#EC4899"
          />
          <Tile onClick={() => setScreen('map')} icon={<MapIcon size={22} aria-hidden />} title={w('map')} text={`${w('litWords', { a: lit, b: totalWindows })} · ${unlocked}/${districts.length}`} accent="#60A5FA">
            <span className="mt-2 flex gap-1 text-[#FFE9A3]" aria-hidden>
              {LANDMARKS.slice(0, 6).map((l, i) => <span key={l.id} className={i < unlocked ? '' : 'opacity-20'}><LandmarkIcon id={l.id} size={22} /></span>)}
            </span>
          </Tile>
          <Tile onClick={() => setScreen('album')} icon={<BookHeart size={22} aria-hidden />} title={w('album')} text={w('albumSub', { n: store.album.length, t: LEGENDS.length })} accent="#C084FC" />
        </div>

        <section aria-label={w('statsTitle')} className="rounded-[24px] border border-white/10 bg-white/5 p-4">
          <h2 className="mb-2 text-lg text-[#FFE9A3]" style={{ fontFamily: TITLE_FONT }}>{w('statsTitle')}</h2>
          <dl className="grid grid-cols-3 gap-2 text-center">
            <div><dd className="text-3xl font-bold tabular-nums">{store.day.permanent}</dd><dt className="text-[11px] text-white/65">{w('permanentToday')}</dt></div>
            <div><dd className="text-3xl font-bold tabular-nums">{permanentTotal}</dd><dt className="text-[11px] text-white/65">{w('permanentTotal')}</dt></div>
            <div><dd className="text-3xl font-bold tabular-nums">{acc === null ? '–' : formatPct(acc, lang)}</dd><dt className="text-[11px] text-white/65">{w('articleAcc')}</dt></div>
          </dl>
        </section>
      </div>
    );
  }
}

function Tile({ onClick, disabled, icon, title, text, accent, children }: { onClick: () => void; disabled?: boolean; icon: ReactNode; title: string; text: string; accent: string; children?: ReactNode }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={cn('ws-tile flex flex-col items-start rounded-[24px] border p-4 text-left transition hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60')} style={{ borderColor: `${accent}55`, background: `linear-gradient(135deg, ${accent}22, rgba(255,255,255,0.03))` }}>
      <span className="flex items-center gap-2 text-lg font-bold" style={{ color: accent }}>{icon}<span style={{ fontFamily: TITLE_FONT }}>{title}</span></span>
      <span className="mt-1 text-sm text-white/75">{text}</span>
      {children}
    </button>
  );
}

function Stage({ children, fieber }: { children: ReactNode; fieber: boolean }) {
  return (
    <div className={cn('ws-stage relative min-h-[100dvh] overflow-hidden px-4 pb-28 pt-5 md:px-8 lg:pb-12', fieber && 'ws-stage-fieber')} style={{ fontFamily: "'Inter', sans-serif" }}>
      <NightSky />
      <div aria-hidden className="ws-skyline pointer-events-none absolute inset-x-0 bottom-0 h-40" />
      <div className="relative mx-auto max-w-5xl">{children}</div>
    </div>
  );
}
