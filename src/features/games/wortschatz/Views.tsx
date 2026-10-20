// Wortschatz secondary screens: Wien bei Nacht map, Sammelalbum, end screen with the Schatztruhe.
import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Volume2 } from 'lucide-react';
import { speak } from '@/lib/tts';
import { formatPct } from '@/i18n';
import { cn } from '@/lib/utils';
import type { SrsCard } from '@/types/progress';
import * as wsS from '../sounds/wortschatz';
import { ARTICLE_COLOR, Chest, Gem, LandmarkIcon } from './art';
import { BEZIRKE, LEGENDS, landmarkFor, type LegendCard } from './content';
import { useWsText } from './copy';
import { PERMANENT_DAYS, gemGlow, rollChest, windowLit, type ChestReward } from './engine';
import { TITLE_FONT } from './Questions';
import type { SessionResult } from './Round';
import type { WortschatzStore } from './store';
import { MAP_LEVELS, levelDistricts, withArticle, type MapLevel } from './words';

const RARITY_COLOR = { rare: '#60A5FA', epic: '#C084FC', legendary: '#F5B83D' } as const;

export function districtStats(level: MapLevel, cards: Map<string, SrsCard>, now: number) {
  return levelDistricts(level).map((d, i) => {
    const lit = d.words.filter((w) => windowLit(cards.get(w.id), now)).length;
    return { ...d, index: i, lit, complete: lit === d.words.length };
  });
}

