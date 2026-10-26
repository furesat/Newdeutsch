st: stable
phase: done
last: "Teacher-review audit §10.3 phase 4: lesson contract (§3.6) spot check on 9 A1–B1 lessons + C1 chapters 1/7/14 → docs/LESSON_CONTRACT_AUDIT.md (report only, no content change)"
chg:
- f: docs/LESSON_CONTRACT_AUDIT.md, docs/TEACHER_REVIEW.md
  a: docs
  n: "12-point table; gaps: objectively checked transfer (A1–B1 task prompts are self-checked), C1 first tries overwritten, gist/intent reading questions, feedback reasons, early A1 load, 2-speaker TTS input"
vfy:
- c: "npm run lint"
  r: pass
route: "No route or metadata change; existing sitemap/robots inspected"
pr: "Greptile reviews every PR (owner added it 2026-10-25) — read its threads before merging and fix valid findings; one PR at a time on main; owner 2026-10-25: no Codex review and no PR watching/check-ins (token cost) — run lint/test/vocab/build locally, merge when CI is green"
next:
- "On devam: ask the owner which LESSON_CONTRACT_AUDIT gap to build first — proposal: an objectively checked transfer item in the next warm-up / module test (point 9; existing task prompts stay), or one gist/intent reading question per A2/B1 text (point 4); m01-l1 Pekiştirme speak items are a small safe fix"
- "Teacher-review key pass is complete (A1/A2/B1/C1 lessons + tests, Goethe A1/A2/B1). Remaining items need a human German teacher (TEACHER_REVIEW.md: estMinutes, exam-word blocks, gold-standard lessons, reading/listening variety)"
- "Owner: Supabase 0003/0004/0005 applied live on 2026-10-22 (backup schema backup.*_20261022; docs/SUPABASE_HARDENING.md); still open: drop the 6 old device_* policies in the SQL editor, enable leaked password protection, decide LAB_ACCESS_CODE (unset = open mode), song licences or VITE_SONGS_AUDIO=off, face consents, lawyer review of /datenschutz, make CI required on main; later delete legacy device rows"
- "Codex branch codex/goethe-b1-20-visual-exams (#192) stays untouched; its content is fully superseded — owner may close #192"
- "Wortsuche WIP stays on claude/games-wortsuche — do not touch game branches"
- "PAUSED by owner: IT-Techniker Akademie Modul 7"
avoid:
- "New lesson blocks go at the END of a lesson (blockKey = lessonId#step; inserting earlier shifts saved writing drafts)"
- "Never copy official Goethe texts or questions — layout only"
- "Never stack PRs; never merge in parallel"
- "No live Supabase / Vercel production / user data / API changes without approval"
- "Never compare MC answers by display position; never delete quizScores history"
- "Self-report, AI, hints, games, Hata Defteri re-checks never count as mastery (isValidForMastery)"
- "Learner texts and recordings stay on the device (outputs local + backup only; recordings page-only)"
