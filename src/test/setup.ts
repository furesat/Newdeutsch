import '@testing-library/jest-dom';
import { vi } from 'vitest';
import { loadLang } from '@/i18n';

// Testler de/en çevirilerini eşzamanlı okur; sözlükleri baştan yükle.
await Promise.all([loadLang('de'), loadLang('en')]);

// jsdom does not implement scrolling; app route changes call window.scrollTo.
// Mock it in tests so route-render tests stay focused on product behavior.
Object.defineProperty(window, 'scrollTo', {
  configurable: true,
  writable: true,
  value: vi.fn(),
});
