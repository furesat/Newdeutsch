import { describe, expect, it } from 'vitest';
import { COURSE } from '@/content/course';
import { buildModulePlaylist, estimateSeconds, listenableModules, RECALL_MS, speakable } from './listening';

const m03 = COURSE.modules.find((m) => m.id === 'm03')!;

describe('listening playlist', () => {
  it('reads only the first variant and drops explanations', () => {
    expect(speakable('das Bad / das Badezimmer')).toBe('das Bad');
    expect(speakable('die PLZ (Postleitzahl)')).toBe('die PLZ');
    expect(speakable('**Hallo**')).toBe('Hallo');
  });
  it('builds unique word items and dialogue lines with German first', () => {
    const items = buildModulePlaylist(m03, { vocab: true, dialogues: true, order: 'de-tr' });
    const words = items.filter((i) => i.type === 'word');
    expect(words.length).toBeGreaterThan(5);
    expect(new Set(words.map((w) => w.de)).size).toBe(words.length);
    expect(items.some((i) => i.type === 'line')).toBe(true);
    for (const it of items) {
      expect(it.tr.trim()).toBeTruthy();
      expect(it.steps[0]).toMatchObject({ kind: 'say', lang: 'de' });
    }
  });
  it('recall order says Turkish first and leaves thinking time', () => {
    const [first] = buildModulePlaylist(m03, { vocab: true, dialogues: false, order: 'tr-de' });
    expect(first.steps.slice(0, 3)).toEqual([
      expect.objectContaining({ kind: 'say', lang: 'tr' }),
      { kind: 'pause', ms: RECALL_MS },
      expect.objectContaining({ kind: 'say', lang: 'de' }),
    ]);
  });
  it('respects the content switches and unlocked modules', () => {
    expect(buildModulePlaylist(m03, { vocab: false, dialogues: false, order: 'de-tr' })).toEqual([]);
    expect(listenableModules(COURSE, ['m01', 'm00']).map((m) => m.id)).toEqual(['m00', 'm01']);
    const items = buildModulePlaylist(m03, { vocab: true, dialogues: false, order: 'de-tr' });
    expect(estimateSeconds(items, 1)).toBeGreaterThan(items.length * 4);
  });
});
