import { PAWNS, SEAT_COLORS, type LobbySlot, type PlayerState } from '../engine';
import { BOT_LABELS, BOT_NAMES } from '../engine/bot/types';
import type { BotDifficulty } from '../engine/types';
import { PAWN_NAMES } from './icons';

export function slotsFromPlayers(players: PlayerState[], count: number): LobbySlot[] {
  return Array.from({ length: count }, (_, i) => {
    const p = players[i];
    return p ? { kind: p.kind ?? 'human', name: p.name, pawn: p.pawn, color: p.color, difficulty: p.difficulty } : { kind: 'human' };
  });
}
export function LobbySeats({ slots, onChange, locked = [0], disabled = false }: {
  slots: LobbySlot[]; onChange: (slots: LobbySlot[]) => void; locked?: number[]; disabled?: boolean;
}) {
  const change = (index: number, patch: Partial<LobbySlot>) => {
    const next = slots.map(s => ({ ...s }));
    if (patch.kind === 'bot' && next[index].kind !== 'bot') {
      const taken = next.filter((_, i) => i !== index);
      next[index] = { kind: 'bot', name: `${BOT_NAMES.medium} ${index + 1}`, difficulty: 'medium',
        pawn: PAWNS.find(p => !taken.some(s => s.pawn === p)),
        color: SEAT_COLORS.find(c => !taken.some((s, i) => (s.color ?? SEAT_COLORS[i >= index ? i + 1 : i]) === c)) };
    } else if (patch.kind === 'human' && next[index].kind !== 'human') next[index] = { kind: 'human' };
    else next[index] = { ...next[index], ...patch };
    onChange(next);
  };
  return <fieldset className="ew-seat-editor" disabled={disabled}>
    <legend className="ew-label">Masa katılımcıları</legend>
    <label htmlFor="ew-player-count" className="text-sm font-bold">Toplam oyuncu</label>
    <select id="ew-player-count" className="ew-input" value={slots.length} onChange={e => onChange(Array.from({ length: Number(e.target.value) }, (_, i) => slots[i] ?? { kind: 'human' }))}>
      {[2, 3, 4].map(n => <option key={n} value={n} disabled={locked.some(i => i >= n)}>{n} oyuncu</option>)}
    </select>
    {slots.map((slot, i) => <div className="ew-seat-row" key={i}>
      <label htmlFor={`ew-seat-${i}-kind`} className="ew-label">Koltuk {i + 1}{i === 0 ? ' · Ev sahibi' : ''}</label>
      <select id={`ew-seat-${i}-kind`} className="ew-input" value={slot.kind} disabled={locked.includes(i)} onChange={e => change(i, { kind: e.target.value as LobbySlot['kind'] })}>
        <option value="human">İnsan oyuncu</option><option value="bot">Bilgisayar (bot)</option>
      </select>
      {slot.kind === 'bot' ? <>
        <label className="text-sm" htmlFor={`ew-seat-${i}-name`}>Bot ismi</label>
        <input id={`ew-seat-${i}-name`} className="ew-input" maxLength={18} value={slot.name ?? ''} onChange={e => change(i, { name: e.target.value })} />
        <label className="text-sm" htmlFor={`ew-seat-${i}-difficulty`}>Bot zorluğu</label>
        <select id={`ew-seat-${i}-difficulty`} className="ew-input" value={slot.difficulty ?? 'medium'} onChange={e => {
          const difficulty = e.target.value as BotDifficulty;
          change(i, { difficulty, ...(Object.values(BOT_NAMES).some(name => slot.name === name || slot.name === `${name} ${i + 1}`) ? { name: `${BOT_NAMES[difficulty]} ${i + 1}` } : {}) });
        }}>{Object.entries(BOT_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
        <div className="grid grid-cols-2 gap-2">
          <label className="text-sm">Piyon<select aria-label={`Koltuk ${i + 1} piyon`} className="ew-input" value={slot.pawn} onChange={e => change(i, { pawn: e.target.value })}>
            {PAWNS.map(p => <option key={p} value={p} disabled={slots.some((s, j) => j !== i && s.pawn === p && (s.kind === 'bot' || locked.includes(j)))}>{PAWN_NAMES[p]}</option>)}
          </select></label>
          <label className="text-sm">Renk<select aria-label={`Koltuk ${i + 1} renk`} className="ew-input" value={slot.color} onChange={e => change(i, { color: e.target.value })}>
            {SEAT_COLORS.map((c, index) => <option key={c} value={c} disabled={slots.some((s, j) => j !== i && (s.kind === 'human' ? s.color ?? SEAT_COLORS[j] : s.color) === c)}>{['Kırmızı', 'Mavi', 'Mor', 'Yeşil'][index]}</option>)}
          </select></label>
        </div>
      </> : <p className="text-xs text-[var(--ew-muted)]">{locked.includes(i) ? `${slot.name ?? 'Ev sahibi'} · İnsan` : 'Davet bağlantısıyla kendi cihazından katılır.'}</p>}
    </div>)}
  </fieldset>;
}
