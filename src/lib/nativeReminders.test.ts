import { describe, it, expect, beforeEach } from 'vitest';
import { nextReminderTimes, reminderBody, loadReminderPref, updateReminderPref, syncReminders } from '@/lib/nativeReminders';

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
