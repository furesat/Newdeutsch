# AGENTS.md

This file is the main operating guide for AI agents and developers working in this repository. Every AI agent must read it before making changes.

The goal is not only to complete tasks, but to leave the project cleaner, safer, more scalable, more SEO-ready, better documented, and easier for the next AI agent or developer to continue.

## Project Identity

* Project name: Newdeutsch / DeutschWeg A1.
* Business purpose: Türkçe açıklamalı Almanca öğrenme uygulaması; A1 başlangıçtan C1 ileri seviyeye kadar ders, kelime, sınav, müzikle öğrenme ve tekrar akışlarını tek PWA içinde sunar.
* Target users: Türkçe konuşan Almanca öğrencileri; özellikle A1 başlangıç ve C1 ileri Almanca çalışan kullanıcılar.
* Main value proposition: Dersler, yapılandırılmış kelime haznesi, SRS tekrarları, sınav provası, müzikle öğrenme, C1 müfredatı ve yerel/opsiyonel senkron ilerleme özelliklerini mobil öncelikli bir PWA içinde birleştirir.
* Product vision: A1'den C1'e güvenli, erişilebilir, offline çalışabilen ve Türkçe rehberlik sağlayan kapsamlı Almanca öğrenme deneyimini büyütmek. Ayrıntılı yol haritası: To be verified.

## Current Technical Stack

* Framework: React + Vite PWA.
* Language: TypeScript.
* Routing: `react-router-dom` SPA routes in `src/App.tsx`.
* Styling system: Tailwind CSS utility sınıfları + repo içi UI primitive bileşenleri.
* Package manager: `npm` (`package-lock.json` mevcut).
* Backend/database: Dexie/IndexedDB local data; Supabase optional backup/sync through migration files.
* Auth system: Supabase client integration plus local multi-profile support; full user/password auth is not implemented in current documented flow.
* CMS/content source: Typed A1 content in `src/content/**`; runtime C1 markdown in `public/c1/modules.md` and `public/c1/reference.md`; song lyrics/translations in `public/songs/**`.
* Deployment platform: Vercel target (`vercel.json`) with Netlify alternative (`netlify.toml`).
* Important third-party services: Azure Speech serverless TTS (`api/tts.ts`), Web Speech API fallback, Supabase sync, Google Fonts, vite-plugin-pwa.

## Core Operating Principle

The AI agent must work like a senior product engineer, SEO architect, QA reviewer, documentation owner, and handoff manager. Do not behave like a blind code generator. Every change should improve stability, clarity, maintainability, scalability, SEO quality when relevant, developer experience, and future AI continuation quality.

## Token Discipline Rule

AI agents must treat tokens as project resources. Think deeply, write shortly, and document only useful deltas. Avoid long final reports, repeated unchanged status, verbose plans, full command logs, duplicated rules, historical changelog bloat, and repeating `AGENTS.md` or `.ai/CONTINUATION.md` content in chat. Use snapshot-style continuation files, keep only the latest useful state, and archive or delete stale handoff notes when they no longer help.

When writing AI-to-AI report markdown such as `AGENTS.md` recent-change entries, `.ai/CONTINUATION.md`, or similar handoff files, prefer the shortest stable compact notation that Codex, Claude, and future AI agents can reliably parse. Use explicit keys such as `st`, `phase`, `chg`, `f`, `a`, `n`, `vfy`, `c`, `r`, `risk`, `next`, and `avoid` instead of verbose prose when clarity is preserved. Do not invent opaque, private, or lossy languages that humans cannot audit; compactness must never hide risks, failed checks, secrets, or required next steps.

## Before Every Task

Before editing, inspect and understand the project:

1. `AGENTS.md`.
2. `.ai/CONTINUATION.md`, `AI_STATE.md`, or any similar continuation file.
3. `README.md` and project documentation.
4. `package.json`, lockfiles, and available scripts.
5. Framework configuration (`vite.config.ts`, Tailwind/PostCSS/TS configs as relevant).
6. Routing structure (`src/App.tsx`).
7. Sitemap and robots files.
8. SEO and metadata setup (`index.html`, PWA manifest config).
9. Environment example files.
10. Database/schema/migration files when relevant (`supabase/migrations/**`, Dexie helpers).
11. Deployment configuration (`vercel.json`, `netlify.toml`).
12. Latest commit history and current git status.
13. Relevant source files for the requested task.

