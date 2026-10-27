// Local PostgreSQL WASM integration; never connects to a live Supabase project.
// npm install --prefix /tmp/estate-pg --no-save @electric-sql/pglite
// ESTATE_PGLITE_MODULE=/tmp/estate-pg/node_modules/@electric-sql/pglite node scripts/estate-postgres-check.mjs
import { createRequire } from 'node:module';
import { readFile, readdir } from 'node:fs/promises';
import { build } from 'esbuild';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const require = createRequire(import.meta.url);
const { PGlite } = require(process.env.ESTATE_PGLITE_MODULE || '@electric-sql/pglite');
const out = join(tmpdir(), `estate-pg-${process.pid}.mjs`);
await build({ stdin: { contents: `export * from './src/features/estate-wars/server/service.ts'; export * from './src/features/estate-wars/server/supabaseStore.ts'; export { seededRng } from './src/features/estate-wars/engine/bot/types.ts';`, resolveDir: process.cwd(), loader: 'ts' }, bundle: true, platform: 'node', format: 'esm', outfile: out });
const { createEstateService, SupabaseStore, seededRng } = await import(pathToFileURL(out));
const pg = new PGlite(), secret = 'local-test-secret-not-for-production-123456';
let checks = 0;
const pass = message => console.log(`PASS ${++checks}: ${message}`);
try {
  await pg.exec('create role anon; create role authenticated; create role service_role;');
  await pg.exec(await readFile('supabase/migrations/0006_estate_wars.sql', 'utf8'));
  const migration = (await readdir('supabase/migrations')).find(p => p.endsWith('_estate_multiplayer_bots.sql'));
  await pg.exec(await readFile(`supabase/migrations/${migration}`, 'utf8'));
  await pg.query("insert into estate_server_keys(key_hash) values(encode(sha256(convert_to($1,'UTF8')),'hex'))", [secret]);
  pass('base + multiplayer migrations applied in local PostgreSQL');
  const permissions = await pg.query("select has_table_privilege('anon','estate_players','SELECT') allowed, relrowsecurity from pg_class where oid='estate_players'::regclass");
  assert.equal(permissions.rows[0].allowed, false); assert.equal(permissions.rows[0].relrowsecurity, true);
  pass('RLS remains enabled; anon cannot read seat tokens');
  await pg.exec('set role anon');
  const fetchImpl = async (url, init) => {
    const fn = String(url).split('/').at(-1), data = JSON.parse(init.body);
    assert.match(fn, /^estate_(create|load|join|commit|touch|rotate_invite)$/);
    const keys = Object.keys(data); keys.forEach(key => assert.match(key, /^p_[a-z_]+$/));
    try {
      const result = await pg.query(`select public.${fn}(${keys.map((key, i) => `${key} => $${i + 1}`).join(',')}) result`, keys.map(key => typeof data[key] === 'object' ? JSON.stringify(data[key]) : data[key]));
      return new Response(JSON.stringify(result.rows[0].result), { status: 200 });
    } catch (e) { return new Response(JSON.stringify({ error: e.message }), { status: 403 }); }
  };
  const store = new SupabaseStore({ url: 'https://local.invalid', key: 'sb_publishable_local', secret }, fetchImpl);
  let clock = Date.now();
  const svc = createEstateService({ store, rng: seededRng(987), now: () => clock });
  const a = await svc.handle('create', { name: 'A', pawn: 'rocket', maxPlayers: 4 }); assert.equal(a.status, 200);
  const invite = { roomId: a.body.roomId, invite: a.body.invite };
  const [b, c] = await Promise.all([svc.handle('join', { ...invite, name: 'B', pawn: 'crown' }), svc.handle('join', { ...invite, name: 'C', pawn: 'anchor' })]);
  assert.equal(b.status, 200); assert.equal(c.status, 200); assert.notEqual(b.body.seat, c.body.seat);
  pass('actual SQL CAS: concurrent human joins get separate seats');
  const d = await svc.handle('join', { ...invite, name: 'D', pawn: 'tulip' }); assert.equal(d.status, 200);
  assert.equal((await svc.handle('join', { ...invite, name: 'E', pawn: 'guitar' })).status, 403);
  pass('four human seats and expiry of the full-table invite');
  const x = await svc.handle('create', { name: 'Host', pawn: 'rocket', slots: [{ kind: 'human' }, ...[1, 2, 3].map(i => ({ kind: 'bot', difficulty: i % 2 ? 'hard' : 'easy' }))] });
  assert.equal(x.status, 200);
  let rec = await store.load(x.body.roomId); assert.equal(rec.seats.length, 1);
  pass('bot slots persist in JSON without human seat/token rows');
  const auth = { roomId: rec.id, token: x.body.token };
  const command = (move, commandId) => svc.handle('command', { ...auth, baseVersion: 1, move, commandId });
  assert.equal((await command({ type: 'SET_READY', ready: true }, 'pg_ready_01')).status, 200);
  assert.equal((await command({ type: 'START' }, 'pg_start_01')).status, 200);
  const seen = await store.load(rec.id);
  assert.equal((await command({ type: 'START' }, 'pg_start_01')).body.duplicate, true);
  assert.equal((await store.load(rec.id)).version, seen.version);
  pass('SQL command ids survive duplicate/retried HTTP commands');
  // Replay through authenticated state polls; fake clock only skips presentation delays.
  for (let i = 0; i < 10; i++) { clock += 60_000; await svc.handle('state', auth); }
  rec = await store.load(rec.id);
  assert.equal(rec.state.status, 'playing'); assert.equal(rec.seats.length, 1);
  const wrong = new SupabaseStore({ url: 'https://local.invalid', key: 'sb_publishable_local', secret: 'wrong-secret-that-is-long-enough-123' }, fetchImpl);
  await assert.rejects(() => wrong.load(rec.id), /forbidden/);
  pass('secret guard rejects direct RPC requests with an invalid server secret');
  await assert.rejects(() => pg.query('select token_hash from estate_players'), /permission denied/);
  pass('anon direct token-table access is denied after the migration');
  console.log(`All ${checks} local PostgreSQL checks passed. No live database was touched.`);
} finally { await pg.close(); }
