// Estate Wars — title deed card for streets, stations and companies.
import { GROUP_COLORS, RAIL_RENT, mortgageValue, unmortgageCost, type PublicState } from '../engine';
import { boardTile, groupLabel } from '../i18n/board';
import { isLight, money } from './format';
import { useLang, useT } from '../i18n';

export function Deed({ index, view, compact = false }: { index: number; view: PublicState; compact?: boolean }) {
  const t = useT();
  const lang = useLang();
  const tl = boardTile(lang, index, view.settings.mapTheme);
  const p = view.props[String(index)];
  const owner = p && p.owner !== null ? view.players[p.owner] : null;
  const head = tl.group ? GROUP_COLORS[tl.group] : '#33363F';
  const level = p?.houses ?? 0;
  return (
    <div className="ew-deed">
      <div className="ew-deed-head" style={{ background: `linear-gradient(135deg, ${head}, ${head}cc)`, color: isLight(head) ? '#111418' : '#fff', textShadow: isLight(head) ? 'none' : undefined }}>
        <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] opacity-85">{t('deed.title')}{tl.group ? ` · ${groupLabel(lang, tl.group, view.settings.mapTheme)}` : ''}</p>
        <h3 className="ew-lilita text-[22px] leading-tight">{tl.name}</h3>
        {tl.price ? <p className="ew-num text-sm font-bold opacity-95">{t('deed.price', { amount: money(tl.price) })}</p> : null}
      </div>
      <div className="py-2">
        {tl.kind === 'street' && tl.rent && (
          <>
            <Row label={t('deed.rent')} value={tl.rent[0]} on={level === 0} />
            <Row label={t('deed.group')} value={tl.rent[0] * 2} />
            {[1, 2, 3, 4].map((h) => (
              <Row key={h} label={t('deed.houses', { n: h })} value={tl.rent![h]} on={level === h} />
            ))}
            <Row label={t('deed.hotel')} value={tl.rent[5]} on={level === 5} />
            {!compact && (
              <div className="mt-1 border-t border-black/10 pt-1">
                <Row label={t('deed.cost')} value={tl.houseCost!} />
                <Row label={t('deed.mortgage')} value={mortgageValue(index)} />
              </div>
            )}
          </>
        )}
        {tl.kind === 'rail' &&
          [1, 2, 3, 4].map((n) => <Row key={n} label={t('deed.rail', { n })} value={RAIL_RENT[n]} />)}
        {tl.kind === 'utility' && (
          <div className="px-4 py-1 text-sm">
            <p>{t('deed.util1')}</p>
            <p>{t('deed.util2')}</p>
          </div>
        )}
        {!compact && tl.kind !== 'street' && <Row label={t('deed.mortgage')} value={mortgageValue(index)} />}
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-black/10 px-4 py-2 text-sm">
        <span className="font-bold">
          {owner ? (
            <>
              {t('deed.owner')} <span style={{ color: owner.color }}>●</span> {owner.name}
            </>
          ) : (
            t('deed.bank')
          )}
        </span>
        {p?.mortgaged && <span className="rounded-full bg-black/80 px-2 py-0.5 text-xs font-bold text-white">{t('deed.mortgaged', { amount: money(unmortgageCost(index)) })}</span>}
      </div>
    </div>
  );
}

function Row({ label, value, on }: { label: string; value: number; on?: boolean }) {
  return (
    <div className="ew-deed-row" data-on={on ? 'true' : 'false'}>
      <span>{label}</span>
      <span className="ew-num font-bold">{money(value)}</span>
    </div>
  );
}
