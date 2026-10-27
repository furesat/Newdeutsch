// Real UI in independent browser contexts + local authoritative server. No live DB.
// npm run build && ESTATE_BROWSER_EXECUTABLE=/path/to/chromium node scripts/estate-multiplayer-e2e.mjs [shots]
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
const require = createRequire(import.meta.url), { chromium, devices } = require('playwright');
const BASE = 'http://127.0.0.1:4191', shots = process.argv[2];
if (shots) await mkdir(shots, { recursive: true });
const server = spawn(process.execPath, ['scripts/estate-local-server.mjs', '4191']);
server.stderr.pipe(process.stderr);
let browser, step = 0;
const errors = [], contexts = [];
const ok = message => console.log(`PASS ${++step}: ${message}`);
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const post = async body => { const response = await fetch(`${BASE}/api/estate`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); const data = await response.json(); assert(response.ok, data.error); return data; };
const dice = (...faces) => fetch(`${BASE}/__estate/dice`, { method: 'POST', body: JSON.stringify({ faces }) });
async function phone(name) {
  const ctx = await browser.newContext({ ...devices['iPhone 13'], viewport: { width: 402, height: 874 }, deviceScaleFactor: 1 });
  contexts.push(ctx); const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message));
  return { ctx, page, name };
}
async function click(page, name) { await page.getByRole('button', { name: name === 'Satın al' ? /^Satın al/ : name === 'teklif et' ? /teklif et$/ : name, exact: true }).click({ timeout: 25_000 }); }
async function create(page, count, botSeats = []) {
  await page.goto(`${BASE}/private/estate-wars`); await page.getByLabel('Adın', { exact: true }).fill('Host');
  await page.getByLabel('Toplam oyuncu').selectOption(String(count));
  for (const [seat, level] of botSeats) {
    await page.locator(`#ew-seat-${seat}-kind`).selectOption('bot');
    await page.locator(`#ew-seat-${seat}-difficulty`).selectOption(level);
  }
  await click(page, 'Masayı kur'); await page.getByRole('heading', { name: 'Masa', exact: true }).waitFor();
  return botSeats.length === count - 1 ? null : page.locator('p.break-all').textContent();
}
async function join(page, link, name, pawn) {
  await page.goto(link.trim()); await page.getByLabel('Adın', { exact: true }).fill(name);
  await click(page, pawn); await click(page, 'Masaya otur'); await page.getByRole('heading', { name: 'Masa', exact: true }).waitFor();
}
async function auth(page) {
  return page.evaluate(() => { const s = JSON.parse(localStorage.getItem('estate-wars:sessions:v1'))[0]; return { roomId: s.roomId, token: s.token }; });
}
async function money(pages, name, value) {
  const until = Date.now() + 20_000;
  while (Date.now() < until) {
    const values = await Promise.all(pages.map(p => p.locator(`[aria-label^="${name} nakit"]`).getAttribute('aria-label').then(v => Number(v.split('nakit ')[1].replace(/\D/g, ''))).catch(() => -1)));
    if (values.every(v => v === value)) return;
    await delay(200);
  }
  throw new Error(`money mismatch ${name}=${value}`);
}
async function readyStart(players) {
  for (const p of players) await click(p.page, 'Hazırım');
  await dice(6, 5, 1, 2, 1, 3, 1, 4); await click(players[0].page, 'Oyunu başlat');
  for (const p of players) await p.page.locator('.ew-board-wrap').waitFor();
}
async function endTurn(page) { await click(page, 'Turu bitir'); }
async function resign(page) { await click(page, 'Ayarlar'); page.once('dialog', d => d.accept()); await click(page, 'Pes et'); }
async function checkBoard(page, count) {
  await page.waitForFunction(() => { const e = document.querySelector('.ew-board-box'); return e?.getAttribute('data-camera') === 'normal' && e.scrollWidth <= e.clientWidth + 1; });
  assert.equal(await page.locator('.ew-player-card').count(), count);
  assert(await page.locator('.ew-board-box').evaluate(e => e.scrollWidth <= e.clientWidth + 1));
  assert(await page.locator('.ew-player-grid').evaluate(e => e.scrollWidth <= e.clientWidth + 1));
  await click(page, 'Tahta yakınlaştırma'); await page.getByRole('slider').focus(); await page.keyboard.press('End');
  assert.equal(await page.getByRole('slider').inputValue(), '200'); await click(page, 'Sığdır'); await page.keyboard.press('Escape');
}
try {
  await new Promise((resolve, reject) => { const timer = setTimeout(() => reject(new Error('server startup')), 15_000); server.stdout.on('data', data => { if (String(data).includes('Estate Wars local server')) { clearTimeout(timer); resolve(); } }); server.once('exit', code => reject(new Error(`server ${code}`))); });
  browser = await chromium.launch({ executablePath: process.env.ESTATE_BROWSER_EXECUTABLE || undefined });
  const players = await Promise.all(['Host', 'Guest1', 'Guest2', 'Guest3'].map(phone));
  const link = await create(players[0].page, 4);
  for (let i = 1; i < 4; i++) await join(players[i].page, link, players[i].name, ['Roket', 'Taç', 'Çapa', 'Lale'][i]);
  const sessions = await Promise.all(players.map(p => auth(p.page)));
  assert.equal(new Set(sessions.map(s => s.token)).size, 4); ok('four humans join from four isolated devices with separate tokens');
  await readyStart(players); const pages = players.map(p => p.page);
  for (const p of players) await checkBoard(p.page, 4); ok('four 2×2 player cards preserve board width and slider on every device');
  if (shots) await pages[0].screenshot({ path: `${shots}/four-humans.jpg`, type: 'jpeg', quality: 88 });
  await dice(2, 4); await click(pages[0], 'Zar at'); await click(pages[0], 'Satın al'); await money(pages, 'Host', 1400); await endTurn(pages[0]);
  await dice(2, 4); await click(pages[1], 'Zar at'); await money(pages, 'Host', 1406); await money(pages, 'Guest1', 1494); await endTurn(pages[1]);
  ok('purchase and rent synchronize across all four phones');
  await dice(4, 5); await click(pages[2], 'Zar at'); await click(pages[2], 'Açık artırma');
  await pages[0].locator('#ew-bid').fill('40'); await click(pages[0], 'teklif et');
  for (const p of pages.slice(1)) await click(p, 'Çekil');
  await money(pages, 'Host', 1366); await endTurn(pages[2]); ok('four-person auction closes after all three opponents pass');
  await click(pages[0], 'Ticaret'); await pages[0].getByLabel('Takas ortağı').selectOption('3'); await pages[0].locator('#cash-0').fill('10'); await click(pages[0], 'Teklifi gönder'); await click(pages[0], 'Kapat');
  await pages[3].getByRole('button', { name: /takas teklif etti/ }).click(); await click(pages[3], 'Kabul et'); await money(pages, 'Host', 1356); await money(pages, 'Guest3', 1510); await click(pages[3], 'Kapat');
  ok('trade selector can target the third opponent; only the recipient accepts');
  await pages[1].reload(); await pages[1].locator('.ew-board-wrap').waitFor();
  assert.equal((await auth(pages[1])).token, sessions[1].token); ok('phone reload restores the same secured seat');
  await resign(pages[3]); await pages[0].getByText('İflas etti', { exact: true }).waitFor();
  await resign(pages[1]); await resign(pages[2]); await pages[0].getByText('Kazandın!', { exact: true }).waitFor(); ok('three bankrupt players are skipped and the final survivor wins');

  // Hybrid rooms: play the human turns, then let the server run every bot action.
  for (const humans of [2, 1]) {
    const team = await Promise.all(Array.from({ length: humans }, (_, i) => phone(`Hybrid${i}`)));
    const bots = Array.from({ length: 4 - humans }, (_, i) => [humans + i, ['hard', 'easy', 'very_easy'][i]]);
    const link = await create(team[0].page, 4, bots);
    if (humans === 2) await join(team[1].page, link, 'Hybrid1', 'Lale');
    await readyStart(team); const a = await auth(team[0].page);
    await dice(2, 4); await click(team[0].page, 'Zar at'); await click(team[0].page, 'Satın al'); await endTurn(team[0].page);
    if (humans === 2) { await dice(2, 3); await click(team[1].page, 'Zar at'); await click(team[1].page, 'Satın al'); await endTurn(team[1].page); }
    await dice(1, 2, 2, 4, 3, 5, 1, 4, 2, 3);
    let reloaded = false, snap; const until = Date.now() + 150_000;
    while (Date.now() < until) {
      snap = await post({ action: 'state', ...a });
      if (!reloaded && snap.view.log.some(e => e.kind === 'move' && e.seat >= humans)) { await team[0].page.reload(); await team[0].page.locator('.ew-board-wrap').waitFor(); reloaded = true; }
      if (snap.view.phase.kind === 'auction') {
        for (const p of team) {
          const button = p.page.getByRole('button', { name: 'Çekil', exact: true });
          if (await button.isVisible().catch(() => false)) await button.click().catch(() => {});
        }
      }
      const moved = new Set(snap.view.log.filter(e => e.kind === 'move' && e.seat >= humans).map(e => e.seat));
      if (moved.size === 4 - humans && snap.view.turn.seat === 0 && snap.view.phase.kind === 'awaitRoll') break;
      await delay(650);
    }
    assert.equal(new Set(snap.view.log.filter(e => e.kind === 'move' && e.seat >= humans).map(e => e.seat)).size, 4 - humans, 'each bot moves');
    assert(snap.view.log.some(e => e.seat >= humans && (e.kind === 'buy' || e.kind === 'auction')), 'bots make economic decisions');
    for (const p of team) await checkBoard(p.page, 4);
    assert.equal(await team[0].page.getByLabel('bağlantı yok', { exact: true }).count(), 0, 'bots never show offline');
    if (shots) await team[0].page.screenshot({ path: `${shots}/${humans}-human-bots.jpg`, type: 'jpeg', quality: 88 });
    ok(`${humans} human + ${4 - humans} bots: autonomous turns, economy, human auction responses and reload recovery`);
  }
  assert.deepEqual(errors, []); console.log(`All ${step} multiplayer UI checks passed. Chromium emulation, not real iOS Safari.`);
} finally { for (const ctx of contexts) await ctx.close().catch(() => {}); await browser?.close(); server.kill(); }
