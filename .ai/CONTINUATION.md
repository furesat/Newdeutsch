st: stable
phase: split
last: "Teacher review PRs #233 (recall article) and #234 (answer typography) merged; m01-l1 load: address words moved to m01-l2; log in docs/TEACHER_REVIEW.md. Work one PR at a time, merge when green (owner rule)"
chg:
- f: docs/EDUCATION_ROADMAP.md
  a: docs
  n: 26 packages with status; update the row with each PR
- f: src/lib/{evidence,objectives,outputs,mcShuffle,placement,nextActivity,recall,transfer,learningMetrics,contentRights}.ts
  a: add
  n: learning backbone; see .ai/MAP.md "learning"
- f: api/_quota.ts, supabase/migrations/{0004_lock_device_tables,0005_ai_usage}.sql
  a: auth
  n: per-user AI quota + device-table lock-down — migration files NOT applied
- f: src/pages/Privacy.tsx (/datenschutz), docs/{CONTENT_RIGHTS,ACCESSIBILITY,SUPABASE_HARDENING}.md, .github/workflows/ci.yml
  a: add
  n: privacy draft, rights manifest + VITE_SONGS_AUDIO switch, a11y scan (npm run a11y), CI
vfy:
- c: "npm run lint / npm test / npm run validate:vocabulary / npm run build"
  r: pass
- c: "manual screen reader / real iPhone / live Supabase RLS"
  r: skip — to verify
pr: "stacked chain #209 ← #210 ← … ← #231; owner must approve merges (merge in order, starting with #209)"
next:
- "Owner: apply 0004 + 0005 SQL after review, live Supabase audit, decide LAB_ACCESS_CODE, song licences or VITE_SONGS_AUDIO=off, face consents, lawyer review of /datenschutz, make CI required on main"
- "Package 16 gold-standard lessons + 24 reading/listening variety: need a German teacher review"
- "Package 26: read-only review of codex/goethe-b1-20-visual-exams (do not push there)"
- "Optional: game evidence for Glücksrad/Sprachdetektiv; AI feedback for lesson writing (A1/B1 contexts)"
- "Wortsuche WIP stays on claude/games-wortsuche — do not touch game branches"
- "PAUSED by owner: IT-Techniker Akademie Modul 7"
avoid:
- "Never merge any PR to main without explicit owner approval"
- "No live Supabase / Vercel production / user data / API changes without approval"
- "Never compare MC answers by display position; never delete quizScores history"
- "Self-report, AI, hints, games, Hata Defteri re-checks never count as mastery (isValidForMastery)"
- "Learner texts and recordings stay on the device (outputs local + backup only; recordings page-only)"
