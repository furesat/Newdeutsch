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

Do not silently continue into the next phase. Final reports for split tasks must explain the reason, completed items, remaining phases, and how to continue.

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
* At the end of every task, inspect sitemap/robots setup and report whether changes are needed.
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
11. Check SEO impact.
12. Check sitemap/robots impact.
13. Run relevant tests/build/lint/typecheck/validation when available.
14. Report clearly what changed, what was verified, and what remains.

### Git, Commit, and PR Rules

* Before changes, check current branch, latest commits, and uncommitted changes.
* Do not overwrite unrelated user changes.
* Commit only coherent completed phases with clear messages.
* If the platform expects PRs, open/update a PR after committing and summarize changed files, tests, and known risks.
* If an open PR exists, inspect it before continuing and avoid conflicting branches.

### Testing and Verification

Only claim a command passed if it actually ran and passed. If a command cannot run or fails, report the command, failure summary, likely cause, whether it is related to the current task, and a safe next step.

### Final Response Format

At the end of every task, respond with:

1. What changed
2. Files changed
3. SEO status
4. Sitemap status
5. AGENTS.md status
6. Continuation file status
7. Tests/build status
8. Last completed phase
9. Next phase
10. Important notes or next steps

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

## 2026-06-28: A1 speaking prompt/model count alignment

### Summary

Addressed review feedback on the A1 speaking model-phrase translation phase. Six prompt/count mismatches are now aligned: m03 family introduction covers five people through four model phrases (parents count as two), m07 home description has four sentences, m07 furniture has five items, m08 neighbourhood has five places, m09 hobbies has four hobbies, m10 goals has four sentences including `denn`, and m11 body parts has six article-bearing items. Added a regression test that checks the reviewed numeric speaking prompts against their expected model phrase counts.

### Files Changed

* `src/content/modules/m03.ts`
* `src/content/modules/m07.ts`
* `src/content/modules/m08.ts`
* `src/content/modules/m09.ts`
* `src/content/modules/m10.ts`
* `src/content/modules/m11.ts`
* `src/test/speaking-block.test.tsx`
* `AGENTS.md`
* `.ai/CONTINUATION.md`

### SEO Status

No public route, crawler-facing metadata, or indexable page changed; A1 lesson content only.

### Sitemap Status

No sitemap/robots change. No new public route was added; missing sitemap/robots remains documented technical debt.

### Commands Run

* `npm run lint` result: pass
* `npm test -- src/test/speaking-block.test.tsx` result: pass (3 tests)
* `npm run validate:vocabulary` result: pass
* `npm run build` result: pass with existing large chunk warning
* `git diff --check` result: pass

## 2026-06-28: Listening (Hören) — dictation UX + audio gap-fill

### Summary

Activated and expanded listening practice. The `dictation` exercise type and renderer already existed but no content used it. Upgraded the audio UX and authored Hören content reusing existing dialogue sentences (no invented content):

* New shared `AudioPrompt` control in `ExerciseItem.tsx`: auto-plays once on mount, plus 🔊 listen and 🐢 slow (rate 0.6) buttons. Used by both dictation and audio gap-fill.
* Dictation now reveals the Turkish meaning (`tr`) after submit.
* `FillBlank` gained optional `audioText` (`src/types/content.ts`); when present, `FillItem` shows `AudioPrompt` → enables "boşluklu dinleme" (listening cloze) reusing the fill engine.
* Authored one dictation + one listening-cloze per A1 module m01–m13, derived from each module's own first two dialogue lines (full line → dictation; second line with its longest word blanked → cloze). m14 is the exam-simulation module and was left as-is.

### Files Changed

* `src/types/content.ts` (FillBlank.audioText)
* `src/features/exercise/ExerciseItem.tsx`
* `src/content/modules/m01.ts` … `m13.ts`
* `src/test/hoeren.test.tsx` (new)
* `AGENTS.md`
* `.ai/CONTINUATION.md`

### SEO Status

No public route or crawler-facing metadata changed; in-app learning content only.

### Sitemap Status

No sitemap/robots change. Unchanged technical debt.

### Commands Run

