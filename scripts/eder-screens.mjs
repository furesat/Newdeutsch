// Eder tanıtım sayfasının telefon görüntüleri (public/images/landing/eder/<dil>-<ad>.webp), gerçek uygulamadan.
// Örnek profil kullanır, gerçek kişi adı yoktur. Önce: npx vite --port 5180 (Supabase ayarı olmadan), sonra: node scripts/eder-screens.mjs <geçici klasör>
// PNG'ler geçici klasöre yazılır; sayfada 560 px geniş WebP olarak durur (docs/EDER_TEAM.md).
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const OUT = process.argv[2] ?? '/tmp/eder-screens';
const ONLY = process.argv[4];
const URL = process.env.BASE ?? 'http://localhost:5180';
const TAG = 'eder:9819c61af0be'; // src/lib/teamAccess.ts
const LANGS = process.argv[3] ? [process.argv[3]] : ['de', 'en', 'es', 'tr'];
const NEXT = { de: 'Weiter', en: 'Next|Continue', es: 'Siguiente|Continuar', tr: 'Devam|İleri|Sonraki' };

const browser = await chromium.launch();
for (const lang of LANGS) {
  const pre = lang === 'tr' ? '' : `${lang}-`;
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: 'light', reducedMotion: 'reduce' });
  await ctx.addInitScript(([l, tag]) => {
    localStorage.setItem('deutschweg:ui-lang', l);
    localStorage.setItem('deutschweg:team', tag);
  }, [lang, TAG]);
  const page = await ctx.newPage();
  page.setDefaultTimeout(6000);
  await page.goto(`${URL}/eder/ort`);
  await page.waitForTimeout(1500);
  await page.evaluate(async ([l, tag, p]) => {
    const db = await new Promise((ok, no) => { const r = indexedDB.open('deutschweg-a1'); r.onsuccess = () => ok(r.result); r.onerror = no; });
    const tx = db.transaction('kv', 'readwrite');
    const kv = tx.objectStore('kv');
    const get = (key) => new Promise((ok) => { const r = kv.get(key); r.onsuccess = () => ok(r.result?.value ?? {}); });
    const settings = await get('settings');
    const id = 'p_demo';
    const team = { tag, dept: 'reception', basics: true, share: true, hotel: 'frida' };
    const learning = { ...(await get(`profileSettings:${id}`)), courseLang: l, team, activeCourseLevel: 'A1' };
    kv.put({ key: 'settings', value: { ...settings, ...learning, onboarded: true, theme: 'light', profiles: [{ id, name: 'Alex', emoji: '', color: 'red' }], activeProfileId: id } });
    kv.put({ key: `profileSettings:${id}`, value: learning });
    const done = Object.fromEntries(['m00-l1', 'm00-l2', 'm00-l3', 'm00-l4', 'm00-l5', 'm01-l1', 'm01-l2', 'm01-l3'].map((x) => [`${p}eder-${x}`, true]));
    kv.put({ key: `progress:${id}`, value: { completedLessons: done, lessonResume: {}, quizScores: { [`${p}eder-m00-test`]: 92, [`${p}eder-m01-test`]: 88 }, xp: 640, streakDays: 4, lastActiveDate: '' } });
    await new Promise((ok) => { tx.oncomplete = ok; });
    db.close();
  }, [lang, TAG, pre]);

  const shot = async (name, path, prepare) => {
    if (ONLY && ONLY !== name) return;
    await page.goto(URL + path);
    await page.waitForTimeout(1800);
await page.addStyleTag({ content: 'singra-helfer, a[href*="info=1"], nav.fixed, nav .fixed, .native-tabbar { display: none !important }' });
    await prepare?.();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/${lang}-${name}.png` });
  };
  const next = async (n) => { for (let i = 0; i < n; i++) { await page.getByRole('button', { name: new RegExp(`^(${NEXT[lang]})`) }).last().click(); await page.waitForTimeout(400); } };
  await shot('home', '/eder');
  await shot('uebung', `/lesson/${pre}eder-m05-l1`, () => next(2));
  await shot('bilder', '/eder/bilder?t=zimmer');
  await shot('ort', '/eder/ort');
  await ctx.close();
}
await browser.close();
