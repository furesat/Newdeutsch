import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { PwaPrompts } from '@/components/PwaPrompts';
import { isStandalone, isIOS, isNativeApp } from '@/lib/pwa';

// `virtual:pwa-register/react` test ortamında bir dev-stub döndürür; hook'un
// çökmeden çalıştığını ve varsayılan durumda görünür uyarı olmadığını doğrularız.
describe('PwaPrompts', () => {
  beforeEach(() => {
    try {
      localStorage.removeItem('dw-install-dismissed');
    } catch {
      /* yoksay */
    }
  });

  it('varsayılan durumda (kurulu değil, kurulum olayı yok) görünür uyarı göstermez', () => {
    render(<PwaPrompts />);
    expect(screen.queryByRole('button', { name: 'Yükle' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Güncelle' })).not.toBeInTheDocument();
  });

  it('beforeinstallprompt yakalanınca "Yükle" çağrısını gösterir', () => {
    render(<PwaPrompts />);
    const evt = Object.assign(new Event('beforeinstallprompt'), {
      prompt: vi.fn().mockResolvedValue(undefined),
      userChoice: Promise.resolve({ outcome: 'accepted' as const, platform: 'web' }),
      platforms: ['web'],
    });
    act(() => {
      window.dispatchEvent(evt);
    });
    expect(screen.getByRole('button', { name: 'Yükle' })).toBeInTheDocument();
  });
});

describe('pwa platform helpers', () => {
  it('jsdom ortamında çökmeden boolean döner', () => {
    expect(typeof isStandalone()).toBe('boolean');
    expect(typeof isIOS()).toBe('boolean');
  });

  it('Capacitor iOS kabuğunda native + standalone sayılır (kurulum uyarısı çıkmaz)', () => {
    const w = window as Window & { Capacitor?: unknown };
    expect(isNativeApp()).toBe(false);
    w.Capacitor = { isNativePlatform: () => true };
    try {
      expect(isNativeApp()).toBe(true);
      expect(isStandalone()).toBe(true);
    } finally {
      delete w.Capacitor;
    }
  });
});
