import { describe, expect, it } from 'vitest';
import { bannerFor } from '../animations/banners';
import type { LogEntry, PublicState } from '../engine';

const view = { players: [{ name: 'Furkan' }, { name: 'Gülben' }] } as unknown as PublicState;
const entry = (e: Partial<LogEntry>): LogEntry => ({ seq: 1, at: 0, kind: 'info', text: '', ...e });

describe('ribbon banners', () => {
  it('announces movement doubles but not utility rent rolls or plain rolls', () => {
    expect(bannerFor(entry({ kind: 'dice', dice: [5, 5], seat: 0, text: 'Furkan zar attı: 5 + 5.' }), view)).toMatchObject({ title: 'ÇİFT 10!', sub: 'Furkan çift attı' });
    expect(bannerFor(entry({ kind: 'dice', dice: [3, 3], seat: 0, text: 'Furkan kira için zar attı: 3 + 3.' }), view)).toBeNull();
    expect(bannerFor(entry({ kind: 'dice', dice: [2, 5], seat: 0, text: 'Furkan zar attı.' }), view)).toBeNull();
  });
  it('turns player-to-player rent into a rent hit, never bank payments', () => {
    expect(bannerFor(entry({ kind: 'money', from: 0, to: 1, amount: 1500, text: 'Furkan Gülben’e ₺1.500 ödedi (Viyana kirası).' }), view))
      .toMatchObject({ title: 'KİRA DARBESİ!', sub: 'Furkan → Gülben · ₺1.500' });
    expect(bannerFor(entry({ kind: 'money', from: 0, to: 1, amount: 50, text: 'Furkan Gülben’e ₺50 ödedi (Kars kirası).' }), view)?.title).toBe('KİRA!');
    expect(bannerFor(entry({ kind: 'money', to: 0, amount: 200, text: 'Furkan Başlangıç’tan geçti ve ₺200 aldı.' }), view)).toBeNull();
    expect(bannerFor(entry({ kind: 'money', from: 0, to: 1, amount: 200, text: 'Takas: Furkan Gülben’e ₺200 verdi.' }), view)).toBeNull();
  });
  it('marks auction start, game start, jail trip, bankruptcy and the winner', () => {
    expect(bannerFor(entry({ kind: 'auction', text: 'Linz Limanı açık artırmaya çıktı.' }), view)?.title).toBe('AÇIK ARTIRMA!');
    expect(bannerFor(entry({ kind: 'auction', text: 'Furkan masaya ₺40 koydu! Kim artırır? 🔨' }), view)).toBeNull();
    expect(bannerFor(entry({ kind: 'turn', seat: 1, text: 'Oyun başladı! İlk zar Gülben’de! 🎲' }), view)).toMatchObject({ title: 'BAŞLAMA ZAMANI!', sub: 'İlk zar: Gülben' });
    expect(bannerFor(entry({ kind: 'turn', seat: 1, text: 'Sıra Gülben’de! 🎲' }), view)).toBeNull();
    expect(bannerFor(entry({ kind: 'jail', seat: 0, path: 'jump', text: 'Furkan hapse girdi! 🚓' }), view)?.title).toBe('HAPSE!');
    expect(bannerFor(entry({ kind: 'jail', seat: 0, text: 'Furkan çift atarak hapisten çıktı.' }), view)).toBeNull();
    expect(bannerFor(entry({ kind: 'bankrupt', seat: 1, text: 'Gülben iflas etti.' }), view)).toMatchObject({ title: 'İFLAS!', sub: 'Gülben' });
    expect(bannerFor(entry({ kind: 'win', seat: 0, text: 'Furkan oyunu kazandı!' }), view)).toMatchObject({ title: 'ZAFER!', tone: 'gold' });
  });
});
