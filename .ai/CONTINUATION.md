st: stable
phase: done
last: "Landing: function-matched icon/arrow animations (li-* CSS) + travelling dot on the A1 → C1 path; reduced-motion safe"
chg:
- f: src/index.css
  a: edit
  n: "li-* keyframes/classes + li-travel-x/y; prefers-reduced-motion disables all"
- f: src/pages/Landing.tsx, src/features/landing/ArtikelDemo.tsx
  a: edit
  n: "icons get li-* classes (FEATURE_ANIM/FOR_ANIM/PRIVACY_ANIM), staggered --li-delay"
- f: docs/IT_ACADEMY.md
  a: docs
  n: "Modul 7 noted as paused by owner with planned scope"
vfy:
- c: "npm test"
  r: pass
- c: "npm run lint"
  r: pass
- c: "npm run build"
  r: pass
- c: "Chromium /welcome 390 tr, 1440 de, 390 en reduced motion"
  r: pass
seo: "no route/meta change; landing H1/meta/JSON-LD untouched"
next:
- "PAUSED by owner — do not start until asked: IT-Techniker Akademie Modul 7 Professionelles IT-Deutsch (scope in docs/IT_ACADEMY.md → Pending)"
- "Owner: run supabase/migrations/0003_academy.sql and insert own academy_members row (docs/IT_ACADEMY.md)"
- "Still open from before: B1-specific Goethe exam engine + 20 original exams (docs/GOETHE_A2_EXPANSION.md)"
avoid:
- "Never import src/academy/content from client code (guard test); never add academy membership writes to the app"
- "Landing animations must stay CSS-only and respect prefers-reduced-motion"
- "No fake pronunciation scores; AI feedback labelled as estimate"
- "Before public launch restore LAB_ACCESS_CODE; open mode exposes Azure/Gemini quota"
- "API relative runtime imports end in .js; no @ aliases in shared server code"
- "New UI copy requires TR/DE/EN; German task text stays German"
- "Speaking Lab keeps du/ihr; academy customers and exam tasks use Sie"