Before coding, identify framework, language, package manager, routing system, styling system, content/data source, build/test/lint/typecheck/validation commands, deployment target, SEO setup, sitemap setup, current unfinished phase, and business logic that must not be broken. Make a short implementation plan before editing.

## Core Engineering Rules

* Reuse existing architecture, naming patterns, components, routes, styling, database patterns, deployment logic, and conventions.
* Do not create duplicate systems or replace working architecture without strong reason.
* Prefer small, safe, production-ready changes and keep the project stable after every completed phase.
* Never leave the project in a broken intermediate state.
* Do not invent data, translations, routes, business rules, or content without a clear source.
* Do not hardcode fragile values unless the project already uses that pattern.
* Add types, validation, error handling, loading states, empty states, fallback states, and tests where useful.
* Keep Turkish user-facing messages.
* Keep UX simple, accessible, mobile-first, and clear.

## Security Rules

Never expose or commit secrets, API keys, passwords, tokens, private credentials, or sensitive personal data. Do not weaken authentication, bypass authorization/validation, or log sensitive user data. If environment variables are needed, add only safe placeholder names to env examples and document them here.

## Accessibility Rules

For UI changes, check semantic HTML, heading structure, input labels, meaningful image alt text, keyboard usability, focus states, readable contrast, useful aria attributes, mobile usability, and clear empty/error states.

## Performance Rules

Avoid unnecessary dependencies, oversized assets, blocking scripts, duplicate data fetching, huge bundles without reason, unoptimized images, unnecessary re-renders, and loading large datasets upfront when lazy loading is possible. If build tools warn about large bundles, report it and suggest safe next steps.

## Task Splitting Rule

If a task is too large, risky, broad, or complex to complete safely in one pass:

1. Analyze full scope.
2. Define clear phases.
3. Complete only the first safe and meaningful phase.
4. Keep that phase stable, documented, and tested where possible.
5. Stop after that phase.
6. Wait for the user to write `devam` before continuing.

Do not silently continue into the next phase. If the phase is split and user approval is required, final chat output must be only `devam`.

## Project Structure

```text
/
├── api/                  Vercel serverless functions, including Azure Speech TTS proxy
├── public/               Static assets, PWA icons, C1 markdown, song audio/lyrics/translations
├── public/c1/            Runtime C1 curriculum/reference markdown
├── public/songs/         Song MP3 files, lyrics.txt, and translation data
├── src/                  Main React/TypeScript source
├── src/components/       Layout, global components, word action menu, UI primitives
├── src/components/ui/    UI primitives, markdown helpers, TTS button, tappable text
├── src/content/          A1 course modules, dictionary, grammar, exam, songs metadata
├── src/features/lesson/  Lesson block render components
├── src/features/music/   Lyrics parsing, sync, glossary, and music helpers
├── src/lib/              SRS, IndexedDB, sync, TTS, vocabulary/cards/business helpers
├── src/pages/            Route pages
├── src/store/            Zustand app state
├── src/test/             Vitest tests and setup
├── src/types/            Shared TypeScript types
├── supabase/migrations/  Supabase device-state backup/sync migration
├── AGENTS.md             AI/developer project guide
└── .ai/CONTINUATION.md   AI continuation state
```

## Core Routes / Pages

Routes are defined in `src/App.tsx`.

