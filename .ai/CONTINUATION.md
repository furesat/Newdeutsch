st: stable
phase: split
last: "#257 merged (Glücksrad evidence); lesson writing tasks get optional AI feedback at the lesson level (context lesson + A1/A2/B1)"
chg:
- f: src/lib/labFeedback.ts, api/lab-feedback.ts, src/features/lesson/WritingTask.tsx, src/i18n/{tr,de,en}.ts
  a: add
  n: AiFeedback under the self-checked text; level from the task key; only on request; hidden when AI is off
- f: src/lib/labFeedback.test.ts, src/test/writing-task.test.tsx
  a: test
  n: prompt per level, level from key, button only when AI configured (written first, 3 failed before)
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
- c: "live Gemini lesson feedback"
  r: skip — to verify
pr: "one PR at a time on main; merge when CI + Codex review are clean (owner rule 2026-10-20). #209–#257 merged"
next:
- "Teacher-review key pass is complete (A1/A2/B1/C1 lessons + tests, Goethe A1/A2). Remaining items need a human German teacher (TEACHER_REVIEW.md: estMinutes, exam-word blocks, gold-standard lessons, reading/listening variety)"
- "Owner (2026-10-21: Supabase MCP only sees project meinhotel, not the app project neodeutsch (lgdwdovhjdjloswrydvv, VITE_SUPABASE_URL) — SQL not applied; Vercel prod has GEMINI_* set, LAB_ACCESS_CODE unset (open mode)): apply 0004 + 0005 SQL after review, live Supabase audit, decide LAB_ACCESS_CODE, song licences or VITE_SONGS_AUDIO=off, face consents, lawyer review of /datenschutz, make CI required on main"
- "Package 16 gold-standard lessons + 24 reading/listening variety: need a German teacher review"
- "Package 26 done (docs/GOETHE_B1_BRANCH_REVIEW.md): B1 branch needs a content rewrite by its author before merging; do not push there"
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
