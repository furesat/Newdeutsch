st: stable
phase: done
last: "#261 merged (B1 tests 16–20); B1 listening reads one voice per speaker; B1 tests 1–20 read through (Teil 4 agreement overlaps removed, letter layout)"
chg:
- f: src/lib/dialogueTurns.ts, src/features/goethe/{audio.ts,GoetheB1.tsx}, src/lib/speechPlayer.ts, src/content/speakerGenders.ts
  a: add
  n: per-speaker Azure voices for "Name: …" scripts (labels not spoken, prefetch), transcripts one turn per line
- f: src/content/goetheB1Test01..20.ts
  a: fix
  n: Teil 4 statements fit exactly one speaker; letters in letter layout
- f: src/test/goethe-dialogue-voices.test.ts, docs/{GOETHE_B1,TEACHER_REVIEW}.md, AGENTS.md
  a: add
  n: guard + docs
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
- c: "live Azure multi-voice playback on the site"
  r: skip — to verify
- c: "human German teacher reads B1 tests"
  r: skip — to verify
pr: "one PR at a time on main; merge when CI + Codex review are clean (owner rule 2026-10-20). #209–#261 merged"
next:
- "Teacher-review key pass is complete (A1/A2/B1/C1 lessons + tests, Goethe A1/A2/B1). Remaining items need a human German teacher (TEACHER_REVIEW.md: estMinutes, exam-word blocks, gold-standard lessons, reading/listening variety)"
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
