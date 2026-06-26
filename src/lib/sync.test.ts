import { describe, it, expect } from 'vitest';
import { getDeviceId } from './sync';

describe('getDeviceId', () => {
  it('aynı oturum boyunca kararlı bir kimlik döndürür (önbellekli)', () => {
    const a = getDeviceId();
    const b = getDeviceId();
    expect(a).toBeTruthy();
    expect(a).toBe(b);
  });
});
