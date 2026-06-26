import Dexie, { type Table } from 'dexie';
import type { SrsCard, Progress, Settings } from '@/types/progress';
import { defaultProgress, defaultSettings } from '@/types/progress';

interface KV {
  key: string;
  value: unknown;
}

export class DeutschWegDB extends Dexie {
  cards!: Table<SrsCard, string>;
  kv!: Table<KV, string>;

  constructor() {
    super('deutschweg-a1');
    this.version(1).stores({
      cards: 'id, dueAt, moduleId',
      kv: 'key',
    });
  }
}

export const db = new DeutschWegDB();

// ── KV helpers for progress + settings ────────────────────────────────
export async function loadProgress(): Promise<Progress> {
  const row = await db.kv.get('progress');
  return { ...defaultProgress, ...((row?.value as Partial<Progress>) ?? {}) };
}

export async function saveProgress(p: Progress): Promise<void> {
  await db.kv.put({ key: 'progress', value: p });
}

export async function loadSettings(): Promise<Settings> {
  const row = await db.kv.get('settings');
  return { ...defaultSettings, ...((row?.value as Partial<Settings>) ?? {}) };
}

export async function saveSettings(s: Settings): Promise<void> {
  await db.kv.put({ key: 'settings', value: s });
}

// Local "last changed" timestamp used by cloud sync for last-write-wins.
export async function getLocalUpdatedAt(): Promise<number> {
  const row = await db.kv.get('localUpdatedAt');
  return (row?.value as number) ?? 0;
}
export async function setLocalUpdatedAt(ms: number): Promise<void> {
  await db.kv.put({ key: 'localUpdatedAt', value: ms });
}

// ── SRS card helpers ──────────────────────────────────────────────────
export async function upsertCards(cards: SrsCard[]): Promise<void> {
  if (!cards.length) return;
  await db.transaction('rw', db.cards, async () => {
    for (const c of cards) {
      const existing = await db.cards.get(c.id);
      if (!existing) await db.cards.put(c);
    }
  });
}

export async function getDueCards(now: number = Date.now(), limit = 40): Promise<SrsCard[]> {
  const all = await db.cards.where('dueAt').belowOrEqual(now).toArray();
  all.sort((a, b) => a.dueAt - b.dueAt);
  return all.slice(0, limit);
}

export async function countDue(now: number = Date.now()): Promise<number> {
  return db.cards.where('dueAt').belowOrEqual(now).count();
}

export async function countAllCards(): Promise<number> {
  return db.cards.count();
}

export async function updateCard(card: SrsCard): Promise<void> {
  await db.cards.put(card);
}

// ── Backup / restore ──────────────────────────────────────────────────
export interface BackupBundle {
  app: 'deutschweg-a1';
  version: 1;
  exportedAt: string;
  progress: Progress;
  settings: Settings;
  cards: SrsCard[];
}

export async function exportData(): Promise<BackupBundle> {
  const [progress, settings, cards] = await Promise.all([
    loadProgress(),
    loadSettings(),
    db.cards.toArray(),
  ]);
  return {
    app: 'deutschweg-a1',
    version: 1,
    exportedAt: new Date().toISOString(),
    progress,
    settings,
    cards,
  };
}

export async function importData(bundle: BackupBundle): Promise<void> {
  if (bundle?.app !== 'deutschweg-a1') throw new Error('Geçersiz yedek dosyası.');
  await Promise.all([saveProgress(bundle.progress), saveSettings(bundle.settings)]);
  await db.cards.clear();
  if (bundle.cards?.length) await db.cards.bulkPut(bundle.cards);
}

export async function resetAll(): Promise<void> {
  await db.cards.clear();
  await db.kv.clear();
}