| Route | Purpose | SEO Notes |
| --- | --- | --- |
| `/` | Dashboard / ana sayfa after onboarding | SPA route; base metadata comes from `index.html`. |
| `/onboarding` | Initial setup flow | App-internal, progress-oriented; usually not sitemap material. |
| `/curriculum` | A1/C1 curriculum selector and course list | App-internal learning page. |
| `/module/:id` | A1 module detail | Dynamic SPA learning route. |
| `/lesson/:id` | A1 lesson page | Dynamic SPA learning route. |
| `/dictionary` | Structured A1/song/C1 dictionary | App learning page; index decision should be deliberate if exposed publicly. |
| `/vocabulary` | User saved vocabulary | User/progress-oriented; should not be indexed. |
| `/review` | SRS vocabulary review | User/progress-oriented; should not be indexed. |
| `/grammar` | Grammar reference | App learning route; route-level SEO is currently limited. |
| `/exam` | Exam practice | App learning route. |
| `/music` | Music learning library | App learning route. |
| `/music/:id` | Song study screen | Dynamic SPA learning route; lyrics load from public files, do not embed full lyrics in source. |
| `/c1` | C1 curriculum | App learning route. |
| `/c1/reference` | C1 grammar/vocabulary/exam reference | App learning route; content loads from `public/c1/reference.md`, do not embed full reference in source. |
| `/c1/module/:moduleId` | C1 module page | Dynamic SPA learning route. |
| `/c1/lesson/:lessonId` | C1 lesson page | Dynamic SPA learning route. |
| `/c1/test/:moduleId` | C1 module test | Dynamic SPA learning route. |
| `/profile` | Profile settings | User/progress-oriented; should not be indexed. |
| `/settings` | App settings and sync controls | User/settings-oriented; should not be indexed. |

## SEO System

* This repo is an SPA/PWA; route-level dynamic metadata is limited.
* Base title, description, canonical, keywords, Open Graph, Twitter Card, theme, icon, and font metadata live in `index.html`.
* PWA manifest metadata is configured in `vite.config.ts` via `vite-plugin-pwa`.
* Canonical and OG URL currently point to `https://newdeutsch.vercel.app/`.
* No dedicated structured data system was found in the current project.
* No route-specific title/meta manager was found in the current project.
* No multilingual/hreflang system was found; UI language is Turkish.
* New public/indexable routes or landing pages must consider unique title, description, canonical, OG/Twitter metadata, H1 structure, internal links, image alt/performance, and sitemap/robots impact.
* Most learning/progress screens are SPA app experiences; index/noindex decisions should be deliberate.

## Sitemap System / Rules

* No static `public/sitemap.xml` was found.
* No `robots.txt` was found.
* No dynamic sitemap generator or sitemap package was found.
* No framework SEO/sitemap config was found.
* No sitemap system exists yet. Public SEO pages should add one when the project scope requires indexing.
* Because this project is publicly deployable and currently has no sitemap/robots setup, this is technical debt; do not add sitemap/robots unless the task scope requires it or a new public indexable route is introduced.
* At the end of every task, inspect sitemap/robots setup. In chat, mention it only if sitemap/robots changed, a new public route was added, or there is an immediate risk the user must act on.
* If a new public route should be indexed, add it to the sitemap or sitemap generator. If a route is app-internal, user/progress-oriented, or should not be indexed, exclude it and document why.
* If `robots.txt` is added, include a correct absolute sitemap reference.

## Build, Test, and Dev Commands

Verified from `package.json`:

```bash
npm install
npm run dev
npm run build
npm run preview
npm test
npm run test:watch
npm run lint
npm run validate:vocabulary
```

Notes:

* `npm run build` runs `tsc -b && vite build`.
* `npm run lint` currently runs `tsc -b`; there is no separate ESLint script in `package.json`.
* `npm run validate:vocabulary` runs `vitest run src/test/vocabulary-audit.test.ts`.

## Environment Variables

Safe placeholders only; never commit real values.

```env
# Optional Supabase client sync variables accepted by vite.config.ts
VITE_SUPABASE_URL="https://example.supabase.co"
VITE_SUPABASE_ANON_KEY="public-anon-key-placeholder"
SUPABASE_URL="https://example.supabase.co"
NEXT_PUBLIC_SUPABASE_URL="https://example.supabase.co"
SUPABASE_ANON_KEY="public-anon-key-placeholder"
NEXT_PUBLIC_SUPABASE_ANON_KEY="public-anon-key-placeholder"
SUPABASE_PUBLISHABLE_KEY="publishable-key-placeholder"
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="publishable-key-placeholder"

# Server-side Azure Speech variables for api/tts.ts / Vercel, without VITE_ prefix
MIC1="azure-speech-key-placeholder"
MIC2="azure-speech-key-placeholder"
REGION="westeurope"
ENDPUNKT="optional-azure-endpoint-placeholder"
```

