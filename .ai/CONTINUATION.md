st: stable
phase: done
last: "Lebendiges Wien phase 2: the district follows Vienna time (Europe/Vienna) and season — src/lib/brain/sky.ts skyFor (dawn/day/dusk/night from approximate monthly sunrise/sunset, meteorological seasons, Advent 1–24 Dec, New Year 31 Dec evening + 1 Jan); src/features/district/SkyScene.tsx sky gradient, sun/moon/clouds/stars, seasonal street trees, snowfall, Advent lights, fireworks; viertel.now/phase/season/event TR/DE/EN; emblems (#324) and buildings (#323) merged"
chg:
- f: src/lib/brain/district.ts, src/features/district/{District,buildings}.tsx, src/pages/Curriculum.tsx, src/index.css, src/i18n/{tr,de,en}.ts
  a: add
  n: "each building kind has its own architecture (buildings.tsx: facades drawn flat and mapped onto iso faces); curriculum.view*/viertel.* keys TR/DE/EN; no new route, no SEO change (curriculum app-internal)"
- f: src/lib/brain/district.test.ts, src/test/district.test.tsx
  a: add
  n: "every module has a building; light rules; toggle + links + remembered view"
- f: docs/LEARNING_WORLD_PLAN.md, AGENTS.md, .ai/MAP.md
  a: docs
  n: "§1.1 done"
vfy:
- c: "npm run lint; npm test; npm run validate:vocabulary; npm run build"
  r: pass
- c: "Chromium 320 tr / 390 de / 1280 en /curriculum map view"
  r: pass (15 links, no overflow, no page errors)
next: ["LEARNING_WORLD_PLAN §1.3: lesson blocks play inside the building scene", "§1.4 NPCs (Gespräch Live in the building, brain level + recent errors in the system prompt)", "then §3 Sprachmelodie", "optional: live weather needs a separate decision (key/cost)"]
avoid: ["no brand names on buildings (no Billa etc.)", "keep the list view as the accessible default", "never store notes/names with appointments", "never send learning events off the device", "do not apply DB changes to the hotel Supabase project", "pkill -f vitest kills the shell"]
