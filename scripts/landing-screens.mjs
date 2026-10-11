// Landing "Uygulamadan görünümler" ekran görüntüleri: gerçek uygulama ekranlarını telefon boyutunda çeker.
// Kullanım: önce `npm run build && npx vite preview --port 4173`, sonra `node scripts/landing-screens.mjs [port]`
// (playwright-core çözümlenebilir olmalı). Örnek profil "Lena" kullanılır — gerçek kişi adı ekranda görünmez.
// Çıktı: public/images/landing/screens/<ad>-<lang>.webp (540×1170).
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const port = process.argv[2] ?? '4173';
const base = `http://localhost:${port}`;
const outDir = 'public/images/landing/screens';
const SCREENS = [
  { name: 'home', path: '/' },
  { name: 'lesson', path: '/lesson/m01-l1' },
  { name: 'speak', path: '/sprechen' },
  { name: 'exam', path: '/exam?mode=goethe-a2' },
];
const LANGS = ['tr', 'de', 'en'];

const today = new Date().toISOString().slice(0, 10);
const days = (n) => Array.from({ length: n }, (_, i) => new Date(Date.now() - i * 864e5).toISOString().slice(0, 10));
const settings = {
  onboarded: true,
  activeProfileId: 'demo',
  profiles: [{ id: 'demo', name: 'Lena', email: '', accent: 'rose', createdAt: 0 }],
};
const progress = {
  completedLessons: { 'm00-l1': true, 'm00-l2': true, 'm01-l1': true },
  xp: 340,
  streakDays: 5,
  lastActiveDate: today,
  activeDates: days(5),
  unlockedModules: ['m00', 'm01', 'm02'],
  today: { date: today, reviews: 14, lessons: 1 },
};

const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium' });
fs.mkdirSync(outDir, { recursive: true });
for (const lang of LANGS) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, colorScheme: 'dark' });
  const p = await ctx.newPage();
  await p.goto(`${base}/welcome?lang=${lang}`);
  await p.waitForTimeout(800);
  await p.evaluate(async ({ settings, progress, lang }) => {
    localStorage.setItem('deutschweg:ui-lang', lang);
    localStorage.setItem('deutschweg:journey-later:demo', String(Date.now()));
    const db = await new Promise((res, rej) => {
      const r = indexedDB.open('deutschweg-a1');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    await new Promise((res, rej) => {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put({ key: 'settings', value: settings });
      tx.objectStore('kv').put({ key: 'progress:demo', value: progress });
      tx.oncomplete = res;
      tx.onerror = () => rej(tx.error);
    });
    db.close();
  }, { settings, progress, lang });
  for (const s of SCREENS) {
    await p.goto(base + s.path);
    await p.waitForTimeout(s.name === 'home' ? 5500 : 2500);
    const png = await p.screenshot({ type: 'png' });
    const webp = await p.evaluate(async (b64) => {
      const img = new Image();
      img.src = 'data:image/png;base64,' + b64;
      await img.decode();
      const c = document.createElement('canvas');
      c.width = 540;
      c.height = 1170;
      const g = c.getContext('2d');
      g.imageSmoothingQuality = 'high';
      g.drawImage(img, 0, 0, 540, 1170);
      return c.toDataURL('image/webp', 0.8).split(',')[1];
    }, png.toString('base64'));
    const file = `${outDir}/${s.name}-${lang}.webp`;
    fs.writeFileSync(file, Buffer.from(webp, 'base64'));
    console.log(file, Math.round(Buffer.byteLength(webp, 'base64') / 1024) + ' KB');
  }
  await ctx.close();
}
await b.close();
