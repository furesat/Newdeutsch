import { describe, expect, it } from 'vitest';
import { snapshotFromRow } from './accountSync';
import { defaultProgress, defaultProfileLearningSettings } from '@/types/progress';

const profile = { id: 'p1', name: 'Lena', email: '', accent: 'teal' as const, createdAt: 0 };

describe('account cloud rows', () => {
  it('accepts a valid row and keeps the onboarding answers', () => {
    const snap = snapshotFromRow(
      { app: 'deutschweg-a1', kind: 'account-profile', version: 1, snapshot: { profile, progress: defaultProgress, learning: defaultProfileLearningSettings, cards: [], journey: { profileId: 'p1' } } },
      'p1',
    );
    expect(snap?.profile.id).toBe('p1');
    expect(snap?.journey).toEqual({ profileId: 'p1' });
  });
  it('rejects rows from other apps, wrong ids or broken data', () => {
    expect(snapshotFromRow({ app: 'x', kind: 'account-profile', version: 1, snapshot: { profile } }, 'p1')).toBeNull();
    expect(snapshotFromRow({ app: 'deutschweg-a1', kind: 'account-profile', version: 1, snapshot: { profile, progress: defaultProgress } }, 'p2')).toBeNull();
    expect(snapshotFromRow({ app: 'deutschweg-a1', kind: 'account-profile', version: 1, snapshot: { profile } }, 'p1')).toBeNull();
    expect(snapshotFromRow(null, 'p1')).toBeNull();
  });
});
