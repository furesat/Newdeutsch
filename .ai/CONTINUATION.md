st: stable
phase: done
last: "Estate Wars design rollout complete (4/4: banners, player rail, deed/buy/auction/trade/card, home/lobby/game over) + server auction clock"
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
- f: src/features/estate-wars/ui/{Deed,ActionPanel,Trade,Game}.tsx, ui/estate.css, ui/format.ts
  a: edit
  n: "inset deed band + 'Tapu senedi' label + highlighted level row; buy card = group-colour band + rent row; auction = big gold high bid + leader + chunky +1/+10/+50/+100 steps (countdown ring added afterwards, see auction clock entry); trade offer = seat-colour halves + VS badge; card reveal = deck band, rays, stamp only for fixed-amount money cards; isLight moved to format.ts (shared by Deed + BuyCard)"
- f: src/features/estate-wars/engine/{types,engine}.ts, server/{auctionTimer,service}.ts, realtime/useRoom.ts, ui/{ActionPanel,Game,Manage}.tsx, animations/banners.ts, tests/auction-timer.test.ts, docs/estate-wars/{GAME_RULES,KNOWN_ISSUES}.md
  a: add
  n: "auction phase endsAt (server ms): open +15 s (AUCTION_OPEN_MS), each bid ≥ +10 s (AUCTION_BID_MS); expireAuction() passes everyone still in except the high bidder and settles; runAuctionTimer on every state heartbeat and before each command (CAS, id sys_auction_<version>; clients refused bot_/sys_ ids); late BID/PASS → 409 'Süre doldu'; client polls 1 s during auctions, clockOffset from serverTime, ring + 'Gidiyor, gidiyor…' ≤ 3 s, SATILDI! banner; old saves without endsAt stay untimed; no DB change"
- f: src/features/estate-wars/ui/{Game,Screens}.tsx, ui/estate.css
  a: edit
  n: "game over = spotlight + crowned winner chip on a '1' step, ranking (winner, then net worth, bankrupt last; fixes the old 2-column table with 3–4 players), 'Senin maçın' tiles from real stats (worth, properties, houses·hotels, rent received/paid, trades); home = pawn pedestal + shining 'Masayı kur'; lobby = seat rows with ready pill, dashed waiting slot, shining start when everyone is ready; new class names checked against existing ones (ew-seat-row is LobbySeats' → ew-lobby-seat; ew-float → ew-pedestal-float)"
vfy:
- c: "npm run lint; TZ=Europe/Vienna npm test (180 files / 1369 tests); npm run validate:vocabulary; npm run build"
  r: pass
- c: "node scripts/estate-e2e.mjs against scripts/estate-local-server.mjs (19 checks)"
  r: pass
- c: "Chromium 390×844 banner render, normal + reduced motion (Lilita loaded, no overflow, no page errors)"
  r: pass
- c: "estate-e2e copy with extra screenshots (buy, auction, trade) + injected card reveal 390×844 normal/reduced"
  r: pass
- c: "estate-e2e copy where Gülben never answers the auction: server clock closes it, Furkan wins on both phones (19/19)"
  r: pass
- c: "node scripts/estate-multiplayer-e2e.mjs (9 checks incl. 2×2 cards without overflow); node scripts/estate-responsive.mjs (36 layouts)"
  r: pass
next:
- "open a PR for feat/estate-wars-design-banners when the owner asks; real iOS Safari check of banners/rail/clock still to verify"
risk:
- "auction close runs on heartbeats only: with no player polling, an expired auction waits until someone reconnects"
avoid:
- "no XP, levels, daily streaks, chests, tournaments, skyline score or bank transfers from the design mockups — Estate Wars has no such data and shares nothing with the learning app"
- "no Monopoly name, logo or mascot"
- "game UI stays Turkish-only (own copy, not src/i18n)"
pr: "design source: claude.ai/artifact/9jjBfwqh87sds8YyrK1Ron (12 boards)"
