st: stable
phase: split
last: "#255 merged (C1 keys); package 26: read-only teacher review of codex/goethe-b1-20-visual-exams — keys correct, but verbatim statements/options and texts repeated across all 20 tests; not merge-ready as 20 mock exams"
chg:
- f: docs/GOETHE_B1_BRANCH_REVIEW.md, docs/TEACHER_REVIEW.md
  a: docs
  n: findings with counts + fix list (paraphrase statements, own Hausordnung/tour/clips/no-match per test, plausible distractors, guard tests)
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
pr: "one PR at a time on main; merge when CI + Codex review are clean (owner rule 2026-10-20). #209–#255 merged"
next:
- "Teacher-review key pass is complete (A1/A2/B1/C1 lessons + tests, Goethe A1/A2). Remaining items need a human German teacher (TEACHER_REVIEW.md: estMinutes, exam-word blocks, gold-standard lessons, reading/listening variety)"
- "Owner: apply 0004 + 0005 SQL after review, live Supabase audit, decide LAB_ACCESS_CODE, song licences or VITE_SONGS_AUDIO=off, face consents, lawyer review of /datenschutz, make CI required on main"
- "Package 16 gold-standard lessons + 24 reading/listening variety: need a German teacher review"
- "Package 26 done (docs/GOETHE_B1_BRANCH_REVIEW.md): B1 branch needs a content rewrite by its author before merging; do not push there"
- "Optional: game evidence for Glücksrad/Sprachdetektiv; AI feedback for lesson writing (A1/B1 contexts)"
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
