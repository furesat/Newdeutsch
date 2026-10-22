st: stable
phase: split
last: "#258 merged; B1 exam rewrite phase 1: Codex engine ported, hand-written B1 tests 1–2 + content guards"
chg:
- f: src/content/{goetheB1,goetheB1Build,goetheB1Test01,goetheB1Test02}.ts
  a: add
  n: hand-written tests (buildB1 spec, explicit answers, paraphrased keys); generated content of codex/goethe-b1-20-visual-exams not taken
- f: src/lib/goetheB1.ts, src/features/goethe/{GoetheB1,PlayButton,copyB1}.ts*, src/pages/Exam.tsx, src/store/useStore.ts, src/types/progress.ts, landing/pageMeta
  a: add
  n: engine ported unchanged; landing exams 31
- f: src/test/goethe-b1-content.test.ts
  a: test
  n: no 6-word copy in correct answers / ad situations, no reuse across tests, spread keys (failed 21× on old content first)
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
- c: "human German teacher reads B1 tests 1–2"
  r: skip — to verify
pr: "one PR at a time on main; merge when CI + Codex review are clean (owner rule 2026-10-20). #209–#258 merged"
next:
- "B1 rewrite phase 2+: tests 3–4, 5–6, … (two per PR) in src/content/goetheB1TestNN.ts; add to GOETHE_B1_TESTS, raise LANDING_STATS.exams; photo cell only when the atlas cell matches the topic (docs/GOETHE_B1.md)"
- "Teacher-review key pass is complete (A1/A2/B1/C1 lessons + tests, Goethe A1/A2). Remaining items need a human German teacher (TEACHER_REVIEW.md: estMinutes, exam-word blocks, gold-standard lessons, reading/listening variety)"
- "Owner (2026-10-21: Supabase MCP only sees project meinhotel, not the app project neodeutsch (lgdwdovhjdjloswrydvv, VITE_SUPABASE_URL) — SQL not applied; Vercel prod has GEMINI_* set, LAB_ACCESS_CODE unset (open mode)): apply 0004 + 0005 SQL after review, live Supabase audit, decide LAB_ACCESS_CODE, song licences or VITE_SONGS_AUDIO=off, face consents, lawyer review of /datenschutz, make CI required on main"
- "Package 16 gold-standard lessons + 24 reading/listening variety: need a German teacher review"
- "Codex branch codex/goethe-b1-20-visual-exams (#192) stays untouched; its content is superseded by the hand-written tests — owner may close #192"
- "Live check of lesson AI feedback once GEMINI_* is set; Sprachdetektiv evidence only if its cases get linked to course words"
- "Wortsuche WIP stays on claude/games-wortsuche — do not touch game branches"
- "PAUSED by owner: IT-Techniker Akademie Modul 7"
avoid:
- "Only add grammatical combinations (passen needs a subject: Freitag or es — Codex #248)"
- "When adding alts on two axes (word choice × word order), add every combination: alts match whole strings (Codex #247)"
- "Never stack PRs; never merge in parallel"
- "No live Supabase / Vercel production / user data / API changes without approval"
- "Never compare MC answers by display position; never delete quizScores history"
- "Self-report, AI, hints, games, Hata Defteri re-checks never count as mastery (isValidForMastery)"
- "Learner texts and recordings stay on the device (outputs local + backup only; recordings page-only)"
