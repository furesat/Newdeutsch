import { describe, expect, it } from 'vitest';
import { defaultProfileName, unclaimedProfiles, visibleProfiles } from '@/lib/profileOwner';
import type { Profile } from '@/types/progress';

const p = (id: string, ownerId?: string): Profile => ({ id, name: id, email: '', accent: 'teal', createdAt: 0, ownerId });
const all = [p('gulben', 'u-gulben'), p('furkan', 'u-furkan'), p('old')];

describe('account ↔ profile', () => {
  it('signed-in users see only their own profiles', () => {
    expect(visibleProfiles(all, { status: 'signedIn', userId: 'u-gulben' }).map((x) => x.id)).toEqual(['gulben']);
    expect(visibleProfiles(all, { status: 'signedIn', userId: 'u-new' })).toEqual([]);
  });
  it('guests and signed-out use never see account-linked profiles', () => {
    expect(visibleProfiles(all, { status: 'guest' }).map((x) => x.id)).toEqual(['old']);
    expect(unclaimedProfiles(all).map((x) => x.id)).toEqual(['old']);
  });
  it('names a new profile from the provider name or the email', () => {
    expect(defaultProfileName({ status: 'signedIn', name: 'Gülben Eser' })).toBe('Gülben Eser');
    expect(defaultProfileName({ status: 'signedIn', email: 'esergulben@gmail.com' })).toBe('Esergulben');
    expect(defaultProfileName({ status: 'signedIn', email: 'furkan.yonat@x.de' })).toBe('Furkan Yonat');
  });
});
