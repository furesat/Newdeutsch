// Estate Wars — structured engine messages (log, reasons, rule/server errors) in the reader's language.
// Entries saved before the engine stored keys only have Turkish `text`; they are shown as before.
import { renderMsg, isMsg, type Msg } from '../engine/messages';
import { nameDative, nameLocative, themeText } from '../engine/themes';
import type { LogEntry, MapTheme } from '../engine/types';
import { money } from '../ui/format';
import { boardTile, cardText, cardTitle, sideText } from './board';
import { translate, type Key, type Lang } from './index';
import { tr } from './tr';

/** A message received from the server is only rendered when its key is one we know. */
export function knownMsg(v: unknown): v is Msg {
  return isMsg(v) && v.k in tr;
}

export function msgText(lang: Lang, m: Msg, theme?: MapTheme): string {
  const same = (name: string) => name;
  return renderMsg(m, {
    template: (k) => translate(lang, k as Key),
    tile: (i) => boardTile(lang, i, theme).name,
    money,
    card: (id) => cardTitle(lang, id),
    cardText: (id) => cardText(lang, id, theme),
    deck: (d) => translate(lang, d === 'chance' ? 'card.chance' : 'card.community'),
    side: (s) => sideText(lang, s, theme),
    loc: lang === 'tr' ? nameLocative : same,
    dat: lang === 'tr' ? nameDative : same,
  });
}

export function logText(lang: Lang, e: Pick<LogEntry, 'text' | 'msg'>, theme?: MapTheme): string {
  return e.msg && knownMsg(e.msg) ? msgText(lang, e.msg, theme) : themeText(e.text, theme);
}
