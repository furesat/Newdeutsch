import { describe, expect, it, vi } from 'vitest';

const base = { front: 'köpek', moduleId: 'm01', ease: 2.5, intervalDays: 1, dueAt: 0, reps: 1, lapses: 0, createdAt: 0 };
const cards = [
  { ...base, id: 'me::v:m01:hund', back: 'der Hund', profileId: 'me' },
  { ...base, id: 'other::v:m01:katze', back: 'die Katze', front: 'kedi', profileId: 'other' },
];
const asked: string[] = [];
vi.mock('../db', () => ({
  getActiveProfileId: () => 'me',
  db: { cards: { where: () => ({ equals: (p: string) => ({ toArray: async () => cards.filter((c) => c.profileId === p) }) }) } },
  loadPractice: async (p: string) => (asked.push(p), { 'm03:Brot': { seen: 2, wrong: 1, at: 1 } }),
  loadArticles: async () => ({ items: {} }),
  loadMistakes: async () => ({ items: [] }),
  loadEvidence: async () => ({ v: 1, items: [] }),
  loadLabModel: async () => undefined,
}));

describe('loadBrain', () => {
  it("reads the active profile's own records only", async () => {
    const { loadBrain } = await import('./load');
    const { wordKey } = await import('./model');
    const b = await loadBrain(undefined, 10);
    expect(b.nodes.has(wordKey('Hund'))).toBe(true);
    expect(b.nodes.has(wordKey('Brot'))).toBe(true);
    expect(b.nodes.has(wordKey('Katze'))).toBe(false);
    expect(asked).toEqual(['me']);
  });
});