* `npm run lint` result: pass
* `npm test` result: pass (104 tests)
* `npm run validate:vocabulary` result: pass
* `npm run build` result: pass with existing large chunk warning

## 2026-06-28: Free pronunciation scoring in lesson speaking blocks

### Summary

Added a shared, free (on-device) pronunciation engine and wired real scoring into A1 lesson speaking blocks. `src/lib/pronunciation.ts` exposes `levenshtein`, `similarity`, and `scorePronunciation(said, target)` → `{ score 0–100, heard, words[] }`; matching is Levenshtein-tolerant (accepts close/umlaut variants) and the overall score is the share of target words matched above threshold (word-coverage, so it is not true phoneme assessment — it relies on the Web Speech API transcript). `SpeakingBlockView` now gives each model phrase its own 🎤 button, an overall % badge with emoji, and per-word colour feedback (matched = normal, missed = red wavy underline) plus a retry hint. Browsers without `SpeechRecognition` (iOS Safari, Firefox) show a clear note and keep 🔊 model playback. The music `pronScore` now delegates to the shared engine (same 100/0 behaviour, slightly more tolerant matching). Pronunciation grading via a paid server-side phoneme service (e.g. Azure Pronunciation Assessment) was intentionally NOT used — the user chose the free path.

### Files Changed

* `src/lib/pronunciation.ts` (new)
* `src/test/pronunciation.test.ts` (new)
* `src/features/lesson/blocks.tsx`
* `src/features/music/exercises.ts`
* `AGENTS.md`
* `.ai/CONTINUATION.md`

### SEO Status

No public route or crawler-facing metadata changed; in-app learning feature only.

### Sitemap Status

No sitemap/robots change. Unchanged technical debt.

### Commands Run

* `npm run lint` result: pass
* `npm test` result: pass (100 tests)
* `npm run validate:vocabulary` result: pass
* `npm run build` result: pass with existing large chunk warning

## 2026-06-28: A1 speaking model-phrase Turkish translations

### Summary

Every A1 `SpeakingBlock.modelPhrases` entry (42 arrays across `src/content/modules/m01..m14.ts`) now carries a Turkish translation using the existing inline `"Deutsch = Türkçe"` convention. `SpeakingBlockView` splits on ` = ` and shows the German line (with TTS) above a muted Turkish line; phrases without ` = ` still render plainly. These remain full model sentences for reading/speaking practice and are intentionally NOT routed into the addable vocabulary pipeline (per the long-sentence rule). Added `src/test/speaking-block.test.tsx` asserting the render split and full A1 coverage.

### Files Changed

* `src/content/modules/m01.ts` … `m14.ts`
* `src/features/lesson/blocks.tsx`
* `src/test/speaking-block.test.tsx` (new)
* `AGENTS.md`
* `.ai/CONTINUATION.md`

### SEO Status

No public route or crawler-facing metadata changed; content-only update.

### Sitemap Status

No sitemap/robots change. Unchanged technical debt.

### Commands Run

* `npm run lint` result: pass
* `npm test` result: pass (93 tests)
* `npm run validate:vocabulary` result: pass
* `npm run build` result: pass with existing large chunk warning

## 2026-06-28: Cross-platform PWA install/update UX + iOS fix

### Summary

Made the PWA installable and update-aware across Android, iOS, Windows and macOS with clear in-app affordances. Added `src/lib/pwa.ts` (standalone/iOS/iOS-Safari detection), `src/components/PwaPrompts.tsx` (service-worker registration via `virtual:pwa-register/react`, an offline-ready toast, a "Yeni sürüm · Güncelle" prompt, an Android/desktop `beforeinstallprompt` "Yükle" CTA, and an iOS Safari "Paylaş → Ana Ekrana Ekle" instruction), and `src/vite-env.d.ts` for PWA + `beforeinstallprompt` types. Mounted `PwaPrompts` in `Layout`. Switched `registerType` to `prompt` (user-controlled updates instead of silent reloads), added manifest `id: '/'` and `dir: 'ltr'`. Fixed an iOS bug: `apple-mobile-web-app-status-bar-style` was `black-translucent` while no top safe-area padding existed, so headers slid under the status bar/notch — changed to `default`. Verified service-worker registration and the offline-ready toast in a real Chromium session.

