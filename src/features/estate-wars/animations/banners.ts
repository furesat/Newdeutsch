// Estate Wars — big ribbon headlines for the table's key moments, derived only from log entries.
// Purely visual: the ticker (aria-live) stays the text channel, so banners are decorative.
import type { LogEntry, PublicState } from '../engine';
import { money } from '../ui/format';

export type BannerTone = 'red' | 'gold';
export interface Banner {
  id: number;
  title: string;
  sub?: string;
  tone: BannerTone;
}

/** Rent of this size or more is a "hit" rather than a plain rent. */
const BIG_RENT = 500;

export function bannerFor(e: LogEntry, view: PublicState | null): Omit<Banner, 'id'> | null {
  const name = (seat?: number) => (seat === undefined ? '' : view?.players[seat]?.name ?? '');
  switch (e.kind) {
    case 'dice':
      // Utility rent rolls are not movement doubles.
      if (!e.dice || e.dice[0] !== e.dice[1] || /kira için/i.test(e.text)) return null;
      return { title: `ÇİFT ${e.dice[0] + e.dice[1]}!`, sub: `${name(e.seat)} çift attı`, tone: 'red' };
    case 'money':
      if (e.from === undefined || e.to === undefined || !e.amount || !/kira/i.test(e.text)) return null;
      return { title: e.amount >= BIG_RENT ? 'KİRA DARBESİ!' : 'KİRA!', sub: `${name(e.from)} → ${name(e.to)} · ${money(e.amount)}`, tone: 'red' };
    case 'auction':
      if (/Tokmak indi/.test(e.text)) return { title: 'SATILDI!', sub: e.text.replace(/^⏱\s*/, ''), tone: 'gold' };
      if (!/açık artırma(ya çıktı| başladı)/i.test(e.text)) return null;
      return { title: 'AÇIK ARTIRMA!', sub: e.text, tone: 'gold' };
    case 'turn':
      if (!/^Oyun başladı/.test(e.text)) return null;
      return { title: 'BAŞLAMA ZAMANI!', sub: `İlk zar: ${name(e.seat)}`, tone: 'red' };
    case 'jail':
      // Only the trip into jail; release / stay attempts reuse the same kind.
      if (e.path !== 'jump') return null;
      return { title: 'HAPSE!', sub: name(e.seat), tone: 'red' };
    case 'bankrupt':
      return { title: 'İFLAS!', sub: name(e.seat), tone: 'red' };
    case 'win':
      return { title: 'ZAFER!', sub: `${name(e.seat)} masanın sahibi`, tone: 'gold' };
    default:
      return null;
  }
}
