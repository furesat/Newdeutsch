st: stable
phase: split
last: "Tek beyin phase 2: home SessionPlanCard (\"Bugün kaç dakikan var?\" 5/12/20/30, TR/DE/EN) + phase 1 (docs/LEARNING_WORLD_PLAN.md): src/lib/brain unified learner model + N-minute session planner (pure, read-only, no UI) + Estate Wars German phases 1–3 (merged #316–#318)"
chg:
- f: src/features/home/SessionPlanCard.tsx, src/pages/Dashboard.tsx, src/features/native/NativeHome.tsx, src/i18n/{tr,de,en}.ts, src/lib/brain/plan.ts, src/test/session-plan-card.test.tsx
  a: add
  n: "plan card under the suggestion card (classic + Cam); default minutes = nearest to journey daily goal; opened blocks marked done for today (sessionStorage); leftover minutes → more word review only when 8 more at-risk words exist, else speaking"
- f: src/lib/brain/{model,plan,load}.ts, src/lib/brain/{brain,load}.test.ts, docs/LEARNING_WORLD_PLAN.md
  a: add
  n: "buildBrain merges SRS cards, practice, articles, mistakes, evidence, lab skills into word/lesson/skill nodes (strength, confidence, risk, errors, signals); planSession(minutes) mistakes → at-risk words → weak lesson → weakest speaking skill (reserved) → new lesson; loadBrain reads only the active profile; no migration, no UI"
- f: src/features/estate-wars/engine/{messages,messageText,engine,rules,types,index}.ts, server/service.ts, api/estate.ts, i18n/{messages,deMessages,tr,de,board}.ts, animations/{banners,useAnimations}.ts, ui/{Game,ActionPanel,Manage,Trade}.tsx, tests/i18n.test.tsx, docs/estate-wars/LANGUAGES.md, AGENTS.md
  a: add
  n: "LogEntry.msg / debt why / Check.msg / RuleError.msg / server { error, msg }; Turkish text unchanged (engine tests untouched); client renders in reader's language, legacy entries stay Turkish; banners keyed; Trade sideText moved to i18n/board"
- f: src/features/estate-wars/i18n/{board,tr,de}.ts, ui/{Board,Game,ActionPanel,Deed,Manage,Trade}.tsx, tests/i18n.test.tsx, scripts/estate-responsive.mjs, scripts/fixtures/estate-fit.tsx, docs/estate-wars/LANGUAGES.md, AGENTS.md
  a: add
  n: "boardTile/groupLabel/cardTitle/cardText (Turkish name → German tables, guard: no stale keys, engine fields unchanged); corner words shrink by longest word; card target tile via {tile}; Board aria via tx; responsive adds 36 German layouts + corner/deck overflow checks"
