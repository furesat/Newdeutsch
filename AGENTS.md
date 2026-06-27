# AGENTS.md

## Project Identity

* Project name: Newdeutsch / DeutschWeg A1.
* Business purpose: Türkçe açıklamalı Almanca öğrenme uygulaması.
* Target users: Türkçe konuşan, özellikle A1 başlangıç ve C1 ileri Almanca çalışan öğrenciler.
* Main value proposition: Ders, kelime, sınav, müzikle öğrenme, SRS tekrarları, C1 müfredatı ve yerel/senkron ilerleme özelliklerini tek PWA içinde sunar.

## Current Technical Stack

* Framework: React + Vite PWA.
* Language: TypeScript.
* Styling system: Tailwind CSS utility sınıfları + repo içi UI primitive bileşenleri.
* Package manager: `npm` (`package-lock.json` mevcut).
* Database/backend: Dexie/IndexedDB yerel veri; Supabase ile isteğe bağlı senkronizasyon.
* Auth system: Supabase istemci entegrasyonu; çoklu yerel profil desteği.
* CMS/content source: Kod içi A1 içerikleri (`src/content/**`), çalışma zamanında okunan C1 markdown dosyaları (`public/c1/modules.md`, `public/c1/reference.md`) ve şarkı söz/çeviri dosyaları (`public/songs/**`).
* Deployment platform: Vercel hedeflenir; Netlify config de bulunur.
* Important third-party services: Azure Speech serverless TTS (`api/tts.ts`), Web Speech API fallback, Supabase sync.

## Project Structure

* `src/App.tsx`: Ana routing ve lazy page yükleme.
* `src/main.tsx`: React uygulama girişi.
* `src/components/`: Layout, global bileşenler ve kelime aksiyon menüsü.
* `src/components/ui/`: UI primitive'leri, markdown render yardımcıları, TTS button ve tappable text.
* `src/content/`: A1 kurs modülleri, sözlük, gramer, sınav ve şarkı meta verileri.
* `src/features/lesson/`: Ders blok render bileşenleri.
* `src/features/music/`: Şarkı sözlerini/çevirilerini ayrıştırma, sync ve alıştırma yardımcıları.
* `src/lib/`: SRS, IndexedDB, sync, TTS, cevap normalizasyonu ve paylaşılan iş mantığı.
* `src/pages/`: Uygulama sayfaları.
* `src/test/`: Vitest testleri.
* `public/c1/`: C1 modül bankası ve gramer referansı markdown kaynakları.
* `public/songs/`: MP3 dosyaları, `lyrics.txt` ve satır çevirileri.
* `api/tts.ts`: Vercel serverless Azure Speech proxy.
* `supabase/migrations/`: Supabase migration dosyaları.

## Core Routes / Pages

* `/`: Dashboard / ana sayfa.
* `/curriculum`: A1/C1 müfredat seçimi ve kurs listesi.
* `/module/:moduleId`: A1 modül detayları.
* `/lesson/:lessonId`: A1 ders sayfası.
* `/dictionary`: Yapılandırılmış A1/şarkı sözlüğü.
* `/vocabulary`: Kullanıcının geçerli, Türkçe anlamı tamamlanmış kelime haznesi.
* `/review`: SRS kelime tekrarı.
* `/grammar`: Gramer referansı.
* `/exam`: Sınav ekranı.
* `/music` ve `/music/:songId`: Müzikle öğrenme listesi ve şarkı çalışma ekranı.
* `/c1`, `/c1/module/:moduleId`, `/c1/lesson/:lessonId`, `/c1/test/:moduleId`: C1 müfredat, modül, ders ve test ekranları.
* `/settings`, `/profile`, `/onboarding`: Kullanıcı ayarları, profil ve başlangıç akışı.

## SEO System

