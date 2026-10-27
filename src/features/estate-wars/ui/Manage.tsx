// Estate Wars — property detail and portfolio management (build, sell, mortgage).
import { Building2, Hotel, Landmark, Unlock } from 'lucide-react';
import {
  GROUP_COLORS,
  themeGroupName,
  themeTile,
  themeText,
  GROUP_TILES,
  buildingCounts,
  canDo,
  checkBuild,
  checkMortgage,
  checkSellBuilding,
  checkUnmortgage,
  isOwnable,
  liquidationValue,
  mortgageValue,
  netWorth,
  ownedBy,
  tile,
  unmortgageCost,
  type Action,
  type GameState,
  type GroupId,
  type PublicState,
} from '../engine';
import { Deed } from './Deed';
import { money } from './format';
import { Sheet } from './Sheet';

export interface GameCtx {
  view: PublicState;
  eng: GameState;
  me: number;
  busy: boolean;
  send: (a: Action) => Promise<boolean>;
  /** Server clock minus device clock (ms); countdowns read the server's time. */
  clockOffset?: number;
}

function ActionButton({ g, action, label, reason, tone = 'dark', icon }: { g: GameCtx; action: Action; label: string; reason?: string | null; tone?: 'dark' | 'green' | 'red' | 'gold'; icon?: React.ReactNode }) {
  const allowed = canDo(g.eng, g.me, action);
  const cls = tone === 'green' ? 'ew-btn ew-btn-green' : tone === 'red' ? 'ew-btn ew-btn-red' : tone === 'gold' ? 'ew-btn' : 'ew-btn ew-btn-dark';
  return (
    <div className="flex flex-col gap-1">
      <button type="button" className={`${cls} w-full text-[15px]`} disabled={!allowed || g.busy} onClick={() => void g.send(action)}>
        {icon}
        {label}
      </button>
      {!allowed && reason && <p className="px-1 text-xs text-[var(--ew-muted)]">{themeText(reason, g.view.settings.mapTheme)}</p>}
    </div>
  );
}

const reasonOf = (c: { ok: boolean; reason?: string }) => (c.ok ? 'Şu anda bu işlem yapılamaz (sıra/aşama).' : (c as { reason: string }).reason);

export function PropertyActions({ g, index }: { g: GameCtx; index: number }) {
  const p = g.view.props[String(index)];
  if (!p || p.owner !== g.me) return null;
  const t = tile(index);
  const level = p.houses;
  return (
    <div className="mt-3 grid grid-cols-2 gap-2">
      {t.kind === 'street' && level < 5 && (
        <ActionButton
          g={g}
          action={{ type: 'BUILD', tile: index }}
          tone="green"
          icon={level === 4 ? <Hotel size={18} /> : <Building2 size={18} />}
          label={`${level === 4 ? 'Otel' : 'Ev'} kur · ${money(t.houseCost!)}`}
          reason={reasonOf(checkBuild(g.eng, g.me, index))}
        />
      )}
      {t.kind === 'street' && level > 0 && (
        <ActionButton g={g} action={{ type: 'SELL_BUILDING', tile: index }} label={`Bina sat · +${money(t.houseCost! / 2)}`} reason={reasonOf(checkSellBuilding(g.eng, g.me, index))} />
      )}
      {!p.mortgaged ? (
        <ActionButton g={g} action={{ type: 'MORTGAGE', tile: index }} icon={<Landmark size={18} />} label={`İpotek et · +${money(mortgageValue(index))}`} reason={reasonOf(checkMortgage(g.eng, g.me, index))} />
      ) : (
        <ActionButton g={g} action={{ type: 'UNMORTGAGE', tile: index }} tone="gold" icon={<Unlock size={18} />} label={`İpoteği kaldır · ${money(unmortgageCost(index))}`} reason={reasonOf(checkUnmortgage(g.eng, g.me, index))} />
      )}
    </div>
  );
}

export function PropertySheet({ g, index, onClose }: { g: GameCtx; index: number; onClose: () => void }) {
  const t = themeTile(index, g.view.settings.mapTheme);
  return (
    <Sheet title={t.name} onClose={onClose}>
      {isOwnable(index) ? (
        <>
          <Deed index={index} view={g.view} />
          <PropertyActions g={g} index={index} />
        </>
      ) : (
        <div className="ew-panel p-4 text-[15px] leading-relaxed">
          <TileInfo index={index} />
        </div>
      )}
    </Sheet>
  );
}

