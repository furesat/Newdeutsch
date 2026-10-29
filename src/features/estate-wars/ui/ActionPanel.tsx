// Estate Wars — the context action area: exactly the moves that are legal right now.
import { useEffect, useState } from 'react';
import { Dices, Gavel, Lock, Ticket, Wallet, Flag, Home as HomeIcon, Hourglass } from 'lucide-react';
import { AUCTION_BID_MS, AUCTION_OPEN_MS, GROUP_COLORS, canDo, liquidationValue, ownedBy, tile, checkBuild, type Action, type MapTheme } from '../engine';
import { boardTile, groupLabel } from '../i18n/board';
import { knownMsg, msgText } from '../i18n/messages';
import { isLight, money } from './format';
import { useLang, useT } from '../i18n';
import type { GameCtx } from './Manage';

function Btn({ g, action, children, tone = 'gold', big = false, className = '' }: { g: GameCtx; action: Action; children: React.ReactNode; tone?: 'gold' | 'green' | 'red' | 'dark'; big?: boolean; className?: string }) {
  const ok = canDo(g.eng, g.me, action);
  const cls = { gold: 'ew-btn', green: 'ew-btn ew-btn-green', red: 'ew-btn ew-btn-red', dark: 'ew-btn ew-btn-dark' }[tone];
  return (
    <button type="button" className={`${cls} ${big ? 'ew-btn-big' : ''} ${className}`} disabled={!ok || g.busy} onClick={() => void g.send(action)}>
      {children}
    </button>
  );
}

function BuyCard({ index, onDeed, theme }: { index: number; onDeed: () => void; theme?: MapTheme }) {
  const t = useT();
  const lang = useLang();
  const tl = boardTile(lang, index, theme);
  const color = tl.group ? GROUP_COLORS[tl.group] : '#33363F';
  const rows: [string, string][] =
    tl.kind === 'street' && tl.rent
      ? [[t('buy.rent'), money(tl.rent[0])], [t('buy.set'), money(tl.rent[0] * 2)], [t('buy.hotel'), money(tl.rent[5])]]
      : tl.kind === 'rail'
        ? [[t('buy.rail1'), money(25)], [t('buy.rail4'), money(200)]]
        : [[t('buy.util1'), t('buy.diceX', { n: 4 })], [t('buy.util2'), t('buy.diceX', { n: 10 })]];
  return (
    <button type="button" onClick={onDeed} className="ew-buy-card" aria-label={t('buy.openDeed', { name: tl.name })}>
      <span className="ew-buy-card-band" style={{ background: color, color: isLight(color) ? '#111418' : '#fff' }}>
        <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] opacity-85">{t('buy.deed')}{tl.group ? ` · ${groupLabel(lang, tl.group, theme)}` : ''}</span>
        <span className="ew-lilita truncate text-[19px] leading-tight">{tl.name}</span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col justify-center gap-1 px-3 py-2">
        <span className="flex flex-wrap justify-between gap-x-3 gap-y-0.5 text-xs font-bold text-[var(--ew-ink-soft)]">
          {rows.map(([k, v]) => (
            <span key={k} className="whitespace-nowrap">
              {k} <b className="ew-num text-[var(--ew-ink)]">{v}</b>
            </span>
          ))}
        </span>
        <span className="text-right text-xs font-extrabold text-[var(--ew-ink-soft)]">{t('buy.deedMore')}</span>
      </span>
    </button>
  );
}

function Waiting({ text }: { text: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-3 text-[15px] font-bold text-[var(--ew-muted)]">
      <Hourglass size={18} className="animate-pulse" aria-hidden /> {text}
    </div>
  );
}

/** Seconds left on the server's auction clock (null on old saves without one). */
function useAuctionClock(endsAt: number | undefined, offset = 0): number | null {
  const [now, setNow] = useState(() => Date.now() + offset);
  useEffect(() => {
    if (endsAt === undefined) return;
    const t = setInterval(() => setNow(Date.now() + offset), 250);
    return () => clearInterval(t);
  }, [endsAt, offset]);
  return endsAt === undefined ? null : Math.max(0, endsAt - now);
}

function AuctionClock({ msLeft, total }: { msLeft: number; total: number }) {
  const t = useT();
  const secs = Math.ceil(msLeft / 1000);
  const r = 22, len = 2 * Math.PI * r;
  const frac = Math.min(1, msLeft / total);
  const urgent = secs <= 3;
  return (
    <div className="ew-auction-clock" data-urgent={urgent} role="timer" aria-label={t('auction.timer', { s: secs })}>
      <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="28" cy="28" r={r} fill="rgba(0,0,0,.35)" stroke="rgba(255,255,255,.18)" strokeWidth="5" />
        <circle cx="28" cy="28" r={r} fill="none" stroke={urgent ? '#ff5a6e' : 'var(--ew-gold)'} strokeWidth="5" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - frac)} transform="rotate(-90 28 28)" />
      </svg>
      <span className="ew-lilita ew-num" key={secs}>{secs}</span>
    </div>
  );
}