* Bu repo SPA/PWA olarak çalışır; rota bazlı dinamik metadata sistemi sınırlıdır.
* Temel HTML metadata `index.html` içindedir.
* Şu anda statik `public/sitemap.xml` yoktur.
* Yeni herkese açık/indexlenebilir route veya landing page eklenirse benzersiz başlık, açıklama, anlaşılır link metni ve mümkünse canonical/OG metadata değerlendirilmelidir.
* Uygulama içi öğrenme ekranları çoğunlukla SPA deneyimi olduğu için indeks kararı dikkatli verilmelidir.
* Görsellerde `alt` metni ve boyut/performance etkisi kontrol edilmelidir.
* Çok dilli/hreflang sistemi yoktur; kullanıcı arayüz dili Türkçedir.

## Sitemap Rules

* Her görev sonunda `public/sitemap.xml`, sitemap generator veya `robots.txt` olup olmadığı kontrol edilir.
* Yeni public/indexlenebilir route eklenirse `public/sitemap.xml` oluşturmayı veya güncellemeyi değerlendir.
* Yeni route uygulama içi, oturum/ilerleme odaklı veya indekslenmemesi gereken bir ekran ise sitemap'e ekleme ve final raporunda belirt.
* `robots.txt` eklenirse sitemap referansı doğru mutlak URL ile verilmelidir.

## Build, Test, and Dev Commands

* Install: `npm install`
* Dev: `npm run dev`
* Build: `npm run build`
* Lint/typecheck: `npm run lint`
* Test: `npm test`
* Watch tests: `npm run test:watch`
* Preview: `npm run preview`

## Environment Variables

* Server-side Vercel Azure Speech variables, `VITE_` öneki olmadan:
  * `MIC1` and/or `MIC2`: Azure Speech subscription keys.
  * `REGION`: Azure Speech region, e.g. `westeurope`.
  * `ENDPUNKT`: Optional Azure endpoint override.
* Client-side Supabase variables are handled by the existing Supabase integration; never commit real secrets.

## Data / Database Notes

* Dexie DB name: `deutschweg-a1`.
* IndexedDB stores include `cards` for SRS and `kv` for progress/settings.
* Progress is profile-scoped via `progress:<profileId>` keys.
* Settings are global and include `savedWords`, `favorites`, profiles and active level.
* SRS cards are namespaced with active profile IDs.
* Supabase migration `0001_device_state.sql` supports device state backup/sync.

## Design System / UI Rules

* Use existing Tailwind tokens/classes and `Card`, `Button`, `EmptyState`, `PageHeader`, `SpeakButton` patterns.
* UI copy remains Turkish.
* Components should stay functional React components.
* Preserve mobile-first touch behavior and desktop right-click behavior.
* Use semantic buttons/labels and accessible aria text when interactive controls are icon-only.

## Coding Conventions

* Do not wrap imports in try/catch.
* Prefer small, typed helpers in `src/lib/` for shared business rules.
* Reuse existing content structures rather than creating duplicate systems.
* Keep Turkish user-facing messages; technical names and code comments may be English.
* Validate data at boundaries before storing it.
* Avoid noisy debug logs in committed code.

## Business Logic

* Vocabulary saving must use structured vocabulary data, not raw selected/visible text.
* Only valid German vocabulary items with non-empty Turkish translations may be saved.
* Turkish translations, Turkish explanations, normal paragraph text and grammar explanation text must not be saved as vocabulary.
* Missing Turkish translations must show the Turkish friendly message: `Bu kelime için henüz Türkçe anlam eklenmemiş.`
* Duplicate vocabulary entries are prevented by stable id and fallback German key.
* Invalid legacy saved vocabulary entries are filtered out of normal vocabulary review/listing.
* SRS cards must not be created from vocabulary items with missing German or Turkish fields.
* Music lyrics are loaded from `public/songs/lyrics.txt`; full lyrics are not embedded in source code.
* Song line translations live in `public/songs/translate`; `parseLyricTranslations` supports quoted and unquoted slug keys.
* C1 curriculum content remains in `public/c1/modules.md` and `public/c1/reference.md`; do not embed full C1 content in source code.
* Azure Speech secrets stay server-side; client calls `/api/tts` and falls back to Web Speech when unavailable.

