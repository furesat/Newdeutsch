st: stable
phase: done
last: "Estate Wars: private two-player real-time board game at /private/estate-wars (engine, server API, Supabase migration, mobile UI, local server, two-phone e2e, docs/estate-wars/)"
chg:
- f: src/features/estate-wars/**, api/estate.ts, supabase/migrations/0006_estate_wars.sql
  a: add
  n: "server-authoritative rules engine + service; secret-guarded estate_* functions; Realtime pings + polling"
- f: estate-wars.html, src/estate-main.tsx, src/App.tsx, src/lib/pageMeta.ts, vite.config.ts, vercel.json, netlify.toml
  a: cfg
  n: "own noindex entry page (rewrite /private/estate-wars/*), App.tsx fallback without auth/layout, SW denylist"
- f: scripts/estate-local-server.mjs, scripts/estate-e2e.mjs, docs/estate-wars/*
  a: add
  n: "local in-memory server, 19-check two-browser match, rules/architecture/db/security/realtime/deploy/test docs"
vfy:
- c: "npm run lint / npm test (169 files, 1288) / npm run validate:vocabulary / npm run build"
  r: pass
- c: "node scripts/estate-e2e.mjs against scripts/estate-local-server.mjs"
  r: pass
- c: "0006_estate_wars.sql on PGlite (secret check, single-use invite, CAS, duplicate, anon blocked)"
  r: pass
- c: "live Supabase + Vercel env, real phones"
  r: skip
env: "ESTATE_SERVER_SECRET (Vercel, server-only) + sha256 row in estate_server_keys; optional ESTATE_SUPABASE_URL / ESTATE_SUPABASE_PUBLISHABLE_KEY"
db: "0006_estate_wars.sql NOT applied live — needs owner approval (additive only)"
route: "/private/estate-wars[/room/:id] noindex,nofollow, not in sitemap/robots, no app link; sitemap.xml/robots.txt inspected, unchanged"
pr: "branch claude/estate-wars-multiplayer-l6y7fy; do not merge without owner"
next:
- "Owner: approve applying 0006 live + setting ESTATE_SERVER_SECRET (docs/estate-wars/DEPLOYMENT.md), then play on two real phones"
- "Later: device-link recovery code for a seat; optional quick mode; 3–4 player UI"
avoid:
- "Never decide dice/money/ownership on the client; never ship test dice outside scripts/estate-local-server.mjs"
- "Never link Estate Wars from Deutsch da! or share its data/auth/progress"
- "Keep estate_* tables closed to API roles; functions must check the server secret"