- f: src/features/estate-wars/i18n/{index,tr,de}.ts, ui/*.tsx, EstateWarsApp.tsx, realtime/{api,useRoom}.ts, animations/{banners,useAnimations}.ts, ui/estate.css, tests/i18n.test.tsx, docs/estate-wars/{LANGUAGES,KNOWN_ISSUES}.md, AGENTS.md
  a: add
  n: "own TR/DE dictionary (de typed against tr), estate-wars:lang (first visit follows deutschweg:ui-lang), switch on home/join/lobby + Settings, html lang; chat phrases sent as Turkish whitelist text, shown per reader; Trade summary built client-side (themeTile names); unused PAWN_NAMES/timeAgo removed"
- f: src/features/estate-wars/audio/sound.ts, src/features/estate-wars/tests/sound-lifecycle.test.ts
  a: fix
  n: "hidden page → context marked stale + suspended; next tap anywhere (window capture pointerdown/touchend/keydown) closes it and builds a fresh one; any non-running state (incl. Safari 'interrupted') resumed; play() skips a stale context; still no context without a tap"
- f: public/estate-wars/fonts/*, scripts/estate-fonts/build_tr_fonts.py, src/features/estate-wars/ui/estate.css, src/features/estate-wars/tests/turkish-fonts.test.ts, docs/estate-wars/README.md
  a: fix
  n: "EW Display TR (from Lilita One, breve from Fredoka Bold) + EW Fredoka TR 500/600/700, ~1.5 KB each, only U+011E-011F/0130/015E-015F, listed right after the original family; OFL.txt shipped, RFN 'Lilita' not used; guard test checks every font list + files"
- f: src/features/estate-wars/{EstateWarsApp.tsx,realtime/api.ts,ui/DeviceLink.tsx,ui/Game.tsx}, tests/app.test.tsx, scripts/estate-e2e.mjs, docs/estate-wars/{SECURITY,KNOWN_ISSUES}.md
  a: add
  n: "Ayarlar → 'Başka cihazda devam et' shares /room/:id#koltuk=<seat token>; fragment never reaches the server; new device verifies via state, saves the session, strips the hash; no expiry/rotation (needs server change, documented); no server/DB change; stale KNOWN_ISSUES lines (live setup, 3–4 players) removed"
- f: src/features/estate-wars/engine/bot/planner.ts, src/features/estate-wars/tests/bots.test.ts, docs/estate-wars/MULTIPLAYER_BOTS.md, docs/estate-wars/multiplayer/tournament-300.json
  a: fix
  n: "buy when propertyValue ≥ 0.7 × price (was 0.9); 2p buy rate medium/hard 18–20 % → 54–57 %, auctions halved; tournament rerun: hard 138 / medium 101 / easy 56 / very easy 5 of 300, 0 capped/stuck/invalid"
- f: src/features/estate-wars/server/{botRunner,store,service}.ts
  a: fix
  n: "bot ids bot_<version padded to 6>_<seat> (was bot_5_1, rejected by estate_game_commands check ^[A-Za-z0-9_-]{8,64}$ → every bot turn failed live); COMMAND_ID_RE shared in store.ts and enforced by MemoryStore so tests fail like Postgres; store.ts imports .js (now in the api runtime graph)"
- f: src/features/estate-wars/ui/Game.tsx
  a: fix
  n: "game-over ranking: only the name truncates, (sen)/iflas tags shrink-0; panel p-4 below 360 px (was 'Furkan (…' at 320 px)"
vfy:
- c: "npm run lint; TZ=Europe/Vienna npm test; validate:vocabulary; build (brain phase 1)"
  r: pass
- c: "npm run lint; TZ=Europe/Vienna npm test (1393); validate:vocabulary; build; estate-e2e (20); multiplayer e2e (9); German log walk-through 390 px vs bot (no Turkish lines, no errors)"
  r: pass
- c: "npm run lint; TZ=Europe/Vienna npm test; validate:vocabulary; build; estate-e2e; multiplayer e2e; responsive (72 = 36 TR + 36 DE)"
  r: pass
- c: "npm run lint; TZ=Europe/Vienna npm test (1385); validate:vocabulary; build; estate-e2e (20, TR); multiplayer e2e (9); responsive (36); German walk-through 390 + 320 px (home, lobby vs bot, game, options, portfolio, trade, roll): no errors, no overflow"
  r: pass
- c: "npm run lint; TZ=Europe/Vienna npm test (1379; 2 new lifecycle tests fail on the old code); estate-e2e (20); Chromium hidden → visible → tap: [closed, running]"
  r: pass
- c: "real iPhone Safari app switch"
  r: skip — to verify by owner
- c: "npm run lint; TZ=Europe/Vienna npm test (1378); build; responsive (36); estate-e2e (20); Chromium render of ŞANS/İFLAS/Değirmen in the built game"
  r: pass
- c: "npm run lint; TZ=Europe/Vienna npm test (1374); validate:vocabulary; build; estate-e2e (20, new seat-link step on a third browser); multiplayer e2e (9); responsive (36)"
  r: pass
- c: "npm run lint; TZ=Europe/Vienna npm test (1371, new 2p buy test fails on the old threshold); build; multiplayer e2e (9); bot tournament 300"
  r: pass
- c: "npm run lint; TZ=Europe/Vienna npm test (1370); validate:vocabulary; build; estate-multiplayer-e2e (9)"
  r: pass
- c: "3 bot tests fail without the botRunner fix (MemoryStore now rejects short ids)"
  r: pass
- c: "estate-e2e (19 checks) on iPhone SE, iPhone 13, iPhone 14 Pro Max, Pixel 7 device profiles, screenshots reviewed"
  r: pass
- c: "npm run lint; vitest src/features/estate-wars (156)"
  r: pass
next:
- "LEARNING_WORLD_PLAN §2 phase 3: producers (games, Hata Defteri, practice, exam, Sprechen) report events to the brain; word nodes linked to content ids"
- "then §2 phase 4, §1 Lebendiges Wien (2.5D SVG district first), §3 Sprachmelodie"
- "German native-speaker read of board names/cards (i18n/board.ts, de.ts)"
- "optional: English (en.ts + deMessages-like en table)"
- "after deploy: the stalled live game resumes on the next heartbeat (no DB change needed); confirm on the phone"
- "real iOS Safari check of banners/rail/auction clock still to verify"
risk:
- "320×568 only: board (316 px, sized by width) is taller than its box (≈290 px) so the bottom row sits under the action panel until scrolled; pre-existing (worse before the redesign: 285 px), not changed"
- "auction close runs on heartbeats only: with no player polling, an expired auction waits until someone reconnects"
avoid:
- "no XP, levels, daily streaks, chests, tournaments, skyline score or bank transfers from the design mockups"
- "no Monopoly name, logo or mascot"
- "game copy stays in src/features/estate-wars/i18n (not src/i18n); every new string needs tr + de"
