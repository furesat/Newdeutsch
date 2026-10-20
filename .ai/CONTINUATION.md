st: stable
phase: split
last: "Wortschatz (Kelime Hazinesi) game: SRS rounds, 5 stages, article swipe, Eselsbrücke, duels, Wien bei Nacht map, chest + album, Tagesschatz, Der Prüfer, home Play button"
chg:
- f: src/features/games/wortschatz/*, src/features/games/sounds/{wortschatz,tracks}.ts, src/test/games-wortschatz.test.tsx
  a: add
  n: game on the app's SRS vocab cards; progress kv wortschatz:<profileId>
- f: src/features/native/NativeHome.tsx, src/pages/Dashboard.tsx, src/i18n/*, src/lib/db.ts
  a: edit
  n: "▶ Oyna" next to today's review cards; profile delete clears wortschatz store
vfy:
- c: "npm test / npm run lint / npm run build"
  r: pass
- c: "Chromium 390 tr / 1440 de (menu, all question kinds, swipe, Eselsbrücke, end + chest, map)"
  r: pass
next:
- "Next game: Wortsuche — WIP on branch claude/games-wortsuche (logic.ts, copy keys ws_*, OCEAN track); finish UI there (rebase on main first), then Kreuzworträtsel → Millionär → Sprachstadt → Wortjäger"
- "Merge rule (owner, 2026-10-20): merge only when a whole product/game is finished, then move to the next"
- "Optional (owner): real CC0 sample packs (e.g. Kenney) on a branch → wire as sample layer on top of the synth engine"
- "Owner: add https://www.deutschda.org/app to Supabase Auth redirect URLs"
- "PAUSED by owner — do not start until asked: IT-Techniker Akademie Modul 7 IT-Deutsch (scope in docs/IT_ACADEMY.md)"
- "Owner action: run supabase/migrations/0003_academy.sql + insert own academy_members row"
avoid:
- "Never use real people (e.g. TV hosts) as characters — the show host is the fictional Herr Glitzer"
- "Words only from structured dictionary entries with Turkish meaning (wordBank.ts / wortschatz/words.ts) — never split prose"
- "No fake pronunciation scores; hide bonus when recognition unsupported"
- "Wortschatz: keep card ids identical to cardFromVocabItem (shared SRS pool); one stage per word per day"
