// Estate Wars — the 40-tile board, pawns and the centre (decks, dice, last event).
import { memo } from 'react';
import { Car, Gift, HelpCircle, Landmark, Lightbulb, Lock, ParkingCircle, Siren, Train, Droplets, ArrowLeft } from 'lucide-react';
import { GROUP_COLORS, TILES, themeTile, themeName, type PropState, type PublicState, type Tile } from '../engine';
import { GRID_TEMPLATE, cell, center, money } from './format';
import { PawnIcon } from './icons';
import { Dice } from './Dice';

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

function Corner({ t, u }: { t: Tile; u: number }) {
  const s = u * 0.9;
  if (t.kind === 'go')
    return (
      <div className="flex flex-col items-center leading-none">
        <ArrowLeft size={s} strokeWidth={3} style={{ color: '#c9261c' }} aria-hidden />
        <span className="ew-display" style={{ fontWeight: 700, fontSize: u * 0.42 }}>BAŞLA</span>
        <span style={{ fontWeight: 800, fontSize: u * 0.26 }}>+₺200</span>
      </div>
    );
  if (t.kind === 'jail')
    return (
      <div className="flex flex-col items-center leading-none">
        <Lock size={s * 0.85} aria-hidden />
        <span className="ew-display" style={{ fontWeight: 700, fontSize: u * 0.34 }}>HAPİS</span>
        <span style={{ fontWeight: 700, fontSize: u * 0.22 }}>ziyaret</span>
      </div>
    );
  if (t.kind === 'parking')
    return (
      <div className="flex flex-col items-center leading-none">
        <ParkingCircle size={s} style={{ color: '#2056a8' }} aria-hidden />
        <span className="ew-display" style={{ fontWeight: 700, fontSize: u * 0.3 }}>ÜCRETSİZ PARK</span>
      </div>
    );
  return (
    <div className="flex flex-col items-center leading-none">
      <Siren size={s} style={{ color: '#c9261c' }} aria-hidden />
      <span className="ew-display" style={{ fontWeight: 700, fontSize: u * 0.3 }}>HAPSE GİR</span>
    </div>
  );
}

function Buildings({ p }: { p: PropState }) {
  if (p.houses === 5) return <span className="ew-hotel" aria-hidden />;
  return (
    <>
      {Array.from({ length: p.houses }, (_, i) => (
        <span key={i} className="ew-house" aria-hidden />
      ))}
    </>
  );
}

const BoardTile = memo(function BoardTile({ t, p, ownerColor, u, hl, onTile }: { t: Tile; p?: PropState; ownerColor?: string; u: number; hl: boolean; onTile: (i: number) => void }) {
  const { row, col, side } = cell(t.index);
  const color = t.kind === 'street' && t.group ? GROUP_COLORS[t.group] : null;
  const label = [
    t.name,
    t.price ? `fiyat ${money(t.price)}` : '',
    p?.owner !== null && p ? `sahibi var` : '',
    p?.mortgaged ? 'ipotekli' : '',
    p && p.houses === 5 ? 'otel' : p && p.houses > 0 ? `${p.houses} ev` : '',
  ]
    .filter(Boolean)
    .join(', ');
  const vertical = side === 'left' || side === 'right';
  // Names never break mid-word: shrink the font to the tile's free width instead.
  const free = vertical ? 1.6 * u * (color ? 0.74 : 1) - (t.kind === 'street' ? 0 : u * 0.66) : u * 0.94;
  // Names wrap at spaces or marked syllable breaks (soft hyphens), never mid-syllable; readable size floor.
  const longest = Math.max(...t.short.split(/[\s\u00ad]/).map((w) => w.length));
  const nameSize = Math.max(u * 0.2, Math.min(u * 0.26, free / (longest * 0.7)));
  const pad = color ? (side === 'bottom' ? { paddingTop: '24%' } : side === 'top' ? { paddingBottom: '24%' } : side === 'left' ? { paddingRight: '24%' } : { paddingLeft: '24%' }) : {};
  return (
    <button
      type="button"
      className={`ew-tile ${side === 'corner' ? 'ew-corner' : ''}`}
      style={{ gridRow: row, gridColumn: col, ...pad }}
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
        <span className={`flex ${vertical ? 'flex-row' : 'flex-col'} items-center justify-center`} style={{ gap: u * 0.06 }}>
          <TileIcon t={t} u={u} />
          <span className="flex flex-col items-center">
            <span className="ew-tile-name" style={{ fontSize: nameSize }}>
              {t.short}
            </span>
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
  const u = size / 12.2;
  const pawnsAt = new Map<number, number[]>();
  view.players.forEach((p) => {
    if (p.bankrupt) return;
    const pos = positions[p.seat] ?? p.position;
    pawnsAt.set(pos, [...(pawnsAt.get(pos) ?? []), p.seat]);
  });
  return (
    <div className="ew-board-wrap" style={{ width: size + 12, height: size + 12, ['--ew-u' as string]: `${u}px` }}>
      <div className="ew-board" style={{ gridTemplateColumns: GRID_TEMPLATE, gridTemplateRows: GRID_TEMPLATE }} role="group" aria-label="Oyun tahtası">
        {TILES.map((base) => {
          const t = themeTile(base.index, view.settings.mapTheme);
          const p = view.props[String(t.index)];
          const owner = p?.owner !== null && p?.owner !== undefined ? view.players[p.owner]?.color : undefined;
          return <BoardTile key={t.index} t={t} p={p} ownerColor={owner} u={u} hl={highlight === t.index} onTile={onTile} />;
        })}
        <div className="ew-center">
          <div className="ew-deck ew-deck-community absolute" style={{ left: u * 0.9, top: u * 1.1 }} aria-label={`Topluluk destesi, ${view.decks.community} kart`}>
            TOPLULUK
          </div>
          <div className="ew-deck ew-deck-chance absolute" style={{ right: u * 0.9, bottom: u * 1.1 }} aria-label={`Şans destesi, ${view.decks.chance} kart`}>
            ŞANS ?
          </div>
          <div className="ew-logo" aria-hidden>
            ESTATE<span>WARS</span>
          </div>
          <div className="ew-map-stamp" aria-label={`Rota: ${themeName(view.settings.mapTheme)}`}>
            {themeName(view.settings.mapTheme)}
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
          <div key={landingBeat} className="ew-landing-burst" style={{ left: center(landing).x * size, top: center(landing).y * size }} aria-hidden="true">
            <span className="ew-landing-ring" />
            <span className="ew-landing-spark ew-landing-spark-one" />
            <span className="ew-landing-spark ew-landing-spark-two" />
            <span className="ew-landing-spark ew-landing-spark-three" />
          </div>
        )}
        {[...pawnsAt.entries()].flatMap(([pos, seats]) =>
          seats.map((seat, k) => {
            const pl = view.players[seat];
            const c = center(pos);
            const off = seats.length > 1 ? (k === 0 ? -0.22 : 0.22) * u : 0;
            return (
              <div
                key={seat}
                className={`ew-pawn ${view.turn.seat === seat && view.status === 'playing' ? 'ew-pawn-active' : ''}`}
                data-hop={hops[seat] ? (hops[seat] % 2 ? 'a' : 'b') : '0'}
                data-jump={jumping[seat] ? 'true' : 'false'}
                style={{ left: c.x * size + off, top: c.y * size + off, ['--pawn' as string]: pl.color }}
                aria-label={`${pl.name} piyonu`}
              >
                <PawnIcon pawn={pl.pawn} size={u * 0.48} />
              </div>
            );
          }),
        )}
      </div>
    </div>
  );
}