* Supabase values are injected at build time into `__SUPABASE_URL__` and `__SUPABASE_ANON_KEY__` by `vite.config.ts`.
* Azure Speech secrets must remain server-side; client calls `/api/tts` and falls back to Web Speech when unavailable.

## Data / Database Notes

* Dexie DB name: `deutschweg-a1`.
* IndexedDB stores include `cards` for SRS and `kv` for progress/settings.
* Progress is profile-scoped via `progress:<profileId>` keys.
* Settings are global and include saved words, favorites, profiles, and active level.
* SRS cards are namespaced with active profile IDs.
* Supabase migration `supabase/migrations/0001_device_state.sql` supports device-state backup/sync.
* Current documented Supabase sync is optional and device-state based; auth hardening is future work.

## Design System / UI Rules

* Use existing Tailwind tokens/classes and repo UI primitives.
* Reuse `Card`, `Button`, `EmptyState`, `PageHeader`, `SpeakButton`, tappable text, and layout patterns where appropriate.
* UI copy remains Turkish.
* Components should stay functional React components.
* Preserve mobile-first touch behavior and desktop right-click behavior.
* Use semantic buttons/labels and accessible aria text for icon-only controls.
* Do not introduce a new visual style unless requested.

## Coding Conventions

* Do not wrap imports in try/catch.
* Prefer small, typed helpers in `src/lib/` for shared business rules.
* Reuse existing content structures rather than creating duplicate systems.
* Keep Turkish user-facing messages; technical names and code comments may be English.
* Validate data at boundaries before storing it.
* Avoid noisy debug logs in committed code.
* Tests are Vitest/jsdom and live mainly under `src/test/` plus colocated test files where already present.
* Use `@/` imports for source aliases when consistent with existing files.

## Business Logic

* Vocabulary saving must use structured vocabulary data, not raw selected/visible text.
* Only valid German vocabulary items with non-empty Turkish translations may be saved.
* Turkish translations, Turkish explanations, normal paragraph text, and grammar explanation text must not be saved as vocabulary.
* Missing Turkish translations must show: `Bu kelime için henüz Türkçe anlam eklenmemiş.`
* Duplicate vocabulary entries are prevented by stable id and fallback German key.
* Invalid legacy saved vocabulary entries are filtered out of normal vocabulary review/listing.
* SRS cards must not be created from vocabulary items with missing German or Turkish fields.
* Long full sentences should stay out of addable vocabulary unless deliberately reviewed as fixed phrases.
* Do not auto-split arbitrary prose into vocabulary; this risks invented translations and false positives.
* Music lyrics are loaded from `public/songs/lyrics.txt`; full lyrics are not embedded in source code.
* Song line translations live in `public/songs/translate`; `parseLyricTranslations` supports quoted and unquoted slug keys.
* C1 curriculum content remains in `public/c1/modules.md` and `public/c1/reference.md`; do not embed full C1 content in source code. `modules.md` powers `/c1` lessons/tests; `reference.md` powers the `/c1/reference` page (parsed by `src/content/c1reference.ts`, rendered with `C1Markdown`).
* Azure Speech secrets stay server-side; client calls `/api/tts` and falls back to Web Speech when unavailable.

## AI Working Protocol

Every AI agent must:

1. Read `AGENTS.md`.
2. Read `.ai/CONTINUATION.md`, `AI_STATE.md`, or a similar continuation file if it exists.
3. Inspect the project before editing.
4. Understand existing architecture and latest commit history.
5. Make a short plan.
6. Split large/risky tasks into phases.
7. Complete only the first safe phase when splitting and wait for `devam` before continuing.
8. Keep the repo stable.
9. Update `AGENTS.md` if important project knowledge changes.
10. Update `.ai/CONTINUATION.md` at the end of meaningful work.
11. Check SEO impact; write details to `.ai/CONTINUATION.md` only when routes/metadata/indexable content changed or there is immediate risk.
12. Check sitemap/robots impact; write details to `.ai/CONTINUATION.md` only when relevant.
13. Run relevant tests/build/lint/typecheck/validation when available.
14. Apply the Silent Chat Output Rule: chat is only a completion signal unless an exception applies.
15. Put real handoff details in `.ai/CONTINUATION.md`, commit messages, changed files, diffs, checks, or test logs; keep PR/MR output minimal by default.

