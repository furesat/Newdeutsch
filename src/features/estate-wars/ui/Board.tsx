// Estate Wars — the 40-tile board, pawns and the centre (decks, dice, last event).
import { memo, useLayoutEffect, useRef } from 'react';
import { Car, Gift, HelpCircle, Landmark, Lightbulb, Lock, ParkingCircle, Siren, Train, Droplets, ArrowLeft } from 'lucide-react';
import { GROUP_COLORS, TILES, type PropState, type PublicState, type Tile } from '../engine';
import { boardTile } from '../i18n/board';
import { GRID_TEMPLATE, cell, center, money } from './format';
import { PawnIcon } from './icons';
import { Buildings } from './Buildings';
import { Dice } from './Dice';
import { mapLabel, useLang, useT, type Lang } from '../i18n';

interface Props {
  view: PublicState;
  size: number;
  positions: number[];
  hops: number[];
  jumping: boolean[];
  highlight: number | null;
  landing: number | null;
  landingBeat: number;
  dice: [number, number] | null;
  rolling: boolean;
  spin: number;
  ticker: string;
  onTile: (index: number) => void;
}

function TileIcon({ t, u }: { t: Tile; u: number }) {
  const s = Math.max(10, u * 0.55);
  const cls = 'ew-tile-icon';
  switch (t.kind) {
    case 'chance':
      return <HelpCircle size={s} className={cls} style={{ color: '#d4561c' }} aria-hidden />;
    case 'community':
      return <Gift size={s} className={cls} style={{ color: '#2056a8' }} aria-hidden />;
    case 'tax':
      return <Landmark size={s} className={cls} aria-hidden />;
    case 'rail':
      return <Train size={s} className={cls} aria-hidden />;
    case 'utility':
      return t.index === 12 ? <Lightbulb size={s} className={cls} style={{ color: '#c98a1c' }} aria-hidden /> : <Droplets size={s} className={cls} style={{ color: '#2a7fd1' }} aria-hidden />;
    default:
      return null;
  }
}

// Corner words shrink with their longest word so longer languages (GEFÄNGNIS) stay inside the corner.
const cornerSize = (text: string, u: number, base: number) => Math.min(base, (u * 1.55) / (Math.max(...text.split(' ').map((w) => w.length)) * 0.68));

function Corner({ t, u }: { t: Tile; u: number }) {
  const tx = useT();
  const s = u * 0.9;
  if (t.kind === 'go')
    return (
      <div className="flex flex-col items-center leading-none">
        <ArrowLeft size={s} strokeWidth={3} style={{ color: '#c9261c' }} aria-hidden />
        <span className="ew-display" style={{ fontWeight: 700, fontSize: cornerSize(tx('board.go'), u, u * 0.42) }}>{tx('board.go')}</span>
        <span style={{ fontWeight: 800, fontSize: u * 0.26 }}>+₺200</span>
      </div>
    );
  if (t.kind === 'jail')
    return (
      <div className="flex flex-col items-center leading-none">
        <Lock size={s * 0.85} aria-hidden />
        <span className="ew-display" style={{ fontWeight: 700, fontSize: cornerSize(tx('board.jail'), u, u * 0.34) }}>{tx('board.jail')}</span>
        <span style={{ fontWeight: 700, fontSize: cornerSize(tx('board.visit'), u, u * 0.22) }}>{tx('board.visit')}</span>
      </div>
    );
  if (t.kind === 'parking')
    return (
      <div className="flex flex-col items-center leading-none">
        <ParkingCircle size={s} style={{ color: '#2056a8' }} aria-hidden />
        <span className="ew-display" style={{ fontWeight: 700, fontSize: cornerSize(tx('board.parking'), u, u * 0.3) }}>{tx('board.parking')}</span>
      </div>
    );
  return (
    <div className="flex flex-col items-center leading-none">
      <Siren size={s} style={{ color: '#c9261c' }} aria-hidden />
      <span className="ew-display" style={{ fontWeight: 700, fontSize: cornerSize(tx('board.goToJail'), u, u * 0.3) }}>{tx('board.goToJail')}</span>
    </div>
  );
}

