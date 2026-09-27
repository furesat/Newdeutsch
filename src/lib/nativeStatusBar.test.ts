import { describe, it, expect, vi, afterEach } from 'vitest';

const setStyle = vi.fn(async () => {});
vi.mock('@capacitor/status-bar', () => ({ StatusBar: { setStyle }, Style: { Dark: 'DARK', Light: 'LIGHT' } }));

import { syncStatusBar } from '@/lib/nativeStatusBar';

const w = window as Window & { Capacitor?: unknown };

describe('syncStatusBar', () => {
  afterEach(() => {
    delete w.Capacitor;
    setStyle.mockClear();
  });

  it("web'de hiçbir şey yapmaz", async () => {
    syncStatusBar('dark');
    await new Promise((r) => setTimeout(r, 0));
    expect(setStyle).not.toHaveBeenCalled();
  });

  it('koyu temada açık yazı, açık temada koyu yazı', async () => {
    w.Capacitor = { isNativePlatform: () => true, isPluginAvailable: (n: string) => n === 'StatusBar' };
    syncStatusBar('dark');
    await vi.waitFor(() => expect(setStyle).toHaveBeenCalledWith({ style: 'DARK' }));
    syncStatusBar('light');
    await vi.waitFor(() => expect(setStyle).toHaveBeenCalledWith({ style: 'LIGHT' }));
  });
});
