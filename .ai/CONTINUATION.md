st: stable
phase: split
last: "#256 merged (B1 branch review); Glücksrad rounds now record game evidence (recognition with letter cues, never mastery); Sprachdetektiv left out — its cases are not course words"
chg:
- f: src/features/games/{learningEvents.ts,gluecksrad/Gluecksrad.tsx}
  a: add
  n: kind 'wheel' → game:wheel:<word>, vocabulary-recognition, assistance hint; recorded once per finished round (not the final)
- f: src/test/games-evidence.test.ts
  a: test
  n: wheel mapping (written first, failed before the change)
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
pr: "one PR at a time on main; merge when CI + Codex review are clean (owner rule 2026-10-20). #209–#256 merged"
next:
- "Teacher-review key pass is complete (A1/A2/B1/C1 lessons + tests, Goethe A1/A2). Remaining items need a human German teacher (TEACHER_REVIEW.md: estMinutes, exam-word blocks, gold-standard lessons, reading/listening variety)"
- "Owner: apply 0004 + 0005 SQL after review, live Supabase audit, decide LAB_ACCESS_CODE, song licences or VITE_SONGS_AUDIO=off, face consents, lawyer review of /datenschutz, make CI required on main"
- "Package 16 gold-standard lessons + 24 reading/listening variety: need a German teacher review"
- "Package 26 done (docs/GOETHE_B1_BRANCH_REVIEW.md): B1 branch needs a content rewrite by its author before merging; do not push there"
- "Optional: AI feedback for lesson writing (A1/B1 contexts) — needs a FeedbackTask context per level and live Gemini check; Sprachdetektiv evidence only if its cases get linked to course words"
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
