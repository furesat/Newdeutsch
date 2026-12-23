import '@testing-library/jest-dom';
import { vi } from 'vitest';
import { loadLang } from '@/i18n';
import { loadTeamCourses } from '@/content/course';

// Testler de/en çevirilerini eşzamanlı okur; sözlükleri baştan yükle.
await Promise.all([loadLang('de'), loadLang('en')]);
// Personel dersleri uygulamada gerekince iner; testler hazır bulsun.
await loadTeamCourses();

// jsdom does not implement scrolling; app route changes call window.scrollTo.
// Mock it in tests so route-render tests stay focused on product behavior.
Object.defineProperty(window, 'scrollTo', {
  configurable: true,
  writable: true,
  value: vi.fn(),
});

// jsdom has no IntersectionObserver; framer-motion's whileInView (landing) needs one.
if (!('IntersectionObserver' in window)) {
  class NoopIntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  Object.defineProperty(window, 'IntersectionObserver', { configurable: true, writable: true, value: NoopIntersectionObserver });
  Object.defineProperty(globalThis, 'IntersectionObserver', { configurable: true, writable: true, value: NoopIntersectionObserver });
}
