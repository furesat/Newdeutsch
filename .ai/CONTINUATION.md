st: stable
phase: done
last: "Tek beyin phase 4 (docs/LEARNING_WORLD_PLAN.md §2.4): /path 'Yaklaşan randevular' (kind + date only, max 5, in journey kv, not cloud); src/lib/brain/scenes.ts pickScene → appointment within 7 days picks the matching lesson of the active course (rehearsal), else work context phone/email/meeting → unfinished lesson; planSession scene block after mistakes (4 min, speak reserved, no duplicate lesson); plan.scene*/plan.appt.*/plan.when.*/appt.* TR/DE/EN"
chg:
- f: src/types/journey.ts, src/lib/journey.ts, src/lib/brain/{scenes,plan}.ts, src/features/journey/Appointments.tsx, src/pages/Path.tsx, src/features/home/SessionPlanCard.tsx, src/i18n/{tr,de,en}.ts
  a: add
  n: "normalizeJourney keeps only valid kind/date, dedupes, sorts, caps 5; past appointments hidden and dropped on next save; scene lesson ids hand-picked, guard: exactly one per course per kind/context"
- f: src/lib/brain/scenes.test.ts, src/test/{appointments,session-plan-card}.test.tsx
  a: add
  n: "scene selection, plan order, UI add/remove, plan label"
- f: docs/LEARNING_WORLD_PLAN.md, AGENTS.md, .ai/MAP.md
  a: docs
  n: "§2 (tek beyin) complete; next §1 Lebendiges Wien"
vfy:
- c: "npm run lint; npm test; npm run validate:vocabulary; npm run build"
  r: pass
next: ["LEARNING_WORLD_PLAN §1 phase 1: static 2.5D SVG district (Bäckerei, Billa, Magistrat, Hausarzt, Bahnhof, Hotel-Lobby), buildings ↔ modules, lights from brain strength, curriculum list stays", "then §3 Sprachmelodie", "optional: Estate Wars English; native-speaker read of German board/card/log texts"]
avoid: ["never store notes/names/patient/employer data with appointments", "never send learning events off the device", "do not change kv record formats for the brain beyond optional fields", "do not apply DB changes to the hotel Supabase project", "pkill -f vitest kills the shell"]
