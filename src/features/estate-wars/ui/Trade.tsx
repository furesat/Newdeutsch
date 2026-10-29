// Estate Wars — trade composer, incoming offer and counter offer.
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Ticket, X } from 'lucide-react';
import { GROUP_COLORS, canDo, groupBuildings, ownedBy, tile, type MapTheme, type TradeSide } from '../engine';
import { boardTile, cardTitle } from '../i18n/board';
import { money } from './format';
import type { GameCtx } from './Manage';
import { Sheet } from './Sheet';
import { translate, useLang, useT, type Lang } from '../i18n';

const empty = (): TradeSide => ({ cash: 0, props: [], jailCards: [] });

/** One-line summary of a trade side, with the map's place names, in the reader's language. */
function sideText(lang: Lang, side: TradeSide, theme?: MapTheme): string {
  const parts: string[] = [];
  if (side.cash > 0) parts.push(money(side.cash));
  for (const i of side.props) parts.push(boardTile(lang, i, theme).name);
  if (side.jailCards.length) parts.push(translate(lang, 'tr.jailCards', { n: side.jailCards.length }));
  return parts.length ? parts.join(', ') : translate(lang, 'tr.nothing');
}

function SidePicker({ g, seat, side, onChange, title }: { g: GameCtx; seat: number; side: TradeSide; onChange: (s: TradeSide) => void; title: string }) {
  const lang = useLang();
  const p = g.view.players[seat];
  const props = ownedBy(g.eng, seat);
  const toggle = (i: number) => onChange({ ...side, props: side.props.includes(i) ? side.props.filter((x) => x !== i) : [...side.props, i] });
  const toggleCard = (id: string) => onChange({ ...side, jailCards: side.jailCards.includes(id) ? side.jailCards.filter((x) => x !== id) : [...side.jailCards, id] });
  const t = useT();
  return (
    <section className="ew-panel p-3">
      <h3 className="mb-2 font-extrabold">
        {title} <span className="text-sm font-bold text-[var(--ew-muted)]">({p.name} · {money(p.cash)})</span>
      </h3>
      <label className="ew-label" htmlFor={`cash-${seat}`}>
        {t('tr.cash')}
      </label>
      <input
        id={`cash-${seat}`}
        className="ew-input ew-num mb-3"
        inputMode="numeric"
        value={side.cash || ''}
        placeholder="0"
        onChange={(e) => onChange({ ...side, cash: Math.max(0, Math.min(p.cash, Number(e.target.value.replace(/\D/g, '')) || 0)) })}
      />
      <p className="ew-label">{t('tr.props')}</p>
      {props.length === 0 && <p className="text-sm text-[var(--ew-muted)]">{t('tr.noProps')}</p>}
      <div className="flex flex-wrap gap-2">
        {props.map((i) => {
          const tl = boardTile(lang, i, g.view.settings.mapTheme);
          const blocked = tl.kind === 'street' && groupBuildings(g.eng, tl.group!) > 0;
          const on = side.props.includes(i);
          const mort = g.view.props[String(i)].mortgaged;
          return (
            <button
              key={i}
              type="button"
              className="ew-ghost text-sm"
              aria-pressed={on}
              disabled={blocked}
              title={blocked ? t('tr.blocked') : undefined}
              style={{ borderLeft: `5px solid ${tl.group ? GROUP_COLORS[tl.group] : '#888'}`, opacity: blocked ? 0.45 : 1 }}
              onClick={() => toggle(i)}
            >
              {on && <Check size={14} />}
              {tl.short}
              {mort ? t('tr.mortShort') : ''}
            </button>
          );
        })}
      </div>
      {p.jailCards.length > 0 && (
        <>
          <p className="ew-label mt-3">{t('tr.jailCard')}</p>
          <div className="flex flex-wrap gap-2">
            {p.jailCards.map((id) => (
              <button key={id} type="button" className="ew-ghost text-sm" aria-pressed={side.jailCards.includes(id)} onClick={() => toggleCard(id)}>
                <Ticket size={14} /> {cardTitle(lang, id)}
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function OfferView({ g }: { g: GameCtx }) {
  const offer = g.view.trade!;
  const from = g.view.players[offer.from];
  const to = g.view.players[offer.to];
  const t = useT();
  return (
    <div className="ew-panel ew-trade-vs p-3" style={{ '--ew-from': from.color, '--ew-to': to.color } as React.CSSProperties}>
      <p className="mb-2 text-center text-sm font-bold text-[var(--ew-muted)]">
        {offer.rev > 1 ? t('tr.counterRound', { n: offer.rev }) : t('tr.offer')} · {from.name} → {to.name}
      </p>
      <div className="ew-trade-vs-grid">
        <div className="ew-trade-side" data-side="from">
          <p className="ew-label">{t('tr.gives', { name: from.name })}</p>
          <SideList side={offer.give} g={g} />
        </div>
        <span className="ew-trade-vs-badge ew-lilita" aria-hidden="true">
          <ArrowLeftRight size={14} />
          VS
        </span>
        <div className="ew-trade-side" data-side="to">
          <p className="ew-label">{t('tr.wants', { name: from.name })}</p>
          <SideList side={offer.get} g={g} />
        </div>
      </div>
    </div>
  );
}

function SideList({ side, g }: { side: TradeSide; g: GameCtx }) {
  const lang = useLang();
  const t = useT();
  const items: React.ReactNode[] = [];
  if (side.cash > 0) items.push(<li key="c" className="ew-num font-extrabold">{money(side.cash)}</li>);
  for (const i of side.props)
    items.push(
      <li key={i} className="flex items-center gap-1.5">
        <span className="inline-block h-3 w-3 rounded-sm" style={{ background: tile(i).group ? GROUP_COLORS[tile(i).group!] : '#888' }} />
        {boardTile(lang, i, g.view.settings.mapTheme).name}
        {g.view.props[String(i)].mortgaged ? t('tr.mortLong') : ''}
      </li>,
    );
  for (const id of side.jailCards) items.push(<li key={id}>🎟 {cardTitle(lang, id)}</li>);
  return <ul className="space-y-1 text-[15px]">{items.length ? items : <li className="text-[var(--ew-muted)]">—</li>}</ul>;
}

export function TradeSheet({ g, onClose }: { g: GameCtx; onClose: () => void }) {
  const partners = g.view.players.filter(p => p.seat !== g.me && !p.bankrupt);
  const [selected, setSelected] = useState(partners[0]?.seat ?? g.me);
  const other = partners.some(p => p.seat === selected) ? selected : partners[0]?.seat ?? g.me;
  const t = g.view.trade;
  const [composing, setComposing] = useState<null | { counterOf?: string }>(t ? null : {});
  const [give, setGive] = useState<TradeSide>(empty);
  const [get, setGet] = useState<TradeSide>(empty);
  const action = useMemo(() => ({ type: 'PROPOSE_TRADE' as const, to: other, give, get, counterOf: composing?.counterOf }), [other, give, get, composing]);
  const can = canDo(g.eng, g.me, action);
  const tx = useT();
  const lang = useLang();
  const theme = g.view.settings.mapTheme;
  // Offer accepted / rejected / withdrawn meanwhile → back to an empty composer instead of a blank sheet.
  useEffect(() => {
    if (!t && !composing) {
      setGive(empty());
      setGet(empty());
      setComposing({});
    }
  }, [t, composing]);

  const startCounter = () => {
    if (!t) return;
    setSelected(t.from);
    setGive({ ...t.get });
    setGet({ ...t.give });
    setComposing({ counterOf: t.id });
  };

  const submit = async () => {
    if (await g.send(action)) {
      setComposing(null);
      setGive(empty());
      setGet(empty());
    }
  };

  return (
    <Sheet title={tx('tr.title')} onClose={onClose}>
      {t && !composing && (
        <div className="flex flex-col gap-3">
          <OfferView g={g} />
          {t.to === g.me ? (
            <>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" className="ew-btn ew-btn-green" disabled={g.busy || !canDo(g.eng, g.me, { type: 'ACCEPT_TRADE', id: t.id, rev: t.rev })} onClick={() => void g.send({ type: 'ACCEPT_TRADE', id: t.id, rev: t.rev })}>
                  <Check size={18} /> {tx('tr.accept')}
                </button>
                <button type="button" className="ew-btn ew-btn-red" disabled={g.busy} onClick={() => void g.send({ type: 'REJECT_TRADE', id: t.id })}>
                  <X size={18} /> {tx('tr.reject')}
                </button>
              </div>
              {!canDo(g.eng, g.me, { type: 'ACCEPT_TRADE', id: t.id, rev: t.rev }) && (
                <p className="text-sm text-[var(--ew-muted)]">{tx('tr.cantAccept')}</p>
              )}
              <button type="button" className="ew-btn ew-btn-dark" disabled={g.busy} onClick={startCounter}>
                <ArrowLeftRight size={18} /> {tx('tr.counter')}
              </button>
            </>
          ) : (
            <>
              <p className="text-center text-sm text-[var(--ew-muted)]">{tx('tr.answering', { name: g.view.players[t.to].name })}</p>
              <button type="button" className="ew-btn ew-btn-dark" disabled={g.busy || t.from !== g.me} onClick={() => void g.send({ type: 'CANCEL_TRADE', id: t.id })}>
                {tx('tr.withdraw')}
              </button>
            </>
          )}
        </div>
      )}
      {composing && (
        <div className="flex flex-col gap-3">
          <label className="ew-label" htmlFor="ew-trade-partner">{tx('tr.partner')}</label>
          <select id="ew-trade-partner" className="ew-input" value={other} disabled={!!composing.counterOf} onChange={e => { setSelected(Number(e.target.value)); setGet(empty()); }}>
            {partners.map(p => <option key={p.seat} value={p.seat}>{p.name}{p.kind === 'bot' ? tx('tr.botTag') : ''}</option>)}
          </select>
          {composing.counterOf && <p className="text-sm font-bold text-[var(--ew-gold)]">{tx('tr.counterNote')}</p>}
          <SidePicker g={g} seat={g.me} side={give} onChange={setGive} title={tx('tr.give')} />
          <SidePicker g={g} seat={other} side={get} onChange={setGet} title={tx('tr.get')} />
          <p className="text-sm text-[var(--ew-muted)]">
            {tx('tr.summary', { give: sideText(lang, give, theme), get: sideText(lang, get, theme) })}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {t && (
              <button type="button" className="ew-btn ew-btn-dark" onClick={() => setComposing(null)}>
                {tx('tr.cancel')}
              </button>
            )}
            <button type="button" className={`ew-btn ${t ? '' : 'col-span-2'}`} disabled={!can || g.busy} onClick={() => void submit()}>
              {tx('tr.send')}
            </button>
          </div>
        </div>
      )}
    </Sheet>
  );
}

