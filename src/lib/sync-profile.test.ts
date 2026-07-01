import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { defaultSettings, defaultProgress } from '@/types/progress';
import type { BackupBundle } from './db';
import { bundleFromProfileCloudRows, profileCloudRowsFromBundle } from './sync';

const settings = {
  ...defaultSettings,
  activeProfileId: 'p_default',
  profiles: [
    { ...defaultSettings.profiles[0], id: 'p_default', name: 'Gülben Yeni' },
    { ...defaultSettings.profiles[1], id: 'p_furkan', name: 'Furkan Yeni' },
  ],
};

function bundle(): BackupBundle {
  return {
    app: 'deutschweg-a1',
    version: 3,
    exportedAt: '2026-07-01T00:00:00.000Z',
    settings,
    progressByProfile: {
      p_default: { ...defaultProgress, completedLessons: { 'm01-l1': true }, xp: 20 },
      p_furkan: { ...defaultProgress, completedLessons: { 'm02-l1': true }, xp: 40 },
    },
    profileSettingsByProfile: {
      p_default: { favorites: ['das Haus'], savedWords: [{ id: 'gulben-haus', de: 'das Haus', tr: 'ev', level: 'A1', addedAt: 1 }], level: 'A1' },
      p_furkan: { favorites: ['das Auto'], savedWords: [{ id: 'furkan-auto', de: 'das Auto', tr: 'araba', level: 'A1', addedAt: 2 }], level: 'C1' },
    },
    cards: [
      { id: 'p_default::v:m01:haus', profileId: 'p_default', front: 'ev', back: 'das Haus', moduleId: 'm01', ease: 2.5, intervalDays: 0, dueAt: 1, reps: 0, lapses: 0, createdAt: 1 },
      { id: 'p_furkan::v:m02:auto', profileId: 'p_furkan', front: 'araba', back: 'das Auto', moduleId: 'm02', ease: 2.5, intervalDays: 0, dueAt: 2, reps: 0, lapses: 0, createdAt: 2 },
    ],
  };
}

describe('profile-scoped cloud sync shaping', () => {
  it('uses stable profile ids, not display names, as cloud row identity', () => {
    const rows = profileCloudRowsFromBundle(bundle(), 'device-1', '2026-07-01T00:00:00.000Z');
    expect(rows.map((row) => row.profile_id).sort()).toEqual(['p_default', 'p_furkan']);
    expect(rows.map((row) => row.profile_name_snapshot).sort()).toEqual(['Furkan Yeni', 'Gülben Yeni']);
    expect(rows.every((row) => row.device_id === 'device-1')).toBe(true);
  });

  it('keeps per-profile progress, saved vocabulary, level, favorites, and SRS cards separate', () => {
    const rows = profileCloudRowsFromBundle(bundle(), 'device-1', '2026-07-01T00:00:00.000Z');
    const gulben = rows.find((row) => row.profile_id === 'p_default')!;
    const furkan = rows.find((row) => row.profile_id === 'p_furkan')!;

    expect(gulben.data.progress.completedLessons).toEqual({ 'm01-l1': true });
    expect(furkan.data.progress.completedLessons).toEqual({ 'm02-l1': true });
    expect(gulben.data.learning.savedWords[0].de).toBe('das Haus');
    expect(furkan.data.learning.savedWords[0].de).toBe('das Auto');
    expect(gulben.data.learning.level).toBe('A1');
    expect(furkan.data.learning.level).toBe('C1');
    expect(gulben.data.cards.every((card) => card.profileId === 'p_default')).toBe(true);
    expect(furkan.data.cards.every((card) => card.profileId === 'p_furkan')).toBe(true);
  });

  it('roundtrips profile rows into a v3 backup bundle without overwriting siblings', () => {
    const rows = profileCloudRowsFromBundle(bundle(), 'device-1', '2026-07-01T00:00:00.000Z');
    const remote = bundleFromProfileCloudRows(rows.map(({ data, updated_at }) => ({ data, updated_at })));

    expect(remote?.data.version).toBe(3);
    expect(remote?.data.progressByProfile?.p_default.xp).toBe(20);
    expect(remote?.data.progressByProfile?.p_furkan.xp).toBe(40);
    expect(remote?.data.profileSettingsByProfile?.p_default.savedWords[0].de).toBe('das Haus');
    expect(remote?.data.profileSettingsByProfile?.p_furkan.savedWords[0].de).toBe('das Auto');
    expect(remote?.data.cards.map((card) => card.profileId).sort()).toEqual(['p_default', 'p_furkan']);
  });

  it('client code does not reference service-role Supabase keys', () => {
    const files = ['src/lib/supabase.ts', 'src/lib/sync.ts', 'vite.config.ts'];
    const text = files.map((file) => readFileSync(resolve(process.cwd(), file), 'utf8')).join('\n');
    expect(text.toLowerCase()).not.toContain('service_role');
    expect(text.toLowerCase()).not.toContain('service-role');
  });
});