## Known Issues / Technical Debt

* SPA route-level SEO metadata and sitemap generation are minimal; public marketing/SEO pages would need a richer SEO setup.
* Existing tests emit React Router future flag warnings and some jsdom `act(...)` warnings, but the current test suite passes. `window.scrollTo` is mocked in `src/test/setup.ts` for jsdom route-render tests.
* Some legacy `favorites` entries may not have structured vocabulary metadata; migration filters invalid entries from normal saved words.
* Vocabulary type metadata is not yet fully populated across all existing A1/song content.

## Recent Changes

* 2026-06-27 — Applied Gemini Code Assist vocabulary consistency follow-ups.
  * Files changed: `src/pages/SongStudy.tsx`, `src/store/useStore.ts`, `.ai/CONTINUATION.md`, `AGENTS.md`.
  * SEO changes: No public route, metadata, link structure, or indexable content route was added.
  * Sitemap status: No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no new indexable route was added, so no sitemap change was needed.
  * Tests/build run: `npm run validate:vocabulary`, `npm test`, `npm run lint`, `npm run build`, `git diff --check`.
  * Remaining next steps: Optional reviewed static id/level/type enrichment for A1/song content; optional cleanup of remaining React Router future flag and async `act(...)` warnings.

* 2026-06-27 — Fixed vocabulary saving so only structured German words with Turkish meanings are accepted.
  * Files changed: `src/lib/vocabulary.ts`, `src/types/progress.ts`, `src/store/useStore.ts`, `src/components/WordActionMenu.tsx`, `src/components/ui/TappableText.tsx`, `src/features/lesson/blocks.tsx`, `src/pages/Dictionary.tsx`, `src/pages/SongStudy.tsx`, `src/pages/Vocabulary.tsx`, `src/lib/cards.ts`, `src/test/vocab-store.test.ts`, `AGENTS.md`.
  * SEO changes: No public route or metadata change.
  * Sitemap status: No sitemap file exists; no new indexable route was added.
  * Tests/build run: `npm test`, `npm run lint`, `npm run build`, `git diff --check`.
  * Remaining next steps: Gradually add stable vocabulary IDs, CEFR levels and word types directly to all content items; consider a visible cleanup UI for users with invalid legacy vocabulary entries.

* 2026-06-27 — Applied vocabulary audit phase 1 and Gemini Code Assist critical fixes.
  * Files changed: `src/lib/vocabulary.ts`, `src/store/useStore.ts`, `src/pages/Dictionary.tsx`, `src/test/vocabulary-audit.test.ts`, `package.json`, `VOCABULARY_AUDIT_REPORT.md`, `AGENTS.md`.
  * SEO changes: No public route, page metadata, link structure, or indexable content route was added.
  * Sitemap status: No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no new indexable route was added, so no sitemap change was needed.
  * Tests/build run: `npm run validate:vocabulary`, `npm test`, `npm run lint`, `npm run build`, `git diff --check`.
  * Remaining next steps: Continue full vocabulary audit in phases: tappable wrappers, C1 markdown/reference intended vocabulary, then optional schema enrichment with static ids/levels/types in content data.

* 2026-06-27 — Expanded addable vocabulary to existing paired education-document expressions.
  * Files changed: `src/content/course.ts`, `VOCABULARY_AUDIT_REPORT.md`, `AGENTS.md`.
  * SEO changes: No public route, metadata, or URL change.
  * Sitemap status: No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no new indexable route was added, so no sitemap change was needed.
  * Tests/build run: `npm run validate:vocabulary`, `npm test`, `npm run lint`, `npm run build`, `git diff --check`.
  * Remaining next steps: Continue phased audit for C1 markdown/reference vocabulary and true per-word expansion with reviewed Turkish meanings/explanations.

