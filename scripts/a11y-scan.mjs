// Accessibility scan (audit P2-04): runs axe-core (WCAG 2.0/2.1/2.2 A + AA rules) in real
// Chromium on the main learner routes. A clean automated scan is NOT WCAG conformance — keyboard
// and screen-reader checks stay manual (docs/ACCESSIBILITY.md).
// Usage: npm run build && npx vite preview --port 4173 &  then  node scripts/a11y-scan.mjs [baseUrl]
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const require = createRequire(import.meta.url);
const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = process.argv[2] ?? 'http://127.0.0.1:4173';
const ROUTES = ['/welcome', '/impressum', '/datenschutz', '/onboarding', '/app', '/curriculum', '/module/m01', '/lesson/m01-l1', '/module/a2-m01?test=1', '/review', '/mistakes', '/dictionary', '/grammar', '/exam', '/path', '/path?check=1', '/sprechen', '/settings', '/spiele'];
const executablePath = process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';

const browser = await chromium.launch({ executablePath });
let serious = 0;
for (const [w, h] of [[390, 844], [1440, 900]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  await ctx.route('**/api/**', (r) => r.fulfill({ status: 503, body: '' }));
  const page = await ctx.newPage();
  // Mark the device onboarded so app routes render instead of redirecting.
  await page.goto(`${BASE}/welcome`);
  await page.evaluate(
    () =>
      new Promise((res) => {
        const r = indexedDB.open('deutschweg-a1');
        r.onsuccess = () => {
          const tx = r.result.transaction('kv', 'readwrite');
          const st = tx.objectStore('kv');
          const g = st.get('settings');
          g.onsuccess = () => st.put({ key: 'settings', value: { ...(g.result?.value ?? {}), onboarded: true } });
          tx.oncomplete = () => res(1);
          tx.onerror = () => res(0);
        };
        r.onerror = () => res(0);
      }),
  );
  for (const route of ROUTES) {
    await page.goto(BASE + route);
    await page.waitForTimeout(1500);
    await page.addScriptTag({ content: AXE });
    const result = await page.evaluate(async () => {
      // @ts-expect-error injected
      const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } });
      return r.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, target: v.nodes[0]?.target?.join(' ') }));
    });
    const bad = result.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    serious += bad.length;
    console.log(`${w}px ${route}: ${result.length ? result.map((v) => `${v.impact}:${v.id}×${v.n} [${v.target}]`).join(' | ') : 'no violations'}`);
  }
  await ctx.close();
}
await browser.close();
console.log(`serious/critical rule violations: ${serious}`);
process.exitCode = serious ? 1 : 0;
