import { describe, it, expect, beforeEach, vi } from 'vitest';

let tapListener: ((e: unknown) => void) | undefined;
const removeTap = vi.fn(async () => {});
vi.mock('@capacitor/local-notifications', () => ({
  LocalNotifications: {
    addListener: vi.fn(async (_name: string, fn: (e: unknown) => void) => {
      tapListener = fn;
      return { remove: removeTap };
    }),
  },
}));

import { nextReminderTimes, reminderBody, loadReminderPref, updateReminderPref, syncReminders, onReminderTap } from '@/lib/nativeReminders';

describe('nativeReminders', () => {
  beforeEach(() => localStorage.clear());

  it('saat geçmediyse bugün, geçtiyse yarından başlayıp ardışık günler planlar', () => {
    const now = new Date(2026, 8, 27, 18, 30);
    const before = nextReminderTimes(now, 19, 0);
    expect(before.map((d) => [d.getDate(), d.getHours(), d.getMinutes()])).toEqual([[27, 19, 0], [28, 19, 0], [29, 19, 0]]);
    const after = nextReminderTimes(now, 8, 15, 2);
    expect(after.map((d) => d.getDate())).toEqual([28, 29]);
  });

  it('kart sayısına göre metin', () => {
    expect(reminderBody(12)).toContain('12 kart');
    expect(reminderBody(0)).not.toContain('kart');
  });

  it('bozuk tercih varsayılana düşer', () => {
    localStorage.setItem('deutschweg:ios-reminder', JSON.stringify({ enabled: true, hour: 42, minute: -1 }));
    expect(loadReminderPref()).toEqual({ enabled: true, hour: 19, minute: 0 });
    localStorage.setItem('deutschweg:ios-reminder', '{bozuk');
    expect(loadReminderPref().enabled).toBe(false);
  });

  it('web ortamında hiçbir şey yapmaz', async () => {
    expect(await updateReminderPref({ enabled: true, hour: 9, minute: 0 })).toBe(false);
    await expect(syncReminders()).resolves.toBeUndefined();
    expect(localStorage.getItem('deutschweg:ios-reminder')).toBeNull();
  });
});

describe('onReminderTap', () => {
  const w = window as Window & { Capacitor?: unknown };

  it('yalnız kendi hatırlatmalarında rotaya gider; web\'de no-op', async () => {
    const onTap = vi.fn();
    onReminderTap(onTap)();
    w.Capacitor = { isNativePlatform: () => true, isPluginAvailable: (n: string) => n === 'LocalNotifications' };
    try {
      const off = onReminderTap(onTap);
      await vi.waitFor(() => expect(tapListener).toBeDefined());
      tapListener!({ notification: { id: 42, extra: { route: '/review' } } });
      expect(onTap).not.toHaveBeenCalled();
      tapListener!({ notification: { id: 9002, extra: { route: 'https://evil.example' } } });
      expect(onTap).toHaveBeenCalledWith('/review');
      off();
      expect(removeTap).toHaveBeenCalled();
    } finally {
      delete w.Capacitor;
    }
  });
});
