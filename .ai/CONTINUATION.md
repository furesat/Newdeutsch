st: stable
phase: done
last: "Lebendiges Wien phase 3 (second step): in the neighbourhood view every dialogue block plays inside the module building interior (src/features/district/{DialogueInterior,InteriorSlot}.tsx, lazy): kind-specific interior, Vienna sky in the window, speakers with gender + role props, tapped/focused line's speaker highlighted; interior.aria TR/DE/EN; lesson scene merged (#326)"
chg:
- f: src/features/district/{DialogueInterior,InteriorSlot}.tsx, src/features/lesson/blocks.tsx, src/pages/LessonPage.tsx, src/index.css, src/i18n/{tr,de,en}.ts
  a: add
  n: "DialogueBlockView gets moduleId; list view unchanged; decoration only (text/audio/pronunciation untouched); no route/SEO change"
- f: src/test/dialogue-interior.test.tsx
  a: add
  n: "list view no interior; map view speakers + highlight follows tapped line; every building kind renders"
- f: docs/LEARNING_WORLD_PLAN.md, .ai/MAP.md
  a: docs
  n: "§1.3 second step done"
vfy:
- c: "npm run lint; npm test; npm run validate:vocabulary; npm run build"
  r: pass
- c: "Chromium static render of all 19 interiors"
  r: pass
next: ["§1.3 next: scenes for other blocks (reading, speaking)", "§1.4 NPCs (Gespräch Live in the building, brain level + recent errors in the system prompt)", "then §3 Sprachmelodie", "optional: live weather needs a separate decision (key/cost)"]
avoid: ["no brand names on buildings (no Billa etc.)", "keep the list view as the accessible default", "never store notes/names with appointments", "never send learning events off the device", "do not apply DB changes to the hotel Supabase project", "pkill -f vitest kills the shell"]
