# Estate Wars: multiplayer and strategic bots

## Multiplayer architecture

The existing authoritative engine now supports 2–4 selected seats. Seat zero stays a human host; bot-only production rooms are rejected. The host configures bot name, independent difficulty, pawn and color before START. Joined human seats cannot be reassigned or removed. Human placeholders reserve their colors; bots are ready automatically and have no session/token rows.

Invitations are reusable while configured human seats remain open, then expire. Each device keeps its own hashed-token seat session. Concurrent joins re-read the CAS snapshot and allocate the next human vacancy. Old two-human invitations remain single use. Host-only configuration and START are enforced by applyAction, independently of UI controls.

The existing rules, economy, stock constraints, property ownership, regions, sound and animation systems remain in use. Multi-recipient card payments now persist a continuation when a payer enters debt. Bankruptcy resumes remaining card payments and skips eliminated seats. Trade UI selects among all surviving opponents; unrelated observers cannot cancel someone else's offer. Four player cards use a compact 2×2 grid; three use a spanning final card. Three/four coincident pawns use separate 2×2 positions on all edges/corners.

## Bot AI architecture

`engine/bot/` separates strategies, public-information risk forecasting, property valuation, finance, auctions, trade and the pure `planBotAction(state, seat, rng)` planner. Every proposed action is checked with the existing engine and every executed action goes through applyAction. The planner discards secret shuffled deck queues and command memory before evaluation. It never receives human seat tokens. Public card descriptions are treated as uniformly unknown outcomes, not deck-order knowledge.

Valuation combines purchase price, rent table, forecast visits, monopoly completion, opponent blocking, mortgage cost and cash risk. Forecasting uses the real two-dice sum distribution (1,2,3,4,5,6,5,4,3,2,1 out of 36), public movement/card effects and bounded one/two-roll estimates. It is a heuristic, not an exact full-game Markov solver or Monte Carlo search. Decision randomness is seeded independently from authoritative dice randomness.

## Difficulty differences

| Level | Concrete behavior |
| --- | --- |
| Çok Aptal / very_easy | Frequent seeded purchase mistakes, minimal reserve, inconsistent auction premium, weak price-only trades and random investment/liquidation ordering |
| Aptal / easy | Small reserve, simple price valuation, occasional monopoly awareness and building, generous auction caps |
| Orta / medium | One-roll rent risk, meaningful reserve, completion and return-aware bids/buildings, value-positive trade checks |
| Akıllı / hard | Two-roll exposure and plausible rent spikes, dynamic reserve, monopoly/blocking value, both sides' trade strength, building ROI and scarce-house strategy |

Bots buy/decline, bid/pass, propose/accept/reject trades, build, sell buildings, mortgage/unmortgage, settle debt, declare unavoidable bankruptcy and choose legal jail release methods. Legal liquidation compares income loss for stronger bots; hotel downgrade stock constraints fall back to SELL_ALL_BUILDINGS. A rescuable debtor does not declare bankruptcy. Bots can answer trades during debt, including rescue gifts.

Trade proposals are limited to one per bot turn, remembered by bounded signatures, require actual assets/cash and cannot force a human acceptance. Same-color swaps that merely exchange missing monopoly pieces are excluded. Stronger bots evaluate recipient utility as well as their own. They never repeatedly outbid themselves or close an auction while a human remains eligible.

## Server execution

`server/botRunner.ts` performs at most one due action in an authenticated state request. The client can request state but cannot select a bot action or impersonate a bot seat. The persisted snapshot stores nextAt, step and bounded trade memory; these fields are omitted from public views. Each bot intent has `bot_<version>_<seat>` identity and passes the same compare-and-set commit as human actions. A CAS loser reloads without applying another action in that request. Successful commits use the existing Realtime version broadcast.

Visible clients poll bot games every 650 ms; START immediately resets any longer lobby timer, with a fake-timer regression test; no permanent server worker or resident interval is required. Due times allow dice, walking/landing, auction and trade decisions to be seen. With all humans disconnected/hidden, play pauses and resumes on the next authenticated visible client request. Refresh/server restart preserves persisted progress. Decision work is bounded by four seats, forty tiles and one/two-roll forecasting; no simulation loop is used in production.

## Supabase migration and compatibility

`supabase/migrations/20261026235744_estate_multiplayer_bots.sql` replaces estate_join and estate_rotate_invite without changing their signatures, secret checks or security grants. It preserves RLS and existing tables, rejects token insertion into bot slots and checks version before seat allocation. No bot table, secret rotation or save rewrite is needed. normalizeGameState treats absent kind/joined as joined humans, keeps old maxPlayers and supplies safe defaults. It does not force old rooms to four participants.

