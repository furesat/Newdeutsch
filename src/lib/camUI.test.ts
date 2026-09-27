import { describe, it, expect, vi, afterEach } from 'vitest';
import { camActive, syncCamClass } from '@/lib/camUI';

function mockWidth(mobile: boolean) {
  vi.stubGlobal('matchMedia', (q: string) => ({ matches: mobile, media: q, addEventListener: () => {}, removeEventListener: () => {} }));
}

describe('camUI', () => {
  const w = window as Window & { Capacitor?: unknown };
  afterEach(() => {
    vi.unstubAllGlobals();
    delete w.Capacitor;
    document.documentElement.classList.remove('cam');
  });

  it('web: dar ekranda açık, masaüstünde kapalı', () => {
    mockWidth(true);
    expect(camActive()).toBe(true);
    mockWidth(false);
    expect(camActive()).toBe(false);
  });

  it('iOS uygulamasında genişlikten bağımsız açık', () => {
    mockWidth(false);
    w.Capacitor = { isNativePlatform: () => true };
    expect(camActive()).toBe(true);
  });

  it('html.cam sınıfını ayarlar', () => {
    mockWidth(true);
    syncCamClass();
    expect(document.documentElement.classList.contains('cam')).toBe(true);
  });
});
