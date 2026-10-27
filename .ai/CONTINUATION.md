st: stable
phase: split
last: "Estate Wars design phase 2/4: player rail (pawn chip + seat-colour name ribbon + cash plate); phase 1 ribbon banners"
chg:
- f: src/features/estate-wars/animations/banners.ts, src/features/estate-wars/tests/banners.test.ts
  a: add
  n: "bannerFor(entry): movement doubles (not utility rent rolls), player-to-player rent (≥ ₺500 = KİRA DARBESİ!), auction start, game start, jail trip (path jump), bankruptcy, win"
- f: src/features/estate-wars/animations/useAnimations.ts, src/features/estate-wars/ui/{Banner.tsx,Game.tsx,estate.css}, src/features/estate-wars/EstateWarsApp.tsx
  a: add
  n: "non-blocking AnimState.banner (auto-clears 1.9 s / 1.4 s reduced), aria-hidden (ticker stays aria-live), red/gold ribbon CSS, static under reduced motion; Lilita One added to the game font link"
- f: src/features/estate-wars/ui/{Game.tsx,estate.css}
  a: edit
  n: "player card → rail: metallic chip ringed in seat colour, Lilita name ribbon (dark ink on all 4 seat colours), white cash plate with bot level; turn = glowing chip (no scale: it overflowed the 2×2 grid); bankrupt greyed; classes ew-player-card/ew-player-grid kept for tests/scripts"
vfy:
- c: "npm run lint; TZ=Europe/Vienna npm test (179 files / 1365 tests); npm run validate:vocabulary; npm run build"
  r: pass
- c: "node scripts/estate-e2e.mjs against scripts/estate-local-server.mjs (19 checks)"
  r: pass
- c: "Chromium 390×844 banner render, normal + reduced motion (Lilita loaded, no overflow, no page errors)"
  r: pass
- c: "node scripts/estate-multiplayer-e2e.mjs (9 checks incl. 2×2 cards without overflow); node scripts/estate-responsive.mjs (36 layouts)"
  r: pass
next:
- "phase 3: deed/buy card + rent table (boards 2/6), auction panel with countdown look (board 8, timing only if the engine has it), trade VS layout (board 7), card reveal with deck colour + stamp (board 12)"
- "phase 4: home/lobby (boards 1/9: big HIZLI start button, pawn pedestal picker, seat readiness) and game-over screen (board 4) using only real end-state stats (cash, properties, houses, rent paid/received)"
avoid:
- "no XP, levels, daily streaks, chests, tournaments, skyline score or bank transfers from the design mockups — Estate Wars has no such data and shares nothing with the learning app"
- "no Monopoly name, logo or mascot"
- "game UI stays Turkish-only (own copy, not src/i18n)"
pr: "design source: claude.ai/artifact/9jjBfwqh87sds8YyrK1Ron (12 boards)"