// Optional line-break hints belong to presentation, never the saved map or economy.
const LABEL_BREAKS: Record<string, string> = {
  Yeldeğirmeni: 'Yel\u00addeğir\u00admeni', Arabahmet: 'Ara\u00adbahmet',
  Haydarpaşa: 'Haydar\u00adpaşa', Fenerbahçe: 'Fener\u00adbahçe',
  Bandabuliya: 'Banda\u00adbuliya', Caddebostan: 'Cadde\u00adbostan',
  Ringstrasse: 'Ring\u00adstrasse', Schönbrunn: 'Schön\u00adbrunn',
  Mağusa: 'Ma\u00adğu\u00adsa', Karpaz: 'Kar\u00adpaz', Büyük: 'Bü\u00adyük',
  Salzburg: 'Salz\u00adburg', Kitzbühel: 'Kitz\u00adbü\u00adhel',
  Nordkette: 'Nord\u00adkette', Goldenes: 'Gol\u00addenes', Saalfelden: 'Saal\u00adfelden',
};

/** Fit the actual glyphs in a bounded name area, including after web fonts load.
 * No clipping or line clamp: spaces/soft hyphens are preferred; long words can wrap. */
function TileName({ text, u, lang }: { text: string; u: number; lang: Lang }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let disposed = false;
    const fit = () => {
      if (disposed || !el.clientWidth || !el.clientHeight) return;
      let lo = 3, hi = Math.max(6, u * .28);
      for (let i = 0; i < 9; i++) {
        const mid = (lo + hi) / 2;
        el.style.fontSize = `${mid}px`;
        if (el.scrollHeight <= el.clientHeight && el.scrollWidth <= el.clientWidth) lo = mid;
        else hi = mid;
      }
      el.style.fontSize = `${Math.floor(lo * 10) / 10}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    void document.fonts?.ready.then(fit);
    return () => { disposed = true; observer.disconnect(); };
  }, [text, u]);
  return <span ref={ref} className="ew-tile-name" lang={lang}>{text.split(' ').map(word => LABEL_BREAKS[word] ?? word).join(' ')}</span>;
}

const BoardTile = memo(function BoardTile({ t, p, ownerColor, u, hl, occupied, onTile }: { t: Tile & { labelLang: Lang }; p?: PropState; ownerColor?: string; u: number; hl: boolean; occupied: boolean; onTile: (i: number) => void }) {
  const tx = useT();
  const { row, col, side } = cell(t.index);
  const color = t.kind === 'street' && t.group ? GROUP_COLORS[t.group] : null;
  const label = [
    t.name,
    t.price ? tx('board.price', { price: money(t.price) }) : '',
    p?.owner !== null && p ? tx('board.owned') : '',
    p?.mortgaged ? tx('board.mortgaged') : '',
    p && p.houses === 5 ? tx('board.hotel') : p && p.houses > 0 ? tx('board.houses', { n: p.houses }) : '',
  ]
    .filter(Boolean)
    .join(', ');
  const vertical = side === 'left' || side === 'right';
  const pad = color ? (side === 'bottom' ? { top: '24%' } : side === 'top' ? { bottom: '24%' } : side === 'left' ? { right: '24%' } : { left: '24%' }) : {};
  return (
    <button
      type="button"
      data-occupied={occupied}
      data-side={side}
      data-tile={t.index}
      className={`ew-tile ${side === 'corner' ? 'ew-corner' : ''}`}
      style={{ gridRow: row, gridColumn: col }}
      data-hl={hl}
      aria-label={label}
      onClick={() => onTile(t.index)}
    >
      {color && (
        <span className="ew-band" data-side={side} style={{ background: color }}>
          {p && <Buildings p={p} />}
        </span>
      )}
      {side === 'corner' ? (
        <Corner t={t} u={u} />
      ) : (
        <span className={`ew-tile-content ${vertical ? 'ew-tile-content-side' : ''}`} style={pad}>
          <TileIcon t={t} u={u} />
          <span className="ew-tile-copy">
            <TileName text={t.short} u={u} lang={t.labelLang} />
            {t.price ? <span className="ew-tile-price ew-num">{t.price}</span> : t.tax ? <span className="ew-tile-price ew-num">−{t.tax}</span> : null}
          </span>
        </span>
      )}
      {p?.mortgaged && <span className="ew-mortgaged" aria-hidden />}
      {ownerColor && <span className="ew-owner" data-side={side} style={{ ['--owner' as string]: ownerColor }} aria-hidden />}
    </button>
  );
});

export function Board({ view, size, positions, hops, jumping, highlight, landing, landingBeat, dice, rolling, spin, ticker, onTile }: Props) {
  const previousSize = useRef(size);
  const resizing = previousSize.current !== size;
  useLayoutEffect(() => { previousSize.current = size; }, [size]);
  const u = (size - 14) / 12.8;
  const tx = useT();
  const lang = useLang();
  const pawnsAt = new Map<number, number[]>();
  view.players.forEach((p) => {
    if (p.bankrupt) return;
    const pos = positions[p.seat] ?? p.position;
    pawnsAt.set(pos, [...(pawnsAt.get(pos) ?? []), p.seat]);
  });
  return (
    <div className="ew-board-wrap" data-resizing={resizing} style={{ width: size + 12, height: size + 12, ['--ew-u' as string]: `${u}px` }}>
      <div className="ew-board" style={{ gridTemplateColumns: GRID_TEMPLATE, gridTemplateRows: GRID_TEMPLATE }} role="group" aria-label={tx('board.label')}>
        {TILES.map((base) => {
          const t = boardTile(lang, base.index, view.settings.mapTheme);
          const p = view.props[String(t.index)];
          const owner = p?.owner !== null && p?.owner !== undefined ? view.players[p.owner]?.color : undefined;
          return <BoardTile key={t.index} t={t} p={p} ownerColor={owner} u={u} hl={highlight === t.index} occupied={pawnsAt.has(t.index)} onTile={onTile} />;
        })}
        <div className="ew-center">
          <div className="ew-deck ew-deck-community absolute" style={{ left: u * 0.9, top: u * 1.1 }} aria-label={tx('board.communityDeck', { n: view.decks.community })}>
            {tx('board.deckCommunity')}
          </div>
          <div className="ew-deck ew-deck-chance absolute" style={{ right: u * 0.9, bottom: u * 1.1 }} aria-label={tx('board.chanceDeck', { n: view.decks.chance })}>
            {tx('board.deckChance')}
          </div>
          <div className="ew-logo" aria-hidden>
            ESTATE<span>WARS</span>
          </div>
          <div className="ew-map-stamp" aria-label={tx('board.route', { name: mapLabel(lang, view.settings.mapTheme ?? 'mixed') })}>
            {mapLabel(lang, view.settings.mapTheme ?? 'mixed')}
          </div>
          <Dice dice={dice} rolling={rolling} spin={spin} />
          <p className="ew-ticker" aria-live="polite">
            {ticker}
          </p>
          <div className="flex items-center gap-2 text-[0.7em] font-bold" style={{ fontSize: u * 0.26, color: '#14361f' }}>
            <Car size={u * 0.3} aria-hidden /> Banka: {view.bank.houses} ev · {view.bank.hotels} otel
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute" style={{ inset: 6 }}>
        {landing !== null && (
          <div key={landingBeat} className="ew-landing-burst" style={{ left: center(landing, size).x * size, top: center(landing, size).y * size }} aria-hidden="true">
            <span className="ew-landing-ring" />
            <span className="ew-landing-spark ew-landing-spark-one" />
            <span className="ew-landing-spark ew-landing-spark-two" />
            <span className="ew-landing-spark ew-landing-spark-three" />
          </div>
        )}
        {[...pawnsAt.entries()].flatMap(([pos, seats]) =>
          seats.map((seat, k) => {
            const pl = view.players[seat];
            const c = center(pos, size);
            const side = cell(pos).side;
            // Outer lane is reserved for tokens; coloured bands hold buildings at the inner edge.
            const lane = .64 * u;
            const dx = side === 'left' ? -lane : side === 'right' ? lane : 0;
            const dy = side === 'top' ? -lane : side === 'bottom' ? lane : 0;
            const off = seats.length > 2 ? (k % 2 - .5) * .32 * u : seats.length > 1 ? (k - .5) * .36 * u : 0;
            const depth = seats.length > 2 ? (Math.floor(k / 2) - .5) * .3 * u : 0;
            return (
              <div
                key={seat}
                className={`ew-pawn ${view.turn.seat === seat && view.status === 'playing' ? 'ew-pawn-active' : ''}`}
                data-shared={seats.length}
                data-tile={pos}
                data-side={side}
                data-hop={hops[seat] ? (hops[seat] % 2 ? 'a' : 'b') : '0'}
                data-jump={jumping[seat] ? 'true' : 'false'}
                style={{ left: c.x * size + dx + (side === 'left' || side === 'right' ? depth : off), top: c.y * size + dy + (side === 'left' || side === 'right' ? off : depth), ['--pawn' as string]: pl.color }}
                aria-label={tx('board.pawn', { name: pl.name })}
              >
                <span className="ew-pawn-body"><PawnIcon pawn={pl.pawn} size={u * 0.42} /></span>
              </div>
            );
          }),
        )}
      </div>
    </div>
  );
}

