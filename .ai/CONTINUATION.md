st: stable
phase: done
last: "#260 merged (B1 tests 3–15); B1 tests 16–20 hand-written from Codex cases 16–20 — B1 bank complete (20)"
chg:
- f: src/content/goetheB1Test16..20.ts, src/content/goetheB1.ts
  a: add
  n: own texts/scripts/ads/letters/tasks in the official B1 layout; item words checked against Goethe A1–B1 word lists (offline, lists not committed)
- f: src/features/landing/stats.ts
  a: edit
  n: exams 49 (6 A1 + 23 A2 + 20 B1)
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
- c: "human German teacher reads B1 tests"
  r: skip — to verify
pr: "one PR at a time on main; merge when CI + Codex review are clean (owner rule 2026-10-20). #209–#260 merged"
next:
- "Teacher-review key pass is complete (A1/A2/B1/C1 lessons + tests, Goethe A1/A2/B1). Remaining items need a human German teacher (TEACHER_REVIEW.md: estMinutes, exam-word blocks, gold-standard lessons, reading/listening variety); B1 dialogues use one voice"
- "Owner (2026-10-21: Supabase MCP only sees project meinhotel, not the app project neodeutsch (lgdwdovhjdjloswrydvv, VITE_SUPABASE_URL) — SQL not applied; Vercel prod has GEMINI_* set, LAB_ACCESS_CODE unset (open mode)): apply 0004 + 0005 SQL after review, live Supabase audit, decide LAB_ACCESS_CODE, song licences or VITE_SONGS_AUDIO=off, face consents, lawyer review of /datenschutz, make CI required on main"
- "Codex branch codex/goethe-b1-20-visual-exams (#192) stays untouched; its content is fully superseded — owner may close #192"
- "Wortsuche WIP stays on claude/games-wortsuche — do not touch game branches"
- "PAUSED by owner: IT-Techniker Akademie Modul 7"
avoid:
- "Never copy official Goethe texts or questions — layout only"
- "Never stack PRs; never merge in parallel"
- "No live Supabase / Vercel production / user data / API changes without approval"
- "Never compare MC answers by display position; never delete quizScores history"
- "Self-report, AI, hints, games, Hata Defteri re-checks never count as mastery (isValidForMastery)"
- "Learner texts and recordings stay on the device (outputs local + backup only; recordings page-only)"