function AuctionPanel({ g }: { g: GameCtx }) {
  const lang = useLang();
  const ph = g.view.phase;
  const [bid, setBid] = useState(0);
  const [target, setTarget] = useState<number | undefined>(undefined);
  const high = ph.kind === 'auction' ? ph.high : 0;
  const minBid = ph.kind === 'auction' ? Math.max(ph.minBid, ph.high + 1) : 1;
  useEffect(() => setBid((b) => (b < minBid ? minBid : b)), [minBid]);
  const msLeft = useAuctionClock(ph.kind === 'auction' ? ph.endsAt : undefined, g.clockOffset);
  const t = useT();
  if (ph.kind !== 'auction') return null;
  const me = g.view.players[g.me];
  const passed = ph.passed.includes(g.me);
  const isBuilding = ph.lot.type === 'building';
  const myTarget = ph.targets[String(g.me)];
  const candidates = isBuilding
    ? ownedBy(g.eng, g.me).filter((i) => tile(i).kind === 'street' && checkBuild(g.eng, g.me, i, { ignoreCash: true, ignoreStock: true }).ok && (ph.lot.type === 'building' && ph.lot.building === 'hotel' ? g.view.props[String(i)].houses === 4 : g.view.props[String(i)].houses < 4))
    : [];
  const chosen = myTarget ?? target ?? candidates[0];
  const bidAction: Action = { type: 'BID', amount: bid, target: isBuilding ? chosen : undefined };
  return (
    <div className="flex flex-col gap-2">
      <div className="ew-auction-head">
        {msLeft !== null && <AuctionClock msLeft={msLeft} total={ph.highBidder === null ? AUCTION_OPEN_MS : AUCTION_BID_MS} />}
        <div className="min-w-0 flex-1">
          <p className="ew-label m-0 flex items-center gap-1">
            <Gavel size={14} className="ew-gavel" aria-hidden /> {t('auction.title')}
          </p>
          {msLeft !== null && msLeft <= 3000 && <p className="ew-going ew-lilita">{t('auction.going')}</p>}
          <p className="ew-lilita truncate text-lg leading-tight">
            {ph.lot.type === 'property' ? boardTile(lang, ph.lot.tile, g.view.settings.mapTheme).name : t(ph.lot.building === 'house' ? 'auction.lastHouse' : 'auction.lastHotel')}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[var(--ew-muted)]">{t('auction.high')}</p>
          <p key={high} className="ew-num ew-lilita ew-auction-high">{ph.highBidder === null ? '—' : money(high)}</p>
          {ph.highBidder !== null && <p className="truncate text-xs font-extrabold">{t('auction.leads', { name: g.view.players[ph.highBidder].name })}</p>}
        </div>
      </div>
      {passed ? (
        <Waiting text={t('auction.passed')} />
      ) : ph.highBidder === g.me ? (
        <Waiting text={t('auction.youLead')} />
      ) : (
        <>
          {isBuilding && candidates.length > 0 && myTarget === undefined && (
            <label className="text-sm font-bold">
              {t('auction.where')}
              <select className="ew-input mt-1" value={chosen} onChange={(e) => setTarget(Number(e.target.value))}>
                {candidates.map((i) => (
                  <option key={i} value={i}>
                    {boardTile(lang, i, g.view.settings.mapTheme).name}
                  </option>
                ))}
              </select>
            </label>
          )}
          <div className="flex items-center gap-1.5">
            {[1, 10, 50, 100].map((d) => (
              <button key={d} type="button" className="ew-bid-step ew-num ew-lilita flex-1" data-step={d} onClick={() => setBid(Math.min(me.cash, Math.max(minBid, bid) + (bid < minBid ? 0 : d)))}>
                +{d}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <label className="sr-only" htmlFor="ew-bid">
              {t('auction.amount')}
            </label>
            <input
              id="ew-bid"
              className="ew-input ew-num"
              inputMode="numeric"
              value={bid || ''}
              onChange={(e) => setBid(Math.min(me.cash, Number(e.target.value.replace(/\D/g, '')) || 0))}
            />
            <Btn g={g} action={bidAction} tone="green">
              {t('auction.bid', { amount: money(bid) })}
            </Btn>
          </div>
          <Btn g={g} action={{ type: 'PASS_AUCTION' }} tone="dark">
            {t('auction.pass')}
          </Btn>
        </>
      )}
    </div>
  );
}

export function ActionPanel({ g, onPortfolio, animating, onDeed }: { g: GameCtx; onPortfolio: () => void; animating: boolean; onDeed: (i: number) => void }) {
  const v = g.view;
  const ph = v.phase;
  const me = v.players[g.me];
  const myTurn = v.turn.seat === g.me;
  const other = v.players[v.turn.seat];
  const myChoice = v.mortgageChoices.find((m) => m.seat === g.me);
  const t = useT();
  const lang = useLang();

  if (myChoice) {
    const tl = tile(myChoice.tile);
    const principal = Math.floor((tl.price ?? 0) / 2);
    return (
      <div className="flex flex-col gap-2">
        <p className="text-[15px]">
          <strong>{boardTile(lang, tl.index, v.settings.mapTheme).name}</strong> {t('mc.text', { amount: money(principal) })}
        </p>
        <div className="grid grid-cols-2 gap-2">
          <Btn g={g} action={{ type: 'MORTGAGE_CHOICE', tile: myChoice.tile, lift: true }} tone="green">
            {t('mc.lift')}
          </Btn>
          <Btn g={g} action={{ type: 'MORTGAGE_CHOICE', tile: myChoice.tile, lift: false }} tone="dark">
            {t('mc.keep')}
          </Btn>
        </div>
      </div>
    );
  }

  if (ph.kind === 'auction') return <AuctionPanel g={g} />;

  // Let the dice, pawn and card finish before asking for the next decision.
  if (animating && ((myTurn && (ph.kind === 'buy' || ph.kind === 'postRoll')) || (ph.kind === 'debt' && ph.debtor === g.me))) return <Waiting text={t('act.moving')} />;

  if (ph.kind === 'debt') {
    if (ph.debtor !== g.me) return <Waiting text={t('debt.other', { name: v.players[ph.debtor].name, amount: money(ph.amount) })} />;
    const canBankrupt = liquidationValue(g.eng, g.me) < ph.amount;
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div>
            <p className="ew-label m-0 text-[var(--ew-bad)]">{t('debt.title')}</p>
            <p className="text-[15px] font-bold">{ph.why && knownMsg(ph.why) ? msgText(lang, ph.why, v.settings.mapTheme) : ph.reason}</p>
          </div>
          <p className="ew-num ew-display text-2xl font-bold text-[var(--ew-bad)]">{money(ph.amount)}</p>
        </div>
        <p className="text-sm text-[var(--ew-muted)]">
          {t('debt.cash', { cash: money(me.cash) })} {me.cash < ph.amount ? t('debt.short', { amount: money(ph.amount - me.cash) }) : t('debt.canPay')}
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" className="ew-btn ew-btn-dark" onClick={onPortfolio}>
            <HomeIcon size={18} /> {t('nav.portfolio')}
          </button>
          <Btn g={g} action={{ type: 'PAY_DEBT' }} tone="green">
            <Wallet size={18} /> {t('debt.pay')}
          </Btn>
        </div>
        {canBankrupt && (
          <Btn g={g} action={{ type: 'BANKRUPT' }} tone="red">
            <Flag size={18} /> {t('debt.bankrupt')}
          </Btn>
        )}
      </div>
    );
  }

  if (!myTurn) {
    if (ph.kind === 'buy') return <Waiting text={t('act.deciding', { name: other.name, tile: boardTile(lang, ph.tile, v.settings.mapTheme).name })} />;
    return <Waiting text={t('act.playing', { name: other.name })} />;
  }

  if (ph.kind === 'buy') {
    const tl = tile(ph.tile);
    return (
      <div className="flex flex-col gap-2">
        <BuyCard index={ph.tile} theme={v.settings.mapTheme} onDeed={() => onDeed(ph.tile)} />
        <div className="grid grid-cols-2 gap-2">
          <Btn g={g} action={{ type: 'BUY' }} tone="green">
            {t('act.buy', { price: money(tl.price!) })}
          </Btn>
          <Btn g={g} action={{ type: 'DECLINE' }} tone="dark">
            <Gavel size={18} /> {t('act.auction')}
          </Btn>
        </div>
        {me.cash < tl.price! && <p className="text-sm text-[var(--ew-muted)]">{t('act.noCash', { cash: money(me.cash) })}</p>}
      </div>
    );
  }

  if (ph.kind === 'awaitRoll') {
    if (me.inJail)
      return (
        <div className="flex flex-col gap-2">
          <p className="flex items-center gap-2 text-[15px] font-bold">
            <Lock size={18} /> {t('jail.in', { n: me.jailTurns })}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Btn g={g} action={{ type: 'PAY_JAIL' }} tone="dark">
              {t('jail.pay', { amount: money(50) })}
            </Btn>
            <Btn g={g} action={{ type: 'USE_JAIL_CARD' }} tone="dark">
              <Ticket size={18} /> {t('jail.card')}
            </Btn>
          </div>
          <Btn g={g} action={{ type: 'ROLL' }} big>
            <Dices size={22} /> {t('jail.roll')}
          </Btn>
        </div>
      );
    return (
      <Btn g={g} action={{ type: 'ROLL' }} big className="w-full">
        <Dices size={24} /> {t('act.roll')}
      </Btn>
    );
  }

  if (ph.kind === 'postRoll') {
    if (ph.canRollAgain)
      return (
        <Btn g={g} action={{ type: 'ROLL' }} big className="w-full">
          <Dices size={24} /> {t('act.rollAgain')}
        </Btn>
      );
    return (
      <div className="grid grid-cols-[auto_1fr] gap-2">
        <button type="button" className="ew-btn ew-btn-dark" onClick={onPortfolio} aria-label={t('act.portfolioAria')}>
          <HomeIcon size={18} />
        </button>
        <Btn g={g} action={{ type: 'END_TURN' }} big>
          {animating ? t('act.wait') : t('act.endTurn')}
        </Btn>
      </div>
    );
  }
  return null;
}
