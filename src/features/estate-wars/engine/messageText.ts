// Estate Wars — the engine's own (Turkish) rendering of structured messages: stored as `text` for old clients and logs.
import { tile } from './board.js';
import { card } from './cards.js';
import { MSG_TR, renderMsg, type Msg, type MsgResolvers } from './messages.js';
import { nameDative, nameLocative } from './themes.js';
import type { TradeSide } from './types.js';

export const fmt = (n: number) => `₺${n.toLocaleString('tr-TR')}`;

export function describeSide(t: TradeSide): string {
  const parts: string[] = [];
  if (t.cash > 0) parts.push(fmt(t.cash));
  for (const i of t.props) parts.push(tile(i).name);
  if (t.jailCards.length) parts.push(trText({ k: 'side.jailCards', p: { n: t.jailCards.length } }));
  return parts.length ? parts.join(', ') : trText({ k: 'side.nothing' });
}

export const TR_RESOLVERS: MsgResolvers = {
  template: (k) => MSG_TR[k],
  tile: (i) => tile(i).name,
  money: fmt,
  card: (id) => card(id).title,
  cardText: (id) => card(id).text,
  deck: (d) => (d === 'chance' ? 'Şans' : 'Topluluk'),
  side: describeSide,
  loc: nameLocative,
  dat: nameDative,
};

export function trText(m: Msg): string {
  return renderMsg(m, TR_RESOLVERS);
}
