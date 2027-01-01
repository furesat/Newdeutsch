// Eder tanıtım sayfasının telefon görüntüleri (public/images/landing/eder/<dil>-<ad>.webp), gerçek uygulamadan.
// Örnek profil kullanır, gerçek kişi adı yoktur. Önce: npx vite --port 5180 (Supabase ayarı olmadan), sonra: node scripts/eder-screens.mjs <geçici klasör>
// PNG'ler geçici klasöre yazılır; sayfada WebP olarak durur: tel 560 px, pc 1440 px geniş (docs/EDER_TEAM.md).
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const OUT = process.argv[2] ?? '/tmp/eder-screens';
const ONLY = process.argv[4];
const URL = process.env.BASE ?? 'http://localhost:5180';
const TAG = 'eder:9819c61af0be'; // src/lib/teamAccess.ts
const LANGS = process.argv[3] ? [process.argv[3]] : ['de', 'en', 'es', 'tr'];
const NEXT = { de: 'Weiter', en: 'Next|Continue', es: 'Siguiente|Continuar', tr: 'Devam|İleri|Sonraki' };

const browser = await chromium.launch();
// Görünüm: açık tema, "Sakin Mat" cam. pc: kenar menülü bilgisayar ekranı; tel: telefon.
const VIEWS = { tel: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, pc: { viewport: { width: 1440, height: 900 } } };
for (const lang of LANGS) for (const [view, size] of Object.entries(VIEWS)) {
  const pre = lang === 'tr' ? '' : `${lang}-`;
  const ctx = await browser.newContext({ ...size, deviceScaleFactor: 2, colorScheme: 'light', reducedMotion: 'reduce' });
  await ctx.addInitScript(([l, tag]) => {
    localStorage.setItem('deutschweg:ui-lang', l);
    localStorage.setItem('deutschweg:team', tag);
    localStorage.setItem('deutschweg:cam-style', 'calm');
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

  // Ana sayfa sağ panelle birlikte, diğerleri daha dar: küçük gösterilince yazılar okunsun.
  const shot = async (name, path, prepare) => {
    if (ONLY && ONLY !== name) return;
    if (view === 'pc') await page.setViewportSize(name === 'home' ? { width: 1440, height: 900 } : { width: 1100, height: 760 });
    await page.goto(URL + path);
    await page.waitForTimeout(1800);
await page.addStyleTag({ content: 'singra-helfer, a[href*="info=1"], nav.fixed, nav .fixed, .native-tabbar { display: none !important }' });
    // Yerel sürüm yazısı görüntüye girmesin.
    await page.evaluate(() => document.querySelectorAll('aside p, aside button, aside span, aside div').forEach((el) => { if (/^(Version|Versión|Sürüm): ?dev/.test(el.textContent?.trim() ?? '')) el.style.visibility = 'hidden'; }));
    await prepare?.();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/${lang}-${name}${view === 'pc' ? '-pc' : ''}.png` });
  };
  const next = async (n) => { for (let i = 0; i < n; i++) { await page.getByRole('button', { name: new RegExp(`^(${NEXT[lang]})`) }).last().click(); await page.waitForTimeout(400); } };
  await shot('home', '/eder');
  await shot('uebung', `/lesson/${pre}eder-m05-l1`, () => next(2));
  await shot('bilder', '/eder/bilder?t=zimmer');
  await shot('ort', '/eder/ort');
  await ctx.close();
}
await browser.close();
