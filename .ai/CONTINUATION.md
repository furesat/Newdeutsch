st: stable
phase: split
last: "App home moved to /app, / always landing; sound board removed from hub"
chg:
- f: src/features/games/**, src/pages/{Games,GamePlay}.tsx, src/App.tsx, src/lib/pageMeta.ts, src/components/Layout.tsx, src/pages/More.tsx, src/i18n/*, src/index.css
  a: add
  n: hub + Glücksrad; other games status 'soon' in catalog.ts
vfy:
- c: "npm test / npm run lint / npm run build"
  r: pass
- c: "Chromium 390 tr / 1440 de / 390 en"
  r: pass
next:
- "Then: richer sound engine (reverb, instruments) + every game's sound set; integrate codex/sprachdetektiv game; then Wortsuche"
- "Owner: add https://www.deutschda.org/app to Supabase Auth redirect URLs"
- "On 'devam': next game in order — Wortsuche (timed/untimed) → Kreuzworträtsel (TR/DE clues) → Millionär (A1→C1, jokers, level rewards) → Sprachstadt (city, characters answer in German, speaking/listening) → Wortjäger (falling words, lives, speed, A1–B2)"
- "Per game: use the ready sound set in src/features/games/sounds/<id>.ts (already built) (tone/noise/bus, respect mute) + mute button; src/features/games/<id>/{logic.ts,<Name>.tsx}, add to GAMES map in src/pages/GamePlay.tsx, set status 'ready' in catalog.ts, copy keys tr/de/en in copy.ts, tests"
- "PAUSED by owner — do not start until asked: IT-Techniker Akademie Modul 7 IT-Deutsch (scope in docs/IT_ACADEMY.md)"
- "Owner action: run supabase/migrations/0003_academy.sql + insert own academy_members row"
avoid:
- "Never use real people (e.g. TV hosts) as characters — the show host is the fictional Herr Glitzer"
- "Words only from structured dictionary entries with Turkish meaning (wordBank.ts) — never split prose"
- "No fake pronunciation scores; hide bonus when recognition unsupported"
