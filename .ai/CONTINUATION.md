st: stable
phase: split
last: "#249 merged (m14; Codex: gereist/fotografiert, two-sentence intro, um sieben without Uhr; digits for (saat) items stay wrong by design); m00 alts: Entschuldigen Sie, Anlamadım"
chg:
- f: src/content/foundations.ts
  a: fix
  n: alts for natural correct answers in m00 lessons and test
- f: src/test/m00-accepted-answers.test.ts, docs/TEACHER_REVIEW.md
  a: add
  n: guard test (written first, failed 1/2 before the fix); teacher log row m00
vfy:
- c: "npm run lint / npm test (842) / npm run validate:vocabulary / npm run build"
  r: pass
pr: "one PR at a time on main; merge when CI + Codex review are clean (owner rule 2026-10-20). #209–#234 merged"
next:
- "Next teacher-review PR: A2 a2-m01–a2-m13 as one package (branch claude/edu-42-a2m01-alts ready), then B1 (same checks, include dialogue blanks: keys, natural alts, load)"
- "Owner: apply 0004 + 0005 SQL after review, live Supabase audit, decide LAB_ACCESS_CODE, song licences or VITE_SONGS_AUDIO=off, face consents, lawyer review of /datenschutz, make CI required on main"
- "Package 16 gold-standard lessons + 24 reading/listening variety: need a German teacher review"
- "Package 26: read-only review of codex/goethe-b1-20-visual-exams (do not push there)"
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
