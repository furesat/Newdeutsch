st: stable
phase: split
last: "Teacher review PRs #233 (recall article) and #234 (answer typography) merged; m01-l1 load: address words moved to m01-l2; log in docs/TEACHER_REVIEW.md. Work one PR at a time, merge when green (owner rule)"
chg:
- f: src/content/modules/m01.ts
  a: edit
  n: m01-l1 lighter — die Anrede / der Herr / die Dame moved to m01-l2 (same module → card ids unchanged); l1 block renamed "Dilekler & nezaket kalıpları"; progress.wordsLearned may count these 3 twice for learners who did l1 before (approximate counter, accepted)
- f: docs/TEACHER_REVIEW.md
  a: docs
  n: teacher review log (placement keys, recall article #233, answer typography #234, m01-l1 load); open items for a human teacher
vfy:
- c: "npm run lint / npm test (788) / npm run validate:vocabulary / npm run build"
  r: pass
pr: "one PR at a time on main; merge when CI + Codex review are clean (owner rule 2026-10-20). #209–#234 merged"
next:
- "Next teacher-review PR: m01-l3 / module test alts (Türkei. Ich wohne… / und wohne…, etwas Deutsch, Wo wohnen Sie)"
- "Owner: apply 0004 + 0005 SQL after review, live Supabase audit, decide LAB_ACCESS_CODE, song licences or VITE_SONGS_AUDIO=off, face consents, lawyer review of /datenschutz, make CI required on main"
- "Package 16 gold-standard lessons + 24 reading/listening variety: need a German teacher review"
- "Package 26: read-only review of codex/goethe-b1-20-visual-exams (do not push there)"
- "Optional: game evidence for Glücksrad/Sprachdetektiv; AI feedback for lesson writing (A1/B1 contexts)"
- "Wortsuche WIP stays on claude/games-wortsuche — do not touch game branches"
- "PAUSED by owner: IT-Techniker Akademie Modul 7"
avoid:
- "Never stack PRs; never merge in parallel"
- "No live Supabase / Vercel production / user data / API changes without approval"
- "Never compare MC answers by display position; never delete quizScores history"
- "Self-report, AI, hints, games, Hata Defteri re-checks never count as mastery (isValidForMastery)"
- "Learner texts and recordings stay on the device (outputs local + backup only; recordings page-only)"
