// Estate Wars local server: serves the built site (dist/) and /api/estate with an in-memory store.
// For local play-testing and the two-browser end-to-end run (scripts/estate-e2e.mjs) — not used in production.
//   npm run build && node scripts/estate-local-server.mjs [port]
// Test-only extra: POST /__estate/dice {"faces":[3,4]} queues dice faces (this route exists only here).
import { build } from 'esbuild';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

const root = new URL('..', import.meta.url).pathname;
const port = Number(process.argv[2] ?? process.env.PORT ?? 4180);
const out = join(tmpdir(), `estate-local-${process.pid}.mjs`);

await build({
  stdin: {
    contents: `export * from './src/features/estate-wars/server/service.ts'; export { MemoryStore } from './src/features/estate-wars/server/store.ts';`,
    resolveDir: root,
    loader: 'ts',
  },
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: out,
  logLevel: 'warning',
});
const { createEstateService, cryptoRng, MemoryStore } = await import(pathToFileURL(out).href);

const queued = [];
const rng = {
  int(n) {
    if (n === 6 && queued.length) return queued.shift() - 1;
    return cryptoRng.int(n);
  },
};
const service = createEstateService({ store: new MemoryStore(), rng, realtime: null });

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.txt': 'text/plain', '.md': 'text/markdown' };

async function body(req) {
  let s = '';
  for await (const c of req) s += c;
  return s ? JSON.parse(s) : {};
}

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    if (url.pathname === '/api/estate' && req.method === 'POST') {
      const b = await body(req);
      const r = await service.handle(String(b.action ?? ''), b);
      res.writeHead(r.status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(r.body));
      return;
    }
    if (url.pathname === '/__estate/dice' && req.method === 'POST') {
      const b = await body(req);
      queued.push(...(b.faces ?? []).map(Number).filter((f) => f >= 1 && f <= 6));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ queued: queued.length }));
      return;
    }
    let file = normalize(join(root, 'dist', decodeURIComponent(url.pathname)));
    if (!file.startsWith(join(root, 'dist'))) throw new Error('path');
    const isFile = await stat(file).then((s) => s.isFile()).catch(() => false);
    if (!isFile) file = join(root, 'dist', url.pathname.startsWith('/private/estate-wars') ? 'estate-wars.html' : 'index.html');
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
    res.end(await readFile(file));
  } catch (e) {
    res.writeHead(500);
    res.end(String(e));
  }
}).listen(port, () => console.log(`Estate Wars local server: http://localhost:${port}/private/estate-wars`));
