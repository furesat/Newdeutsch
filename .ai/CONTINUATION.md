st: stable
phase: done
last: "Estate Wars 2–4 human/bot participants; four seeded strategic policies; bounded authoritative bot ticks"
chg:
- f: src/features/estate-wars/engine/{engine,types,view,compat}.ts + bot/*
  a: edit
  n: "selected seats, legacy defaults, payment continuations, public-information buy/auction/trade/build/debt/jail policy"
- f: src/features/estate-wars/server/{service,store,supabaseStore,botRunner}.ts
  a: edit
  n: "host-only setup, shared human invites, token isolation, one due CAS intent per authenticated heartbeat"
- f: src/features/estate-wars/ui/{LobbySeats,Screens,Game,Board,Trade}.tsx + estate.css + realtime/*
  a: edit
  n: "independent bot profiles, compact four-player grid, third-opponent trades, four pawn positions and visible-client bot polling"
- f: supabase/migrations/20261026235744_estate_multiplayer_bots.sql
  a: add
  n: "replace two RPCs with compatible signatures/grants/secret guard; live application explicitly delegated to Claude"
- f: docs/estate-wars/MULTIPLAYER_BOTS.md + multiplayer/* + SUPABASE_CLAUDE_TASK.md
  a: docs
  n: "architecture, reproducible benchmark, screenshots, limitations and exact live DB handoff"
vfy:
- c: "npm run lint; TZ=Europe/Vienna npm test (178 files / 1359 tests); npm run validate:vocabulary; npm run build"
  r: pass
- c: "local real-SQL PGlite 8 checks; Chromium multiplayer 9 checks; existing two-human 19 checks"
  r: pass
- c: "four-player responsive: 36 layouts, 9 widths, 4 maps; all 40 tiles, zoom/camera/reduced motion"
  r: pass
- c: "300 seeded tournaments: 299 finished, 1 capped at 12000 actions, 0 invalid/stuck; hard 51.5% wins"
  r: pass
- c: "live Supabase / physical iOS Safari / low-power hardware"
  r: skip
route: "/private/estate-wars unchanged and noindex"
db: "Claude must verify ESTATE_SUPABASE_URL (fallback VITE_SUPABASE_URL) project before applying the migration; Codex lacked target DB access and did not change live DB"
pr: "feat/estate-wars-multiplayer-bot-ai; Furkan explicitly authorized merge after checks"
risk: "One legal long game capped; public forecasts are bounded heuristics; all-hidden humans pause serverless bot ticks until next visible authenticated poll"
next: ["Inspect PR CI/review and merge on passing checks", "Claude applies migration to verified Estate project", "Verify live Realtime and real iOS Safari"]
avoid: ["No bot tokens or client bot commands", "Do not alter unrelated Supabase projects", "Do not remove existing tests or premium features"]
