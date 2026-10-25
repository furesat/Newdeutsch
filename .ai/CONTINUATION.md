st: stable
phase: done
last: "A1–C1 Grammar Bank: 70 topics on existing /grammar, dual explanations, heading search, filters, shareable topic links and local mini-checks"
chg:
- f: src/content/grammarBank/, src/content/grammar.ts, src/pages/Grammar.tsx
  a: add
  n: "25 existing A1 references preserved; 45 authored A2–C1 topics; formula/steps, verbal explanation, examples, tables, pitfalls and explained checks"
- f: src/i18n/{tr,de,en}.ts, src/lib/pageMeta.ts
  a: edit
  n: "Grammar Bank UI/navigation labels and A1–C1 metadata"
- f: src/test/grammar-bank.test.tsx, src/test/{smoke,native-home}.test.tsx
  a: test
  n: "content integrity, search/filters, radio checks/retry, URL/history, i18n and updated navigation expectations"
vfy:
- c: "npm run lint; npm run build; npm run validate:vocabulary"
  r: pass
- c: "npm test -- src/test/grammar-bank.test.tsx src/test/page-meta.test.ts src/test/smoke.test.tsx"
  r: pass
- c: "npm test -- src/test/grammar-bank.test.tsx src/test/native-home.test.tsx src/test/placement.test.tsx"
  r: pass
- c: "Chromium: 320/390/1440px, search, views, wrong/right check/retry, TR/DE/EN, deep-link refresh, no JS errors or horizontal page overflow"
  r: pass
- c: "npm test (whole suite)"
  r: fail
  n: "1178 passed/8 failed on first full run: one renamed-navigation assertion fixed and passes; placement timeout passes in isolated follow-up; six missing-checkout asset/docs/migration assertions remain, see docs/GRAMMAR_BANK.md. No fake fixtures or test skips added."
- c: "git diff --check"
  r: pass
route: "Existing /grammar; sitemap/robots checked, same sitemap entry; query parameters do not introduce routes"
pr: "Greptile reviews every PR (owner added it 2026-10-25) — read its threads before merging and fix valid findings; one PR at a time on main; owner 2026-10-25: no Codex review and no PR watching/check-ins (token cost) — run lint/test/vocab/build locally, merge when CI is green"
next:
- "On devam: English course phase 8 (docs/EN_COURSE.md): en-m13 Reisen & Termine + en-m14 Wiederholung & Prüfung → English A1 complete. Then (owner 2026-10-25) Turkish-course gaps, B1 practice b1-m10–b1-m13 first. Do NOT touch the grammar page (/grammar, src/content/grammar.ts, src/pages/Grammar.tsx): owner 2026-10-25 — Codex is building the Grammatik bank"
- "Also open: B1 practice phase 4 — b1-m10–b1-m13 Pekiştirme blocks (last B1 step) (append at lesson end, blockgen pattern; add ids to the B1 it.each in practice-kinds.test.tsx); docs/A1_A2_PRACTICE_PLAN.md item 10"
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
