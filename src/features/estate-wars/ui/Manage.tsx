// Estate Wars — property detail and portfolio management (build, sell, mortgage).
import { Building2, Hotel, Landmark, Unlock } from 'lucide-react';
import {
  GROUP_COLORS,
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
  type Check,
  type GameState,
  type MapTheme,
  type GroupId,
  type PublicState,
} from '../engine';
import { boardTile, groupLabel } from '../i18n/board';
import { Deed } from './Deed';
import { money } from './format';
import { Sheet } from './Sheet';
import { translate, useLang, useT, type Lang } from '../i18n';
import { msgText } from '../i18n/messages';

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
      {!allowed && reason && <p className="px-1 text-xs text-[var(--ew-muted)]">{reason}</p>}
    </div>
  );
}

/** Why a building/mortgage action is off right now, in the reader's language. */
const reasonOf = (lang: Lang, c: Check, theme?: MapTheme) => (c.ok ? translate(lang, 'mg.notNow') : msgText(lang, c.msg, theme));

export function PropertyActions({ g, index }: { g: GameCtx; index: number }) {
  // Hooks before the ownership check: a trade can change the owner while the sheet stays open.
  const t = useT();
  const lang = useLang();
  const p = g.view.props[String(index)];
  if (!p || p.owner !== g.me) return null;
  const tl = tile(index);
  const level = p.houses;
  return (
    <div className="mt-3 grid grid-cols-2 gap-2">
      {tl.kind === 'street' && level < 5 && (
        <ActionButton
          g={g}
          action={{ type: 'BUILD', tile: index }}
          tone="green"
          icon={level === 4 ? <Hotel size={18} /> : <Building2 size={18} />}
          label={t(level === 4 ? 'mg.buildHotel' : 'mg.buildHouse', { cost: money(tl.houseCost!) })}
          reason={reasonOf(lang, checkBuild(g.eng, g.me, index), g.view.settings.mapTheme)}
        />
      )}
      {tl.kind === 'street' && level > 0 && (
        <ActionButton g={g} action={{ type: 'SELL_BUILDING', tile: index }} label={t('mg.sell', { amount: money(tl.houseCost! / 2) })} reason={reasonOf(lang, checkSellBuilding(g.eng, g.me, index), g.view.settings.mapTheme)} />
      )}
      {!p.mortgaged ? (
        <ActionButton g={g} action={{ type: 'MORTGAGE', tile: index }} icon={<Landmark size={18} />} label={t('mg.mortgage', { amount: money(mortgageValue(index)) })} reason={reasonOf(lang, checkMortgage(g.eng, g.me, index), g.view.settings.mapTheme)} />
      ) : (
        <ActionButton g={g} action={{ type: 'UNMORTGAGE', tile: index }} tone="gold" icon={<Unlock size={18} />} label={t('mg.unmortgage', { amount: money(unmortgageCost(index)) })} reason={reasonOf(lang, checkUnmortgage(g.eng, g.me, index), g.view.settings.mapTheme)} />
      )}
    </div>
  );
}

export function PropertySheet({ g, index, onClose }: { g: GameCtx; index: number; onClose: () => void }) {
  const lang = useLang();
  const tl = boardTile(lang, index, g.view.settings.mapTheme);
  return (
    <Sheet title={tl.name} onClose={onClose}>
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
  const tl = tile(index);
  const t = useT();
  switch (tl.kind) {
    case 'go':
      return <p>{t('info.go', { amount: money(200) })}</p>;
    case 'jail':
      return <p>{t('info.jail', { amount: money(50) })}</p>;
    case 'parking':
      return <p>{t('info.parking')}</p>;
    case 'gotojail':
      return <p>{t('info.gotojail')}</p>;
    case 'tax':
      return <p>{t('info.tax', { amount: money(tl.tax!) })}</p>;
    case 'chance':
      return <p>{t('info.chance')}</p>;
    case 'community':
      return <p>{t('info.community')}</p>;
    default:
      return null;
  }
}

export function PortfolioSheet({ g, onClose, onOpen }: { g: GameCtx; onClose: () => void; onOpen: (i: number) => void }) {
  const lang = useLang();
  const mine = ownedBy(g.eng, g.me);
  const me = g.view.players[g.me];
  const counts = buildingCounts(g.eng, g.me);
  const groups = [...new Set(mine.map((i) => tile(i).group!))] as GroupId[];
  const t = useT();
  return (
    <Sheet title={t('nav.portfolio')} onClose={onClose}>
      <div className="mb-3 grid grid-cols-3 gap-2 text-center">
        <Stat label={t('pf.cash')} value={money(me.cash)} />
        <Stat label={t('pf.worth')} value={money(netWorth(g.eng, g.me))} />
        <Stat label={t('pf.liquid')} value={money(liquidationValue(g.eng, g.me))} />
      </div>
      <p className="mb-3 text-sm text-[var(--ew-muted)]">
        {t('pf.summary', { n: mine.length, h: counts.houses, o: counts.hotels })}{me.jailCards.length ? t('pf.jailCards', { n: me.jailCards.length }) : ''}
      </p>
      {mine.length === 0 && <p className="ew-panel p-4 text-center">{t('pf.empty')}</p>}
      <div className="flex flex-col gap-3">
        {groups.map((gr) => {
          const tiles = GROUP_TILES[gr];
          const owned = tiles.filter((i) => mine.includes(i));
          const full = owned.length === tiles.length;
          const hasBuildings = tiles.some((i) => (g.view.props[String(i)]?.houses ?? 0) > 0);
          return (
            <section key={gr} className="ew-panel overflow-hidden">
              <header className="flex items-center justify-between gap-2 px-3 py-2" style={{ borderLeft: `6px solid ${GROUP_COLORS[gr]}` }}>
                <span className="font-extrabold">{groupLabel(lang, gr, g.view.settings.mapTheme)}</span>
                <span className="text-xs font-bold text-[var(--ew-muted)]">
                  {owned.length}/{tiles.length} {full && tile(tiles[0]).kind === 'street' ? t('pf.fullGroup') : ''}
                </span>
              </header>
              <ul>
                {owned.map((i) => {
                  const p = g.view.props[String(i)];
                  return (
                    <li key={i} className="border-t border-white/5">
                      <button type="button" className="flex w-full items-center justify-between gap-2 px-3 py-3 text-left" onClick={() => onOpen(i)}>
                        <span className="font-bold">{boardTile(lang, i, g.view.settings.mapTheme).name}</span>
                        <span className="flex items-center gap-1 text-xs font-bold">
                          {p.mortgaged && <span className="rounded bg-black/50 px-1.5 py-0.5">{t('pf.mortgaged')}</span>}
                          {p.houses === 5 ? <span className="rounded bg-red-600 px-1.5 py-0.5">{t('pf.hotel')}</span> : p.houses > 0 ? <span className="rounded bg-green-600 px-1.5 py-0.5">{t('pf.houses', { n: p.houses })}</span> : null}
                          <span aria-hidden>›</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {hasBuildings && (
                <div className="border-t border-white/5 p-2">
                  <ActionButton g={g} action={{ type: 'SELL_ALL_BUILDINGS', group: gr }} label={t('pf.sellAll')} />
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