### Git, Commit, and PR Rules

* Before changes, check current branch, latest commits, and uncommitted changes.
* Do not overwrite unrelated user changes.
* Commit only coherent completed phases with clear messages.
* If the platform expects PRs, open/update a PR after committing; follow the Minimal PR Output Rule unless an exception applies.
* If an open PR exists, inspect it before continuing and avoid conflicting branches.


### Minimal PR Output Rule

For normal successful tasks, PR/MR output must be minimal: a short action title is enough, and the body should be empty when the platform allows it. If a body is required, write only `done`. Do not include motivation, descriptions, testing, file lists, SEO/sitemap status, checklists, repeated commit details, or file-by-file explanations by default.

Only write a detailed PR/MR body when the user explicitly asks, security/auth/database/deployment changed, tests failed, the repo is unstable, or manual user action is required. Details belong in commits, diffs, checks, `.ai/CONTINUATION.md`, and `AGENTS.md` when relevant.

### Testing and Verification

Only claim a command passed if it actually ran and passed. If a command cannot run or fails, report the command, failure summary, likely cause, whether it is related to the current task, and a safe next step.

### Silent Chat Output Rule

Default final chat output is almost silent. Reports belong in `.ai/CONTINUATION.md`, commit messages, PR descriptions, changed files, diffs, and test logs — not in chat.

For normal successful tasks, final chat output must be exactly:

```txt
done
```

If the task was split and the next phase requires user approval, final chat output must be exactly:

```txt
devam
```

If there is an open unfinished phase and the user writes `devam`, continue the currently documented unfinished task from `.ai/CONTINUATION.md`.

Do not print normal report sections in chat by default, including Changed, Files, Checks, SEO status, Sitemap status, AGENTS.md status, Continuation file status, Tests/build status, Last completed phase, Next phase, Important notes, Commit/PR, command logs, or diff summaries.

Only write more than `done` or `devam` when the user explicitly asks for a report, a command fails, the repo is left unstable, a security/auth/database/deployment risk must be seen immediately, or user action is required and cannot be inferred from `.ai/CONTINUATION.md`.

If something fails, use only this compact chat format:

```txt
blocked: [short reason]
cmd: [failed command if any]
need: [user action or next safe step]
```

Do not mention existing warnings not caused by the task. Do not mention SEO/sitemap/routes when unchanged. Do not mention AGENTS.md, `.ai/CONTINUATION.md`, commit, or PR creation unless the user asked.

### Continuation Output Rule

`.ai/CONTINUATION.md` holds the real handoff state. Keep it compact, auditable, and overwritten as the latest useful snapshot. It may use AI-agent shorthand, but must not become opaque. Do not append endless history, write client-style reports, or repeat unchanged SEO/sitemap/test status.

In all reports, documentation, explanations, and internal communication, agents are allowed to write in a language or structure that is most efficient for them, if it helps them collaborate more effectively with each other.

This means that when agents communicate among themselves, they do not need to write in a way that is understandable to the end user. They may use their own technical language, compressed formats, symbolic notation, structured Markdown, internal terminology, or any other communication style that improves clarity, speed, precision, and coordination between agents.

Agents are also allowed to develop or adapt their own internal communication conventions if doing so makes the workflow more efficient, consistent, and reliable.

The priority is not human readability for the user in internal agent-to-agent communication. The priority is maximum efficiency, accuracy, coordination, and usefulness for the task.

## Do Not Do

Do not:

* make blind edits
* create duplicate systems
* ignore existing architecture
* ignore `AGENTS.md`
* ignore the continuation file
* skip SEO checks on public pages
* skip sitemap checks
* invent translations, content, business rules, or routes
* auto-split prose into vocabulary without review
* bypass auth or weaken validation
* expose secrets or store sensitive data
* leave the project broken
* silently continue after a split phase
* hide failed commands or pretend tests passed
* make broad rewrites without need
* introduce unnecessary dependencies
* remove useful documentation
* overwrite important user work

## Known Issues / Technical Debt

