import { describe, it, expect } from 'vitest';
import { getDeviceId, syncNow, supabaseEnabled } from './sync';

describe('getDeviceId / disabled sync', () => {
  it('aynı oturum boyunca kararlı bir kimlik döndürür (önbellekli)', () => {
    const a = getDeviceId();
    const b = getDeviceId();
    expect(a).toBeTruthy();
    expect(a).toBe(b);
  });

  it('Supabase env yokken sync helper sessizce kapalı kalır', async () => {
    expect(supabaseEnabled).toBe(false);
    await expect(syncNow()).resolves.toBe(false);
  });
});
