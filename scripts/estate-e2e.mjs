// Estate Wars two-phone end-to-end run: two independent browser contexts (iPhone 13) play a real match
// against scripts/estate-local-server.mjs with queued dice. Checks that both screens always agree.
//   npm run build && node scripts/estate-local-server.mjs 4180 &  node scripts/estate-e2e.mjs [baseUrl] [shotDir]
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';

const require = createRequire(import.meta.url);
let pw;
try {
  pw = require('playwright');
} catch {
  pw = require('playwright-core');
}
const { chromium, devices } = pw;
const BASE = process.argv[2] ?? 'http://localhost:4180';
const SHOTS = process.argv[3] ?? '';
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

let step = 0;
const ok = (msg) => console.log(`✓ ${String(++step).padStart(2, '0')} ${msg}`);
const fail = (msg) => {
  console.error(`✗ ${msg}`);
  process.exitCode = 1;
  throw new Error(msg);
};
const dice = (...faces) => fetch(`${BASE}/__estate/dice`, { method: 'POST', body: JSON.stringify({ faces }) });

async function shot(page, name) {
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name}.png` });
}

async function cash(page, name) {
  const el = page.locator(`[aria-label^="${name} nakit"]`);
  const label = (await el.getAttribute('aria-label')) ?? '';
  return Number(label.replace(/\D/g, ''));
}

async function expectCash(pages, name, value, what) {
  const deadline = Date.now() + 12_000;
  for (;;) {
    const vals = await Promise.all(pages.map((p) => cash(p, name).catch(() => NaN)));
    if (vals.every((v) => v === value)) return ok(`${what}: ${name} ₺${value} on both phones`);
    if (Date.now() > deadline) fail(`${what}: ${name} expected ₺${value}, phones show ${vals.join(' / ')}`);
    await new Promise((r) => setTimeout(r, 300));
  }
}

async function click(page, name, opts = {}) {
  const btn = page.getByRole('button', { name, exact: false }).first();
  await btn.waitFor({ state: 'visible', timeout: 15_000 });
  const deadline = Date.now() + 15_000;
  while (!(await btn.isEnabled())) {
    if (Date.now() > deadline) fail(`button “${name}” stayed disabled`);
    await new Promise((r) => setTimeout(r, 150));
  }
  await btn.click(opts);
}

async function sheetBtn(page, name) {
  await page.getByRole('dialog').getByRole('button', { name }).first().click();
}

async function closeCard(page) {
  // Card reveals block the board briefly; tap them away if present.
  const c = page.getByRole('dialog', { name: 'Çekilen kart' });
  if (await c.isVisible().catch(() => false)) await c.click();
}

const browser = await chromium.launch({ executablePath: process.env.ESTATE_BROWSER_EXECUTABLE || undefined });
const errors = [];
const mk = async (label) => {
  const ctx = await browser.newContext({ ...devices['iPhone 13'] });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`${label}: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/Failed to load resource|fonts\.g/.test(m.text())) errors.push(`${label}: ${m.text()}`);
  });
  return { ctx, page };
};

