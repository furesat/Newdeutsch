st: stable
phase: done
last: "Tek beyin phase 3 (docs/LEARNING_WORLD_PLAN.md §2.3): write side — every learning write in db.ts reports one in-memory event (src/lib/brain/events.ts reportLearning/onLearning); home SessionPlanCard rebuilds on events (useLearningVersion, debounced); word nodes link to content vocab ids v:<moduleId>:<slug> (refs, Brain.byRef, wordForRef; cards.ts vocabCardId shared); game evidence (game:<kind>:<id|word>) feeds word nodes as signal 'game', weighted 0.8"
chg:
- f: src/lib/brain/{events,model}.ts, src/lib/brain/events.test.ts, src/lib/db.ts, src/lib/cards.ts, src/features/home/SessionPlanCard.tsx
  a: add
  n: "no record format change, no migration; listeners can't break writers; unresolvable game ids create no word; exam-practice mistakes stay in Hata Defteri unless their ref is a lesson"
- f: docs/LEARNING_WORLD_PLAN.md, AGENTS.md, .ai/MAP.md
  a: docs
  n: "phase 3 done, phase 4 next"
vfy:
- c: "npm run lint; npm test; npm run validate:vocabulary; npm run build"
  r: pass
next: ["LEARNING_WORLD_PLAN §2 phase 4: journey work contexts + optional on-device appointment → plan picks a scene", "then §1 Lebendiges Wien (2.5D SVG district)", "then §3 Sprachmelodie", "optional: Estate Wars English; native-speaker read of German board/card/log texts"]
avoid: ["never send learning events off the device", "do not change kv record formats for the brain (read-only merge)", "do not apply DB changes to the hotel Supabase project", "pkill -f vitest kills the shell"]
