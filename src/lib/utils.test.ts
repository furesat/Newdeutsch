import { describe, it, expect } from 'vitest';
import { todayStr } from './utils';
import { defaultProgress } from '@/types/progress';

describe('todayStr (yerel tarih)', () => {
  it('yerel takvim gününü döndürür (UTC kayması yok)', () => {
    // 23:30 yerel saat: UTC’ye göre günü kaymamalı.
    const d = new Date(2024, 0, 15, 23, 30, 0);
    expect(todayStr(d)).toBe('2024-01-15');
  });

  it('gün başında da doğru tarihi verir', () => {
    const d = new Date(2024, 5, 1, 0, 5, 0);
    expect(todayStr(d)).toBe('2024-06-01');
  });
});

describe('varsayılan ilerleme', () => {
  it('Temeller (m00) ve m01 başta açıktır', () => {
    expect(defaultProgress.unlockedModules).toContain('m00');
    expect(defaultProgress.unlockedModules).toContain('m01');
  });
});