* 2026-06-27 — Added explicit C1 markdown/reference vocabulary to the addable dictionary.
  * Files changed: `src/content/c1-vocabulary.ts`, `src/content/course.ts`, `src/pages/Dictionary.tsx`, `src/test/vocabulary-audit.test.ts`, `VOCABULARY_AUDIT_REPORT.md`, `AGENTS.md`.
  * SEO changes: No public route, metadata, or URL change.
  * Sitemap status: No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no new indexable route was added, so no sitemap change was needed.
  * Tests/build run: `npm run validate:vocabulary`, `npm test`, `npm run lint`, `npm run build`, `git diff --check`.
  * Remaining next steps: Review non-table C1 prose and tappable wrappers for additional intended vocabulary; avoid unreviewed automatic word splitting.

* 2026-06-27 — Hardened C1 tappable markdown so Turkish translations are not addable vocabulary.
  * Files changed: `src/components/ui/C1Markdown.tsx`, `src/components/ui/TappableText.tsx`, `src/test/c1.test.tsx`, `VOCABULARY_AUDIT_REPORT.md`, `AGENTS.md`.
  * SEO changes: No public route, metadata, or URL change.
  * Sitemap status: No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no new indexable route was added, so no sitemap change was needed.
  * Tests/build run: `npm run validate:vocabulary`, `npm test`, `npm run lint`, `npm run build`, `git diff --check`.
  * Remaining next steps: Audit A1 lesson block and song-study tappable wrappers, then continue reviewed prose-to-vocabulary expansion.

* 2026-06-27 — Audited tappable vocabulary flows and fixed structured level/id preservation.
  * Files changed: `src/components/WordActionMenu.tsx`, `src/components/ui/TappableText.tsx`, `src/pages/SongStudy.tsx`, `src/store/useStore.ts`, `src/test/c1.test.tsx`, `src/test/vocab-store.test.ts`, `AGENTS.md`.
  * SEO changes: No public route, metadata, link structure, or indexable content route was added.
  * Sitemap status: No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no new indexable route was added, so no sitemap change was needed.
  * Tests/build run: `npm run validate:vocabulary`, `npm test`, `npm run lint`, `npm run build`, `git diff --check`.
  * Remaining next steps: Continue deeper audit of multi-word tappable matching in prose and song lyrics; avoid automatic prose splitting or unreviewed translation creation.

* 2026-06-27 — Added structured multi-word dictionary phrase matching to tappable text.
  * Files changed: `src/components/ui/TappableText.tsx`, `src/test/c1.test.tsx`, `.ai/CONTINUATION.md`, `AGENTS.md`.
  * SEO changes: No public route, metadata, link structure, or indexable content route was added.
  * Sitemap status: No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no new indexable route was added, so no sitemap change was needed.
  * Tests/build run: `npm run validate:vocabulary`, `npm test`, `npm run lint`, `npm run build`, `git diff --check`.
  * Remaining next steps: Audit A1 lesson block wrappers and song-study phrase-level glossary behavior; avoid automatic prose splitting or unreviewed translation creation.

* 2026-06-27 — Aligned A1 lesson and SongStudy vocabulary IDs/guards with the structured vocabulary flow.
  * Files changed: `src/features/lesson/blocks.tsx`, `src/lib/cards.ts`, `src/pages/SongStudy.tsx`, `src/lib/cards.test.ts`, `.ai/CONTINUATION.md`, `AGENTS.md`.
  * SEO changes: No public route, metadata, link structure, or indexable content route was added.
  * Sitemap status: No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no new indexable route was added, so no sitemap change was needed.
  * Tests/build run: `npm run validate:vocabulary`, `npm test`, `npm run lint`, `npm run build`, `git diff --check`.
  * Remaining next steps: Audit phrase-level song glossary behavior and optional static id/type enrichment; avoid automatic prose splitting or unreviewed translation creation.