**Live migration is assigned to Claude by Furkan.** See [the exact handoff](SUPABASE_CLAUDE_TASK.md). Codex's Supabase account could not access the referenced Estate project and only listed an unrelated hotel project; no live database was changed. The migration must be applied to the environment-verified Estate project for four-human joining to work in production.

## Verification

- npm run lint: passed.
- Full npm test with TZ=Europe/Vienna: 178 files / 1359 tests passed, including 16 multiplayer tests. No tests removed or disabled. Native ESM import guard caught and fixed explicit .js extensions throughout the new server module graph.
- npm run validate:vocabulary: 9 tests passed.
- npm run build: passed.
- Local PostgreSQL/PGlite: 8 checks using real migration functions and SupabaseStore, including concurrent joins, token isolation, command deduplication, RLS/anon denial and secret rejection. PGlite is an external test runtime, not an app dependency.
- Existing two-human e2e regression: all 19 checks passed (including building, mortgage, reload, winner).
- Chromium multi-context e2e: 9 checks for four humans, 2 humans + 2 bots, 1 human + 3 bots, shared snapshots, rent, auction, third-opponent trade, refresh, autonomous bot turns and final survivor.
- Four-player responsive DOM tests: 36 layouts across 320/360/375/390/402/430/440/768/1024 px and all four maps, glyph bounds, adjacent labels, prices, pawn/building containment, slider open/close/keyboard/fit and camera/manual zoom. All 40 tiles checked with coincident pawns, reduced motion and resize/pan anchors.

Commands and logs are reproducible with scripts/estate-bot-tournament.mjs, estate-multiplayer-e2e.mjs, estate-postgres-check.mjs and estate-responsive.mjs. Browser scripts accept ESTATE_BROWSER_EXECUTABLE; the SQL check accepts ESTATE_PGLITE_MODULE. Do not mistake browser contexts for physical devices.

## Tournament results

300 seeds, difficulty rotated across all four seats, independent seeded dice and decisions, unchanged authoritative rules. Offline-only fixture converts the host to a bot after legal START; production never creates a bot-only room. Cap: 12,000 actions. JSON: [tournament-300.json](multiplayer/tournament-300.json).

| Level | Wins | Share of completed games | Buildings | Bids | Accepted trades |
| --- | ---: | ---: | ---: | ---: | ---: |
| Çok Aptal | 5 | 1.7% | 1079 | 3260 | 812 |
| Aptal | 56 | 18.7% | 2490 | 7897 | 2083 |
| Orta | 101 | 33.7% | 5537 | 7778 | 1340 |
| Akıllı | 138 | 46.0% | 7878 | 7467 | 1202 |

All 300 games finished; none reached the action budget. Zero invalid actions and zero no-action deadlocks. Mean length 636 actions; 129 seconds total simulation time on this host. Maximum observed decision 102.7 ms, including host scheduling/GC. These wall-clock values are not phone benchmarks. Hard's approximate 95% binomial interval is 40.4–51.6%, comfortably above equal-share 25%; the seeded benchmark is evidence of a stronger policy, not a guarantee for an individual game. Mean sampled cash is reported in JSON and is not itself a quality score (the weakest policy hoards cash while losing).

Buy threshold (2026-10-28): medium/hard bots buy when the estimated value is at least 70 % of the price (was 90 %). With one opponent the old threshold declined ~80 % of offers, so nearly every street went to auction and the same bot often won it for a few lira. Offer acceptance in 2-player games went from 18–20 % to 54–57 %; auctions roughly halved. Hard still wins most (previous run: 154 wins, 51.5 %).

## Accessibility, performance and limitations

Existing reduced motion, slider ARIA/keyboard/Escape, 3D CSS/SVG pieces, maps, premium sound/volume and zoom preferences remain. New controls have labels, bots never show false offline status, and polling is deduplicated and stopped on unmount. No AI SDK, WebGL or production dependency was added; the planner is not imported into the browser bundle. The bot indicator uses existing state and does not create an animation render loop.

Real iOS Safari, physical multi-device networking, low-power phone performance, live Supabase Realtime and the production migration remain to be verified. No per-level chat spam was added; existing events plus a compact thinking indicator communicate bot actions. The game remains deliberately Turkish, consistent with its existing independent UI.

## Screenshots

![Four human players at 402px](multiplayer/four-humans.webp)
![Two humans and two bots](multiplayer/2-human-bots.webp)
![One human and three bots](multiplayer/1-human-bots.webp)
![Four coincident 3D pawns at 402px](multiplayer/four-pawns-402.webp)
