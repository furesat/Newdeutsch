import { describe, it, expect, vi, afterEach } from 'vitest';

const H = { selectionChanged: vi.fn(async () => {}), impact: vi.fn(async () => {}), notification: vi.fn(async () => {}) };
vi.mock('@capacitor/haptics', () => ({
  Haptics: H,
  ImpactStyle: { Light: 'LIGHT', Medium: 'MEDIUM' },
  NotificationType: { Success: 'SUCCESS', Warning: 'WARNING', Error: 'ERROR' },
}));

import { haptic } from '@/lib/haptics';

const w = window as Window & { Capacitor?: unknown };

describe('haptic', () => {
  afterEach(() => {
    delete w.Capacitor;
    vi.clearAllMocks();
  });

  it("web'de titreşim yok", async () => {
    haptic('success');
    await new Promise((r) => setTimeout(r, 0));
    expect(H.notification).not.toHaveBeenCalled();
  });

  it('native: tür → doğru Taptic çağrısı', async () => {
    w.Capacitor = { isNativePlatform: () => true, isPluginAvailable: (n: string) => n === 'Haptics' };
    haptic('selection');
    haptic('light');
    haptic('error');
    await vi.waitFor(() => expect(H.notification).toHaveBeenCalledWith({ type: 'ERROR' }));
    expect(H.selectionChanged).toHaveBeenCalled();
    expect(H.impact).toHaveBeenCalledWith({ style: 'LIGHT' });
  });
});
