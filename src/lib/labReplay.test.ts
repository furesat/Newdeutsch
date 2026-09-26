import { describe, expect, it } from 'vitest';
import { buildReplayPrompt, validateReplay } from './labReplay';
import { replayCard } from './speaking';

const raw = {
  summaryTr: 'Misafire su kesintisini anlatırken takıldı.',
  chunks: [
    { situation: 'Kesintiyi açıkla', de: 'Das warme Wasser ist gerade ausgefallen.', tr: 'Sıcak su şu an kesildi.', en: 'The hot water is off.', fn: 'explain-problem', register: 'neutral', focus: 'ausfallen: sein' },
    { situation: 'Kibar hitap', de: 'Könnten Sie kurz warten?', tr: 'Bekler misiniz?', en: 'Could you wait?', fn: 'gain-time', register: 'singular' },
    { situation: 'X', de: 'Ich melde mich gleich bei euch.', tr: 'Size hemen dönerim.', en: 'I’ll get back to you.', fn: 'bogus', register: 'plural' },
    { de: 'eksik alan' },
  ],
  roleplay: { guestLineDe: 'Wann gibt es wieder warmes Wasser?', guestLineTr: 'Sıcak su ne zaman gelir?', goalTr: 'Zaman ver ve özür dile.', modelReplyDe: 'Tut mir leid, ich kläre das sofort.', modelReplyTr: 'Üzgünüm, hemen netleştiriyorum.' },
};

describe('Work Replay sözleşmesi', () => {
  it('Sie içeren ve eksik kalıpları eler; bilinmeyen işlev → null', () => {
    const r = validateReplay(raw)!;
    expect(r.chunks.map((c) => c.de)).toEqual(['Das warme Wasser ist gerade ausgefallen.', 'Ich melde mich gleich bei euch.']);
    expect(r.chunks[1].fn).toBeNull();
    expect(r.chunks[0].focus).toBe('ausfallen: sein');
    expect(r.roleplay?.goalTr).toBe('Zaman ver ve özür dile.');
  });

  it('boş/bozuk yanıtı reddeder; Sie içeren rol oyunu atılır', () => {
    expect(validateReplay(null)).toBeNull();
    expect(validateReplay({ summaryTr: 'x', chunks: [] })).toBeNull();
    const r = validateReplay({ ...raw, roleplay: { ...raw.roleplay, modelReplyDe: 'Ich helfe Ihnen.' } })!;
    expect(r.roleplay).toBeNull();
  });

  it('prompt du/ihr kuralını ve metni içerir', () => {
    const p = buildReplayPrompt('Bugün faturada takıldım');
    expect(p).toMatch(/NIE Sie/);
    expect(p).toContain('Bugün faturada takıldım');
    expect(buildReplayPrompt(null)).toMatch(/Audioaufnahme/);
  });

  it('replay kartı yarın vadeli (12 saat sonra)', () => {
    const now = 1_700_000_000_000;
    const c = replayCard('Durum', 'Das warme Wasser ist aus.', now);
    expect(c.moduleId).toBe('speak-replay');
    expect(c.id).toMatch(/^rp:/);
    expect(c.dueAt).toBe(now + 12 * 3_600_000);
    expect(() => replayCard('', 'x')).toThrow();
  });
});
