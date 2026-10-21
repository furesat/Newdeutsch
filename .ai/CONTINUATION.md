st: stable
phase: split
last: "#252 merged (B1 package); Goethe package: A1 tests 2/5/6 + A2 test 3 statements reworded so one answer is clearly right; A2 mock test 4 needs reordered (keys pointed at the wrong floor)"
chg:
- f: src/content/{goetheA1Test02,goetheA1Test05,goetheA1Test06,goetheA2Test03,goetheA2Expansion}.ts
  a: fix
  n: ambiguous Hören/Lesen statements reworded, a2-4 floor keys fixed
- f: src/test/goethe-keys.test.ts, docs/TEACHER_REVIEW.md
  a: add
  n: guard test (written first); teacher log rows Goethe A1/A2
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
pr: "one PR at a time on main; merge when CI + Codex review are clean (owner rule 2026-10-20). #209–#252 merged"
next:
- "Queued branches, one PR at a time: claude/edu-45-a1-keys (A1/A2 fill-in alts), then claude/edu-46-c1-test-keys (C1 test + lesson keys); merge main into each before opening"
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