* SPA route-level SEO metadata and sitemap generation are minimal; public marketing/SEO pages would need a richer SEO setup.
* No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists, despite public deployment configs; this is technical debt if the app is intended to be indexed.
* Existing tests may emit React Router future flag warnings and jsdom async `act(...)` warnings, but the suite is expected to pass.
* Some legacy favorites entries may not have structured vocabulary metadata; migration/filtering keeps invalid entries out of normal saved words.
* Vocabulary type metadata is not yet fully populated across all existing A1/song content.
* Supabase sync currently documents anonymous/device-state backup behavior; auth/RLS hardening remains future work.
* Build may report a large chunk warning for the main bundle.

## Recent Changes

Keep this section short. Preferred entry shape:

```md
## YYYY-MM-DD: Short title

chg:
- f: path
  a: add|edit|fix|rm|docs|test|cfg
  n: short note

vfy:
- c: command
  r: pass|fail|skip
```

Only include `seo`, `map`, `route`, `env`, `db`, `auth`, `risk`, or `next` when actually relevant. Avoid client-style long reports.

## 2026-06-28: C1 prose vocabulary guard

chg:
- f: src/test/vocabulary-audit.test.ts
  a: test
  n: guard reviewed C1 redemittel while excluding unreviewed long prose/examples from addable vocabulary
- f: AGENTS.md
  a: docs
  n: recorded phase
- f: .ai/CONTINUATION.md
  a: docs
  n: refreshed compact snapshot

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm run lint
  r: pass
- c: git diff --check
  r: pass

## 2026-06-28: Minimal PR output rule

chg:
- f: AGENTS.md
  a: docs
  n: PR/MR descriptions default to empty or done; details stay in commits/diffs/checks/continuation
- f: .ai/CONTINUATION.md
  a: docs
  n: latest snapshot records minimal PR output protocol

vfy:
- c: npm run lint
  r: pass
- c: git diff --check
  r: pass

## 2026-06-28: Silent chat output rule

chg:
- f: AGENTS.md
  a: docs
  n: final chat defaults to only done/devam; reports stay in files/PR/commit
- f: .ai/CONTINUATION.md
  a: docs
  n: latest snapshot records silent-chat protocol

vfy:
- c: npm run lint
  r: pass
- c: git diff --check
  r: pass

## 2026-06-28: C1 reference reviewed vocabulary slice

chg:
- f: src/content/c1-vocabulary.ts
  a: edit
  n: added reviewed C1 Funktionsverbgefüge, flashcard, Austria usage rows
- f: src/test/vocabulary-audit.test.ts
  a: test
  n: guard reviewed non-Almanca/Türkçe C1 reference vocab tables
- f: .ai/CONTINUATION.md
  a: docs
  n: refreshed compact snapshot

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm run lint
  r: pass
- c: git diff --check
  r: pass

## 2026-06-28: AI-to-AI compact report notation

chg:
- f: AGENTS.md
  a: docs
  n: added compact, auditable AI-to-AI report notation rule
- f: .ai/CONTINUATION.md
  a: docs
  n: refreshed compact snapshot with report notation status

vfy:
- c: npm run lint
  r: pass
- c: git diff --check
  r: pass

## 2026-06-28: Token discipline rule

chg:
- f: AGENTS.md
  a: docs
  n: added token discipline as project-resource rule
- f: .ai/CONTINUATION.md
  a: docs
  n: refreshed compact snapshot

vfy:
- c: npm run lint
  r: pass
- c: git diff --check
  r: pass

## 2026-06-28: Compact AI reporting protocol

chg:
- f: AGENTS.md
  a: docs
  n: compact chat report + compact continuation rules
- f: .ai/CONTINUATION.md
  a: docs
  n: converted to AI-compact handoff style

vfy:
- c: npm run lint
  r: pass
- c: git diff --check
  r: pass

## 2026-06-28: C1 markdown vocabulary coverage guard

chg:
- f: src/test/vocabulary-audit.test.ts
  a: test
  n: guard reviewed C1 markdown table rows in dictionary
- f: AGENTS.md
  a: docs
  n: recorded phase
- f: .ai/CONTINUATION.md
  a: docs
  n: recorded phase

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm run lint
  r: pass