/** Wien bei Nacht: one building per module (Bezirk), one window per word. */
export function MapView({ cards, store, onStore, initial }: { cards: Map<string, SrsCard>; store: WortschatzStore; onStore: (s: WortschatzStore) => void; initial: MapLevel }) {
  const { w } = useWsText();
  const [level, setLevel] = useState<MapLevel>(initial);
  const [open, setOpen] = useState<number | null>(null);
  const now = Date.now();
  const districts = useMemo(() => districtStats(level, cards, now), [level, cards, now]); // eslint-disable-line react-hooks/exhaustive-deps

  // Celebrate landmarks that were unlocked since the last visit.
  useEffect(() => {
    const seen = new Set(store.seenLandmarks);
    const newly = districts.filter((d) => d.complete).map((d) => `${level}:${d.index}`).filter((k) => !seen.has(k));
    if (newly.length) {
      wsS.landmarkUnlock();
      onStore({ ...store, seenLandmarks: [...store.seenLandmarks, ...newly] });
    }
  }, [districts]); // eslint-disable-line react-hooks/exhaustive-deps

  const totalLit = districts.reduce((n, d) => n + d.lit, 0);
  const totalWords = districts.reduce((n, d) => n + d.words.length, 0);
  const sel = open !== null ? districts[open] : null;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-3xl text-[#FFE9A3]" style={{ fontFamily: TITLE_FONT }}>{w('map')}</h2>
          <p className="text-sm text-white/70">{w('mapSub')} · {w('litWords', { a: totalLit, b: totalWords })}</p>
        </div>
        <div role="tablist" className="flex gap-1 rounded-full bg-white/10 p-1">
          {MAP_LEVELS.map((lv) => (
            <button key={lv} role="tab" aria-selected={level === lv} type="button" onClick={() => { setLevel(lv); setOpen(null); }} className={cn('rounded-full px-3 py-1 text-sm font-bold', level === lv ? 'bg-[#F5B83D] text-[#0B1026]' : 'text-white/80')}>
              {lv}
            </button>
          ))}
        </div>
      </div>
      <div className="ws-city relative overflow-hidden rounded-[28px] border border-white/10 p-3 pb-6">
        <div className="relative grid grid-cols-3 items-end gap-x-2 gap-y-4 sm:grid-cols-5">
          {districts.map((d) => {
            const lm = landmarkFor(d.index, districts.length);
            const height = 60 + ((d.index * 37) % 40);
            // Wider buildings for bigger modules: windows stay small, the skyline stays low.
            const cols = Math.max(4, Math.min(10, Math.ceil(Math.sqrt(d.words.length * 1.6))));
            return (
              <button
                key={d.module.id}
                type="button"
                onClick={() => {
                  wsS.windowLight();
                  setOpen(d.index === open ? null : d.index);
                }}
                aria-pressed={open === d.index}
                aria-label={`${d.index + 1} ${BEZIRKE[d.index % BEZIRKE.length]} – ${w('litWords', { a: d.lit, b: d.words.length })}`}
                className="group flex flex-col items-center gap-1 text-white focus-visible:outline-none"
              >
                <span className={cn('transition', d.complete ? 'ws-landmark-on text-[#FFE9A3]' : 'text-white/20')}>
                  {d.complete ? <LandmarkIcon id={lm.id} size={38} /> : <Lock size={20} aria-hidden />}
                </span>
                <span
                  className={cn('ws-building relative w-full rounded-t-lg border border-white/10 p-1.5 transition group-hover:-translate-y-0.5 group-focus-visible:ring-2 group-focus-visible:ring-[#F5B83D]', open === d.index && 'ring-2 ring-[#F5B83D]')}
                  style={{ minHeight: height }}
                >
                  <span className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
                    {d.words.map((word, i) => (
                      <span key={word.id} className={cn('aspect-square rounded-[1.5px]', windowLit(cards.get(word.id), now) ? 'ws-window-lit' : 'bg-[#0B1026]/80')} style={{ animationDelay: `${(i % 9) * 0.3}s` }} />
                    ))}
                  </span>
                </span>
                <span className="w-full truncate text-center text-[10px] leading-tight text-white/70">{d.index + 1}. {BEZIRKE[d.index % BEZIRKE.length]}</span>
              </button>
            );
          })}
        </div>
        <div aria-hidden className="ws-danube absolute inset-x-0 bottom-0 h-4" />
      </div>
      {sel && (
        <section className="space-y-3 rounded-[24px] border border-white/10 bg-white/5 p-4 text-white" aria-live="polite">
          <div className="flex items-center gap-3">
            <span className={sel.complete ? 'text-[#FFE9A3]' : 'text-white/30'}><LandmarkIcon id={landmarkFor(sel.index, districts.length).id} size={46} /></span>
            <div className="min-w-0">
              <h3 className="text-xl" style={{ fontFamily: TITLE_FONT }}>{w('district', { n: sel.index + 1 })} · {BEZIRKE[sel.index % BEZIRKE.length]}</h3>
              <p className="truncate text-sm text-white/70" lang="de">{sel.module.titleDe} · {w('landmark')}: {sel.complete ? landmarkFor(sel.index, districts.length).name : w('locked')}</p>
            </div>
          </div>
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {sel.words.map((word) => {
              const card = cards.get(word.id);
              return (
                <li key={word.id} className="flex items-center gap-2 rounded-xl bg-black/20 px-2 py-1.5">
                  <Gem article={word.article} glow={gemGlow(card, now)} size={26} />
                  <span lang="de" className="font-semibold" style={{ color: word.article ? ARTICLE_COLOR[word.article] : undefined }}>{withArticle(word)}</span>
                  <span lang="tr" className="min-w-0 flex-1 truncate text-sm text-white/60">{word.tr}</span>
                  <button type="button" onClick={() => speak(withArticle(word), { accent: 'de-AT' })} aria-label={`${word.de} – anhören`} className="grid h-8 w-8 shrink-0 place-items-center rounded-full hover:bg-white/10">
                    <Volume2 size={15} aria-hidden />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

function LegendTile({ card, owned }: { card: LegendCard; owned: boolean }) {
  const { w } = useWsText();
  const c = RARITY_COLOR[card.rarity];
  return (
    <li>
      <button
        type="button"
        disabled={!owned}
        onClick={() => speak(card.de, { accent: 'de-AT' })}
        className={cn('ws-legend relative flex h-full w-full flex-col items-center gap-1 rounded-2xl border-2 p-3 text-center text-white', !owned && 'opacity-50')}
        style={{ borderColor: owned ? c : 'rgba(255,255,255,0.12)', boxShadow: owned ? `0 0 22px ${c}55` : undefined }}
        aria-label={owned ? `${card.de} – ${card.tr}` : w('locked')}
      >
        <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: c }}>{w(`rarity_${card.rarity}`)}</span>
        {owned ? (
          <>
            <span lang="de" className="text-lg font-bold leading-tight" style={{ fontFamily: TITLE_FONT }}>{card.de}</span>
            <span lang="tr" className="text-sm text-white/75">{card.tr}</span>
            <span lang="de" className="text-[11px] text-white/50">{w('standard', { w: card.standard })}</span>
          </>
        ) : (
          <span className="py-3 text-2xl text-white/40">???</span>
        )}
      </button>
    </li>
  );
}

export function AlbumView({ store }: { store: WortschatzStore }) {
  const { w } = useWsText();
  const owned = new Set(store.album);
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-3xl text-[#FFE9A3]" style={{ fontFamily: TITLE_FONT }}>{w('album')}</h2>
        <p className="text-sm text-white/70">{w('albumSub', { n: owned.size, t: LEGENDS.length })}</p>
      </div>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {[...LEGENDS].sort((a, b) => Number(owned.has(b.id)) - Number(owned.has(a.id))).map((c) => <LegendTile key={c.id} card={c} owned={owned.has(c.id)} />)}
      </ul>
    </div>
  );
}

/** Real progress first, then the score, then the treasure chest (normal rounds only). */
export function EndView({ result, store, prevBestCorrect, permanentTotal, onStore, onAgain, onMenu, bossPassed }: { result: SessionResult; store: WortschatzStore; prevBestCorrect: number; permanentTotal: number; onStore: (s: WortschatzStore) => void; onAgain: () => void; onMenu: () => void; bossPassed?: boolean }) {
  const { w, lang } = useWsText();
  const [chest, setChest] = useState<'closed' | 'open'>('closed');
  const [reward, setReward] = useState<ChestReward | null>(null);
  const acc = store.articles.total ? Math.round((store.articles.right / store.articles.total) * 100) : null;
  const gap = prevBestCorrect - result.correct;
  const title = result.mode === 'tages' ? w('tagesOver') : result.mode === 'boss' ? w('bossOver') : w('roundOver');

  const open = () => {
    if (chest === 'open') return;
    wsS.chestOpen();
    const r = rollChest(store.album, result.correct);
    setChest('open');
    setTimeout(() => {
      setReward(r);
      wsS.rewardReveal(r.kind === 'card' && !r.duplicate ? r.card.rarity : 'points');
      if (r.kind === 'card' && !r.duplicate) onStore({ ...store, album: [...store.album, r.card.id] });
      if (r.kind === 'card') speak(r.card.de, { accent: 'de-AT' });
    }, 650);
  };

  return (
    <div className="mx-auto max-w-xl space-y-4 text-white">
      <h2 className="text-center text-4xl text-[#FFE9A3]" style={{ fontFamily: TITLE_FONT }}>{title}</h2>
      {result.mode === 'boss' && (
        <p className={cn('text-center text-xl font-bold', bossPassed ? 'text-[#34D399]' : 'text-[#FCA5A5]')}>{bossPassed ? `🏅 ${w('bossWon')}` : w('bossLost')}</p>
      )}
      <section aria-label={w('statsTitle')} className="grid grid-cols-3 gap-2">
        <Stat value={result.permanent} label={w('permanentToday')} accent />
        <Stat value={permanentTotal} label={w('permanentTotal')} />
        <Stat value={acc === null ? '–' : formatPct(acc, lang)} label={w('articleAcc')} />
      </section>
      <p className="text-center text-xs text-white/50">{w('permanentHint').replace('21', String(PERMANENT_DAYS))}</p>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center">
        <p className="text-5xl font-bold tabular-nums" style={{ fontFamily: TITLE_FONT }}>{result.score}</p>
        <p className="text-white/70">{w('correctN', { n: result.correct })} / {result.answered}</p>
        {result.mode === 'round' && result.correct > prevBestCorrect ? (
          <p className="mt-1 font-bold text-[#FFE9A3]">✦ {w('newBest')}</p>
        ) : result.mode === 'round' && gap > 0 && gap <= 5 ? (
          <p className="mt-1 font-bold text-[#F9A8D4]">{w('almost', { n: gap })}</p>
        ) : null}
      </div>

      {result.mode === 'round' && (
        <section aria-label={w('chest')} className="flex flex-col items-center gap-2 rounded-3xl border border-[#F5B83D]/30 bg-gradient-to-b from-[#1F1747] to-[#0B1026] p-4">
          <p className="text-xl text-[#FFE9A3]" style={{ fontFamily: TITLE_FONT }}>{w('chest')}</p>
          <button type="button" onClick={open} disabled={chest === 'open'} aria-label={w('openChest')} className={cn('rounded-3xl transition', chest === 'closed' && 'ws-chest-wiggle hover:scale-105')}>
            <Chest open={chest === 'open'} size={170} />
          </button>
          {chest === 'closed' && <button type="button" onClick={open} className="ws-primary px-6">{w('openChest')}</button>}
          {reward && (
            <motion.div initial={{ scale: 0.4, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 14 }} className="w-full max-w-xs text-center" role="status">
              {reward.kind === 'points' ? (
                <p className="text-3xl font-bold text-[#FFE9A3]" style={{ fontFamily: TITLE_FONT }}>{w('rewardPoints', { n: reward.amount })}</p>
              ) : (
                <div className="ws-legend-reveal rounded-2xl border-2 p-4" style={{ borderColor: RARITY_COLOR[reward.card.rarity], boxShadow: `0 0 40px ${RARITY_COLOR[reward.card.rarity]}88` }}>
                  <p className="text-xs font-bold uppercase tracking-widest" style={{ color: RARITY_COLOR[reward.card.rarity] }}>{reward.duplicate ? w('rewardDup', { n: 100 }) : `${w('rewardCard')} · ${w(`rarity_${reward.card.rarity}`)}`}</p>
                  <p lang="de" className="mt-1 text-3xl font-bold" style={{ fontFamily: TITLE_FONT }}>{reward.card.de}</p>
                  <p lang="tr" className="text-white/80">{reward.card.tr}</p>
                  <p lang="de" className="text-sm text-white/50">{w('standard', { w: reward.card.standard })}</p>
                </div>
              )}
            </motion.div>
          )}
        </section>
      )}

      {result.words.length > 0 && (
        <details className="rounded-2xl border border-white/10 bg-white/5 p-3">
          <summary className="cursor-pointer font-semibold">{w('learned')} ({result.words.length})</summary>
          <ul className="mt-2 grid gap-1 sm:grid-cols-2">
            {result.words.map(({ word, ok }) => (
              <li key={word.id} className="flex items-center gap-2 text-sm">
                <span aria-hidden className={ok ? 'text-[#34D399]' : 'text-[#F87171]'}>{ok ? '✓' : '✗'}</span>
                <span lang="de" className="font-semibold" style={{ color: word.article ? ARTICLE_COLOR[word.article] : undefined }}>{withArticle(word)}</span>
                <span lang="tr" className="truncate text-white/60">{word.tr}</span>
              </li>
            ))}
          </ul>
        </details>
      )}

      <div className="flex flex-wrap justify-center gap-2">
        {result.mode === 'round' && <button type="button" onClick={onAgain} className="ws-primary px-6">{w('again')}</button>}
        <button type="button" onClick={onMenu} className="min-h-12 rounded-2xl border border-white/20 px-6 font-bold">{w('menu')}</button>
      </div>
    </div>
  );
}

function Stat({ value, label, accent }: { value: number | string; label: string; accent?: boolean }) {
  return (
    <div className={cn('rounded-2xl border p-3 text-center', accent ? 'border-[#F5B83D]/50 bg-[#F5B83D]/10' : 'border-white/10 bg-white/5')}>
      <p className="text-3xl font-bold tabular-nums" style={{ fontFamily: TITLE_FONT }}>{value}</p>
      <p className="text-[11px] leading-tight text-white/70">{label}</p>
    </div>
  );
}
