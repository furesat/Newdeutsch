st: stable
phase: split
last: "Estate Wars design phase 1/4: ribbon banners (Lilita One) for key table moments, from log entries only"
chg:
- f: src/features/estate-wars/animations/banners.ts, src/features/estate-wars/tests/banners.test.ts
  a: add
  n: "bannerFor(entry): movement doubles (not utility rent rolls), player-to-player rent (≥ ₺500 = KİRA DARBESİ!), auction start, game start, jail trip (path jump), bankruptcy, win"
- f: src/features/estate-wars/animations/useAnimations.ts, src/features/estate-wars/ui/{Banner.tsx,Game.tsx,estate.css}, src/features/estate-wars/EstateWarsApp.tsx
  a: add
  n: "non-blocking AnimState.banner (auto-clears 1.9 s / 1.4 s reduced), aria-hidden (ticker stays aria-live), red/gold ribbon CSS, static under reduced motion; Lilita One added to the game font link"
vfy:
- c: "npm run lint; TZ=Europe/Vienna npm test (179 files / 1365 tests); npm run validate:vocabulary; npm run build"
  r: pass
- c: "node scripts/estate-e2e.mjs against scripts/estate-local-server.mjs (19 checks)"
  r: pass
- c: "Chromium 390×844 banner render, normal + reduced motion (Lilita loaded, no overflow, no page errors)"
  r: pass
next:
- "phase 2: player rail as ribbon name tags with pawn chip + money plate (design board 5 'Tahta'), active seat glow; keep 2×2 four-player grid and existing data"
- "phase 3: deed/buy card + rent table (boards 2/6), auction panel with countdown look (board 8, timing only if the engine has it), trade VS layout (board 7), card reveal with deck colour + stamp (board 12)"
- "phase 4: home/lobby (boards 1/9: big HIZLI start button, pawn pedestal picker, seat readiness) and game-over screen (board 4) using only real end-state stats (cash, properties, houses, rent paid/received)"
avoid:
- "no XP, levels, daily streaks, chests, tournaments, skyline score or bank transfers from the design mockups — Estate Wars has no such data and shares nothing with the learning app"
- "no Monopoly name, logo or mascot"
- "game UI stays Turkish-only (own copy, not src/i18n)"
pr: "design source: claude.ai/artifact/9jjBfwqh87sds8YyrK1Ron (12 boards)"