- c: npm test
  r: pass
- c: npm run build
  r: pass
- c: git diff --check
  r: pass

## 2026-06-28: A1 speaking prompt/model count alignment

chg:
- f: src/content/modules/m03.ts, src/content/modules/m07.ts, src/content/modules/m08.ts, src/content/modules/m09.ts, src/content/modules/m10.ts, src/content/modules/m11.ts
  a: fix
  n: aligned numeric speaking prompts with model phrase counts
- f: src/test/speaking-block.test.tsx
  a: test
  n: regression for reviewed counts

vfy:
- c: npm run lint
  r: pass
- c: npm test -- src/test/speaking-block.test.tsx
  r: pass
- c: npm run validate:vocabulary
  r: pass
- c: npm run build
  r: pass
- c: git diff --check
  r: pass

## 2026-06-28: Listening dictation UX + audio gap-fill

chg:
- f: src/features/exercise/ExerciseItem.tsx
  a: edit
  n: shared AudioPrompt, dictation reveal TR, listening cloze playback
- f: src/types/content.ts
  a: edit
  n: FillBlank.audioText
- f: src/content/modules/m01.ts..src/content/modules/m13.ts
  a: edit
  n: one dictation + one listening cloze per A1 module
- f: src/test/hoeren.test.tsx
  a: test
  n: listening coverage

vfy:
- c: npm run lint
  r: pass
- c: npm test
  r: pass
- c: npm run validate:vocabulary
  r: pass
- c: npm run build
  r: pass

## 2026-06-28: Free pronunciation scoring

chg:
- f: src/lib/pronunciation.ts
  a: add
  n: Web Speech transcript scoring helper
- f: src/features/lesson/blocks.tsx
  a: edit
  n: per-phrase speaking score UI
- f: src/features/music/exercises.ts
  a: edit
  n: reuse shared scoring
- f: src/test/pronunciation.test.ts
  a: test
  n: scoring helper coverage

vfy:
- c: npm run lint
  r: pass
- c: npm test
  r: pass
- c: npm run validate:vocabulary
  r: pass
- c: npm run build
  r: pass

## 2026-06-28: A1 speaking model-phrase Turkish translations

chg:
- f: src/content/modules/m01.ts..src/content/modules/m14.ts
  a: edit
  n: inline `Deutsch = Türkçe` model phrases
- f: src/features/lesson/blocks.tsx
  a: edit
  n: split/render DE + muted TR
- f: src/test/speaking-block.test.tsx
  a: test
  n: translation coverage

vfy:
- c: npm run lint
  r: pass
- c: npm test
  r: pass
- c: npm run validate:vocabulary
  r: pass
- c: npm run build
  r: pass

## 2026-06-28: Cross-platform PWA install/update UX

chg:
- f: src/components/PwaPrompts.tsx, src/lib/pwa.ts, src/vite-env.d.ts
  a: add
  n: install/update/offline prompts and PWA helpers
- f: src/components/Layout.tsx, vite.config.ts, index.html
  a: edit
  n: mount prompts, prompt SW updates, manifest id/dir, iOS status bar fix
- f: src/test/pwa.test.tsx
  a: test
  n: PWA prompt coverage

vfy:
- c: npm run lint
  r: pass
- c: npm test
  r: pass
- c: npm run validate:vocabulary
  r: pass
- c: npm run build
  r: pass
- c: Chromium smoke
  r: pass

## 2026-06-28: C1 reference page

chg:
- f: src/content/c1reference.ts, src/pages/C1Reference.tsx
  a: add
  n: runtime loader/parser and searchable reference page
- f: src/App.tsx, src/pages/C1Curriculum.tsx
  a: edit
  n: route and entry link
- f: src/test/c1reference.test.tsx
  a: test
  n: parser/render coverage

vfy:
- c: npm run lint
  r: pass
- c: npm test
  r: pass
- c: npm run validate:vocabulary
  r: pass
- c: npm run build
  r: pass

## 2026-06-27: Common AI working protocol

chg:
- f: AGENTS.md
  a: docs
  n: consolidated project protocol
- f: .ai/CONTINUATION.md
  a: docs
  n: refreshed handoff

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: git diff --check
  r: pass
