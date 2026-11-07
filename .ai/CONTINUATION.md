st: stable
phase: done
last: "Lebendiges Wien phase 1 (docs/LEARNING_WORLD_PLAN.md §1.1): Curriculum 'Liste / Mahalle' toggle (device pref deutschweg:curriculum-view, default list); lazy src/features/district/District.tsx draws a 2.5D SVG night street, one building per A1/A2/B1/EN-A1 module (German signs, no brand names), 12 windows lit by src/lib/brain/district.ts moduleLight (completion + brain strength; reading alone ≤ 60 %, finished ≥ 85 % + AT flag), locked buildings dimmed, each building a labelled link to /module/:id"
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
next: ["LEARNING_WORLD_PLAN §1 phase 2: time of day / season from the device clock + Vienna calendar (no weather service without a separate decision)", "§1.3 lesson inside the building scene", "then §3 Sprachmelodie", "optional: Estate Wars English; native-speaker read of German board/card/log texts"]
avoid: ["no brand names on buildings (no Billa etc.)", "keep the list view as the accessible default", "never store notes/names with appointments", "never send learning events off the device", "do not apply DB changes to the hotel Supabase project", "pkill -f vitest kills the shell"]