* 2026-06-27 — Added phrase-level SongStudy glossary matching for existing song vocabulary.
  * Files changed: `src/pages/SongStudy.tsx`, `src/test/songs.test.tsx`, `.ai/CONTINUATION.md`, `AGENTS.md`.
  * SEO changes: No public route, metadata, link structure, or indexable content route was added.
  * Sitemap status: No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no new indexable route was added, so no sitemap change was needed.
  * Tests/build run: `npm run validate:vocabulary`, `npm test`, `npm run lint`, `npm run build`, `git diff --check`.
  * Remaining next steps: Optional reviewed static id/level/type enrichment for A1/song content; avoid automatic prose splitting or unreviewed translation creation.

* 2026-06-27 — Refactored SongStudy glossary phrase helpers into the music feature layer.
  * Files changed: `src/features/music/glossary.ts`, `src/pages/SongStudy.tsx`, `src/test/songs.test.tsx`, `.ai/CONTINUATION.md`, `AGENTS.md`.
  * SEO changes: No public route, metadata, link structure, or indexable content route was added.
  * Sitemap status: No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no new indexable route was added, so no sitemap change was needed.
  * Tests/build run: `npm run validate:vocabulary`, `npm test`, `npm run lint`, `npm run build`, `git diff --check`.
  * Remaining next steps: Optional reviewed static id/level/type enrichment for A1/song content or non-behavioral test-warning cleanup.

* 2026-06-27 — Added jsdom scroll mock for route-render tests.
  * Files changed: `src/test/setup.ts`, `.ai/CONTINUATION.md`, `AGENTS.md`.
  * SEO changes: No public route, metadata, link structure, or indexable content route was added.
  * Sitemap status: No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no new indexable route was added, so no sitemap change was needed.
  * Tests/build run: `npm run validate:vocabulary`, `npm test`, `npm run lint`, `npm run build`, `git diff --check`.
  * Remaining next steps: Optional reviewed static id/level/type enrichment for A1/song content; optional cleanup of remaining React Router future flag and async `act(...)` warnings.

* 2026-06-27 — Vocabulary coverage phase 1 connected paired education text.
  * Files changed: `src/content/course.ts`, `src/features/lesson/blocks.tsx`, `src/pages/LessonPage.tsx`, `src/components/ui/TappableText.tsx`, `src/test/vocabulary-audit.test.ts`, `VOCABULARY_COVERAGE_REPORT.md`, `.ai/CONTINUATION.md`, `AGENTS.md`.
  * SEO changes: No public route, metadata, link structure, or indexable page was added.
  * Sitemap status: No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no new indexable route was added, so no sitemap change was needed.
  * Tests/build run: `npm run validate:vocabulary`, `npm test`, `npm run lint`, `npm run build`, `git diff --check`.
  * Remaining next steps: Continue reviewed extraction for C1 markdown prose, A1 grammar explanations/pitfalls, speaking phrases, and song lyric vocabulary beyond existing structured glossary data.

* 2026-06-27 — Corrected vocabulary coverage phase 1 and added lesson vocabulary panel.
  * Files changed: `src/lib/lessonVocabulary.ts`, `src/content/course.ts`, `src/components/ui/TappableText.tsx`, `src/pages/LessonPage.tsx`, `src/test/vocabulary-audit.test.ts`, `VOCABULARY_COVERAGE_REPORT.md`, `.ai/CONTINUATION.md`, `AGENTS.md`.
  * SEO changes: No public route, metadata, link structure, or indexable page was added.
  * Sitemap status: No `public/sitemap.xml`, sitemap generator, or `robots.txt` exists; no new indexable route was added, so no sitemap change was needed.
  * Tests/build run: `npm run validate:vocabulary`, `npm test`, `npm run lint`, `npm run build`, `git diff --check`.
  * Remaining next steps: Continue reviewed extraction for C1 markdown prose and other unstructured content; keep long full sentences out of vocabulary unless deliberately reviewed as fixed phrases.