try {
  const A = await mk('Furkan');
  const B = await mk('Gülben');
  const a = A.page;
  const b = B.page;

  // 1. Furkan creates the table
  await a.goto(`${BASE}/private/estate-wars`);
  await a.getByLabel('Adın').fill('Furkan');
  await click(a, 'Masayı kur');
  await a.getByText('Rakibini davet et').waitFor();
  const invite = (await a.locator('p.break-all').textContent())?.trim();
  if (!invite?.includes('davet=')) fail('no invite link');
  ok('Furkan created a table and got an invite link');
  await shot(a, '01-lobby');

  // 2. Gülben opens the link on her phone
  await b.goto(invite);
  await b.getByText('Furkan seni masaya davet etti').waitFor();
  await b.getByLabel('Adın').fill('Gülben');
  await click(b, 'Masaya otur');
  await b.getByText('Masa', { exact: true }).waitFor();
  ok('Gülben joined via the invite');
  // The invite link is single-use.
  const C = await mk('stranger');
  await C.page.goto(invite);
  await C.page.getByText(/kullanılmış ya da geçersiz/).waitFor();
  ok('a reused invite is refused');
  await C.ctx.close();

  // 3. both ready, start (Furkan opens with 11 vs 3)
  await a.getByText('Gülben', { exact: true }).waitFor({ timeout: 8000 });
  await click(a, 'Hazırım');
  await click(b, 'Hazırım');
  await dice(6, 5, 1, 2);
  await click(a, 'Oyunu başlat');
  await a.getByRole('button', { name: 'Zar at' }).waitFor({ timeout: 10_000 });
  await b.getByLabel('Furkan, şu an oynuyor').waitFor({ timeout: 10_000 });
  ok('game started on both phones, Furkan moves first');
  await shot(a, '02-start-furkan');
  {
    // Seat link: Furkan continues on a third device.
    await a.getByRole('button', { name: 'Ayarlar' }).click();
    await A.ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
    await a.evaluate(() => { delete Navigator.prototype.share; });
    await a.getByRole('button', { name: 'Başka cihazda devam et' }).click();
    const link = await a.evaluate(() => navigator.clipboard.readText());
    if (!/#koltuk=[A-Za-z0-9_-]{43}$/.test(link)) fail('no seat link: ' + link);
    const D = await mk('Furkan-2');
    await D.page.goto(link);
    await D.page.getByRole('button', { name: 'Zar at' }).waitFor({ timeout: 10_000 });
    if ((await D.page.evaluate(() => location.hash)).includes('koltuk')) fail('token left in address bar');
    await shot(D.page, '02b-seat-link');
    await D.ctx.close();
    await a.keyboard.press('Escape');
    ok('seat link opened the same seat on another device');
  }

  // 4. Furkan rolls 2+4 → Girne Limanı (6), buys it
  await dice(2, 4);
  await click(a, 'Zar at');
  await click(a, 'Satın al');
  await expectCash([a, b], 'Furkan', 1400, 'purchase');
  await shot(b, '03-after-buy-gulben');
  await click(a, 'Turu bitir');

  // 5. Gülben rolls 2+6 → Büyük Han (8), buys
  await dice(2, 6);
  await click(b, 'Zar at');
  await click(b, 'Satın al');
  await expectCash([a, b], 'Gülben', 1400, 'Gülben buys Büyük Han');
  await click(b, 'Turu bitir');

  // 6. Furkan 1+2 → Bellapais (9), buys
  await dice(1, 2);
  await click(a, 'Zar at');
  await click(a, 'Satın al');
  await expectCash([a, b], 'Furkan', 1280, 'Furkan buys Bellapais');
  await click(a, 'Turu bitir');

  // 7. Gülben 1+2 → Maria Alm (11), declines → auction, Furkan wins with 50
  await dice(1, 2);
  await click(b, 'Zar at');
  await click(b, 'Açık artırma');
  await a.locator('#ew-bid').waitFor({ timeout: 10_000 });
  await a.locator('#ew-bid').fill('50');
  await click(a, 'teklif et');
  await click(b, 'Çekil');
  await expectCash([a, b], 'Furkan', 1230, 'auction won');
  await click(b, 'Turu bitir');
  ok('auction finished on both phones');

  // 8. Trade: Furkan offers Maria Alm + 200 for Büyük Han; Gülben accepts
  await click(a, 'Ticaret');
  await sheetBtn(a, /^Maria Alm$/);
  await a.locator('#cash-0').fill('200');
  await sheetBtn(a, /^Büyük Han$/);
  await click(a, 'Teklifi gönder');
  await a.getByRole('button', { name: 'Kapat' }).click();
  await click(b, 'takas teklif etti');
  await click(b, 'Kabul et');
  await expectCash([a, b], 'Furkan', 1030, 'trade');
  await expectCash([a, b], 'Gülben', 1600, 'trade');
  await b.getByRole('button', { name: 'Kapat' }).click();

  // 9. Furkan builds evenly on the sky group (now complete), then mortgages nothing yet
  await click(a, 'Mülklerim');
  await sheetBtn(a, /Girne Limanı/);
  await click(a, 'Ev kur');
  await a.getByRole('button', { name: 'Kapat' }).click();
  await click(a, 'Mülklerim');
  await sheetBtn(a, /Büyük Han/);
  await click(a, 'Ev kur');
  await a.getByRole('button', { name: 'Kapat' }).click();
  await click(a, 'Mülklerim');
  await sheetBtn(a, /Bellapais Köyü/);
  await click(a, 'Ev kur');
  await expectCash([a, b], 'Furkan', 880, 'three houses built');
  await a.getByRole('button', { name: 'Kapat' }).click();
  await shot(b, '04-houses-on-gulben');

  // 10. Furkan rolls 3+3 (doubles) → 15 Wien Hbf → buy, then must roll again: 2+3 → 20 Ücretsiz Park
  await dice(3, 3);
  await click(a, 'Zar at');
  await click(a, 'Satın al');
  await expectCash([a, b], 'Furkan', 680, 'railway bought');
  await dice(2, 3);
  await click(a, 'Tekrar zar at');
  await closeCard(a);
  await click(a, 'Turu bitir');
  ok('doubles granted a second roll');

  // 11. Gülben goes offline; Furkan… it is Gülben's turn: she reloads + network drop mid-game
  await B.ctx.setOffline(true);
  await b.waitForTimeout(800);
  await B.ctx.setOffline(false);
  await b.reload();
  await b.getByRole('button', { name: 'Zar at' }).waitFor({ timeout: 15_000 });
  ok('Gülben reloaded after a network drop and is back in her turn');

  // 12. Gülben 2+1 → from 11 to 14 Innsbruck, buys; Furkan offline during it, then comes back
  await A.ctx.setOffline(true);
  await dice(2, 1);
  await click(b, 'Zar at');
  await click(b, 'Satın al');
  await click(b, 'Turu bitir');
  await A.ctx.setOffline(false);
  await expectCash([a, b], 'Gülben', 1440, 'Furkan reconnects and sees the move he missed');

  // 13. Furkan mortgages Wien Hbf
  await click(a, 'Mülklerim');
  await sheetBtn(a, /Wien Hbf/);
  await click(a, 'İpotek et');
  await expectCash([a, b], 'Furkan', 780, 'mortgage');
  await a.getByRole('button', { name: 'Kapat' }).click();

  // 14. Gülben resigns → Furkan wins on both screens
  await click(b, 'Ayarlar');
  b.once('dialog', (d) => d.accept());
  await click(b, 'Pes et');
  await a.getByText('Kazandın!').waitFor({ timeout: 15_000 });
  await b.getByText('Furkan kazandı').first().waitFor({ timeout: 15_000 });
  ok('game over: winner shown on both phones');
  await shot(a, '05-winner-furkan');

  // 15. a finished game stays finished after reload
  await a.reload();
  await a.getByText('Kazandın!').waitFor({ timeout: 15_000 });
  ok('result screen survives a reload');

  if (errors.length) fail(`page errors:\n${errors.join('\n')}`);
  console.log(`\nAll ${step} checks passed.`);
} finally {
  await browser.close();
}

