// Estate Wars — title deed card for streets, stations and companies.
import { GROUP_COLORS, RAIL_RENT, mortgageValue, themeTile, themeGroupName, unmortgageCost, type PublicState } from '../engine';
import { money } from './format';

export function Deed({ index, view, compact = false }: { index: number; view: PublicState; compact?: boolean }) {
  const t = themeTile(index, view.settings.mapTheme);
  const p = view.props[String(index)];
  const owner = p && p.owner !== null ? view.players[p.owner] : null;
  const head = t.group ? GROUP_COLORS[t.group] : '#33363F';
  const level = p?.houses ?? 0;
  return (
    <div className="ew-deed">
      <div className="ew-deed-head" style={{ background: `linear-gradient(135deg, ${head}, ${head}cc)`, color: isLight(head) ? '#111418' : '#fff', textShadow: isLight(head) ? 'none' : undefined }}>
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] opacity-90">{t.group ? themeGroupName(t.group, view.settings.mapTheme) : 'Tapu'}</p>
        <h3 className="ew-display text-xl font-bold leading-tight">{t.name}</h3>
        {t.price ? <p className="ew-num text-sm font-bold opacity-95">Fiyat {money(t.price)}</p> : null}
      </div>
      <div className="py-2">
        {t.kind === 'street' && t.rent && (
          <>
            <Row label="Kira" value={t.rent[0]} on={level === 0} />
            <Row label="Grubun tamamı (boş arsa)" value={t.rent[0] * 2} />
            {[1, 2, 3, 4].map((h) => (
              <Row key={h} label={`${h} ev`} value={t.rent![h]} on={level === h} />
            ))}
            <Row label="Otel" value={t.rent[5]} on={level === 5} />
            {!compact && (
              <div className="mt-1 border-t border-black/10 pt-1">
                <Row label="Ev / otel bedeli" value={t.houseCost!} />
                <Row label="İpotek değeri" value={mortgageValue(index)} />
              </div>
            )}
          </>
        )}
        {t.kind === 'rail' &&
          [1, 2, 3, 4].map((n) => <Row key={n} label={`${n} gar sahibiyse`} value={RAIL_RENT[n]} />)}
        {t.kind === 'utility' && (
          <div className="px-4 py-1 text-sm">
            <p>Bir şirket: zar toplamı × 4</p>
            <p>İki şirket: zar toplamı × 10</p>
          </div>
        )}
        {!compact && t.kind !== 'street' && <Row label="İpotek değeri" value={mortgageValue(index)} />}
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-black/10 px-4 py-2 text-sm">
        <span className="font-bold">
          {owner ? (
            <>
              Sahibi: <span style={{ color: owner.color }}>●</span> {owner.name}
            </>
          ) : (
            'Banka'
          )}
        </span>
        {p?.mortgaged && <span className="rounded-full bg-black/80 px-2 py-0.5 text-xs font-bold text-white">İpotekli · kaldırma {money(unmortgageCost(index))}</span>}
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

/** Light group colours (sky, yellow) need dark text for contrast. */
function isLight(hex: string): boolean {
  const n = parseInt(hex.slice(1, 7), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 165;
}
