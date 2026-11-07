// Randevular hesap bulut kaydına girmez; buluttan gelen kayıt cihazdaki randevuları silmez.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { db, exportProfileSnapshot, importProfileSnapshot } from '@/lib/db';
import { normalizeJourney } from '@/lib/journey';
import type { Profile } from '@/types/progress';

const profile: Profile = { id: 'p7', name: 'Lena', email: '', accent: 'rose', createdAt: 0 } as Profile;
const local = normalizeJourney({ workContexts: ['phone'], appointments: [{ kind: 'doctor', date: '2030-01-02' }] }, 'p7')!;

function stubDb(kv: Map<string, unknown>) {
  vi.spyOn(db.kv, 'get').mockImplementation((async (key: string) => (kv.has(key) ? { key, value: kv.get(key) } : undefined)) as never);
  vi.spyOn(db.kv, 'put').mockImplementation((async (row: { key: string; value: unknown }) => {
    kv.set(row.key, row.value);
    return row.key;
  }) as never);
  vi.spyOn(db.cards, 'filter').mockReturnValue({ toArray: async () => [], delete: async () => 0 } as never);
}

describe('appointments stay on the device', () => {
  afterEach(() => vi.restoreAllMocks());

  it('the account snapshot carries the journey without appointments', async () => {
    stubDb(new Map([['journey:p7', local]]));
    const snap = await exportProfileSnapshot(profile);
    expect(snap.journey?.workContexts).toEqual(['phone']);
    expect(snap.journey).not.toHaveProperty('appointments');
  });

  it('a cloud snapshot keeps the appointments already on this device', async () => {
    const kv = new Map<string, unknown>([['journey:p7', local]]);
    stubDb(kv);
    const cloud = normalizeJourney({ workContexts: ['email'] }, 'p7')!;
    await importProfileSnapshot({ profile, progress: {} as never, learning: {} as never, cards: [], journey: cloud });
    const saved = kv.get('journey:p7') as typeof local;
    expect(saved.workContexts).toEqual(['email']);
    expect(saved.appointments).toEqual(local.appointments);
  });
});
