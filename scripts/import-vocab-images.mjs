// A1 kelime kartı görsellerini içe aktarır: bir git dalındaki public/images/vocab/<slug>.png
// dosyalarından henüz WebP'si olmayanları 480 px WebP'ye çevirir (Chromium canvas, kalite 0.8)
// ve src/content/vocabImages.ts için eklenecek satırları docs/IMAGE_REQUESTS.md tablosundan yazdırır.
// Orijinal PNG yayınlanmaz: istenirse docs/image-originals/vocab/ altına taşınır (public/ altında yalnız WebP kalır).
//
// Kullanım: node scripts/import-vocab-images.mjs [git-ref]   (varsayılan origin/codex/education-images)
// Gerekenler: playwright-core çözülebilir olmalı, Chromium yolu CHROME ile değiştirilebilir.
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const ref = process.argv[2] || 'origin/codex/education-images';
const exe = process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const outDir = 'public/images/vocab';
const git = (...args) => execFileSync('git', args, { maxBuffer: 64 * 1024 * 1024 });

const pngs = git('ls-tree', '--name-only', ref, `${outDir}/`)
  .toString()
  .split('\n')
  .filter((f) => f.endsWith('.png'))
  .map((f) => f.slice(outDir.length + 1, -4))
  .filter((slug) => !fs.existsSync(`${outDir}/${slug}.webp`));

if (!pngs.length) {
  console.log('Yeni görsel yok.');
  process.exit(0);
}

// docs/IMAGE_REQUESTS.md: | # | `vocab/<slug>.png` | <der/die/das Wort> | …
const rows = new Map();
for (const line of fs.readFileSync('docs/IMAGE_REQUESTS.md', 'utf8').split('\n')) {
  const m = line.match(/^\|\s*\d+\s*\|\s*`vocab\/([^`]+)\.png`\s*\|\s*([^|]+)\|/);
  if (m) rows.set(m[1], m[2].trim());
}

const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
const p = await b.newPage();
for (const slug of pngs) {
  const b64 = git('show', `${ref}:${outDir}/${slug}.png`).toString('base64');
  const data = await p.evaluate(async (src) => {
    const im = new Image();
    im.src = src;
    await im.decode();
    const c = document.createElement('canvas');
    c.width = c.height = 480;
    c.getContext('2d').drawImage(im, 0, 0, 480, 480);
    return c.toDataURL('image/webp', 0.8);
  }, `data:image/png;base64,${b64}`);
  fs.writeFileSync(`${outDir}/${slug}.webp`, Buffer.from(data.split(',')[1], 'base64'));
}
await b.close();

console.log(`${pngs.length} görsel → ${outDir}/*.webp. VOCAB_IMAGE_SLUGS satırları:`);
for (const slug of pngs) {
  const de = rows.get(slug);
  const key = de ? de.replace(/^(der|die|das)\s+/i, '').toLowerCase() : `?? ${slug}`;
  console.log(`  '${key}': '${slug}',`);
}
