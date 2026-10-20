st: stable
phase: split
last: "Glücksrad sounds + shared game sound engine (src/features/games/sound.ts)"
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
- "On 'devam': next game in order — Galgenmännchen (Gochi Hand, German hints, article after solving) → Wortsuche (timed/untimed) → Kreuzworträtsel (TR/DE clues) → Millionär (A1→C1, jokers, level rewards) → Sprachstadt (city, characters answer in German, speaking/listening) → Wortjäger (falling words, lives, speed, A1–B2)"
- "Per game: own sound set in src/features/games/<id>/sounds.ts on ../sound.ts (tone/noise/bus, respect mute) + mute button; src/features/games/<id>/{logic.ts,<Name>.tsx}, add to GAMES map in src/pages/GamePlay.tsx, set status 'ready' in catalog.ts, copy keys tr/de/en in copy.ts, tests"
- "PAUSED by owner — do not start until asked: IT-Techniker Akademie Modul 7 IT-Deutsch (scope in docs/IT_ACADEMY.md)"
- "Owner action: run supabase/migrations/0003_academy.sql + insert own academy_members row"
avoid:
- "Words only from structured dictionary entries with Turkish meaning (wordBank.ts) — never split prose"
- "No fake pronunciation scores; hide bonus when recognition unsupported"
