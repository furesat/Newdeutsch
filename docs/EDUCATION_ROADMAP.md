# Education roadmap (from the 2026-10-20 audit)

Source: `docs/DEUTSCHDA_EDUCATION_AUDIT_2026-10-20.md`. Goal: learners really learn German. Looks come second.
Rules:
- One small package = one branch + one PR.
- PRs are stacked: each branch starts from the previous one.
- **Nothing is merged without the owner's explicit approval.**
- No live Supabase / Vercel production / user-data changes without approval. SQL is shipped as migration files only.

Status values: `open` · `PR` · `needs owner` · `needs expert` · `merged`.

| # | Audit | Package | Status |
|---|---|---|---|
| 01 | P0-01 | MC options shuffled with a stable seed; old quiz scores labelled | PR #209 |
| 02 | §5.6 | A2/B1 vocabulary level (was always A1); ids unchanged | PR #210 |
| 03 | P0-05 / P1-04 | Learning-evidence store (first try, assistance, evaluation type) fed by lessons + module tests; hints on demand | PR #211 |
| 04 | P0-05 | Lesson "worked through" vs skill evidence shown separately ("not measured yet") | PR #212 |
| 05 | P1-02 | Writing tasks: answer box, saved draft, revision, self-check (self-report ≠ mastery) | PR #213 |
| 06 | P0-05 | Reading questions: answer first, then reveal + self-check; translation behind a tap | PR #214 |
| 07 | P1-02 | Speaking blocks: own answer (record/self-check), mic-free alternative, "speaking not assessed" | PR #215 |
| 08 | §7.2 | Pronunciation score honesty: Azure analysis vs approximate word match vs no score | PR #216 |
| 09 | P1-07 | Exam score truthfulness: objective vs self-assessed parts, no "official" wording | PR #217 |
| 10 | §3.4 / P1-03 | B2 choice: honest notice (no B2 course yet); C1 depth note; landing FAQ | PR #218 |
| 11 | P1-01 | Objective graph: stable objective ids from module/lesson can-do; every item linked (item-level grammar tags: needs expert) | PR #219 |
| 12 | P1-03 | Optional adaptive placement check (separate item bank, per-skill estimate, skippable); 15 items, needs expert calibration | PR #220 |
| 13 | P1-05 | Explainable "next activity" recommendation with reason + snooze (rules need pedagogy review on 8–12 scenarios) | PR #221 |
| 14a | P2-02 | Review: typed recall option, checked + suggested rating, objective evidence | PR #222 |
| 14b | P2-02 | Mistakes: after fixing an item, a different item from the same lesson (transfer) | PR #223 |
| 15 | P2-03 | Games → evidence (recognition / article / recall), score never = mastery; Wortschatz + Galgenmännchen first, other games later | PR #224 |
| 16 | P1-06 | Gold-standard lessons: A1 m01-l1, A2 a2-m01, B1 b1-m02 | open, needs expert |
| 17 | P0-03 | AI quota: per-user, shared store (migration file + code), memory fallback | PR; needs owner (apply 0005, decide LAB_ACCESS_CODE / sign-in for AI, provider budget alerts) |
| 18 | P0-02 | Sync: no silent fallback to the open device tables for accounts; lock-down migration file | PR; needs owner (live audit + apply 0004) |
| 19 | P1-08 | Privacy page (Datenschutz) draft TR/DE/EN + self-service cloud backup deletion | PR #228; needs lawyer review (legal bases, retention, server region), owner: account deletion process |
| 20 | P0-04 | Rights manifest for songs/images; owner decision switch for song audio | PR; needs owner (licences or VITE_SONGS_AUDIO=off + remove files, face consents) — PR #229 |
| 21 | P2-04 | Accessibility pass: axe scan 32 → 0 serious on 19 routes × 2 widths; manual screen-reader/keyboard checks still NOT RUN | PR #230 |
| 22 | §7.1 | CI workflow (lint, test, vocabulary, build); owner: make it a required check on main | PR #225 |
| 23 | P2-05 | Local learning metrics (privacy-first) on Profile: first-try unassisted rate, help rate, delayed success, productions, per-skill; XP/streak kept apart. No server analytics | PR |
| 24 | P2-01 | Reading/listening variety per module | open, needs expert |
| 25 | P3-01 | B2 bridge course (open, after pilot evidence); C1 chapters 2–14 active tasks | C1 merged (#265 chapter 2, #266 chapters 3–14); B2 open |
| 26 | P3-02 | Review of branch codex/goethe-b1-20-visual-exams | merged (docs/GOETHE_B1_BRANCH_REVIEW.md; content replaced by 20 hand-written tests) |

The pilot (§10.4), the teacher review (§10.3) and the live checks (U-01…U-18) need people and real devices. Code alone cannot close them.