### Files Changed

* `src/lib/pwa.ts` (new)
* `src/components/PwaPrompts.tsx` (new)
* `src/vite-env.d.ts` (new)
* `src/test/pwa.test.tsx` (new)
* `src/components/Layout.tsx`
* `vite.config.ts`
* `index.html`
* `AGENTS.md`
* `.ai/CONTINUATION.md`

### SEO Status

No public indexable route or crawler-facing metadata changed. PWA/install metadata only.

### Sitemap Status

No sitemap/robots change. Unchanged technical debt.

### Commands Run

* `npm run lint` result: pass
* `npm test` result: pass (91 tests)
* `npm run validate:vocabulary` result: pass
* `npm run build` result: pass with existing large chunk warning
* Real-browser smoke (Chromium): SW registrations = 1, manifest linked, offline-ready toast shown

## 2026-06-28: Surfaced C1 reference document in the app

### Summary

`public/c1/reference.md` (the complete C1 grammar/vocabulary/Redemittel/exam reference) was documented as runtime content but never fetched or displayed anywhere. Added a runtime loader (`src/content/c1reference.ts`, mirroring the `loadC1`/`useC1` cache pattern) that parses the document into `## BÖLÜM` sections, a new `/c1/reference` page (`src/pages/C1Reference.tsx`) with search and collapsible sections rendered through the existing `C1Markdown` (tappable German + TTS + dictionary add), an entry link on the C1 curriculum page, the lazy route in `src/App.tsx`, and a parser/render test (`src/test/c1reference.test.tsx`). No markdown content was changed; the C1 modules and reference markdown were verified structurally complete (14 modules × 3 lessons + test, all 11 lesson sections present).

### Files Changed

* `src/content/c1reference.ts` (new)
* `src/pages/C1Reference.tsx` (new)
* `src/test/c1reference.test.tsx` (new)
* `src/App.tsx`
* `src/pages/C1Curriculum.tsx`
* `AGENTS.md`
* `.ai/CONTINUATION.md`

### SEO Status

`/c1/reference` is an app-internal SPA learning route; base metadata still comes from `index.html`. No public indexable landing page or link structure for crawlers was added, so route-level SEO remains as-is.

### Sitemap Status

No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists. The new route is app-internal/learning-oriented; no sitemap change was made. Missing sitemap/robots remains documented technical debt.

### Commands Run

* `npm run lint` result: pass
* `npm test` result: pass (88 tests, existing act/router warnings)
* `npm run validate:vocabulary` result: pass
* `npm run build` result: pass with existing large chunk warning

## 2026-06-27: Added common AI working protocol

### Summary

Merged the shared AI operating protocol into this root guide without duplicating the user prompt verbatim, preserved current project-specific knowledge, refreshed framework/SEO/sitemap/deployment/environment details from the repo, and aligned the handoff process with `.ai/CONTINUATION.md`.

### Files Changed

* `AGENTS.md`
* `.ai/CONTINUATION.md`

### SEO Status

No public route, page metadata, link structure, or indexable content route was added. Base SEO remains in `index.html`; route-level metadata remains technical debt.

### Sitemap Status

No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists. No new indexable route was added, so no sitemap change was made. Missing sitemap/robots remains documented technical debt for public indexing.

### AGENTS.md Status

Root `AGENTS.md` existed and was consolidated with the common AI protocol plus verified project details.

### Continuation File Status

`.ai/CONTINUATION.md` existed and was updated to reflect this documentation/protocol phase.

### Commands Run

* `npm run validate:vocabulary` result: pass
* `npm test` result: pass with existing warnings
* `npm run lint` result: pass
* `npm run build` result: pass with existing large chunk warning
* `git diff --check` result: pass

### Last Completed Phase

Common AI working protocol and continuation handoff documentation were added/updated for the existing React + Vite PWA.

### Next Phase

Continue the previously planned reviewed vocabulary extraction work, starting with C1 markdown prose, unless a higher-priority product task supersedes it.

### Known Risks / Notes

This task was documentation/protocol-only; no runtime code or routes changed.