function TileInfo({ index }: { index: number }) {
  const t = tile(index);
  switch (t.kind) {
    case 'go':
      return <p>Buradan her geçişte ya da tam üstüne geldiğinde bankadan {money(200)} alırsın.</p>;
    case 'jail':
      return <p>Normal hareketle gelirsen yalnızca ziyaretçisin. Hapisteyken {money(50)} öde, kart kullan ya da üç tura kadar çift atmayı dene. Hapisteyken kira toplamaya ve mülk yönetmeye devam edersin.</p>;
    case 'parking':
      return <p>Dinlen. Klasik kurallarda burada para ödülü yok.</p>;
    case 'gotojail':
      return <p>Doğrudan hapse gidersin; Başlangıç’tan geçmezsin.</p>;
    case 'tax':
      return <p>Bankaya {money(t.tax!)} vergi ödersin.</p>;
    case 'chance':
      return <p>Şans destesinden bir kart çekersin: ilerleme, ceza, ödül ya da hapis.</p>;
    case 'community':
      return <p>Topluluk destesinden bir kart çekersin: çoğunlukla para, bazen sürpriz.</p>;
    default:
      return null;
  }
}

export function PortfolioSheet({ g, onClose, onOpen }: { g: GameCtx; onClose: () => void; onOpen: (i: number) => void }) {
  const mine = ownedBy(g.eng, g.me);
  const me = g.view.players[g.me];
  const counts = buildingCounts(g.eng, g.me);
  const groups = [...new Set(mine.map((i) => tile(i).group!))] as GroupId[];
  return (
    <Sheet title="Mülklerim" onClose={onClose}>
      <div className="mb-3 grid grid-cols-3 gap-2 text-center">
        <Stat label="Nakit" value={money(me.cash)} />
        <Stat label="Servet" value={money(netWorth(g.eng, g.me))} />
        <Stat label="Toplanabilir" value={money(liquidationValue(g.eng, g.me))} />
      </div>
      <p className="mb-3 text-sm text-[var(--ew-muted)]">
        {mine.length} mülk · {counts.houses} ev · {counts.hotels} otel{me.jailCards.length ? ` · ${me.jailCards.length} hapisten çıkış kartı` : ''}
      </p>
      {mine.length === 0 && <p className="ew-panel p-4 text-center">Henüz mülkün yok. Sahipsiz bir kareye gel ve satın al!</p>}
      <div className="flex flex-col gap-3">
        {groups.map((gr) => {
          const tiles = GROUP_TILES[gr];
          const owned = tiles.filter((i) => mine.includes(i));
          const full = owned.length === tiles.length;
          const hasBuildings = tiles.some((i) => (g.view.props[String(i)]?.houses ?? 0) > 0);
          return (
            <section key={gr} className="ew-panel overflow-hidden">
              <header className="flex items-center justify-between gap-2 px-3 py-2" style={{ borderLeft: `6px solid ${GROUP_COLORS[gr]}` }}>
                <span className="font-extrabold">{themeGroupName(gr, g.view.settings.mapTheme)}</span>
                <span className="text-xs font-bold text-[var(--ew-muted)]">
                  {owned.length}/{tiles.length} {full && tile(tiles[0]).kind === 'street' ? '· tam grup' : ''}
                </span>
              </header>
              <ul>
                {owned.map((i) => {
                  const p = g.view.props[String(i)];
                  return (
                    <li key={i} className="border-t border-white/5">
                      <button type="button" className="flex w-full items-center justify-between gap-2 px-3 py-3 text-left" onClick={() => onOpen(i)}>
                        <span className="font-bold">{themeTile(i, g.view.settings.mapTheme).name}</span>
                        <span className="flex items-center gap-1 text-xs font-bold">
                          {p.mortgaged && <span className="rounded bg-black/50 px-1.5 py-0.5">İpotekli</span>}
                          {p.houses === 5 ? <span className="rounded bg-red-600 px-1.5 py-0.5">Otel</span> : p.houses > 0 ? <span className="rounded bg-green-600 px-1.5 py-0.5">{p.houses} ev</span> : null}
                          <span aria-hidden>›</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {hasBuildings && (
                <div className="border-t border-white/5 p-2">
                  <ActionButton g={g} action={{ type: 'SELL_ALL_BUILDINGS', group: gr }} label="Gruptaki tüm binaları sat (yarı fiyat)" />
                </div>
              )}
            </section>
          );
        })}
      </div>
    </Sheet>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="ew-panel px-2 py-2">
      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--ew-muted)]">{label}</p>
      <p className="ew-num text-[15px] font-extrabold">{value}</p>
    </div>
  );
}
