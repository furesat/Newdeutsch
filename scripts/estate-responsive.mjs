// Development-only rendered board matrix. No fixture or API test endpoint is shipped.
// node scripts/estate-responsive.mjs [screenshot-directory]
// Optional: ESTATE_BROWSER_EXECUTABLE=/path/to/chromium, ESTATE_BROWSER=webkit
// ESTATE_TEST_FONT=/path/to/Nunito-800.ttf also checks the production font instead of the system fallback.
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';
import { createServer } from 'vite';
const require = createRequire(import.meta.url);
const pw = require('playwright');
const shots = process.argv[2];
if (shots) mkdirSync(shots, { recursive: true });
const participants = process.env.ESTATE_TEST_PLAYERS || '2';
const fontStyle = process.env.ESTATE_TEST_FONT ? `<style>@font-face { font-family: Nunito; font-weight: 800; src: url(data:font/ttf;base64,${readFileSync(process.env.ESTATE_TEST_FONT).toString('base64')}); }</style>` : '';
const server = await createServer({ server: { host: '127.0.0.1', port: 0 }, plugins: [{
  name: 'estate-responsive-fixture',
  configureServer(s) { s.middlewares.use('/__estate-fit', async (_req, res) => {
    res.setHeader('Content-Type', 'text/html');
    res.end(await s.transformIndexHtml('/__estate-fit', '<html lang="tr">' + fontStyle + '<meta name="viewport" content="width=device-width, initial-scale=1"><div id="root"></div><script type="module" src="/scripts/fixtures/estate-fit.tsx"></script></html>'));
  }); },
}] });
let browser;
const assert = (condition, message) => { if (!condition) throw new Error(message); };
const inspectBoard = () => {
        const errors = [];
        const box = document.querySelector('.ew-board-box'), board = document.querySelector('.ew-board-wrap');
        const br = board.getBoundingClientRect(), xr = box.getBoundingClientRect();
        if (box.scrollWidth > box.clientWidth + 1 || br.left < xr.left - 1 || br.right > xr.right + 1) errors.push('board horizontal overflow');
        if (Math.abs(br.width - br.height) > 1) errors.push('board not square');
        const labels = [...document.querySelectorAll('.ew-tile-name')];
        const rects = labels.map(el => {
          const r = document.createRange(); r.selectNodeContents(el);
          const tile = el.closest('.ew-tile').getBoundingClientRect();
          if (el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth) errors.push(`name overflow: ${el.textContent}`);
          if (parseFloat(getComputedStyle(el).fontSize) < 4.5) errors.push(`name too small: ${el.textContent}`);
          const rs = [...r.getClientRects()];
          for (const x of rs) if (x.left < tile.left - 1 || x.right > tile.right + 1 || x.top < tile.top - 1 || x.bottom > tile.bottom + 1) errors.push(`glyph outside tile: ${el.textContent}`);
          return rs;
        });
        for (let a = 0; a < rects.length; a++) for (let b = a + 1; b < rects.length; b++)
          for (const x of rects[a]) for (const y of rects[b]) if (x.left < y.right && x.right > y.left && x.top < y.bottom && x.bottom > y.top) errors.push('neighbouring label intersection');
        for (const el of document.querySelectorAll('.ew-tile-price')) if (el.scrollWidth > el.clientWidth) errors.push('price overflow');
        for (const el of document.querySelectorAll('.ew-corner span')) {
          const r = el.getBoundingClientRect(), tr = el.closest('.ew-tile').getBoundingClientRect();
          if (r.left < tr.left - .5 || r.right > tr.right + .5 || r.top < tr.top - .5 || r.bottom > tr.bottom + .5) errors.push(`corner label outside tile: ${el.textContent}`);
        }
        for (const el of document.querySelectorAll('.ew-deck')) if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1) errors.push(`deck label overflow: ${el.textContent}`);
        const intersects = (a, b) => a.left < b.right - .5 && a.right > b.left + .5 && a.top < b.bottom - .5 && a.bottom > b.top + .5;
        for (const el of document.querySelectorAll('.ew-building')) {
          const r = el.getBoundingClientRect(), tile = el.closest('.ew-tile'), tr = tile.getBoundingClientRect();
          if (r.left < tr.left - .5 || r.right > tr.right + .5 || r.top < tr.top - .5 || r.bottom > tr.bottom + .5) errors.push('building outside tile');
          for (const copy of tile.querySelectorAll('.ew-tile-copy')) if (intersects(r, copy.getBoundingClientRect())) errors.push('building covers name/price');
        }
        for (const band of document.querySelectorAll('.ew-buildings')) {
          const count = Number(band.dataset.count);
          if (band.children.length !== (count === 5 ? 1 : count)) errors.push('building count mismatch');
        }
        for (const pawn of document.querySelectorAll('.ew-pawn')) {
          const r = pawn.getBoundingClientRect(), tile = document.querySelector(`.ew-tile[data-tile="${pawn.dataset.tile}"]`), tr = tile.getBoundingClientRect();
          if (r.left < tr.left - .5 || r.right > tr.right + .5 || r.top < tr.top - .5 || r.bottom > tr.bottom + .5) errors.push(`pawn outside own tile ${JSON.stringify({r:r.toJSON(),t:tr.toJSON()})}`);
          for (const copy of tile.querySelectorAll('.ew-tile-copy, .ew-building')) if (intersects(r, copy.getBoundingClientRect())) errors.push('pawn covers name/price/building');
        }
        return errors;
};
try {
  await server.listen();
  const port = server.httpServer.address().port;
  browser = await pw[process.env.ESTATE_BROWSER || 'chromium'].launch({ executablePath: process.env.ESTATE_BROWSER_EXECUTABLE || undefined, headless: true });
  const page = await browser.newPage({ viewport: { width: 402, height: 874 }, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  let count = 0;
  for (const width of (process.env.ESTATE_FOCUS_ONLY ? [] : [320, 360, 375, 390, 402, 430, 440, 768, 1024])) {
    for (const theme of ['mixed', 'cyprus', 'austria', 'istanbul']) {
      await page.setViewportSize({ width, height: 874 });
      await page.goto(`http://127.0.0.1:${port}/__estate-fit?theme=${theme}&players=${participants}`);
      await page.locator('.ew-tile-name').first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      await page.locator('.ew-pawn').first().evaluate(async el => { await Promise.all(el.getAnimations().map(a => a.finished.catch(() => {}))); });
      const problems = await page.evaluate(inspectBoard);
      assert(!problems.length, `${width}/${theme}: ${problems.join(', ')}`);
      const trigger = page.getByRole('button', { name: 'Tahta yakınlaştırma' });
      await trigger.click();
      const slider = page.getByRole('slider', { name: 'Tahta yakınlaştırma' });
      await slider.focus();
      await page.keyboard.press('End');
      assert(await slider.inputValue() === '200', 'keyboard zoom to 200');
      assert(await page.locator('.ew-board-box').evaluate(e => e.scrollWidth > e.clientWidth), 'zoom board scroll extent');
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'page overflow at zoom');
      const panel = await page.locator('.ew-zoom-panel').boundingBox();
      assert(panel.x >= 0 && panel.x + panel.width <= width, 'popover outside viewport');
      await page.getByRole('button', { name: 'Sığdır' }).click();
      await page.keyboard.press('Escape');
      assert(await slider.count() === 0, 'Escape dismissal');
      await trigger.click();
      await page.locator('.ew-player-card').first().click();
      assert(await slider.count() === 0, 'outside dismissal');
      if (shots && [320, 402, 1024].includes(width)) await page.screenshot({ path: `${shots}/${width}-${theme}.png` });
      count++;
    }
    console.log(`PASS ${width}px: all four maps, glyph bounds, adjacent labels, prices, zoom and dismissal`);
  }
  // German labels are longer: the same glyph/corner/deck checks with the board in German.
  for (const width of (process.env.ESTATE_FOCUS_ONLY ? [] : [320, 360, 375, 390, 402, 430, 440, 768, 1024])) {
    for (const theme of ['mixed', 'cyprus', 'austria', 'istanbul']) {
      await page.setViewportSize({ width, height: 874 });
      await page.goto(`http://127.0.0.1:${port}/__estate-fit?theme=${theme}&players=${participants}&lang=de`);
      await page.locator('.ew-tile-name').first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      await page.locator('.ew-pawn').first().evaluate(async el => { await Promise.all(el.getAnimations().map(a => a.finished.catch(() => {}))); });
      assert(await page.locator('.ew-deck-chance').textContent() === 'EREIGNIS ?', 'German deck label');
      const problems = await page.evaluate(inspectBoard);
      assert(!problems.length, `de ${width}/${theme}: ${problems.join(', ')}`);
      if (shots && [320, 402].includes(width)) await page.screenshot({ path: `${shots}/de-${width}-${theme}.png` });
      count++;
    }
    console.log(`PASS ${width}px German: all four maps, labels, corners and decks fit`);
  }
  await page.setViewportSize({ width: 402, height: 874 });
  await page.goto(`http://127.0.0.1:${port}/__estate-fit?theme=mixed&players=${participants}`);
  await page.locator('.ew-pawn').first().waitFor();
  for (let position = 0; position < 40; position++) {
    await page.evaluate(position => window.dispatchEvent(new CustomEvent('estate-fixture-position', { detail: { position } })), position);
    await page.waitForFunction(position => [...document.querySelectorAll('.ew-pawn')].every(e => Number(e.dataset.tile) === position), position);
    await page.locator('.ew-pawn').first().evaluate(async el => { await Promise.all(el.getAnimations().map(a => a.finished.catch(() => {}))); });
    const problems = await page.evaluate(inspectBoard);
    assert(!problems.length, `402px occupied tile ${position}: ${problems.join(', ')}`);
  }
  console.log('PASS both pawns on each of the 40 tiles, all four edges and corners');
  {
    const zoomButton = page.getByRole('button', { name: 'Tahta yakınlaştırma' });
    await zoomButton.click();
    const range = page.getByRole('slider');
    await range.focus(); await page.keyboard.press('End');
    // A non-focusable percentage/padding tap must remain inside the popover.
    await page.locator('.ew-zoom-panel output').click();
    assert(await range.count() === 1, 'inside percentage tap retains panel');
    const anchor = await page.locator('.ew-board-box').evaluate(async el => {
      el.scrollLeft = el.scrollWidth - el.clientWidth - 15;
      el.scrollTop = el.scrollHeight - el.clientHeight - 15;
      await new Promise(requestAnimationFrame);
      const extent = el.querySelector('.ew-board-wrap').getBoundingClientRect().width;
      return { x: (el.scrollLeft + el.clientWidth / 2) / extent, y: (el.scrollTop + el.clientHeight / 2) / extent };
    });
    await range.focus();
    for (let step = 0; step < 10; step++) await page.keyboard.press('ArrowLeft');
    assert(await range.inputValue() === '150', 'shrink to 150%');
    await page.evaluate(() => new Promise(requestAnimationFrame));
    const drift = await page.locator('.ew-board-box').evaluate((el, anchor) => {
      const extent = el.querySelector('.ew-board-wrap').getBoundingClientRect().width;
      const left = Math.max(0, Math.min(extent - el.clientWidth, anchor.x * extent - el.clientWidth / 2));
      const top = Math.max(0, Math.min(extent - el.clientHeight, anchor.y * extent - el.clientHeight / 2));
      return { value: Math.max(Math.abs(left - el.scrollLeft), Math.abs(top - el.scrollTop)), left, top, actualLeft: el.scrollLeft, actualTop: el.scrollTop, extent, width: el.clientWidth, height: el.clientHeight, scrollWidth: el.scrollWidth, outer: el.firstElementChild.getBoundingClientRect().toJSON(), childStyle: el.firstElementChild.getAttribute('style'), anchor }; 
    }, anchor);
    assert(drift.value <= 2, `zoom-out centre drift ${JSON.stringify(drift)}`);
    await page.getByRole('button', { name: 'Sığdır' }).click();
    await page.keyboard.press('Escape');
    console.log('PASS inside popover taps and right/bottom pan anchor while shrinking 200% to 150%');
  }
  // Move across GO: the camera must run and then release to fitted view.
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('estate-fixture-position', { detail: { position: 2, animate: true } })));
  await page.locator('.ew-board-box[data-camera="follow"]').waitFor();
  await page.locator('.ew-landing-burst').waitFor({ state: 'attached' });
  await page.locator('.ew-board-box[data-camera="normal"]').waitFor();
  assert(await page.locator('.ew-board-box').evaluate(e => e.scrollWidth <= e.clientWidth + 1), 'camera returns to fitted width');
  const trigger = page.getByRole('button', { name: 'Tahta yakınlaştırma' });
  await trigger.click();
  const slider = page.getByRole('slider');
  await slider.focus();
  await page.keyboard.press('End');
  await page.keyboard.press('ArrowLeft');
  assert(await slider.inputValue() === '195', 'slider 5% keyboard step');
  await page.keyboard.press('Escape');
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('estate-fixture-position', { detail: { position: 4, animate: true } })));
  await page.locator('.ew-board-box[data-camera="follow"]').waitFor();
  await page.locator('.ew-board-box[data-camera="normal"]').waitFor();
  assert((await trigger.textContent()).includes('195%'), 'camera preserves manual zoom');
  await page.reload();
  assert((await trigger.textContent()).includes('195%'), 'manual zoom persists after reload');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('estate-fixture-position', { detail: { position: 24, animate: true } })));
  await page.waitForTimeout(400);
  assert(await page.locator('.ew-board-box').getAttribute('data-camera') === 'normal', 'reduced-motion camera');
  console.log('PASS auto camera, landing, manual zoom persistence, keyboard steps and reduced motion');
  assert(!errors.length, errors.join('\n'));
  console.log(`PASS ${count} layouts, ${participants} participants (${fontStyle ? 'Nunito' : 'system fallback font'}). Chromium/WebKit emulation is not a real iOS device test.`);
} finally { await browser?.close(); await server.close(); }
