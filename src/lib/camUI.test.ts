import { describe, it, expect, vi, afterEach } from 'vitest';
import { camActive, setClassicPreferred, syncCamClass } from '@/lib/camUI';

function mockGlass(supported: boolean) {
  vi.stubGlobal('CSS', { supports: () => supported });
}

describe('camUI', () => {
  const w = window as Window & { Capacitor?: unknown };
  afterEach(() => {
    vi.unstubAllGlobals();
    delete w.Capacitor;
    localStorage.clear();
    document.documentElement.classList.remove('cam');
  });

  it('web: cam efekti destekleniyorsa açık, desteklenmiyorsa klasik', () => {
    mockGlass(true);
    expect(camActive()).toBe(true);
    mockGlass(false);
    expect(camActive()).toBe(false);
  });

  it('iOS uygulamasında destek kontrolü olmadan açık', () => {
    mockGlass(false);
    w.Capacitor = { isNativePlatform: () => true };
    expect(camActive()).toBe(true);
  });

  it('klasik tercih her yerde kapatır ve html.cam sınıfını günceller', () => {
    mockGlass(true);
    syncCamClass();
    expect(document.documentElement.classList.contains('cam')).toBe(true);
    setClassicPreferred(true);
    expect(camActive()).toBe(false);
    expect(document.documentElement.classList.contains('cam')).toBe(false);
    setClassicPreferred(false);
    expect(document.documentElement.classList.contains('cam')).toBe(true);
  });
});

describe('cam style', () => {
  it('defaults to night, stores clear/calm and toggles html classes', async () => {
    const { camStyle, setCamStyle, syncCamClass } = await import('@/lib/camUI');
    localStorage.removeItem('deutschweg:cam-style');
    expect(camStyle()).toBe('night');
    syncCamClass();
    setCamStyle('calm');
    expect(camStyle()).toBe('calm');
    const cam = document.documentElement.classList.contains('cam');
    expect(document.documentElement.classList.contains('cam-calm')).toBe(cam);
    setCamStyle('night');
    expect(localStorage.getItem('deutschweg:cam-style')).toBeNull();
    expect(document.documentElement.classList.contains('cam-calm')).toBe(false);
  });
});
