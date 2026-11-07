st: stable
phase: done
last: "Lebendiges Wien: floating 3D emblem per building (src/features/district/emblems.tsx — Melange cup, Vienna coat of arms, Schnitzel, Brezel, Trafik newspaper …; no brand logos, no Red Cross emblem: Ordination plate now Dr. med.); reduced motion stops the float; Lebendiges Wien phase 1 merged (#323)"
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
