import { describe, it, expect } from 'vitest';
import { alignLrc, lineSimilarity, parseLrc, toLrc } from '@/features/music/lrc';

describe('LRC', () => {
  it('ayrıştırır: çoklu damga, offset, boş satırlar', () => {
    const l = parseLrc('[ar:X]\n[offset:+500]\n[00:10.00]Hallo Welt\n[00:05.50][01:00.00]Refrain hier\n[00:20.00]\n');
    expect(l).toEqual([
      { t: 6, text: 'Refrain hier' },
      { t: 10.5, text: 'Hallo Welt' },
      { t: 60.5, text: 'Refrain hier' },
    ]);
  });

  it('benzerlik noktalama/umlaut/büyük harf bağımsız', () => {
    expect(lineSimilarity("Ich wart' seit Wochen", 'ich wart seit wochen')).toBe(1);
    expect(lineSimilarity('Straße', 'strasse')).toBe(1);
    expect(lineSimilarity('Hallo', 'Tschüss zusammen')).toBeLessThan(0.3);
  });

  it('sırayı koruyarak hizalar, eşleşmeyeni ara değerle doldurur, tekrar eden nakaratı ayırır', () => {
    const lrc = parseLrc('[00:01.00]Eins zwei drei\n[00:05.00]La la la Refrain\n[00:09.00]Vier fünf sechs\n[00:13.00]La la la Refrain\n');
    const t = alignLrc(lrc, ['Eins, zwei, drei', 'Ganz neue Zeile', 'La la la Refrain', 'Vier fünf sechs', 'La la la Refrain']);
    expect(t).toEqual([1, 3, 5, 9, 13]);
  });

  it('yetersiz eşleşmede null', () => {
    expect(alignLrc(parseLrc('[00:01.00]Völlig anderes Lied\n'), ['Hallo', 'Welt', 'Heute'])).toBeNull();
  });

  it('LRC olarak dışa aktarır', () => {
    expect(toLrc([1.5, 62], ['A', 'B'], { title: 'T', artist: 'X' })).toBe('[ar:X]\n[ti:T]\n[00:01.50]A\n[01:02.00]B\n');
  });
});

import { sampleEnergy } from '@/features/music/songEnergy';
describe('şarkı enerjisi', () => {
  it('kareler arası doğrusal örnekler, sınır dışını kırpar', () => {
    const e = { fps: 10, low: new Uint8Array([0, 255]), mid: new Uint8Array([255, 255]), high: new Uint8Array() };
    expect(sampleEnergy(e, 0.05).low).toBeCloseTo(0.5, 2);
    expect(sampleEnergy(e, 99).low).toBe(1);
    expect(sampleEnergy(e, 0).high).toBe(0);
  });
});
