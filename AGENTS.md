<!-- ZERO-FRICTION-GLOBAL:2026-12-17 -->
# ZERO-FRICTION — Evrensel ürün ve geliştirme standardı

Ürün sahibi kararı: 17 Aralık 2026. Tüm mevcut ve gelecekteki projeler, ajanlar, modüller, arayüzler, entegrasyonlar ve otomasyonlar için zorunlu kabul standardı. Bu belge hedef davranışı tanımlar; uygulanmış veya canlı doğrulanmış özelliklerin listesi değildir. Projeye özgü teknik, güvenlik, bütçe, lisans ve ekip kuralları korunur.

## 1. Amaç: bağla, aç, kullan
Kullanıcı işini yaptırmak için ürünü kullanır; izin, token, bağlantı, port, kimlik veya ayar yönetmek için değil. Karmaşıklık motorun içinde kalır. Yeni özellik, panel, araç veya commit sayısı değil, tamamlanan gerçek iş ve azaltılan kullanıcı müdahalesi başarıdır.

## 2. Varsayılan deneyim
- İlk meşru bağlantı ve sağlayıcının zorunlu izin akışı tamamlandığında, doğrulanmış kapsam içindeki rutin yetenekler kullanıma hazırdır. Aynı yetki için bağımsız model, oda, modül, marka, taslak veya MCP izin düğmeleri ekleme.
- Açık kullanıcı talimatı veya mevcut sınırları belli otomasyon politikası ile yetkili işi gerçekleştir; gereksiz tekrar onayı isteme.
- Bir AI'ın kendi ürettiği talimat, taslak veya önizleme yeni bir dış etki için kullanıcı yetkisi değildir. Yeni sağlayıcı kapsamı, harcama, özel veri aktarımı veya yüksek riskli işlem için gerekli gerçek yetkilendirmeyi koru. Platformun zorunlu kontrollerini aşma.
- Normal kullanımda teknik kimlik, token, terminal veya geliştirici yardımı gerektirme. Tek anlaşılır başlangıç akışı ve doğru hazır/bağlanıyor/müdahale gerekiyor durumları sun. Gelişmiş ayarları tek ikincil alanda topla.
- Kullanıcı kapsamı daraltabilir, bağlantıyı kaldırabilir veya otomasyonu durdurabilir. İptal edilen yetki otomatik olarak geri verilmez.

## 3. Mimari
- Mevcut kimlik, tenant/hesap/oda izolasyonu, sağlayıcı kapsamı, açık talimat ve kalıcı otomasyon politikası merkezi karar mekanizmasında birleştirilir. Aynı iş için paralel izin veritabanı, görev/yayın motoru veya yeni bağımsız onay katmanı oluşturma.
- Sohbet/MCP veya başka bir yetkili kontrol yüzeyi yalnızca kuyruk oluşturmaz; gerçek işin yürütülmesini ve doğrulanmış sonucunu destekler. İş kimliği, durum, gerekirse önizleme ve sağlayıcı makbuzu/kanıt döndür. Kuyruk, taslak, mock ve tamamlanmış iş birbirine karışmaz.
- Secrets güvenli depoda kalır; repo, log ve araç sonuçlarına girmez. Kimlik doğrulama, izolasyon, yetki iptali, acil durdurma, denetim izi ve idempotency korunur. Güvenlik sınırını gevşeterek başarı numarası üretme.
- Mevcut çalışan entegrasyonları koru. Onaysız ek bütçe, ücretli sağlayıcı değişimi veya kota aşımı yok. Harici lisansları koru; referans alınan projeyi kopyalamak yerine uygun özgün kod veya açıkça uyumlu bağımlılık kullan.

## 4. Güncelleme yeniden kurulum değildir
- Kimlik ve kurulum konumunu mümkün olduğunca sabit tut; kullanıcı bağlantıları, tercihleri, görevler, otomasyonlar, geçmiş ve iptaller sürümden bağımsız kalıcı depoda korunur.
- Sürümlü ve tekrar uygulanabilir veri migrasyonu, gerekli yedek, atomik geçiş ve geri dönüş. Kullanıcı verisini silerek hata çözme.
- Geçerli oturum ve tokenları desteklenen resmi yöntemlerle doğrula/yenile; yalnızca gerçekten zorunlu olduğunda tek net müdahale iste. Sürekli geçerlilik garantisi verme.
- Yetkili servisler başlangıç/güncelleme sonrası toparlanır; sınırlı retry/backoff ve doğru hata sınıfları kullan. Kalıcı hatayı saklama. Offline çalışma sınırlarını doğru göster.
- Dayanıklı görev durumu ve güvenli checkpoint: belirsiz dış etkiyi körlemesine tekrar etme, aynı işi iki kez gerçekleştirme. Zamanlama ve kaçırılan iş politikası mevcut motorla uygulanır.

## 5. Geliştirme önceliği
1. Güncel kaynak, kurulu sürüm ve açık PR'ları incele; paralel ajanların kodunu ezme.
2. Mevcut uçtan uca iş akışını gerçek yetkili kullanıcıyla çalıştır. Gereksiz tekrarları kaldır; hatanın kaynağını düzelt.
3. Zamanlanmış görev, ağ kesintisi, yeniden başlatma ve güncelleme sonrasında aynı akışı doğrula.
4. Mevcut bağlantı ve özelliklerde regresyon olmadığını kanıtla.
5. Ancak bu kapılardan sonra yeni özellik, ekran veya platform ekle.

## 6. Zorunlu kabul kriterleri
Uygulanabilir senaryolar ayrı ayrı kanıtlanır: ilk bağlantı sonrası gerçek görev; yeni oturum/yeniden başlatma; ardışık güncelleme ve mümkünse geri dönüş; yetkili uzaktan kontrol ve doğrulanmış sonuç; zamanlanmış işin gerçekten yürütülmesi; kesinti sonrası toparlanma; tekrar denemede mükerrer dış etki olmaması; iptal edilmiş/yanlış hesap, tenant, oda ve acil durdurmanın doğru reddi; yeni kullanıcının geliştirici yardımı olmadan kullanabilmesi.

Test raporunda SOURCE_READY, FIXTURE_PASSED, PLATFORM_BUILD_VERIFIED, LIVE_VERIFIED ve BLOCKED ayrı yazılır. Stub/mock, unit test, CI veya merge canlı kabul yerine geçmez. Gerçek dış etki testi için gerçek yetki gerekir. Hata katmanı, kodu, çözüm ve gerekiyorsa tek kullanıcı müdahalesi açık raporlanır. Projeye uygulanamayan kriter neden uygulanamadığıyla belirtilir.

## 7. Ajan çalışma kuralı
Her işe başlamadan bu standardı ve mevcut proje kurallarını oku. PR öncesi sor: kullanıcıdan bir eylem azalıyor mu, mevcut motor/izin tekrar mı ediliyor, gerçek iş tamamlanıyor mu, güncellemelerde korunuyor mu? Sonuç üretmiyorsa yeni katman ekleme. Kod, test, kurulum ve canlı kabulü ayrı raporla. Projeye özgü branch, review ve release süreçlerine uy. Yeni projelerde bu standardı kök AGENTS.md dosyasına dahil et.

**Kullanıcı için basitlik, sistem için güvenlik, AI için işlevsellik. Bağla. Aç. Kullan.**

---

# Mevcut projeye özgü kurallar (korundu)

# AGENTS.md

Operating guide for AI agents. **Read before any change.**

**Prime directive:** think deep · change small · verify real · handoff compact · chat silent.
**Never invent** facts (routes, content, business logic, env values, pricing). When unknown → write `to verify`, don't guess.

---

## Task loop (every time)

1. **READ** — this file → `.ai/CONTINUATION.md` → recent commits → task files
2. **INSPECT** — framework, package manager, commands (build/test/lint/typecheck), routes, data source, SEO/sitemap setup
3. **PATCH** — smallest safe change that fits existing architecture; reuse existing patterns
4. **VERIFY** — run the real commands; only claim *pass* if it actually passed
5. HANDOFF — `.ai/CONTINUATION.md` snapshot'ını üzerine yaz;
   yapı/rota/giriş noktası değiştiyse `.ai/MAP.md`'yi de güncelle (kaba tut)
6. **REPLY** — `done` (see Chat output)

---

## Chat output (default = nearly silent)

| Situation | Reply |
|---|---|
| Success | `done` |
| Split, needs approval | `devam` |
| Failure | `blocked: reason` / `cmd: <failed cmd>` / `need: <next safe step>` |

Same for **PR body**: empty or `done`. PR title carries the meaning.

Write more **only** if: user asks for a report · urgent security/data/deploy risk · manual user action required · continuation state missing/ambiguous.
No status dumps, file-by-file lists, full logs, or "no change in X" notes — details live in `.ai/CONTINUATION.md`, commits, diffs.

---

## Hard rules (always)

- **No invented** routes, content, business rules, env values.
- **No exposed** secrets; never weaken auth, validation, permissions, or RLS.
- **No duplicate** systems — reuse what works; don't rewrite working architecture without strong reason.
- **No broken repo**, no overwriting unrelated user work.
- Env vars → placeholder names only, documented (`PUBLIC_SITE_URL="https://example.com"`).
- Add dependencies only when necessary.
- Yapısal değişiklikten sonra bayat `.ai/MAP.md` bırakma — bayat harita hiç haritadan kötüdür.

---

## Conditional rules (apply only when the task touches them — silent in chat if untouched)

### i18n (çok dilli — dile dokunan her task'ta)

- Yeni/değişen metin → DE/EN/TR üçü için de çeviri üret. Bir dili eksik bırakma.
- Kapsam: arayüz metinleri (src/i18n). Ders/alıştırma içeriği (src/content/**, public/c1, alıştırma yönergeleri, akıllı pratik soruları) bilerek yalnız Türkçedir — kurs Türkçe konuşanlar için; buna çeviri ekleme. İstisna: İngilizce anlatımlı kurs `src/content/en/**` (Course.lang 'en') çeviri değil, İngilizce konuşanlar için ayrı yazılır (docs/EN_COURSE.md).
- Var olmayan çeviri key'ine atıfta bulunma; key yapısını/isimlerini mevcut desene göre tut.
- Internal enum değerleri İngilizce kalır — enumları çevirme.
- Dile özgü biçimi (tarih, sayı, para, çoğul) her dile uygula.

- **UI** → semantic HTML, input labels, useful alt text, keyboard + focus states, contrast, mobile, empty/error/loading states. ARIA only when it helps.
- **Public page/route** → unique title, meta description, canonical, OG/Twitter, one H1, readable slug, internal links, schema where useful, hreflang (multilingual), index/noindex decision.
- **New indexable route** → add to sitemap/generator. If excluded → note why.
- **Performance** → no oversized assets, blocking scripts, duplicate fetches, needless re-renders, eager loading of large data.

---

## Task splitting

Too big / risky / translation-sensitive → do **only phase 1**, leave repo stable, write remaining phases to `.ai/CONTINUATION.md`, reply `devam`, **stop**.
On user `devam` → resume the open phase from `.ai/CONTINUATION.md`. Never continue silently.

---

## `.ai/CONTINUATION.md` — snapshot, not diary (overwrite each run)

```md
st: stable|unstable|blocked
phase: done|active|split|blocked
last: "what was just done"
chg:
- f: path/to/file
  a: add|edit|fix|rm|docs|cfg
  n: "short note"
vfy:
- c: "npm run build"
  r: pass|fail|skip
next: ["required next action"]
avoid: ["do-not rule"]
```

Optional keys, only when relevant: `seo map route env db auth dep risk pr`.
Omit empty sections. No secrets, no history, no prose reports.

---

# Project Facts

Fill from **verified repo files only**. Keep current. Don't bloat.

- **Stack:** React + Vite PWA; TypeScript; npm (`package-lock.json`); Tailwind CSS utilities + repo UI primitives; Dexie/IndexedDB local data; optional Supabase backup/sync; Supabase Auth login (email+password, optional Google/Microsoft (azure)/Apple via `VITE_AUTH_PROVIDERS`, persistent session) + guest mode, plus local multi-profile support; typed A1 content in `src/content/**`; runtime C1 markdown in `public/c1/modules.md` and `public/c1/reference.md`; song lyrics/translations in `public/songs/**`; Vercel target with Netlify alternative; Capacitor 8 iOS shell (`ios/`, `capacitor.config.ts`, remote URL mode → live site; docs/IOS_APP.md); Azure Speech serverless TTS (`api/tts.ts`), Web Speech API fallback, Google Fonts, `vite-plugin-pwa`.
- **Commands:** `npm install`; `npm run dev`; `npm run build` (`tsc -b && vite build`); `npm run preview`; `npm test`; `npm run test:watch`; `npm run lint` (`tsc -b`); `npm run validate:vocabulary` (`vitest run src/test/vocabulary-audit.test.ts`); `npm run ios:sync` (build + `cap sync ios`, Mac); `npm run ios:open` (Xcode); vocab images: `node scripts/import-vocab-images.mjs [git-ref]` (default origin/codex/education-images; playwright-core resolvable); accessibility scan: `npm run a11y` (scripts/a11y-scan.mjs, axe-core devDependency, needs `npx vite preview --port 4173` + playwright-core resolvable; docs/ACCESSIBILITY.md); song energy envelopes: `node scripts/song-energy.mjs` with `npx vite preview --port 4173` running (needs playwright-core resolvable). No separate ESLint script in `package.json`.
- **A2 exams:** 23 original adult mock tests (three existing + twenty new, IDs a2-4–a2-23) via src/content/goetheA2Expansion.ts. A2Part document/pictures supports selectable printed-document layouts and a shared nine-photo listening answer board in src/features/goethe/A2Documents.tsx. docs/GOETHE_A2_EXPANSION.md records image prompt, format references, TTS and self-assessment limitations, and remaining B1 engine/bank phase.
- **B1 exams:** /exam?mode=goethe-b1 (engine from Codex PR #192: module clocks, drafts, separate module scores, self-rated writing/speaking). Content is hand-written from Codex's 20 topics, all 20 tests (src/content/goetheB1TestNN.ts via buildB1 in goetheB1Build.ts); answers must paraphrase, nothing reused between tests (src/test/goethe-b1-content.test.ts). Not guest-open. docs/GOETHE_B1.md.
- **English-medium course:** `src/content/en/` COURSE_EN_A1 (Course.lang 'en', module ids en-mNN, `tr` fields = English meaning, not in getDictionary); profile-scoped `settings.courseLang` tr|en (Onboarding + Settings → Kurs dili), independent of UI language; `courseForLevel(level, lang)` falls back to Turkish; SavedWord.meaningLang 'en' labels English meanings (Review/Wortschatz); done en-m00–en-m14 (English A1 complete); docs/EN_COURSE.md.
- **A1/A2 practice expansion:** new exercise kinds `spot` (find + fix the one wrong word), `sort` (group items) and `speak` (say the sentence, pronunciation check ≥ 60, typed fallback) in src/types/content.ts, UI in src/features/exercise/ExerciseItem.tsx, helpers src/lib/spot.ts, guarded by src/test/practice-kinds.test.tsx; added topic by topic (done: every A1 m01–m14 and A2 a2-m01–a2-m13 lesson has a "Pekiştirme" block, always the last block of the lesson; B1 b1-m01–b1-m13 too (all lessons covered); smart practice rounds end with an article sort); optional lesson warm-up with 3 items from completed earlier lessons (src/lib/warmup.ts, src/features/lesson/Warmup.tsx, step 1 of every A1/A2/B1 lesson, no evidence); plan and next phases in docs/A1_A2_PRACTICE_PLAN.md.
- **C1 active course:** Chapter 1 has 15 lesson activities + 3 final tasks in runtime `public/c1/modules.md` fenced `c1-activity` JSON; parser `src/content/c1activities.ts`, UI `src/features/c1/Activities.tsx` + TR/DE/EN `copy.ts`; profile `Progress.c1Activities` (existing progress backup/sync), drafts on blur, first response then revision + self-assessment, active section/finish gates. Optional existing AI feedback with `context: c1` for appropriate formal register; chapter Live variants reuse token/client and du/ihr hotel context. Chapter 2 (Satzbau) rewritten the same way on 2026-10-22 and chapters 3–14 on 2026-10-24 (ids c1-N-*, no Live variant; classic 100-point tests replaced by 3 active final tasks per chapter); all 14 chapters active, human teacher review of the new German texts to verify; see docs/C1_ACTIVE_COURSE.md.
- **Use:** internal, no paid sale for now (owner, 2026-12-25); Eder Hotels may use it, so the staff area comes first. Open points: docs/SALES_READINESS.md. Default profile is one neutral `Profil` (never real names in `defaultProfiles`); `VITE_SONGS_AUDIO=off` removes songs from the UI and the build; app fonts are self-hosted (@fontsource-variable), only games load Google Fonts; the Eder staff area shows the unchanged Las Eders logo (`src/features/team/LasEdersLogo.tsx`).
- **Structure:** `api/` Vercel serverless functions (`lyrics-sync.ts` lrclib LRC proxy, `tts.ts`, `lab-auth.ts`, `lab-feedback.ts`, `lab-replay.ts`, `lab-live-token.ts`, `lab-tts.ts` Gemini regional-style TTS for Konuşmacı kulağı; `pronunciation.ts` Azure Speech pronunciation assessment proxy (16 kHz WAV + reference text → scores, MIC1/MIC2/REGION, same lab_access guard, no daily cap — user decision 2026-10-05: unlimited use is fine); `_lab.ts` shared helper incl. Gemini call, not a route; `_ttsStore.ts` Vercel Blob TTS archive helper, not a route; `academy.ts` private IT-Techniker Akademie API (access/catalog/customer/feedback/lab) + `_academy.ts` Supabase token + academy_members check, not a route; `estate.ts` Estate Wars game API (create/join/peek/state/command/invite/react, server-authoritative, ESTATE_SERVER_SECRET)); `public/` static assets/PWA/C1/songs; `public/c1/` runtime C1 markdown; `public/songs/` MP3, lyrics, translations; `src/` React/TypeScript source; `src/components/` layout/global/UI; `src/components/ui/` primitives/markdown/TTS/tappable text; `src/academy/` IT-Techniker Akademie (types, engine, ai prompts/validation, client/access; `content/` is SERVER-ONLY — imported only by api/academy.ts, guarded by test); `src/features/academy/` academy UI; `src/features/estate-wars/` Estate Wars (private two-player board game, isolated from the course: engine/ server/ realtime/ ui/ tests/; own entry `estate-wars.html` + `src/estate-main.tsx`; docs/estate-wars/); `src/content/` A1 course/dictionary/grammar/exam/songs metadata; `src/content/a2/` typed A2 course (COURSE_A2, plan docs/A2_COURSE_PLAN.md, 13 modules complete); `src/content/b1/` typed B1 course (COURSE_B1, plan docs/B1_COURSE_PLAN.md, 13 modules complete); `src/content/speaking/` Speaking Lab chunks (reception scenarios + 15-function bank `functions.ts`, de/tr/en, du/ihr) + receptive Austrian/Salzburg dialect list; `src/features/lesson/` lesson block renderers; `src/features/music/` lyrics/sync/glossary/music helpers; `src/lib/` SRS/IndexedDB/sync/TTS/vocabulary/cards/business helpers; `src/lib/brain/` unified learner model ("tek beyin": read-only merge of cards/practice/articles/mistakes/evidence/lab into word/lesson/skill nodes + N-minute session planner; every db.ts learning write reports via `events.ts` reportLearning; word nodes link to content ids v:<moduleId>:<slug>, game answers feed word nodes; `district.ts` module → building + window lights for the Curriculum 'Mahalle' view `src/features/district/District.tsx`, device pref `deutschweg:curriculum-view`; plan docs/LEARNING_WORLD_PLAN.md); `src/pages/` route pages; `src/store/` Zustand state; `src/test/` Vitest tests/setup; `src/types/` shared types; `supabase/migrations/` Supabase backup/sync migration; `AGENTS.md`; `.ai/CONTINUATION.md`.
- **Routes:** `/ | landing (src/pages/Landing.tsx, TR/DE/EN, FAQ JSON-LD, hreflang ?lang=) for every web visitor (signed in: "open the app"; OAuth/e-mail return → /app); iOS shell → /app | indexable, canonical root`; `/app | app home (dashboard; not onboarded → /onboarding; signed out → login); PWA start_url; OAuth/e-mail redirect target | noindex, not in sitemap`; `/welcome | the same landing for everyone (full page outside Layout) | canonical → root, not in sitemap`; `/impressum | Impressum TR/DE/EN (src/pages/Impressum.tsx, operator Furkan Yonat + office@fures.tech; address still missing — to verify), full page outside Layout, reachable signed-out; linked from landing footer + Settings | indexable, not in sitemap`; `/datenschutz | privacy notice TR/DE/EN (src/pages/Privacy.tsx, shared shell src/components/LegalPage.tsx), DRAFT pending legal review, lists only data flows verified in code; full page outside Layout, reachable signed-out; linked from landing footer + Settings | indexable, not in sitemap (same decision as Impressum)`; `/onboarding | initial setup | app-internal, usually not sitemap`; `/gulben | eight-week A1 foundation path for A2 preparation (src/pages/GulbenPlan.tsx; Turkish course content, profile-scoped device-only checklist; existing lesson progress and tests) | noindex, not in sitemap`; `/eder | staff German area for Eder Hotels, opened by a private link (#k=…, only its SHA-256 in src/lib/teamAccess.ts); account required, no guest mode (progress and membership are saved to it); modules eder-mNN / en-/es-/de-eder-mNN run in the normal lesson engine; docs/EDER_TEAM.md | noindex, not in sitemap`; `/eder-collection | short link for staff: checks the word after # (second SHA-256 in src/lib/teamAccess.ts) and goes to /eder | noindex, not in sitemap`; `/eder/ort | guide for new staff: first-weeks checklist, houses, work rights, everyday life, bus, lifts, trips, addresses (src/features/team/PlaceGuide.tsx, content src/content/team/guide.ts) | noindex, not in sitemap`; `/eder/hoeren | staff listening round (src/features/team/EarRound.tsx): sentences from finished staff lessons, sound first, text on demand; behind the same gate as /eder | noindex, not in sitemap`; `/eder/bilder | staff picture rounds (src/features/team/Pictures.tsx, content/team/pictures.ts): picture + sound, no translation | staff link required, noindex`; `/eder/lehrer | teacher panel (src/features/team/TeacherPanel.tsx): lessons and test results of staff who confirmed the notice; access checked by the database (team_teachers + team_overview(), supabase/migrations/0007_team_teachers.sql, one hotel per teacher or all: 0008_team_teacher_grants.sql) | noindex, not in sitemap`; `/curriculum | A1/A2/B1/C1 curriculum selector | app-internal`; `/module/:id | A1/A2/B1 module detail (ids a2-mNN, b1-mNN) | dynamic app route`; `/lesson/:id | A1/A2/B1 lesson page | dynamic app route`; `/dictionary | structured A1/song/C1 dictionary | index decision deliberate`; `/vocabulary | saved vocabulary | noindex/user-progress`; `/review | SRS review | noindex/user-progress`; `/mistakes | Hata Defteri: wrong exercise answers re-asked with spacing | noindex/user-progress, not in sitemap`; `/artikel | Artikel-Trainer: der/die/das reflex for lesson nouns, Leitner boxes (kv articles:<profileId>) | noindex/user-progress, not in sitemap`; `/unterwegs | Yolda Almanca: hands-free playlist of an unlocked module's vocab/dialogues (DE → pause → TR → DE or TR → recall → DE), /api/tts with device fallback, Media Session controls | noindex, not in sitemap`; `/grammar | searchable A1–C1 Grammar Bank (82 topics, 4-question practice per topic, related topics, course-module links, Turkish lessons, formula/steps + verbal explanation, local mini-checks, ?q/level/category/view/topic) | existing app learning route`; `/exam | classic exam, Goethe A1 simulation (?mode=goethe-a1) , Goethe A2 practice test (?mode=goethe-a2, not guest-open) and Goethe B1 practice exams (?mode=goethe-b1, not guest-open) | app learning route`; `/music | music library | app learning route`; `/music/:id | song study | dynamic app route, lyrics runtime-loaded`; `/c1 | C1 curriculum | app learning route`; `/c1/reference | C1 reference | app learning route, content from `public/c1/reference.md`; `/c1/module/:moduleId | C1 module | dynamic app route`; `/c1/lesson/:lessonId | C1 lesson | dynamic app route`; `/c1/test/:moduleId | C1 module test | dynamic app route`; `/sprechen | Speaking Lab (5/15/30 dk planned sessions, Reflex latency, interrupt/turn recovery, Explain It 120/90/60 + Shadow & Rebuild with local fluency metrics + on-device recordings, 3-part Speaking Diagnostic, adaptive mix, Gemini feedback, "Bugün takıldım" work replay, Gespräch Live (Gemini Live voice roleplay), Lobby Noise SNR staircase, Konuşmacı kulağı v2 (AT/DE/CH Azure voices, Austrian/dialect/phone/daily lines in src/content/speaking/earLines.ts, tasks meaning/detail/accent, phone-line filter, accent-adaptive speakers + speed, colleagues' real voices via recording station, optional Gemini regional style), chunk SRS, Blitz, Salzburg dialect; spec docs/SPEAKING_LAB_SPEC.md) | noindex/user-progress, not in sitemap`; `/profile | profile settings | noindex/user-progress`; `/spiele | games hub (src/pages/Games.tsx, src/features/games: 6 classic + 3 mini games, each with its own font/palette; not guest-open) | noindex, not in sitemap`; `/spiele/:id | one game, lazy chunk per game (src/pages/GamePlay.tsx; ready: wortschatz (also linked from the home review card), gluecksrad, galgenmaennchen, sprachdetektiv) | noindex, not in sitemap`; `/path | Dein Weg: journey summary (country → profession, level/target/exam, dates, daily rail minutes) + onboarding v2 setup steps when needsSetup or ?edit=1 (src/features/journey) | noindex/user-progress, not in sitemap`; `/more | iOS 5th tab (links to music/exam/vocabulary/dictionary/grammar/profile/settings) | app-internal, noindex, not in sitemap`; `/settings | app settings/sync | noindex/settings`; Estate Wars `/private/estate-wars[/room/:roomId]` (not a React Router route: own page estate-wars.html via vercel.json rewrite, App.tsx early-return fallback without login/profile/layout; card in the /spiele hub; seat token per device in localStorage estate-wars:sessions:v1; single-use invite ?davet=; noindex,nofollow meta + X-Robots-Tag, not in sitemap); `/akademie/* | private IT-Techniker Akademie (src/features/academy; sub-routes lektion/:id, gespraeche[/:id], wortschatz, labor[/:id], pruefung) — members only: /api/academy checks the Supabase token + academy_members (RLS), non-members are redirected to / and never receive content | noindex, not in sitemap/robots`.
- **SEO / sitemap:** Client-side TR/DE/EN route metadata lives in `src/lib/pageMeta.ts`; `usePageMeta()` in `src/App.tsx` follows React Router pathname and the existing `useLang()` preference. It updates title, description, OG/Twitter text, html lang and noindex for `/vocabulary`, `/review`, `/mistakes`, `/artikel`, `/unterwegs`, `/path`, `/sprechen`, `/profile`, `/more`, `/settings`; leaving these routes removes noindex. Base title, description, canonical, keywords, Open Graph, Twitter Card, theme, icon, and fonts live in `index.html`. PWA manifest metadata lives in `vite.config.ts` via `vite-plugin-pwa` (workbox precache excludes `images/**`; photos are runtime CacheFirst `dw-images`). Canonical and OG URL point to `https://www.deutschda.org/` (brand written "Deutsch da!" since 2026-10-07; old newdeutsch.vercel.app stays an App-Bound Domain for older iOS shells). Static `public/sitemap.xml` and `public/robots.txt` exist for the main public/app landing routes. The static head remains Turkish with OG locale alternates de_DE/en_GB; the single manifest uses a short three-language description (lang tr, dir ltr). Non-JavaScript crawlers still see static metadata. Landing (`/`, `/welcome`) adds hreflang alternates (?lang=tr|de|en + x-default, also static in index.html and sitemap.xml) and WebSite + FAQPage JSON-LD while open; no dynamic sitemap generator or framework SEO config.
- **Env:** Supabase placeholders accepted/injected by `vite.config.ts`: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Server-side Azure Speech placeholders for `api/tts.ts`/Vercel: `MIC1`, `MIC2`, `REGION`, `ENDPUNKT`. Auth (client, optional): `VITE_ADMIN_EMAILS="dev@example.com"` (developer view of local profiles), `VITE_GOOGLE_CLIENT_ID="…apps.googleusercontent.com"` (public web client id; Google client needs the site as Authorized JavaScript origin), `VITE_AUTH_PROVIDERS="google,azure,passkey"` shows OAuth buttons (google | azure = Microsoft, requested with scope email | apple) and passkey sign-in (passkey = Supabase WebAuthn; RP ID deutschda.org) — only list providers enabled in Supabase → Authentication → Providers; Supabase Site URL/redirect must be the production origin. Permanent TTS archive (optional): `BLOB_READ_WRITE_TOKEN="vercel_blob_rw_..."` or OIDC `BLOB_STORE_ID` (added automatically when a **Private** Vercel Blob store is connected to the project; neither = no archive). Speaking Lab AI/access (server-only, Vercel): `GEMINI_API_KEY="your-gemini-key"`, `GEMINI_MODEL="model-name-from-google-docs"` (to verify current name), `LAB_ACCESS_CODE="choose-a-passphrase"` (when set, `/api/tts` + `/api/lab-*` require the HttpOnly `lab_access` cookie from `/api/lab-auth`; when unset = open mode: no code asked, everything authorized, daily caps still apply — currently intended: personal use; set it again before opening the app to the public), `LAB_DAILY_AI_CALLS="60"` (daily total per action; shared across instances once supabase/migrations/0005_ai_usage.sql is applied, else best-effort per instance), `LAB_USER_DAILY_AI_CALLS="20"` (per signed-in user per action, via RPC take_ai_quota with the user's token), `GEMINI_LIVE_MODEL="live-model-name-from-google-docs"` (Gespräch Live; to verify), `LAB_DAILY_LIVE_SESSIONS="4"` (best-effort), `GEMINI_TTS_MODEL="tts-model-name-from-google-docs"` (optional; Konuşmacı kulağı experimental AI accent, hidden when unset; to verify). Estate Wars (server-only, Vercel): `ESTATE_SERVER_SECRET="at-least-32-random-chars"` (its sha256 hex must be inserted into Supabase `estate_server_keys`; unset = /api/estate 503), optional `ESTATE_SUPABASE_URL` / `ESTATE_SUPABASE_PUBLISHABLE_KEY` (default VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY). Content rights switch (client, optional): `VITE_SONGS_AUDIO="off"` removes songs from menus, landing, sitemap and the build output (docs/CONTENT_RIGHTS.md; default on). Never commit real values.
- **Serverless:** `api/*.ts` run as native ESM on Vercel — relative runtime imports need `.js` extensions and no `@/` aliases (guarded by src/test/api-esm-imports.test.ts).
- **Conventions / UI:** in-app back buttons use `useGoBack(to)` / `<BackLink to>` (src/lib/navHistory.ts), never a raw push to the parent; use existing Tailwind tokens/classes and repo UI primitives; reuse `Card`, `Button`, `EmptyState`, `PageHeader`, `SpeakButton`, tappable text, and layout patterns; keep Turkish user-facing messages; functional React components; preserve mobile-first touch and desktop right-click behavior; semantic buttons/labels and accessible aria text for icon-only controls; no new visual style unless requested; `@/` imports where consistent; no try/catch around imports; prefer small typed helpers in `src/lib/`; validate data at boundaries; avoid noisy debug logs.
- **Business logic (must not break):** auth gate (src/lib/auth.ts, App.tsx): only when Supabase is configured — no session and no guest choice → LoginScreen; guest = device pref `deutschweg:auth-mode=guest`, opens first 3 course lessons + Goethe mock test 1 + home/curriculum/settings/profile/more only (src/lib/guestAccess.ts, GuestGuard), never cloud-syncs (sync.ts isGuest guard); account ↔ profile: `Profile.ownerId` = Supabase user id, signed-in users see/open only their own profiles, guests only unlinked ones (src/lib/profileOwner.ts, AccountProfileGate, no choice screen: an account without an own profile on this device → 1) restore its profiles from the cloud table user_profile_state, 2) else link the active unlinked device profile (sample seed profiles p_default/p_furkan are copied to a new id, only if used), 3) else create a new one; restoring a set-up profile marks the device onboarded); developer emails in `VITE_ADMIN_EMAILS` (client-side, device-local profiles only — never a server permission) may open every local profile with a 'developer view' notice; Google button via Google Identity Services + signInWithIdToken when `VITE_GOOGLE_CLIENT_ID` is set (redirect OAuth fallback); iOS shell hides web OAuth (WKWebView/App-Bound Domains); module lock optional (`settings.moduleLock`, default off → every A1 module open; src/lib/moduleAccess.ts), guests still limited by GuestGuard; Dexie DB name `deutschweg-a1`; stores include `cards`, `kv`, (v4) `attempts` (Speaking Lab measurements, profile-scoped, local only) and (v5) `recordings` (voice blobs, device-only, never in backup/cloud, auto-pruned 30 days / 200 MB) and (v6) `voices` (colleagues' real voices for Konuşmacı kulağı: consent required, device-only, never in backup/cloud, not auto-pruned, cap 300 per profile); dialect-spelled ear lines are listening-only, always shown with standard German, voiced only by Austrian voices; A1 smart practice word stats in kv `practice:<profileId>` (device-only, not in backup/cloud; questions generated only from lesson vocab blocks); journey profile in kv `journey:<profileId>` (src/lib/journey.ts; local + backup `journeyByProfile`, not cloud; learning context only — never passport/visa/patient/employer data; optional `appointments` = kind + date only, max 5, device + local backup only — stripped from the account cloud snapshot and kept on cloud import; feed the plan's scene block via src/lib/brain/scenes.ts); Artikel-Trainer Leitner boxes in kv `articles:<profileId>` (local + backup `articlesByProfile`, not cloud); Speaking Lab learner model in kv `lab:<profileId>` (skills EWMA, adaptive `mix` weak/retrieval/new/surprise clamped 5–60 %, `errorStats` from AI error tags → prioritizes matching new chunks, `diagnostic.partsDone`; in local backup export, not in Supabase profile rows); work replay meta/roleplays in kv `replay:<profileId>` (user-approved only; in local backup export as `replayByProfile`); device pref `deutschweg:lab-ai-off` (localStorage) hides all Gemini surfaces; device pref `deutschweg:ios-reminder` (localStorage, iOS shell only) daily reminder time; `progress.today` (optional `{date, reviews, lessons}`) feeds the iOS activity rings (bumped by `recordReview`/`completeLesson`); Sprechen ring = today's attempts durationMs / 5 min; native-only behaviour (plugins, haptics, touch-callout) stays behind `isNativeApp()`/`hasNativePlugin()` (`html.native`); the Cam look (`html.cam`, `useCamUI()` in src/lib/camUI.ts) is on in the iOS app and in every browser that supports backdrop-filter; device pref `deutschweg:ui-classic` (Settings → "Cam tasarımı" off) restores the classic look; device pref `deutschweg:cam-style` (Settings → Cam stili: night = Buzlu Gece default, clear = Berrak Cam `html.cam-clear`, calm = Sakin Mat `html.cam-calm`, no backdrop-filter) — dark-theme overrides at the end of src/index.css; UI language TTS voice variety (settings.ttsVariety, default on; voices in src/lib/azureSpeech.ts, speaker genders in src/content/speakerGenders.ts); UI language device pref `deutschweg:ui-lang` (tr default | de | en, `?lang=` link) via src/i18n (tr bundled; de/en lazy chunks loaded by initLang before first render / setLang; use LANG_NAMES for language labels, never translate(otherLang) for an unloaded dict; every new UI string needs tr+de+en keys; course content stays Turkish); browsers without backdrop-filter stay classic; "Bu düzeltme yanlış" undoes errorStats + removes the fix card it added; practice cards modules `speak` (bank), `speak-fix` (AI corrections), `speak-replay` (approved work-day chunks, due +12 h); progress is profile-scoped via `progress:<profileId>`; settings.theme light | dark | system | tricolor (tricolor = always light + fixed red accent, html.theme-tricolor); profile learning settings are scoped via `profileSettings:<profileId>` and include saved words/favorites/active level; global settings keep profiles/display/app preferences; SRS cards are active-profile namespaced; Supabase migration `supabase/migrations/0001_device_state.sql` supports legacy `device_state` plus profile-scoped `device_profile_state` backup/sync keyed by `(device_id, profile_id)` (guest-free fallback); `0002_user_profile_state.sql` = account cloud (device tables locked live 2026-10-22, code no longer reads/writes them; only signed-in accounts sync): one row per (auth user, profile) with RLS auth.uid() = user_id, authenticated only — signed-in sync writes the active owned profile snapshot there (src/lib/accountSync.ts: progress, learning, cards, journey, lab, replay, mistakes, articles; not recordings/voices/practice/attempts), falls back to device_profile_state while the table is missing; vocabulary saving must use structured vocabulary data, not raw selected/visible text; only valid German vocabulary with non-empty Turkish translations may be saved; Turkish translations/explanations/paragraph text/grammar explanation text must not be saved as vocabulary; missing Turkish translation copy: `Bu kelime için henüz Türkçe anlam eklenmemiş.`; duplicates prevented by stable id and fallback German key; invalid legacy saved vocabulary entries filtered out of normal review/listing; SRS cards must not be created from missing German/Turkish fields; long full sentences stay out of addable vocabulary unless deliberately reviewed as fixed phrases; do not auto-split arbitrary prose into vocabulary; music lyrics load from `public/songs/lyrics.txt`; full lyrics are not embedded in source; song translations live in `public/songs/translate`; `parseLyricTranslations` supports quoted/unquoted slug keys; C1 curriculum content remains in `public/c1/modules.md` and `public/c1/reference.md`; do not embed full C1 content in source; Azure Speech secrets stay server-side, client calls `/api/tts` (server reads each voice+text from Azure once at normal speed and keeps one MP3 in the private Blob archive `tts/v2/<voice>/<sha256(voice,text)>.mp3` when `BLOB_READ_WRITE_TOKEN`/`BLOB_STORE_ID` is set; speed is applied client-side via `playbackRate`, the `rate` query param is ignored; archive errors never block audio) and falls back to Web Speech (Lobby Noise needs `/api/tts` audio buffers — no Web Speech fallback, shows unavailable state); Speaking Lab content addresses hotel guests with du/ihr (never Sie — user's hotel culture). Estate Wars (docs/estate-wars/): listed in the /spiele hub (owner decision 2026-10-26: open to everyone) but shares no data with the learning app (no XP/progress/profile/auth); all rules run in api/estate.ts through engine/applyAction, the client only sends intents; snapshot + version CAS in estate_games via estate_commit (row lock, command-id idempotency); estate_* tables closed to anon/authenticated, functions require the server secret; deck order never sent to clients; invites single-use; game UI own TR/DE copy in src/features/estate-wars/i18n (not src/i18n; device pref `estate-wars:lang`, first visit follows `deutschweg:ui-lang`; every new game string needs tr+de keys — de.ts is typed against tr.ts); board/card texts per language in src/features/estate-wars/i18n/board.ts (engine/saved games/logs keep Turkish names; place names stay); log/reason/rule/server texts carry keys + params (engine/messages.ts, `msg` next to the Turkish `text`; German in i18n/deMessages.ts; client renders via i18n/messages.ts; entries without `msg` stay Turkish) — every new engine message needs an MSG_TR key + German; chat phrases travel as the Turkish whitelist text and are shown per reader; test dice only in scripts/estate-local-server.mjs. IT-Techniker Akademie (docs/IT_ACADEMY.md): private, only for rows in Supabase `academy_members` (added by the owner in the SQL editor, never by the app); `/api/academy` verifies the Supabase bearer token and reads membership with the user's token (RLS), returns content only to members; content never imported by client code; progress in `academy_progress` (RLS, member-only) + local cache `deutschweg:academy:<userId>`, not in profile backups; customers in academy cases use Sie (office context); lab tasks never touch real systems — learner pastes output, risky tasks need acknowledgement; AI optional (Gemini, labelled estimate).
- **Known issues / next steps:** SEO metadata is client-side only (no SSR/prerender); sitemap/robots are static and should be manually updated when public indexable routes change; existing tests may emit React Router future flag warnings and jsdom async `act(...)` warnings but suite is expected to pass; some legacy favorites may lack structured vocabulary metadata; vocabulary type metadata not fully populated across all A1/song content; Supabase sync documents anonymous device/profile-state backup behavior, auth/RLS hardening remains future work; entry chunk ~436 KB (A1 course content stays eager because useStore unlock/migration logic reads COURSE/getDictionary synchronously); product backlog includes manually reviewing remaining C1 prose/examples before making any addable.

## Recent Changes

## 2027-01-01 — Staff presentation page rebuilt

chg:
- f: src/pages/EderPresentation.tsx, src/features/team/{presentationCopy,presentationLang}.ts, src/content/team/outline.json, src/lib/pageMeta.ts
  a: edit
  n: /eder and /eder?info=1 in four languages with switch; try-it sentence per department, sample video, dialect sounds, course plan, FAQ; outline.json guarded by src/test/eder-presentation.test.ts (-u after course changes)
- f: public/images/landing/eder/*.webp, scripts/eder-screens.mjs
  a: add
  n: six AI photos (labelled as illustrations) + real app screens per language; 14 old PNG captures removed; computer view with side menu in the light calm style from 768 px, phone view below (owner's choice)
vfy:
- c: npm run lint / npm test / npm run build; Chromium 320-1440 in de/en/es/tr
  r: pass
- c: native speaker reads the page texts
  r: skip — to verify

## 2026-12-31 — Staff course review: two lessons, test visibility, fixes

chg:
- f: src/content/team/*, src/features/team/{TeamHome,TeamJoin,plan,copy}, src/i18n/index.ts
  a: add
  n: eder-m00-l5 (days, months, dates, spelling) and eder-m10-l3 (working safely); pending module test on /eder; an explicit Turkish choice is stored so the phone language no longer replaces it; two German content fixes
- f: three test files
  a: fix
  n: main CI red since the 2026-12-27 dependency update (jsdom 29), test-only
vfy:
- c: npm run lint / npm test (1549) / npm run validate:vocabulary / npm run build
  r: pass
- c: human German/Spanish teacher reads the two new lessons
  r: skip — to verify

## 2026-12-25 — Lesson videos: place, player, hard topics in four languages

chg:
- f: src/content/{videos.json,videoTopics.ts}, src/lib/lessonVideo.ts, src/features/lesson/LessonVideo.tsx, src/pages/{LessonPage,Grammar}.tsx
  a: add
  n: drawn 3-6 minute videos made in Singra (public/videos/lessons, not precached), on step 1 of a lesson; eight hard topics share one video per language with staff lessons and the Grammar Bank; docs/LESSON_VIDEOS.md

## 2026-12-25 — Staff: arriving in Austria, all houses, trips

chg:
- f: src/content/team/{arrival,region,index,replies,choices,orders,tips}.ts, src/features/team/{plan,TeamHome}
  a: add
  n: module eder-m13 "Neu in Österreich" (4 lessons, Sie in offices), m01-l3 all six houses + arrival, m02-l3 trips by weather; four languages
- f: src/content/team/guide.ts, src/features/team/{PlaceGuide.tsx,copy.ts}
  a: edit
  n: checklist of first steps (deutschweg:eder-first:<profileId>, device only), houses, work rights, everyday life, trips; fix: guests ride 620/621 free with the Guest Mobility Ticket; sources docs/EDER_TEAM.md

## 2026-12-25 — Lesson and module covers, phase 1

chg:
- f: public/images/{vocab,lessons,c1-lessons,modules}/, scripts/education-image-{prompts.mjs,thumbs.py}, docs/image-prompts/education.json
  a: add
  n: last 28 A1 word cards (128 of 128) + first 37 of 223 covers for A1/A2/B1/C1/staff lessons and A2/B1 modules (AI generated, WebP; prompts for the missing ones: docs/image-prompts/education.json; docs/IMAGE_REQUESTS.md)
- f: src/lib/scenes.ts, src/content/covers.json, src/components/ui/LessonThumb.tsx, src/pages/{ModuleDetail,LessonPage,C1ModulePage,C1LessonPage}.tsx, src/features/team/TeamHome.tsx
  a: edit
  n: cover on the first step of a lesson, thumbs in the lesson and staff module lists; a lesson without its own cover shows its module picture; word-images.test.ts checks that every picture exists

## 2026-12-25 — Sales readiness phase 1

chg:
- f: src/features/team/LasEdersLogo.tsx, public/images/brand/las-eders.svg
  a: add
  n: official Las Eders logo on every staff entry screen
- f: src/types/progress.ts, src/content/romantic.ts
  a: fix
  n: one neutral default profile; personal texts only for profiles created before 2026-12-26
- f: vite.config.ts, src/lib/turkishOnly.ts, src/pages/Landing.tsx
  a: cfg
  n: VITE_SONGS_AUDIO=off takes songs out of the UI and the build; self-hosted app fonts; npm audit fix (react-router 6.30.6)

## 2026-10-26 — Estate Wars (private two-player real-time board game)

chg:
- f: src/features/estate-wars/engine/*, src/features/estate-wars/tests/*
  a: add
  n: pure rules engine — 40 tiles, 22 streets/4 stations/2 companies, 32 original cards, rent (group 2×, houses, hotel, rail, utility, card multipliers), even building/selling, stock limits + last-building auction, mortgage + 10 % transfer interest, auctions, trades with counter-offer revisions, jail, debt resolution, bankruptcy, win; 74 tests
- f: api/estate.ts, src/features/estate-wars/server/*, supabase/migrations/0006_estate_wars.sql
  a: add
  n: server-authoritative API (CSPRNG dice, sha256 seat/invite tokens, single-use invites, stale commands re-validated, CAS retry, command idempotency); Supabase store via secret-guarded SECURITY DEFINER functions (tables closed to API roles); Realtime broadcast pings + client polling fallback
- f: estate-wars.html, src/estate-main.tsx, src/features/estate-wars/{EstateWarsApp.tsx,ui/*,realtime/*,animations/*,audio/*}, src/App.tsx, src/lib/pageMeta.ts, vite.config.ts, vercel.json, netlify.toml, public/estate-wars/icon.svg
  a: add
  n: standalone noindex page (own HTML/CSS/bundle, no app brand), mobile-first board with animated dice/pawns/cards, sheets for portfolio/trade/log/settings, reactions, sound, reduced motion, portrait/landscape/desktop; SW navigateFallbackDenylist for the game
- f: scripts/estate-local-server.mjs, scripts/estate-e2e.mjs, docs/estate-wars/*
  a: add
  n: in-memory local server + two-browser end-to-end match (19 checks)
vfy:
- c: npm run lint / npm test (1288) / npm run validate:vocabulary / npm run build
  r: pass
- c: node scripts/estate-e2e.mjs (two Chromium iPhone 13 contexts) + PGlite SQL run
  r: pass
- c: live Supabase migration + ESTATE_SERVER_SECRET, real phones
  r: skip — owner approval / to verify

## 2026-10-26 — Lesson contract spot check (audit §3.6)

chg:
- f: docs/LESSON_CONTRACT_AUDIT.md, docs/TEACHER_REVIEW.md
  a: docs
  n: 12-point contract checked on 9 A1–B1 lessons + C1 chapters 1/7/14; main gaps: A1–B1 transfer only self-checked, C1 choice retries overwrite first tries, detail-only reading questions, most items without a reason, heavy early A1 lessons
vfy:
- c: npm run lint
  r: pass

## 2026-10-26 — Teacher review: vocabulary guard + C1 notes

chg:
- f: src/test/vocab-consistency.test.ts, public/c1/modules.md, src/test/fact-claims.test.ts, docs/TEACHER_REVIEW.md
  a: fix
  n: audit §10.3 items 2/5/6 — vocab consistent across courses (guard); C1 Meldezettel deadline and ÖSD scoring promise hedged
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-26 — Gülben dialogue cast

- User preference: Gülben scenes use female dialogue partners, with foreign female names for named peers. Keep names, self-introductions, pronouns, relationship context and TTS gender consistent.
- Updated 27 of 39 Gülben dialogue blocks across A1/A2/B1; all 39 are covered by `src/test/dialogue-cast.test.ts`.
- No routes or metadata changed; sitemap and robots inspected.

## 2026-10-26 — Teacher review: A1 notes without fixed official claims

chg:
- f: src/content/modules/{m02,m06,m07,m08,m10,m11,m14}.ts, src/test/fact-claims.test.ts, docs/TEACHER_REVIEW.md
  a: fix
  n: audit §10.3 item 5 — Meldezettel deadline, Vienna ticket price, Studienbeitrag, ÖIF exam level, ÖGK, Sunday closing, mobile prefixes now hedged / point to official pages
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-26 — Grammar Bank phase 4: four more topics (82 total)

chg:
- f: src/content/grammarBank/{added,extrasAdded}.ts, src/test/grammar-bank.test.tsx, docs/GRAMMAR_BANK.md
  a: add
  n: Präpositionen nach Kasus (+ contractions table), Ablaut patterns (table), Modalpartikeln, Mittelfeld/TeKaMoLo (table) — full row format + 4-question practice, examples, related topics, course links
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — Grammar Bank phase 3: eight missing topics (78 total)

chg:
- f: src/content/grammarBank/{added,extrasAdded,index}.ts, src/test/grammar-bank.test.tsx, docs/GRAMMAR_BANK.md
  a: add
  n: Zahlen, welch-/was für ein, Possessivpronomen, da-/wo-Wörter, lassen, hin/her, Wortbildung, es-Korrelat — full row format + 4-question practice, examples, related topics, course links, 4 new tables
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — Grammar Bank phase 2: A2–C1 practice sets and links

chg:
- f: src/content/grammarBank/{extrasA2,extrasB1,extrasB2C1,index}.ts, src/test/grammar-bank.test.tsx, docs/GRAMMAR_BANK.md
  a: add
  n: 45 A2–C1 topics × 3 new checks, 2 examples, related topics, course-module links where taught; completeness test covers every level
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — Grammar Bank phase 1: practice sets, related topics, course links (A1)

chg:
- f: src/content/grammarBank/{types,index,a1,extrasA1}.ts, src/pages/Grammar.tsx, src/i18n/{tr,de,en}.ts, src/test/grammar-bank.test.tsx, docs/GRAMMAR_BANK.md
  a: add
  n: BankTopic checks[]/moreExamples/related/modules; one-question-at-a-time practice with score + restart; more examples with audio; related topic buttons; "Kursta bu konu" module links; A1 25 topics × 3 new checks, 2 examples, links
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass
- c: Chromium 390 / 1440 /grammar?topic=3.3
  r: pass (no page errors, no overflow)

## 2026-10-25 — B1 practice phase 4: b1-m10–b1-m13 (all B1 lessons covered)

chg:
- f: src/content/b1/{m10,m11,m12,m13}.ts, src/test/practice-kinds.test.tsx, docs/A1_A2_PRACTICE_PLAN.md
  a: add
  n: Pekiştirme block at the end of each lesson (sort, spot ×3, speak ×2): lassen/formal Genitiv/sein-haben + zu, Nullartikel + Partizip I/II adjectives, reflexive + preposition/obwohl-trotzdem/sodass, mixed B1 review
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — English-medium course phase 8: en-m13–en-m14 (English A1 complete)

chg:
- f: src/content/en/{index,m13,m14}.ts, docs/EN_COURSE.md
  a: add
  n: Travel and Appointments (Perfekt haben = "I did", sein for movement, an-ge-kommen, Termin vereinbaren/absagen/verschieben, am ersten Mai); Review and Exam Practice (A1 checklist, mixed practice, four exam parts with official-page pointers, ÖIF note, mini test, final)
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — Grammar Bank full-suite verification

- Restored 121 original missing local checkout files and verified Git blob SHAs; no repository asset replacements.
- Removed unnecessary fixed sleeps from placement.test.tsx while preserving both blocks, result and apply assertions. Standard `npm test`: 161 files / 1186 tests passed.

## 2026-10-25 — A1–C1 Grammar Bank

- Existing `/grammar` expanded to 70 topics; source `src/content/grammarBank/` with level files, typed authoring rows and reference tables. Existing `GRAMMAR`/`grammarById` IDs preserved for lesson links.
- Heading-only TR/DE search, optional level/category filters, formula/verbal/both views and shareable topic URLs. UI translated TR/DE/EN; authored course explanations stay Turkish.
- Mini-checks are temporary practice only: no XP, SRS, mastery evidence or new database fields. `GrammarBlockView` retains examples, tables and existing speech controls.
- Route metadata refreshed; existing sitemap entry retained. Coverage and validation: `docs/GRAMMAR_BANK.md`.

## 2026-10-25 — English-medium course phase 7: en-m11–en-m12

chg:
- f: src/content/en/{index,m11,m12}.ts
  a: add
  n: Body, Health and the Doctor (wehtun, -schmerzen, krank, seit, Rezept, Apotheke/Drogerie, sollte); Weather, Seasons and Clothes (es regnet, Grad, im/am/um, Jänner, tragen/anziehen, wenn + verb last)
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — English-medium course phase 6: en-m09–en-m10

chg:
- f: src/content/en/{index,m09,m10}.ts
  a: add
  n: Free Time and Hobbies (spielen/machen, ins Kino, wollen ≠ will, modals, muss nicht ≠ must not); Work and Study (jobs without article, bei, studieren vs. lernen, war/hatte, future in the present)
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — English-medium course phase 5: en-m07–en-m08

chg:
- f: src/content/en/{index,m07,m08}.ts
  a: add
  n: Home and Living (es gibt, Wo? + dem/der, liegen/stehen/hängen, floors, adverts); Town, Directions and Transport (zum/zur, nach Hause, Sie imperative, mit dem Bus, separable travel verbs)
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — English-medium course phase 4: en-m05–en-m06

chg:
- f: src/content/en/{index,m05,m06}.ts
  a: add
  n: Food and Restaurant (accusative einen, Ich hätte gern, paying, gern/lieber/am liebsten, mögen); Shopping (decimal comma prices, units without plural, it = er/sie/es → ihn, zu = too, können + infinitive, opening hours)
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — English-medium course phase 3: en-m03–en-m04

chg:
- f: src/content/en/{index,m03,m04}.ts
  a: add
  n: Family and People (mein/meine, sein/ihr/Ihr, nicht vs. kein, plurals); Daily Routine and Time (halb drei, 24 h clock, separable verbs, time first → verb second, am + day, frequency)
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — English-medium course phase 2: meaning labels + en-m02

chg:
- f: src/types/progress.ts, src/components/{WordActionMenu,ui/TappableText}.tsx, src/features/lesson/blocks.tsx, src/pages/{Review,Vocabulary}.tsx, src/i18n/{tr,de,en}.ts
  a: add
  n: SavedWord.meaningLang 'en' from EN lessons; Review front / Wortschatz card say English; settings.languageHint + onb.welcomeBody mention the course language
- f: src/content/en/{index,m02}.ts, src/content/speakerGenders.ts, src/test/{speaker-gender,en-course,tappable-course-lang}.test.ts*
  a: add
  n: en-m02 Personal Details and Numbers; Emma/Tom speaker genders; gender guards cover the EN course
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — English-medium course phase 1: course language + en-m00–en-m01

chg:
- f: src/types/{content,progress}.ts, src/lib/db.ts, src/content/course.ts, src/content/en/{index,m00,m01}.ts
  a: add
  n: Course.lang; COURSE_EN_A1 written for English speakers (sounds/cognates/false friends/numbers/du-Sie; greetings, heißen/sein, aus/in, verb second); profile-scoped courseLang (default tr)
- f: src/features/course/CourseLangPicker.tsx, src/pages/{Onboarding,Settings,Curriculum,ModuleDetail,Dashboard}.tsx, src/features/{home/NextActivityCard,practice/SmartPractice}.tsx, src/lib/{guestAccess,moduleAccess,scenes,smartPractice}.ts, src/i18n/{tr,de,en}.ts
  a: add
  n: course language picker; curriculum/home/practice follow it; guests get first 3 lessons per course language; EN smart practice prompts; word popups (TappableText lang) use getCourseDictionary(en), Turkish Sözlük untouched
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass
- c: human teacher review of en-m00–en-m01
  r: skip — to verify

## 2026-10-25 — B1 practice phase 3: b1-m07–b1-m09

chg:
- f: src/content/b1/{m07,m08,m09}.ts, src/test/practice-kinds.test.tsx, docs/A1_A2_PRACTICE_PLAN.md
  a: add
  n: Pekiştirme block at the end of each B1 lesson (sort, spot ×3, speak ×2): Konjunktiv II past/wishes/unreal now vs. past, two-part connectors/je-desto, Futur I/Vermutung/argumentation
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — B1 practice phase 2: b1-m04–b1-m06

chg:
- f: src/content/b1/{m04,m05,m06}.ts, src/test/practice-kinds.test.tsx, docs/A1_A2_PRACTICE_PLAN.md
  a: add
  n: Pekiştirme block at the end of each B1 lesson (sort, spot ×3, speak ×2): Passiv, Genitiv/wegen-trotz-während/n-Deklination, verbs + prepositions/da- and wo-words
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — B1 practice phase 1: b1-m01–b1-m03

chg:
- f: src/content/b1/{m01,m02,m03}.ts, src/test/practice-kinds.test.tsx, docs/A1_A2_PRACTICE_PLAN.md
  a: add
  n: Pekiştirme block at the end of each B1 lesson (sort, spot ×3, speak ×2): Präteritum/Plusquamperfekt/sequence, zu-Infinitiv/um-ohne-statt/zu-less, Relativsatz/dessen-deren/was-wo; meaning prompts where another single-word fix would also be valid
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — Smart practice: article sort round

chg:
- f: src/lib/smartPractice.ts, src/test/smart-practice.test.ts, docs/A1_A2_PRACTICE_PLAN.md
  a: add
  n: every smart practice round ends with a der/die/das sort item (≤ 2 singular lesson nouns per article, weighted to weak words, no word twice per round)
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — A1/A2 practice phase 8: topics 12–14 (all lessons covered)

chg:
- f: src/content/modules/{m12,m13,m14}.ts, src/content/a2/{m12,m13}.ts, src/test/practice-kinds.test.tsx, docs/A1_A2_PRACTICE_PLAN.md
  a: add
  n: Pekiştirme block at the end of each lesson (sort, spot ×3, speak ×2): weather/seasons/clothes, würde/Relativsatz/invitations, Perfekt/appointments, A2 + A1 mixed review and exam parts
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — A1/A2 practice phase 7: topics 10–11

chg:
- f: src/content/modules/{m10,m11}.ts, src/content/a2/{m10,m11}.ts, src/test/practice-kinds.test.tsx, docs/A1_A2_PRACTICE_PLAN.md
  a: add
  n: Pekiştirme block at the end of each lesson (sort, spot ×3, speak ×2): work/study/plans, indirect questions/Konjunktiv II/ob, body/pain/doctor, als-wenn/connectors/environment advice
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — Practice blocks at lesson end (Greptile fixes)

chg:
- f: src/content/modules/m01–m09.ts, src/content/a2/m01–m09.ts, src/test/practice-kinds.test.tsx
  a: fix
  n: Pekiştirme blocks moved to the end of each lesson — writing drafts are keyed lessonId#step, so blocks inserted earlier hid saved drafts; guard test (practice block last, no dash in speak targets); a2-m05 spot index; meaning prompts for ambiguous spot items (anstehen/aufrufen, in Wien, deshalb/trotzdem, nie/oft); drafts saved under the temporary layout are adopted from the old key (src/lib/lessonKeys.ts legacyBlockKeys + outputs adoptLegacyOutput, newest wins)
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — A1/A2 practice phase 6: topics 8–9

chg:
- f: src/content/modules/{m08,m09}.ts, src/content/a2/{m08,m09}.ts, src/test/practice-kinds.test.tsx, docs/A1_A2_PRACTICE_PLAN.md
  a: add
  n: Pekiştirme block per lesson (sort, spot ×3, speak ×2): places/transport/directions, wohin-wo/sequence/Perfekt sein-haben, gern/frequency/invitations, comparison/superlative/opinions
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — A1/A2 practice phase 5: topics 6–7

chg:
- f: src/content/modules/{m06,m07}.ts, src/content/a2/{m06,m07}.ts, src/test/practice-kinds.test.tsx, docs/A1_A2_PRACTICE_PLAN.md
  a: add
  n: Pekiştirme block per lesson (sort, spot ×3, speak ×2): prices/quantities/clothes, weil-denn/dass/wenn, es gibt/im-in der/rent, modal Präteritum/um zu/deshalb-trotzdem
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — A1/A2 practice phase 4: topics 4–5

chg:
- f: src/content/modules/{m04,m05}.ts, src/content/a2/{m04,m05}.ts, src/test/practice-kinds.test.tsx, docs/A1_A2_PRACTICE_PLAN.md
  a: add
  n: Pekiştirme block per lesson (sort, spot ×3, speak ×2): clock/separable verbs/word order, adjective endings + complaints, Akkusativ/ordering/mögen, mich-mir/imperative/advice
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — A1/A2 practice phase 3: lesson warm-up, topic 3

chg:
- f: src/lib/warmup.ts (+test), src/features/lesson/Warmup.tsx, src/pages/LessonPage.tsx, src/lib/mcShuffle.ts (mulberry32 exported), src/i18n/{tr,de,en}.ts
  a: add
  n: optional warm-up card on the first lesson step: 3 retrieval items from completed earlier lessons (recent + older, no mic/dictation, stable per day); skippable, no evidence/mistakes for the new lesson
- f: src/content/modules/m03.ts, src/content/a2/m03.ts, src/test/practice-kinds.test.tsx, docs/A1_A2_PRACTICE_PLAN.md
  a: add
  n: Pekiştirme block per lesson (sort, spot ×3, speak ×2)
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — A1/A2 practice phase 2: speak exercise, topic 2

chg:
- f: src/types/content.ts, src/features/exercise/ExerciseItem.tsx, src/lib/{evidence,mistakes}.ts, src/i18n/{tr,de,en}.ts
  a: add
  n: exercise kind speak (listen + say, or fromMemory from the Turkish prompt) on the existing pronunciation check (pass ≥ 60, no mastery evidence for the approximate score); without speech recognition or on request a typed answer instead
- f: src/content/modules/m02.ts, src/content/a2/m02.ts, src/test/practice-kinds.test.tsx, docs/A1_A2_PRACTICE_PLAN.md
  a: add
  n: Pekiştirme block per lesson (sort, spot ×3, speak ×2); topic guard per lesson
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-25 — A1/A2 practice expansion phase 1: spot + sort exercises, topic 1

chg:
- f: src/types/content.ts, src/lib/spot.ts, src/features/exercise/ExerciseItem.tsx, src/lib/{evidence,mistakes}.ts, src/i18n/{tr,de,en}.ts
  a: add
  n: exercise kinds spot (Hata avcısı: tap the wrong word, type the fix) and sort (put items into 2–3 groups); evidence grammar-in-context recall/recognition; Hata Defteri summary; tr/de/en hints
- f: src/content/modules/m01.ts, src/content/a2/m01.ts, src/test/practice-kinds.test.tsx, docs/A1_A2_PRACTICE_PLAN.md
  a: add
  n: one "Pekiştirme: hatayı bul, grupla" block per lesson (sort, spot, fill/mc/order); validity guard for every spot/sort item in all courses
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass
- c: human German teacher reads the new items
  r: skip — to verify

## 2026-10-24 — C1 chapters 3–14 as an active course

chg:
- f: public/c1/modules.md, src/test/{c1-activities.test.tsx,c1-test-keys.test.ts}, src/content/speakerGenders.ts, docs/C1_ACTIVE_COURSE.md
  a: add
  n: every remaining chapter gets the chapter 1–2 format (reading + listening choice with reasons, writing, speaking with recording or written fallback, transfer per lesson + 3 final tasks); existing reading texts reused where reviewed, new listening texts/models/transfers; vocab tables, dialogues, controlled exercises, cards, AT notes kept; classic tests replaced; no invented prices/deadlines/laws (official page pointers); contract test covers chapters 1–14; Ayşe/Thomas added for voice gender
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build; LanguageTool (local) on the new German texts
  r: pass
- c: Chromium 390 tr / 1440 de lessons 14.2, 8.3, test 11
  r: pass (no page errors, no overflow)
- c: human German teacher reads chapters 3–14
  r: skip — to verify

## 2026-10-22 — C1 chapter 2 as an active course

chg:
- f: public/c1/modules.md, src/test/{c1-activities.test.tsx,c1-test-keys.test.ts}, docs/C1_ACTIVE_COURSE.md
  a: add
  n: Modul 2 (Satzbau) gets the chapter 1 format: own reading/listening texts with reasoned choice items, writing, speaking (recording or written), transfer per lesson + 3 final tasks; vocabulary tables, dialogues, controlled exercises, cards and Austria notes kept; classic 100-point test replaced; contract test now covers chapters 1–2
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build; LanguageTool (local) on the new German texts
  r: pass
- c: Chromium 390 tr / 1440 de /c1/lesson/c1-2-2-1 to the reading task
  r: pass (no page errors, no overflow)

## 2026-10-22 — Supabase migrations applied live

chg:
- f: live Supabase project lgdwdovhjdjloswrydvv
  a: db
  n: backup schema backup.device_*_20261022 first; 0004 revokes anon/authenticated on device_* (old policies still listed, no grants); 0005 ai_usage + take_ai_quota; 0003 academy tables, owner is the only member (docs/SUPABASE_HARDENING.md)
vfy:
- c: has_table_privilege / has_function_privilege checks, get_advisors
  r: pass (anon cannot read device tables; quota RPC authenticated only)

## 2026-10-22 — Goethe B1: one voice per speaker + content review

chg:
- f: src/lib/dialogueTurns.ts, src/features/goethe/{audio.ts,GoetheB1.tsx}, src/lib/speechPlayer.ts (prefetchSpeech), src/content/speakerGenders.ts, src/test/goethe-dialogue-voices.test.ts
  a: add
  n: Goethe listening scripts written as "Name: …" turns are read turn by turn with dialogueVoices (gender from speakerGender, else the speaker's lines), labels not spoken, next turns prefetched; single-speaker clips unchanged; transcripts one turn per line
- f: src/content/goetheB1Test01..20.ts, docs/{GOETHE_B1,TEACHER_REVIEW}.md
  a: fix
  n: Hören Teil 4 lines where a guest agreed with an item ("Da stimme ich zu", "Das stimmt") reworded so every statement fits one speaker; model letters in letter layout; wegen + Genitiv
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-22 — Goethe B1 practice tests 16–20 (bank complete)

chg:
- f: src/content/goetheB1Test16..20.ts, src/content/goetheB1.ts, src/features/landing/stats.ts
  a: add
  n: last five hand-written tests from Codex cases 16–20 (same rules, official layout, item words checked against the Goethe A1–B1 word lists; real places only where the claim is generic); landing count 49 = 6 A1 + 23 A2 + 20 B1; the Codex branch content is now fully replaced
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-22 — Goethe B1 practice tests 3–15

chg:
- f: src/content/goetheB1Test03..15.ts, src/content/goetheB1.ts, src/features/landing/stats.ts
  a: add
  n: thirteen hand-written tests from Codex cases 3–15 (own texts, scripts, ads, letters, tasks; official layout; item words checked against the Goethe A1–B1 word lists offline); landing count 44 = 6 A1 + 23 A2 + 15 B1
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass

## 2026-10-22 — Goethe B1 practice exams (hand-written, tests 1–2)

chg:
- f: src/lib/goetheB1.ts, src/features/goethe/{GoetheB1,PlayButton}.tsx, src/features/goethe/copyB1.ts, src/pages/Exam.tsx, src/store/useStore.ts, src/types/progress.ts, src/lib/pageMeta.ts, src/features/landing/{copy,stats}.ts, public/images/goethe-b1/scenarios.webp
  a: add
  n: engine ported unchanged from codex/goethe-b1-20-visual-exams (branch itself untouched); Progress.goetheB1; landing count 31 = 6 A1 + 23 A2 + 2 B1; entry copy without a fixed number
- f: src/content/{goetheB1,goetheB1Build,goetheB1Test01,goetheB1Test02}.ts, src/test/{goethe-b1-content,goethe-b1}.test.ts*, docs/{GOETHE_B1,GOETHE_B1_BRANCH_REVIEW,TEACHER_REVIEW}.md
  a: add
  n: generated 20-test content replaced by two hand-written tests; guards (written first, 21 failures on the old content): no six-word copy in correct answers, no reused text/ad/no-match/task, spread keys
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass
- c: human German teacher reads tests 1–2
  r: skip — to verify

## 2026-10-21 — Optional AI feedback for lesson writing tasks

chg:
- f: src/lib/labFeedback.ts, api/lab-feedback.ts
  a: edit
  n: FeedbackTask context 'lesson' + level A1/A2/B1 (judged at that level, du/Sie from the task, never the hotel du/ihr rule); API validates the level (unknown → A1)
- f: src/features/lesson/WritingTask.tsx, src/i18n/{tr,de,en}.ts, src/test/{writing-task.test.tsx,../lib/labFeedback.test.ts}
  a: add
  n: after the self-check the existing AiFeedback appears under the learner's text (level from the task key a2-/b1-/A1), only on request, hidden when AI is off/unconfigured, labelled estimate (wt.aiNote); text still stays on the device unless the learner asks for feedback (Privacy already says so)
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass
- c: live Gemini lesson feedback
  r: skip — to verify

## 2026-10-20 — Teacher review series (one PR at a time, #233–#256)

chg:
- f: src/lib/{recall,answer}.ts, src/pages/Review.tsx
  a: fix
  n: Review typed recall checks the article on noun cards (missing → hard, wrong → again); answer checking ignores curly apostrophes / German quotes
- f: src/content/{foundations,modules/m01–m14,a2/m01–m13,b1/m01–m13}.ts, src/test/{m00..m14,a2,b1}-accepted-answers.test.ts, src/content/goethe*.ts, src/test/{goethe-keys,a1-fill-keys,a2-fill-keys,c1-test-keys}.test.ts, public/c1/modules.md
  a: fix
  n: natural correct answers accepted (Es ist …, Austrian forms, hätte gern, gender-neutral prompts, kein Kind, …), lesson and dialogue blanks; guard test per module, written first
- f: docs/{TEACHER_REVIEW,GOETHE_B1_BRANCH_REVIEW}.md
  a: docs
  n: teacher review log + read-only review of the B1 mock-exam branch (what was checked, changed, left for a human teacher); owner rule: one PR at a time, merge when CI + Codex are clean
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build (each PR)
  r: pass

## 2026-10-20 — Education packages 12–23 (stacked PRs #220–#231)

chg:
- f: src/content/placement.ts, src/lib/{placement,nextActivity,recall,transfer,learningMetrics}.ts, src/features/{journey/Placement,home/NextActivityCard,profile/LearningMetricsCard}.tsx
  a: add
  n: optional placement check (/path?check=1, kv placement:<pid>), explainable next activity, typed recall in Review, transfer item after a fixed mistake, local learning metrics on Profile (never sent anywhere)
- f: src/features/games/learningEvents.ts
  a: add
  n: Wortschatz + Galgenmännchen answers → evidence (source game, never mastery); Glücksrad solved/lost rounds → recognition with letter cues (2026-10-21); Sprachdetektiv cases have no course word ids → no evidence
- f: src/lib/sync.ts, api/_quota.ts, api/lab-*.ts, supabase/migrations/{0004,0005}*.sql
  a: auth
  n: accounts never fall back to open device tables; per-user AI quota via RPC take_ai_quota (memory fallback); SQL applied live 2026-10-22
- f: src/pages/Privacy.tsx, src/components/LegalPage.tsx, src/lib/{accountSync,contentRights}.ts, docs/{CONTENT_RIGHTS,ACCESSIBILITY,SUPABASE_HARDENING}.md, .github/workflows/ci.yml, scripts/a11y-scan.mjs
  a: add
  n: /datenschutz draft + delete cloud backup; song audio switch; theme-aware AA colours (axe 32 → 0 serious); CI
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build
  r: pass
- c: manual screen reader, live Supabase, real iPhone
  r: skip — to verify

## 2026-10-20 — Education packages 02–11 (audit roadmap, stacked PRs #210–#219)

chg:
- f: src/lib/{vocabulary,lessonVocabulary,cards}.ts, src/store/useStore.ts
  a: fix
  n: A2/B1 vocabulary keeps its course level (ids keep legacy vocab_a1_ prefix for dedupe); saved words repaired on load
- f: src/lib/evidence.ts, src/features/exercise/{evidenceSource,useEvidence}.ts(x), src/lib/db.ts
  a: add
  n: LearningEvidence (source, first try, assistance, objective/self-report/AI, validForMastery recomputed) in kv evidence:<pid> (local + backup + account snapshot); hints on demand; summarize() per lesson/module
- f: src/components/ui/SkillStatus.tsx, src/pages/{ModuleDetail,LessonPage}.tsx
  a: add
  n: "worked through" vs skill evidence shown apart ("Henüz ölçülmedi")
- f: src/features/lesson/{WritingTask,ReadingQuestions,SpeakOwn}.tsx, src/lib/outputs.ts
  a: add
  n: writing tasks collect text (kv outputs:<pid>, local + backup, never cloud), reading answers before reveal (translation behind a tap), own spoken answer (page-only recording) or written fallback
- f: src/components/ui/PronunciationPractice.tsx, src/features/goethe/*, src/features/journey/JourneySetup.tsx, src/features/landing/copy.ts
  a: fix
  n: Azure vs approximate word-match labels; exam parts tagged automatic/self-assessed, A2 pass = estimate; B2/C1 honest notes
- f: src/lib/objectives.ts
  a: add
  n: objective graph obj:<lessonId|moduleId> from canDo/goal with revision, prerequisites, modalities; unlinkedContent() report
vfy:
- c: npm run lint / npm test / npm run validate:vocabulary / npm run build (each package)
  r: pass (app.test landing flake once under load, rerun pass)

## 2026-10-20 — Education P0-01: shuffled multiple-choice options

chg:
- f: src/lib/mcShuffle.ts, src/features/exercise/{ExerciseItem,ExercisePlayer}.tsx, src/types/progress.ts, src/store/useStore.ts, src/pages/{ModuleDetail,Exam}.tsx, src/i18n/{tr,de,en}.ts, src/test/mc-shuffle.test.tsx
  a: fix
  n: audit (docs/DEUTSCHDA_EDUCATION_AUDIT_2026-10-20.md) found the answer first in A2 179/179 and B1 225/226 MC; options now shown in a seeded permutation (evaluation by original index, so the key cannot break); lesson/module test session seed stored in resume state (reload = same order, new attempt = new order); exam + Hata Defteri shuffle per mount and store the original item; Progress.assessedQuizScores keeps scores earned with shuffled options while quizScores/XP/unlocks stay; old-only scores labelled as the old test format (tr/de/en); Goethe mock exams keep their fixed a/b/c order
vfy:
- c: npm run lint / npm test (683) / npm run validate:vocabulary / npm run build
  r: pass
- c: Chromium 390 tr / 1440 de / 390 en /module/b1-m01?test=1
  r: pass (order varies per attempt, keyboard select, no overflow/errors)

## 2026-10-20 — Games: Wortschatz (Kelime Hazinesi)

chg:
- f: src/features/games/wortschatz/{words,courseRefs,content,store,engine,art,copy,Questions,Round,Views,Wortschatz}.ts(x), src/features/games/sounds/{wortschatz,tracks}.ts, src/features/games/catalog.ts, src/pages/GamePlay.tsx, src/index.css, src/test/games-wortschatz.test.tsx
  a: add
  n: SRS game on the app's own vocab cards (ids v:<moduleId>:<slug> via cardFromVocabItem, shared with /review): 90 s rounds (~70 % due / ~20 % new, daily cap 15 / ~10 % surprise), automatic grading again/hard/good/easy from correctness + time, 5 stages per word (Tanış intro+2 choices, Tanı 4 TR choices, Artikel-Swipe der←/das↑/die→ with drag + buttons + arrow keys, Üret letter tiles → typing after 7-day interval, Duy ve söyle listen+type or speak ≥70 with the existing pronunciation check, lesson-example cloze), max one stage per day, wrong → combo break, answer read (de-AT), same word again 3–4 cards later; combo notes climb the major scale, Wiener Fieber at 10 (×2, faster waltz); difficulty keeps accuracy near 85 %; Eselsbrücke workshop on the second forgetting (once per session), own sentence shown on later mistakes; Doppelgänger duels every 8 cards (20 curated sentences); end screen: permanent words today (interval crosses 21 d), total permanent, article accuracy, then score + "almost" record message + Schatztruhe (points or Austrian collector cards: 6 legendary, 10 epic, 16 rare); Wien bei Nacht map (modules → 23 Bezirke in order, one window per word, lit when learned and not due, landmark per completed district, last = Universität Wien), Sammelalbum, Tagesschatz (same 10 A1 words for everyone per date, marks the streak day), weekly Der Prüfer (20 weakest words, production questions, pass 80 % → badge); progress kv wortschatz:<profileId> (device-local, validated, removed with the profile); own look (Playfair Display, Vienna night, faceted gems glowing with memory strength, chest animation); sounds + waltz music in sounds/wortschatz.ts + tracks.ts
- f: src/features/native/NativeHome.tsx, src/pages/Dashboard.tsx, src/i18n/{tr,de,en}.ts, src/lib/db.ts
  a: edit
  n: "▶ Oyna / Spielen / Play" next to today's review cards → /spiele/wortschatz; deleteProfileData also removes wortschatz:<profileId>
vfy:
- c: npm test / npm run lint / npm run build
  r: pass
- c: Chromium 390 tr / 1440 de: menu, round (intro, choices, tiles, typing, listening, swipe, Eselsbrücke), end + chest, map
  r: pass (no page errors, no overflow)

## 2026-10-20 — Game sound engine v2 + background music

chg:
- f: src/features/games/sound.ts, src/features/games/sounds/{instruments,tracks,common,galgenmaennchen,wortsuche,kreuzwortraetsel,millionaer,sprachstadt,wortjaeger}.ts, src/features/games/{gluecksrad,sprachdetektiv}/sounds.ts
  a: edit
  n: engine adds synthetic stereo room reverb (ConvolverNode, optional), per-voice pan/pan sweep, low-pass envelopes, filter types; instruments: Karplus–Strong pluck, FM bell/vibraphone/e-piano, marimba, brass swell, pad, kick/snare/hat/clap/crash/tom, drum roll, stereo crowd applause, whoosh; every game's sound set rewritten on them (Glücksrad stereo peg clicks, walking letter bells, buzzer, bankrupt crash; chalk scratches + guitar for Galgenmännchen; noir vibes/bass for Sprachdetektiv; typewriter, quiz-show, town, 8-bit sets for the next games)
- f: src/features/games/music.ts, src/features/games/GameShell.tsx (useGameMusicButton), src/features/games/copy.ts, games
  a: add
  n: original synthesized loops (Glücksrad show bed / round bed / final tension, chalkboard fingerpicked guitar, noir jazz); separate device pref deutschweg:games-music=off + music button in each game (tr/de/en); follows a replaced AudioContext; sound switch silences music too
vfy:
- c: npm test / npm run lint / npm run build
  r: pass
- c: Chromium (vite dev) every exported sound + every track rendered through the real engine
  r: pass (all produce signal, peaks ≤ 0.85, no errors)

## 2026-10-20 — Games: Sprachdetektiv (ported from codex/sprachdetektiv, PR #203)

chg:
- f: src/features/games/sprachdetektiv/*, docs/SPRACHDETEKTIV.md, src/features/games/catalog.ts, src/pages/GamePlay.tsx, src/lib/pageMeta.ts, src/test/{page-meta,games-gluecksrad}.test.ts*
  a: add
  n: ChatGPT's detective game (six original A1–B1 cases, clues + deduction + sentence building, recall mode, best per profile in deutschweg:sprachdetektiv:v1:<profileId>) ported onto current main as a third mini game; own lazy JS/CSS chunk; localized noindex metadata inside /spiele/:id; branch docs commits not taken (they predate later main changes)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass
- c: Chromium 390 tr / 1440 de /spiele/sprachdetektiv first case
  r: pass (no page errors, no overflow)

## 2026-10-20 — App moves to /app; / is always the landing

chg:
- f: src/App.tsx, src/pages/Landing.tsx, src/features/landing/copy.ts, src/components/Layout.tsx, src/lib/{pageMeta,auth,guestAccess,navHistory}.ts, src/pages/{Onboarding,Review,Settings}.tsx, src/features/{auth/GuestGuard,native/CamRightPanel,academy/AcademyApp}.tsx, src/components/ErrorBoundary.tsx, vite.config.ts
  a: edit
  n: web / always shows the landing (signed in → "Uygulamayı aç / App öffnen / Open the app"), app home at /app (noindex; not onboarded → /onboarding); iOS shell and old in-app / links → /app; PWA start_url /app; OAuth/e-mail redirectTo origin/app (owner: add https://www.deutschda.org/app to Supabase redirect URLs — otherwise the Site URL return opens /app via AUTH_RETURN); unknown routes → /app
- f: src/pages/Games.tsx, src/features/games/{SoundBoard.tsx,sounds/index.ts}
  a: rm
  n: sound library preview no longer shown to users
vfy:
- c: npm test / npm run lint / npm run build
  r: pass
- c: Chromium 390 / → landing, /app → onboarding (fresh), /spiele without sound board
  r: pass

## 2026-10-20 — Games: Galgenmännchen (Adam Asmaca)

chg:
- f: src/features/games/galgenmaennchen/{logic.ts,Galgenmaennchen.tsx}, src/features/games/{wordBank,copy,catalog}.ts, src/pages/GamePlay.tsx, src/index.css, src/test/games-galgenmaennchen.test.tsx
  a: add
  n: chalkboard game (Gochi Hand + Kalam, wooden frame, chalk-filter SVG gallows drawn stroke by stroke, sticky-note hints, der/die/das stamp); 10 words per game (a lost word does not end it), A1–C1, Kolay/Orta/Zor (8/6/5 tries, easy shows first letter, hard has no Turkish hint); German hints only from course data (noun + letter count, example sentence with the word blanked when it really contains it, plural, first/last letter), Turkish meaning last; after a solved noun the article question (+30); summary with stars, record and the word list (TTS); sounds from sounds/galgenmaennchen.ts; GameWord gains plural + example
vfy:
- c: npm test / npm run lint / npm run build
  r: pass
- c: Chromium 390 tr / 1440 de / 390 en /spiele/galgenmaennchen setup → play
  r: pass (no page errors, no overflow, Gochi Hand + Kalam loaded)

## 2026-10-20 — Landing: animated icons + travelling path dot

chg:
- f: src/index.css, src/pages/Landing.tsx, src/features/landing/ArtikelDemo.tsx
  a: edit
  n: every landing icon/arrow has a function-matched CSS animation (li-* classes: arrow nudges forward, book page turns, mic pulses/glows, check ticks, note bobs, repeat spins, headphones listen, pin drops, briefcase swings, cap tosses, phone buzzes, user nods, shield glows, sound pulses, flame flickers, FAQ plus pulses while closed, demo reset spins back on hover, demo result pops once); staggered via --li-delay; glowing dot travels along the A1 → C1 path line; all off with prefers-reduced-motion; no new dependency
vfy:
- c: npm test / npm run build
  r: pass (610)
- c: Chromium 390 tr / 1440 de / 390 en (reduced motion) /welcome
  r: pass (25 icons animated, 0 with reduced motion, no overflow, no page errors)

## 2026-10-20 — IT-Techniker Akademie phase 4: Modul 6 IT-Support im Berufsalltag

chg:
- f: src/academy/content/{support,scenarios,labs,index}.ts, src/features/academy/parts.tsx, src/test/academy-*.test.ts, docs/IT_ACADEMY.md
  a: add
  n: 3 lessons (Tickets: Auswirkung × Dringlichkeit, Lebenszyklus, Level, Notiz ohne Kennwörter; Fernwartung mit Code/Zustimmung, Betrugsanruf-Sofortmaßnahmen, nur genehmigte Software; Startprobleme außen → innen, BitLocker-Schlüssel nur nach Identitätsprüfung + ID-Abgleich, WinRE, Hardware-Bordmittel), 3 cases (Laptop ohne Strom im Dock, falscher „Microsoft“-Fernzugriff, BitLocker nach Update), 3 Windows 365 labs (systeminfo, winget list, Get-PhysicalDisk); module 6 ready; fix: BitLocker key-id trigger no longer matches „Identität“
vfy:
- c: npm test / npm run lint / npm run build
  r: pass

## 2026-10-20 — Fix: game sound silent after switching apps

chg:
- f: src/features/games/sound.ts, src/test/games-sound.test.ts
  a: fix
  n: after leaving the app (WhatsApp, lock screen, call) iOS left the AudioContext suspended/"interrupted" → no sound; now hidden page suspends + marks the context stale, the next sound/tap builds a fresh context (old closed), any non-running state is resumed on taps (pointerdown/touchend/keydown capture), nodes of a replaced context are skipped, loops follow the new context
vfy:
- c: npm test / npm run lint / npm run build
  r: pass
- c: Chromium hidden → visible → tap on /spiele/gluecksrad
  r: pass (old context closed, new one running with sound)
- c: real iPhone app switch
  r: skip — to verify by owner

## 2026-10-20 — Game sound library + Glücksrad show (difficulty, 5 rounds + final, host, effects)

chg:
- f: src/features/games/sounds/{common,galgenmaennchen,wortsuche,kreuzwortraetsel,millionaer,sprachstadt,wortjaeger,index}.ts, src/features/games/sound.ts (loop), src/features/games/SoundBoard.tsx, src/pages/Games.tsx
  a: add
  n: synthesized sound sets for all 7 games (76 sounds incl. loops: thinking music, city ambience) + "Ses kütüphanesi" preview on /spiele (tr/de/en labels, mute toggle)
- f: src/features/games/gluecksrad/{logic.ts,Gluecksrad.tsx,host.tsx}, src/features/games/copy.ts, src/index.css, src/test/games-gluecksrad.test.tsx
  a: edit
  n: setup screen (level + Kolay/Orta/Zor: tries 5/4/3, vowel 150/250/300, hint 0/200/300, easy E+N given and no bankrupt, hard two bankrupts); show = 5 rounds (×1, ×1, ×1.5, ×2, ×2, longer words later; a lost round does not end the show) + timed final (RSTLNE given, pick 3 consonants + 1 vowel, 30/20/15 s, prize 2000/5000/10000) + summary (stars, record); fictional host "Herr Glitzer" (own SVG, German lines + TR/EN, some read out by TTS); confetti, spotlights, rim bulbs chase, shake on bankrupt, floating points, round banner; all motion off with reduced motion
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (633)
- c: Chromium 390 tr / 1440 de / 390 en /spiele sound board + Glücksrad setup → round
  r: pass (no page errors, no overflow)

## 2026-10-20 — Game sounds: shared Web Audio engine + Glücksrad sound set

chg:
- f: src/features/games/sound.ts, src/features/games/gluecksrad/{sounds.ts,Gluecksrad.tsx}, src/features/games/copy.ts, src/test/games-sound.test.ts
  a: add
  n: synthesized sounds (no files, no dependency; context created on first tap, compressor limiter); device pref deutschweg:games-sound=off mutes all games (speaker button, tr/de/en); Glücksrad: spin whoosh + peg clicks timed to the wheel's cubic-bezier (slow at the end), land jingle, one ding per revealed tile, miss buzzer, bankrupt fall, Aussetzen uh-oh, joker sparkle/shield, vowel coin, hint chime, wrong-solve buzz, win fanfare + synthesized applause then answer TTS, lose trombone, pronunciation-bonus coins, new round shuffle
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (628)
- c: Chromium 390 tr with instrumented AudioContext (spin, letter, wrong solve, mute)
  r: pass (peak 0.24, muted = 0 nodes, no page errors)

## 2026-10-20 — Games phase 1: /spiele hub + Glücksrad

chg:
- f: src/features/games/{wordBank,fonts,catalog,copy,GameShell}.ts(x), src/pages/{Games,GamePlay}.tsx, src/App.tsx, src/lib/pageMeta.ts, src/components/Layout.tsx, src/pages/More.tsx, src/i18n/*
  a: add
  n: /spiele hub (5 classic + 2 mini games, each own Google Font + palette, noindex) and /spiele/:id lazy per game; words only from structured dictionary entries with Turkish meaning; best score per profile in localStorage deutschweg:games:<profileId>; TR/DE/EN chrome
- f: src/features/games/gluecksrad/{logic.ts,Gluecksrad.tsx}, src/index.css, src/test/games-gluecksrad.test.tsx
  a: add
  n: Glücksrad (Bungee) — 12-segment SVG wheel (bankrupt, lose turn, joker), consonants score, vowels cost 250, Turkish hint, solve (ß=ss), 3 misses, A1–C1, optional pronunciation bonus +500 (score ≥ 70, hidden when unsupported); other 6 games "soon"
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (625)
- c: Chromium 390 tr / 1440 de / 390 en /spiele + /spiele/gluecksrad
  r: pass (no page errors, no overflow)

## 2026-10-18 — IT-Techniker Akademie phase 3: Modul 5 Active Directory & Windows Server

chg:
- f: src/academy/content/{ad,scenarios,labs,index}.ts, src/features/academy/parts.tsx, src/test/academy-*.test.ts, docs/IT_ACADEMY.md
  a: add
  n: 3 lessons (DC/OUs/Benutzer + AGDLP + Kontosperre Ereignis 4740 / PDC-Emulator; Gruppenrichtlinien LSDOU, Vererbung, Sicherheitsfilterung, gpresult/gpupdate; DNS-Server Zonen/Eintragstypen/SRV + DHCP-Server Bereich/Reservierung/Optionen 003/006/015), 3 cases (Konto morgens gesperrt, Laufwerk fehlt nach OU-Wechsel, DHCP-Bereich erschöpft), 3 Windows 365 labs (PartOfDomain, gpresult /r, Resolve-DnsName MX/TXT-SPF); module 5 ready
vfy:
- c: npm test / npm run lint / npm run build
  r: pass

## 2026-10-14 — IT-Techniker Akademie phase 2: Modul 4 Microsoft 365

chg:
- f: src/academy/content/{m365,scenarios,labs,index}.ts, src/features/academy/parts.tsx, src/test/academy-*.test.ts, docs/IT_ACADEMY.md
  a: add
  n: 3 lessons (Admin Center + Lizenzen/Offboarding; Exchange Online freigegebene Postfächer/Nachrichtenablaufverfolgung/Outlook-Troubleshooting; Teams/OneDrive/SharePoint/Intune-Konformität), 3 cases (Lizenz fehlt, Postfach voll, OneDrive-Pfad zu lang), 3 Windows 365 labs (Office-Version via reg query, Mail-Kopfzeilen SPF/DKIM/DMARC, Intune-Registrierung MS DM Server); module 4 ready
vfy:
- c: npm test / npm run lint / npm run build
  r: pass

## 2026-10-14 — Private IT-Techniker Akademie (phase 1)

chg:
- f: supabase/migrations/0003_academy.sql
  a: db
  n: academy_members (owner-managed, own-row select only) + academy_progress (member-only RLS); USER must run it and insert own user id (docs/IT_ACADEMY.md)
- f: api/academy.ts, api/_academy.ts
  a: auth
  n: bearer token → Supabase /auth/v1/user → academy_members with the user's token; 401/403 without content; actions access/catalog/customer/feedback/lab; Gemini optional, quota-capped
- f: src/academy/{types,engine,ai,client,access}.ts, src/academy/content/*
  a: add
  n: lesson engine A–F, SRS (terms + wrong questions), adaptive question order, 20/40/60 daily plan, simulator fact matcher + deterministic tech/language assessment, lab output checks; content Windows 11 / Netzwerk / Entra ID × 3 lessons, 9 cases, 8 Windows 365 labs; modules 4–7 outlined
- f: src/features/academy/*, src/App.tsx, src/components/Layout.tsx, src/pages/More.tsx, src/lib/pageMeta.ts
  a: add
  n: /akademie/* (noindex, not in sitemap) home/lesson/simulator/review/lab/exam; menu entries only after server-confirmed membership; TR/DE/EN chrome
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (606)
- c: Chromium 390 tr / 1440 de / 390 en with mocked Supabase session + /api/academy
  r: pass (no page errors, no overflow)
- c: live Supabase RLS + membership + Gemini role-play
  r: skip — to verify (DeutschDa Supabase project not reachable via MCP; owner runs 0003 SQL)

## 2026-10-13 — B1 module 13 (Wiederholung & Prüfungstraining) — B1 course complete

chg:
- f: src/content/b1/m13.ts, src/content/b1/index.ts, docs/B1_COURSE_PLAN.md, src/test/b1-course.test.tsx
  a: add
  n: mixed review (Präteritum/Plusquamperfekt · Relativsatz · Passiv · Genitiv / connector groups · um zu–damit · je desto · Konjunktiv II past / da-wo-words · lassen · Partizip adjectives · reflexive + Präp) with Lesen (skim → main idea → details), Schreiben (informal mail ~80, forum post ~80, formal message ~40 words) and Sprechen (plan together, short presentation, questions) strategy; own sample texts; AT note ÖSD / Goethe / ÖIF B1 (acceptance, scoring, fees — check official pages; practice ≠ official exam); 16-item final
- f: src/i18n/{tr,de,en}.ts, src/features/landing/copy.ts
  a: edit
  n: B1 no longer "in progress" (curriculum subtitle, settings level hint, landing level path + FAQ)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (523; app landing test flaked once under load, passed on rerun)
- c: Chromium 390 tr / 1440 de / 390 en b1-m13 pages
  r: pass (no page errors, no overflow)

## 2026-10-13 — B1 module 12 (Beziehungen & Gefühle)

chg:
- f: src/content/b1/m12.ts, src/content/b1/index.ts, docs/B1_COURSE_PLAN.md, src/test/b1-course.test.tsx
  a: add
  n: reflexive verbs + preposition (sich freuen auf/über, sich ärgern/aufregen über, sich Sorgen machen um; mich vs. mir, worauf / um wen), obwohl (verb last) vs. trotzdem (verb second) vs. trotz + Gen, sodass / so … dass (result) vs. deshalb / weil; bad-day phone call + reader letter on anger, argument and making up + fair-fight tips, long-distance friendship video call + Innsbruck–Izmir story; AT note Du-Wort anbieten, Telefonseelsorge 142 / Rat auf Draht 147 (check official pages); 3 lessons + 14-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (523)
- c: Chromium 390 tr / 1440 de / 390 en b1-m12 pages
  r: pass (no page errors, no overflow)

## 2026-10-13 — Passkey sign-in

chg:
- f: src/lib/{supabase,auth}.ts, src/features/auth/LoginScreen.tsx, src/pages/Settings.tsx, src/i18n/{tr,de,en}.ts, src/test/auth.test.tsx
  a: auth
  n: Supabase WebAuthn passkeys (auth.experimental.passkey); "Passkey ile giriş yap" on login and "Bu cihaza passkey ekle" in Settings → Account when VITE_AUTH_PROVIDERS lists passkey and the browser has PublicKeyCredential; hidden in iOS shell; cancelled prompt → auth.err.cancelled
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (523)
- c: Chromium 390 tr / 1440 de / 390 en login screen (fake Supabase)
  r: pass
- c: live passkey register + sign-in
  r: skip — to verify (needs Supabase RP ID/origins set by owner)

## 2026-10-13 — B1 module 11 (Kultur & Freizeit)

chg:
- f: src/content/b1/m11.ts, src/content/b1/index.ts, docs/B1_COURSE_PLAN.md, src/test/b1-course.test.tsx
  a: add
  n: Adjektivdeklination ohne Artikel (strong endings all cases, after numbers/viele, Gen. trotz schlechten Wetters), Partizip I als Adjektiv (lachend, kommende Woche, adverbial stehend), Partizip II als Adjektiv (renoviert, frisch gebacken, extended attribute); street festival programme, theatre premiere + review, renovated museum + hobbies (choir, collecting); AT note Verein / Musikverein, Lange Nacht der Museen, Kulturpass (check official pages); 3 lessons + 14-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (521)
- c: Chromium 390 tr / 1440 de / 390 en b1-m11 pages
  r: pass (no page errors, no overflow)

## 2026-10-13 — Microsoft (Azure) sign-in

chg:
- f: src/lib/auth.ts, src/features/auth/LoginScreen.tsx, src/i18n/{tr,de,en}.ts, src/test/auth.test.tsx
  a: auth
  n: OAuthProvider 'azure' (Supabase Azure provider, scope email) next to Google + e-mail/password; Microsoft logo button "Microsoft ile devam et / Weiter mit Microsoft / Continue with Microsoft"; Vercel VITE_AUTH_PROVIDERS = google,azure (production + preview)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (521)
- c: Chromium 390 tr / 1440 de / 390 en login screen (fake Supabase)
  r: pass (Google + Microsoft buttons, no page errors)
- c: live Microsoft sign-in round trip
  r: skip — to verify (needs Supabase Azure provider + redirect URL set by owner)

## 2026-10-12 — Impressum page

chg:
- f: src/pages/Impressum.tsx, src/App.tsx, src/lib/pageMeta.ts, src/pages/{Landing,Settings}.tsx, src/features/landing/copy.ts, src/i18n/{tr,de,en}.ts
  a: add
  n: /impressum TR/DE/EN outside Layout (no account needed): operator Furkan Yonat, office@fures.tech (owner-supplied; postal address not given — required by § 5 ECG, to add when the owner provides it), independence + links note; footer link on landing, link at the bottom of Settings
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (520)

## 2026-10-12 — Landing polish for external reviewers

chg:
- f: src/pages/Landing.tsx, src/features/landing/{copy.ts,ScreensTour.tsx}
  a: edit
  n: numbers use de-DE grouping (2.000+, was "2 000+" with de-AT), level list with no-break spaces (no orphan "C1" on mobile), shorter desktop scrollytelling steps, footer link "Proje hakkında / Über das Projekt / About the project" → fures.tech case study per language
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (519)
- c: Chromium 390 tr / 1440 de / 390 en /welcome
  r: pass (no page errors, no overflow)

## 2026-10-12 — B1 module 10 (Behörden & Rechte)

chg:
- f: src/content/b1/m10.ts, src/content/b1/index.ts, docs/B1_COURSE_PLAN.md, src/test/b1-course.test.tsx
  a: add
  n: lassen (have done / allow / leave, Perfekt double infinitive, sich … lassen), formal letter + Einspruch with aufgrund/bezüglich/innerhalb + Genitiv, sein/haben + zu + Infinitiv (separable einzureichen); translation office + document checklist, unfair parking fine + Einspruch letter, tenant counselling + Mietvertrag rights/duties; AT note AK / Mieterberatung / Rechtsmittelbelehrung (deadline in the letter; language info, not legal advice — check official pages); 3 lessons + 14-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (519)
- c: Chromium 390 tr / 1440 de / 390 en b1-m10 pages
  r: pass (no page errors, no overflow)

## 2026-10-12 — B1 module 9 (Umwelt & Gesellschaft)

chg:
- f: src/content/b1/m09.ts, src/content/b1/index.ts, docs/B1_COURSE_PLAN.md, src/test/b1-course.test.tsx
  a: add
  n: Futur I (werden + Infinitiv for predictions/promises, plans usually Präsens; werden last in subordinate clause; double infinitive with modals; vs. Passiv), Vermutungen (wird wohl …, wahrscheinlich/vermutlich, bestimmt vs. vielleicht, Ich nehme an, dass …), Argumentation (Ich bin der Meinung, dass …, einerseits/andererseits + verb, Dafür/Dagegen spricht, außerdem, Alles in allem); energy bill + Solaranlage, school-paper climate interview, worried neighbours + Grätzl volunteer group, town meeting on a pedestrian zone + Leserbrief; AT note Grätzl / Ehrenamt / Freiwillige Feuerwehr (check official pages); 3 lessons + 14-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (519)
- c: Chromium 390 tr / 1440 de / 390 en b1-m09 pages
  r: pass (no page errors, no overflow)

## 2026-10-11 — B1 module 8 (Bildung & Weiterbildung)

chg:
- f: src/content/b1/m08.ts, src/content/b1/index.ts, docs/B1_COURSE_PLAN.md, src/test/b1-course.test.tsx
  a: add
  n: two-part connectors sowohl … als auch / weder … noch / entweder … oder (plural verb with sowohl-subjects, no extra nicht with weder), nicht nur … sondern auch / zwar … aber (Zwar + verb), je … desto / umso + Komparativ (verb last in je-part); course counselling + "Digitales Büro" ad, Lehre vs. Studium + Lehrling-to-team-lead story, study habits + five learning tips; AT note Lehre / Lehre mit Matura, VHS / WIFI / BFI, AMS support (conditions vary — check official pages); 3 lessons + 14-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (519)
- c: Chromium 390 tr / 1440 de / 390 en b1-m08 pages
  r: pass (no page errors, no overflow)

## 2026-10-11 — Account cloud profiles (every sign-in = own profile saved in the cloud)

chg:
- f: supabase/migrations/0002_user_profile_state.sql
  a: db
  n: user_profile_state (user_id → auth.users, profile_id, data jsonb, updated_at), RLS select/insert/update/delete only auth.uid() = user_id, anon revoked; USER must run it in Supabase SQL Editor (project not reachable by MCP)
- f: src/lib/accountSync.ts (+test), src/lib/sync.ts, src/lib/db.ts (ProfileSnapshot export/import), src/store/useStore.ts (adoptProfiles)
  a: auth
  n: signed-in push → user_profile_state (active owned profile, full snapshot incl. onboarding journey); validated pull; per-profile import never touches other local profiles; table missing → old device backup
- f: src/features/auth/AccountProfileGate.tsx, src/pages/Settings.tsx, src/i18n/*, src/test/account-profile-gate.test.tsx
  a: auth
  n: cloud restore → link device profile in use → new profile; background reconcile once per session; optional link card removed
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (519)
- c: live Supabase (RLS, restore on a second device)
  r: skip — to verify after the user runs 0002 SQL

## 2026-10-11 — Account sign-in: always a new own profile (no choice screen)

chg:
- f: src/features/auth/AccountProfileGate.tsx, src/pages/Settings.tsx, src/i18n/{tr,de,en}.ts, src/test/account-profile-gate.test.tsx
  a: auth
  n: first sign-in on a device no longer shows "Profilini seç" with other people's local profiles; the account gets its own new profile (name from Google/email); optional "Bu cihazdaki eski profiller → Hesabıma bağla" in Settings → Account; auth.claim* keys replaced by auth.link*
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (515)
- c: per-account cloud restore on a new device
  r: skip — phase 2 (needs user_profile_state table; Supabase project not reachable by MCP)

## 2026-10-11 — Stale-chunk recovery after deploys

chg:
- f: src/lib/chunkRecovery.ts (+test), src/components/ErrorBoundary.tsx, src/main.tsx, src/i18n/{tr,de,en}.ts
  a: fix
  n: after a new deploy an old cached page could request deleted lazy chunks → "Bir şeyler ters gitti"; now chunk-load errors (and vite:preloadError) unregister the SW, drop precache caches (images/songs kept) and reload once per 30 s per tab; error screen adds "Uygulamayı yenile" (same hard reload) + collapsible error detail; tr/de/en
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (513)
- c: Chromium iPhone 13 with Landing chunk removed
  r: pass (auto reload once, then error screen with reload button + detail)
- c: real iPhone Safari cause
  r: skip — to verify (no device/log; user can send the error detail)

## 2026-10-11 — "Powered by Fures" footer credit

chg:
- f: src/components/ui/PoweredBy.tsx, public/images/brand/fures.webp, src/pages/{Landing,Settings}.tsx, src/test/landing.test.tsx
  a: add
  n: "Powered by" + Fures logo (same file as fures.at / Serakıncı footer, trimmed to 292×96 WebP, 7 KB) linking to https://fures.tech (new tab, noopener); landing footer + bottom of Settings
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (511)
- c: Chromium 390 tr / 1440 de /welcome footer logo loads
  r: pass (no page errors, no overflow)

## 2026-10-11 — App theme "Üç renk" (tricolor)

chg:
- f: src/lib/theme.ts (+test), src/pages/Settings.tsx, src/i18n/{tr,de,en}.ts, src/index.css
  a: add
  n: ThemeMode 'tricolor' (Settings → Tema, 4th option with blue·white·red swatch): always light, html.theme-tricolor tokens = landing palette (bg #F8FAFD, white cards, navy text #0F1B3D, fixed red accent #C8102E overriding the profile accent, blue #1D4ED8), Cam light overrides (glass cards, red primary/CTA/mic, blue progress bars + review "good"); hints tr/de/en; activity rings/trail/illustrations keep their own colours
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (511)
- c: Chromium 390 + 1440 seeded profile, theme tricolor: home, curriculum, lesson, settings, sprechen, review
  r: pass (no page errors, no overflow)

## 2026-10-11 — Landing colours: white/light with blue + red

chg:
- f: src/index.css, src/pages/Landing.tsx, src/features/landing/{ArtikelDemo,ScreensTour}.tsx
  a: edit
  n: .landing-theme redefines tokens only inside the landing (bg #F8FAFD, white surfaces, navy text #0F1B3D, red #C8102E primary, blue #1D4ED8 accents), independent of app dark/Cam theme; html.landing-open keeps the page background light; own .landing-btn (red/blue/outline, in @layer components) instead of Cam-overridden .btn-*; level path blue → red, tricolour lines; app UI unchanged; brand mark/wordmark unchanged
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (510)
- c: Chromium 390 tr / 1440 de+en /welcome with dark colour scheme
  r: pass (no page errors, no overflow)

## 2026-10-11 — Landing v2: dynamic redesign

chg:
- f: src/pages/Landing.tsx, src/features/landing/{motion,ArtikelDemo,ScreensTour}.tsx, src/features/landing/{phrases,copy}.ts, src/index.css
  a: edit
  n: hero with aurora blobs, gradient H1, rotating verb, photo + real home-screen phone (pointer tilt) + floating chips (Grüß Gott plays TTS); two-row DE→TR phrase marquee; count-up stats; icon cards; bento features; playable der/die/das demo (6 A1 nouns, nothing saved); scrollytelling app screens (sticky phone on md+, stacked on mobile); animated A1→C1 path + steps; privacy tiles; FAQ accordion; scroll progress bar; MotionConfig reducedMotion user + CSS reduce-motion off; new copy keys tr/de/en
- f: src/test/setup.ts, src/test/landing.test.tsx
  a: test
  n: IntersectionObserver no-op stub for jsdom; landing render test (one h1, demo feedback)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (510)
- c: Chromium 390 de / 768 tr / 1440 en+de /welcome, demo click
  r: pass (no page errors, no overflow)

## 2026-10-11 — Landing: app screens, numbers band, level path

chg:
- f: src/pages/Landing.tsx, src/features/landing/{copy,stats}.ts, src/test/landing.test.tsx
  a: add
  n: numbers band after hero (140+ lessons, 2,000+ words, 9 mock exams, 4 levels — floors guarded by test against real content), "app at a glance" section with 4 phone-framed real screenshots (home/lesson/Sprechen/Goethe A2; snap scroll on mobile), A1→C1 level path; tr/de/en; FAQ levels mention B1 in progress
- f: scripts/landing-screens.mjs, public/images/landing/screens/*.webp, docs/LANDING_IMAGES.md
  a: add
  n: Playwright capture of real app screens with demo profile "Lena" (no real names), 540×1170 WebP ~30–60 KB, lazy-loaded
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (509)
- c: Chromium 390 tr / 1440 de / 390 en /welcome
  r: pass (no page errors, no overflow)

## 2026-10-11 — Landing photos v2 wired

chg:
- f: public/images/landing/*.webp, public/images/landing/og.jpg, docs/image-originals/landing/*.png (PR #167)
  a: edit
  n: v2 set from ChatGPT (rainy autumn lane, foggy larch trail, snowy train view, bakery, night kitchen table, summer park, spring river) re-converted (hero/how 1400, cta 1600, cards 720 WebP; og.jpg 1200×630); no code-path change
- f: src/features/landing/copy.ts
  a: edit
  n: hero alt tr/de/en describes the new scene
vfy:
- c: npm test / npm run build
  r: pass (508)
- c: Chromium 390 tr / 1440 de / 390 en /welcome all photos load
  r: pass (no page errors, no overflow)

## 2026-10-11 — B1 module 7 (Reisen & Mobilität)

chg:
- f: src/content/b1/m07.ts, src/content/b1/index.ts, docs/B1_COURSE_PLAN.md, src/test/b1-course.test.tsx
  a: add
  n: Konjunktiv II Vergangenheit (hätte/wäre + P II like Perfekt), wishes Hätte ich doch …! / Wäre ich nur …!, hätte … sollen/müssen/können (double infinitive), present vs. past vs. mixed unreal conditions + Komparativ als; car breakdown + chaotic rail day, cancelled flight at the airport + first solo flight mistakes, commuting options (Lastenrad, Carsharing, Nachtzug); AT note Öffis, ÖBB Nightjet, EU rail refunds 25 %/50 % at 60/120 min, flight compensation depends on cause (check official pages); 3 lessons + 14-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (508)
- c: Chromium 390 tr / 1440 de / 390 en b1-m07 pages
  r: pass (no page errors, no overflow)

## 2026-10-11 — B1 module 6 (Medien & Kommunikation) + B1 start level

chg:
- f: src/content/b1/m06.ts, src/content/b1/index.ts, docs/B1_COURSE_PLAN.md, src/test/b1-course.test.tsx
  a: add
  n: Verben mit Präpositionen (+ case), da-Wörter for things vs. Präp + Pronomen for people (incl. darauf, dass … / zu …), wo-Wörter vs. Präp + wen/wem, zustimmen/widersprechen; fake-news breakfast chat + 5 questions to a news item, screen-time chat + survey, classroom debate + Leserbrief; AT note Saferinternet.at / Watchlist Internet (check official pages); 3 lessons + 14-item test
- f: src/lib/journey.ts (+test)
  a: edit
  n: courseLevelFor: onboarding level B1 → B1 course (was A2) now that B1 has 6 modules
- f: docs/LANDING_IMAGE_PROMPTS.md, docs/LANDING_IMAGES.md
  a: docs
  n: v2 prompts — every landing photo its own season/time/light (rainy autumn lane, foggy larch trail, snowy train view, spring river, bakery, night kitchen table, summer park), 35 mm documentary look, no sunset/pink grading; ChatGPT branch codex/landing-images-v2
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (508)
- c: Chromium 390 tr / 1440 de / 390 en b1-m06 pages
  r: pass (no page errors, no overflow)

## 2026-10-11 — B1 module 5 (Konsum & Geld)

chg:
- f: src/content/b1/m05.ts, src/content/b1/index.ts, docs/B1_COURSE_PLAN.md, src/test/b1-course.test.tsx
  a: add
  n: Genitiv (des …(e)s / der, proper names without apostrophe), wegen/trotz/während + Genitiv vs. weil/obwohl, n-Deklination (Kunde, Kollege, Experte, Student, Herr, Name -ns); household budget + Haushaltsbuch, online order delay call + product review, flea market / Reparaturcafé / cancelling Abos; AT note Bankomat/Kassier, Gewährleistung (EU min. 2 years for new goods) vs. Garantie, Kündigungsfrist, AK/VKI (check official pages); 3 lessons + 14-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (508)
- c: Chromium 390 tr / 1440 de / 390 en b1-m05 pages
  r: pass (no page errors, no overflow)

## 2026-10-10 — B1 module 4 (Gesundheit & Wohlbefinden)

chg:
- f: src/content/b1/m04.ts, src/content/b1/index.ts, docs/B1_COURSE_PLAN.md, src/test/b1-course.test.tsx, src/content/speakerGenders.ts
  a: add
  n: Passiv Präsens (werden + P II, von + Dativ), Präteritum (wurde) + Perfekt (ist … worden), Modalverb + Passiv (muss eingenommen werden); check-up at the Hausarzt + patient info, ski accident news + hospital visit, pharmacy instructions + wellbeing tips; AT note Ordination/Rettung, Kassenarzt vs. Wahlarzt, yearly Vorsorgeuntersuchung, 1450/144/112 (language info, not medical advice; check official pages); Apotheker(in) speaker role; 3 lessons + 14-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (508)
- c: Chromium 390 tr / 1440 de / 390 en b1-m04 pages
  r: pass (no page errors, no overflow)

## 2026-10-10 — Landing photos wired + share image

chg:
- f: public/images/landing/{hero,how,cta,feature-speak,feature-exam,feature-music}.webp, public/images/landing/og.jpg, docs/image-originals/landing/*.png
  a: add
  n: ChatGPT photos (PR #161 originals, docs only) → WebP 1400/1600 px + 720 px cards, og.jpg 1200×630; not precached (images/**)
- f: src/features/landing/{images,copy}.ts, src/pages/Landing.tsx, index.html, src/features/native/CamRightPanel.tsx, src/test/landing.test.tsx
  a: edit
  n: hero/how/CTA + photos on speak/exam/music feature cards (decorative); new hero alt tr/de/en; features title now A1, A2, B1, C1; og:image/twitter:image → /images/landing/og.jpg (+ width/height); fix: SceneImage with className "absolute" stayed relative (0 height) → "!absolute" (landing CTA, Cam right panel)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (508)
- c: Chromium 390 tr / 1440 de / 390 en /welcome all photos load, CTA band visible
  r: pass (no page errors, no overflow)

## 2026-10-10 — B1 module 3 (Wohnen & Zusammenleben)

chg:
- f: src/content/b1/m03.ts, src/content/b1/index.ts, docs/B1_COURSE_PLAN.md, src/test/b1-course.test.tsx
  a: add
  n: Relativsätze Nom/Akk/Dat (denen), with prepositions + dessen/deren, was/wo/wo(r)-; WG ad + room viewing, WG meeting + letter to neighbours, phone call + damage report e-mail to the Hausverwaltung; AT note Gemeindebau/Genossenschaft, Bestellerprinzip since 2023, Kaution/liability per contract (check official pages); 3 lessons + 14-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (507)
- c: Chromium 390 tr / 1440 de / 390 en b1-m03 pages
  r: pass (no page errors, no overflow)

## 2026-10-10 — B1 module 2 (Arbeitswelt & Bewerbung)

chg:
- f: src/content/b1/m02.ts, src/content/b1/index.ts, docs/B1_COURSE_PLAN.md, src/test/b1-course.test.tsx
  a: add
  n: Infinitiv mit zu (separable anzurufen), um/ohne/statt … zu vs. damit, zu-less infinitive (modals/lassen/gehen) + nicht brauchen zu; job ad, Anschreiben, interview + first work day; AT notes Bewerbungsunterlagen / Anerkennung–Nostrifizierung and Kollektivvertrag / Probezeit (check contract + official pages); 3 lessons + 14-item test; guard: no duplicate vocab inside B1
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (507)
- c: Chromium 390 tr / 1440 de / 390 en /lesson/b1-m02-l2, /module/b1-m02, /lesson/b1-m02-l3
  r: pass (no page errors, no overflow)

## 2026-10-08 — B1 course phase 1: infrastructure + module 1

chg:
- f: src/content/b1/{index,m01}.ts, src/content/course.ts, src/types/{content,progress}.ts
  a: add
  n: COURSE_B1 (b1-m01 "Lebenswege & Erinnerungen": Präteritum narration, Plusquamperfekt + nachdem/bevor, zunächst/danach/schließlich + während/seitdem; AT note 1964 recruitment agreement; 3 lessons + 14-item test); TYPED_COURSES + dictionary loop cover B1 (level B1); CourseLevel adds B1
- f: src/pages/{Curriculum,Settings,Dashboard}.tsx, src/i18n/*, src/test/{b1-course,speaker-gender}.test.*, docs/B1_COURSE_PLAN.md
  a: edit
  n: B1 tab + level option (tr/de/en); A2 copy no longer says "in progress"; 13-module B1 plan; B1 vocab guard (new words only, TR ≠ DE); courseLevelFor('B1') stays A2 until B1 has more modules
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (507)
- c: Chromium 390 tr / 1440 de /curriculum B1 tab + /lesson/b1-m01-l2
  r: pass (no page errors, no overflow)

## 2026-10-07 — "Deutsch da!" name + wordmark + TR/DE/EN landing page

chg:
- f: src/components/ui/BrandMark.tsx (BrandWordmark), src/components/Layout.tsx, src/features/native/NativeHome.tsx, src/pages/Onboarding.tsx, src/App.tsx, src/i18n/*, index.html, vite.config.ts, capacitor.config.ts, ios Info.plist, docs
  a: edit
  n: visible name "Deutsch da!" everywhere (TR phrasing "Deutsch da! uygulamasına …" instead of suffixes); wordmark "Deutsch" + gradient "da!" next to the speech-bubble D mark; old DW tiles replaced
- f: src/pages/Landing.tsx, src/features/landing/{copy,images}.ts, src/App.tsx, src/lib/pageMeta.ts, public/sitemap.xml, index.html, docs/LANDING_PLAN.md, docs/LANDING_IMAGES.md
  a: add
  n: full-page landing outside Layout at / (signed out or not onboarded, never in iOS shell) and /welcome; hero, who-for, 6 features, 3 steps, privacy, FAQ (details), CTA, footer links; language switch with ?lang=; hreflang + WebSite/FAQPage JSON-LD; no price/endorsement claims, independence note; images centralised (existing scenes now, new ones per LANDING_IMAGES.md)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (502)
- c: Chromium 390 tr / 1440 de / 390 en landing → Başla → /onboarding
  r: pass (no page errors, no overflow, images load)

## 2026-10-07 — Rebrand DeutschWeg → DeutschDa (www.deutschda.org)

chg:
- f: src/components/ui/BrandMark.tsx, public/{favicon.svg,apple-touch-icon.png,pwa-192.png,pwa-512.png}, ios/App/App/Assets.xcassets/{AppIcon,Splash}.imageset
  a: edit
  n: new mark — neon "D" shaped as a speech bubble with a glowing dot ("da" = here), same night-blue squircle + palette; PNGs full-bleed RGB, splash #15151F (iOS icon needs an Xcode re-run)
- f: index.html, public/{sitemap.xml,robots.txt}, capacitor.config.ts, ios/App/App/Info.plist, api/lyrics-sync.ts, src/lib/pageMeta.ts, src/i18n/*, vite.config.ts, src/** UI strings, README/docs
  a: edit
  n: visible name DeutschDa (tr suffixes DeutschDa’ya / DeutschDa'yı); canonical/OG/sitemap/robots/iOS server.url → https://www.deutschda.org; App-Bound Domains www + apex + old vercel host; backup file deutschda-yedek-*.json; storage keys deutschweg:* / Dexie deutschweg-a1 / HMAC salt unchanged (data safety)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (498)
- c: Chromium 390 /onboarding, 1440 /curriculum
  r: pass (titles + sidebar DeutschDa, no page errors)
- c: www.deutschda.org live / DNS / Vercel domain
  r: skip — to verify (sandbox egress blocked)

## 2026-10-07 — Goethe A2 exam phase 4b (optional AI feedback)

chg:
- f: src/lib/labFeedback.ts, api/lab-feedback.ts
  a: edit
  n: FeedbackTask context 'a2' (A2 level, du/Sie from the task — never the hotel du/ihr rule); API passes it through
- f: src/features/goethe/{GoetheA2.tsx,copyA2.ts}, src/test/goethe-a2.test.tsx, src/lib/labFeedback.test.ts
  a: add
  n: existing AiFeedback under Schreiben texts (once the model is revealed) and Sprechen recordings; labelled estimate, no effect on points, hidden when AI off/unconfigured; recording note says audio is sent only on request; tr/de/en
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (498)
- c: Chromium writing tab, /api/lab-auth stubbed on/off
  r: pass
- c: live Gemini a2 feedback
  r: skip — to verify

## 2026-10-07 — Goethe A2 exam phase 4a (Sprechen recording)

chg:
- f: src/features/goethe/{GoetheA2.tsx,copyA2.ts}, src/test/goethe-a2.test.tsx
  a: add
  n: Sprechen tab records one part at a time (shared useTimedRecording, 3 min cap) and plays it back next to the model; clips are object URLs of the open page only — never in the draft, backup or cloud; tr/de/en copy
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (496)
- c: Chromium fake mic 390 tr / 1440 de / 390 en
  r: pass (no page errors, no overflow)

## 2026-10-07 — Goethe A2 exam phase 3 (mock tests 2–3)

chg:
- f: src/content/goetheA2Test0{2,3}.ts, src/content/goetheA2.ts, src/features/goethe/GoetheA2.tsx, src/test/goethe-a2.test.tsx
  a: add
  n: two more original A2 mock tests in the same format (own texts, ids a2-2-*/a2-3-*); landing shows best score per test, history names the test, starting any test confirms before replacing the one open draft; cards are labelled groups
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (495)
- c: Chromium 390 tr / 1440 de / 390 en mock test 3
  r: pass (no page errors, no overflow)

## 2026-10-07 — Goethe A2 exam phase 2 (timed mode)

chg:
- f: src/lib/goetheA2.ts, src/features/goethe/{GoetheA2.tsx,copyA2.ts}, src/test/goethe-a2.test.tsx
  a: add
  n: /exam?mode=goethe-a2 timed exam beside practice — sections in order Lesen 30 → Hören 30 → Schreiben 30 min → Sprechen (untimed, self-assessed); wall-clock deadlines (reload skips expired sections), submitted sections read-only, future tabs disabled; Hören plays limited to the part's official count, transcripts and models hidden until allowed; draft fields mode/section/sectionEndsAt/plays validated; tr/de/en copy
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (491)
- c: Chromium 390 tr / 1440 de / 390 en timed exam through all sections
  r: pass (no page errors, no overflow)

## 2026-10-06 — Goethe A2 practice exam (phase 1)

chg:
- f: src/content/goetheA2.ts, src/lib/goetheA2.ts (+ src/test/goethe-a2.test.tsx)
  a: add
  n: original A2 mock test 1 in the Goethe A2 format (Lesen 4×5, Hören 4×5 with per-item / shared clips, Schreiben 20–30 + 30–40 words, Sprechen 3 parts); scoring per public rules (25 per section, 20 raw × 1.25, pass = written ≥ 45/75 AND Sprechen ≥ 15/25); writing/speaking self-assessed (labelled estimate; speaking weights 5/10/10 are our estimate, not the official split)
- f: src/features/goethe/{GoetheA2.tsx,copyA2.ts}, src/pages/Exam.tsx, src/types/progress.ts, src/store/useStore.ts
  a: add
  n: /exam?mode=goethe-a2 untimed practice (section tabs, TTS play + text toggle, writing word count + model + 4-point self-rating, speaking cards + model + rating, result with section points, wrong answers → Hata Defteri); progress.goetheA2 {draft, history ≤10} profile-scoped (saveGoetheA2); tr/de/en copy; guests stay limited to goethe-a1
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (478)
- c: Chromium 390/1440 tr/de/en /exam?mode=goethe-a2 all tabs
  r: pass (no page errors, no overflow)

## 2026-10-06 — A2 module 13 (Wiederholung & Prüfungstraining)

chg:
- f: src/content/a2/m13.ts, src/content/a2/index.ts, docs/A2_COURSE_PLAN.md
  a: add
  n: mixed review (Perfekt/Dativ/Wo-Wohin/adjective endings · subordinate clauses + connector groups · Konjunktiv II/comparison/Relativsatz) with exam-style Lesen/Hören/Schreiben/Sprechen strategy; own sample texts (e-mail, voicemail, short message 20–30 words, semi-formal mail 30–40 words, plan-together dialogue); exam section structure from the Goethe A2 Modellsatz (format only); AT note Goethe/ÖSD/ÖIF (acceptance/scoring/fees — check official pages); 16-item final
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (471)

## 2026-10-06 — A2 module 12 (Essen & Einladungen)

chg:
- f: src/content/a2/m12.ts, src/content/a2/index.ts, docs/A2_COURSE_PLAN.md
  a: add
  n: würde + infinitive for wishes/preferences/recommendations, ordering + allergies, Relativsatz preview (der/die/das, den in Akk, verb last) with a recipe, invitations (zusagen/absagen, Soll ich … mitbringen?, Es wäre schön, wenn …) and table words; AT note Mahlzeit / Jause / Mehlspeise / Heuriger, tipping customary not mandatory, allergen info on request; 3 lessons + 12-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (471)

## 2026-10-06 — A2 module 11 (Natur & Umwelt)

chg:
- f: src/content/a2/m11.ts, src/content/a2/index.ts, docs/A2_COURSE_PLAN.md
  a: add
  n: als (single past event) vs. wenn (repeated/now), connector groups (aber/denn/sondern · deshalb/trotzdem/sonst · weil/wenn/als/dass/ob), man sollte / wir müssen / Es ist wichtig, dass …; weather report, hike, park rules, waste sorting + Pfand; AT notes Alpinnotruf 140 / 112 and Einwegpfand since 2025 (sorting rules vary by municipality — check official pages); 3 lessons + 12-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (471)

## 2026-10-06 — A2 module 10 (Behörden & Dienstleistungen)

chg:
- f: src/content/a2/m10.ts, src/content/a2/index.ts, docs/A2_COURSE_PLAN.md
  a: add
  n: indirect W-questions + ob (verb last), Konjunktiv II politeness (könnte/würde/hätte/wäre); bank account/card/online-banking safety, passport renewal at the office + letter with Frist, lost wallet call + service complaint e-mail; AT note oesterreich.gv.at / Magistrat / Bezirkshauptmannschaft vs. DE Bürgeramt (documents/fees vary — check official pages); 3 lessons + 12-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (471)

## 2026-10-06 — A2 module 9 (Freizeit & Medien)

chg:
- f: src/content/a2/m09.ts, src/content/a2/index.ts, docs/A2_COURSE_PLAN.md
  a: add
  n: Komparativ (-er als, umlaut, so … wie, gut/viel/gern irregular), Superlativ (am -sten / der -ste, -esten after d/t/s/z), opinions (Meiner Meinung nach + verb, Mir hat … gefallen, Das sehe ich anders); media habits survey, concert review; AT note ORF / ORF-Beitrag vs. DE Rundfunkbeitrag (amount — check official page); 3 lessons + 12-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (471)

## 2026-10-06 — A2 module 8 (Reisen & Verkehr)

chg:
- f: src/content/a2/m08.ts, src/content/a2/index.ts, docs/A2_COURSE_PLAN.md, src/content/speakerGenders.ts
  a: add
  n: wohin?/wo? with nach/in/zu/an/auf, zuerst/dann/danach/zum Schluss (verb second), Perfekt sein vs. haben (-ieren/be-/ver- without ge-), ticket counter + missed connection + pension booking + postcard; AT note Vignette / Vorteilscard / KlimaTicket Ö (prices change — check ÖBB/official pages); Schaffner as speaker role; 3 lessons + 12-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (471)

## 2026-10-06 — A2 module 7 (Schule & Lernen)

chg:
- f: src/content/a2/m07.ts, src/content/a2/index.ts, docs/A2_COURSE_PLAN.md
  a: add
  n: modal verbs in Präteritum (konnte/musste/durfte/wollte/sollte), um … zu (zu inside separable verbs), deshalb/trotzdem (verb second) vs. weil; course sign-up at the VHS; AT note: VHS/ÖIF/ÖSD, Matura vs. Abitur (requirements vary — check official pages); 3 lessons + 12-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (471)

## 2026-10-06 — A2 module 6 (Arbeit & Beruf) + A2 start level

chg:
- f: src/content/a2/m06.ts, src/content/a2/index.ts, docs/A2_COURSE_PLAN.md
  a: add
  n: weil/denn (verb last vs. second), dass (Ich glaube/hoffe/weiß, dass …), wenn (verb-verb order), job ad + interview + calling in late/sick; application documents and Krankenstand notes (rules depend on contract — check); 3 lessons + 12-item test
- f: src/lib/journey.ts (+test)
  a: edit
  n: courseLevelFor: onboarding level A2/B1 → A2 course (was A1)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (471)

## 2026-10-06 — A2 module 5 (Gesundheit & Sport) + role voices

chg:
- f: src/content/a2/m05.ts, src/content/a2/index.ts, docs/A2_COURSE_PLAN.md
  a: add
  n: reflexive verbs + wehtun/Dativ, doctor (Imperativ Sie/du/ihr, sollen to report advice), sport + advice with sollte / wie wäre es mit; AT e-card / 1450 / 112 / 144 note (language info, not medical advice); 3 lessons + 12-item test
- f: src/content/speakerGenders.ts
  a: fix
  n: role speakers resolve by job form (Verkäufer → m, Verkäuferin/Ärztin → f) so dialogue roles get matching voices
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (471)

## 2026-10-06 — A2 module 4 (Einkaufen & Reklamation)

chg:
- f: src/content/a2/m04.ts, src/content/a2/index.ts, docs/A2_COURSE_PLAN.md
  a: add
  n: adjective endings after der/ein/Dativ, shop/payment/opening hours, complaint + exchange phrases, complaint e-mail; returns note (defect rights vs store goodwill, EU 14-day online withdrawal — check seller terms); 3 lessons + 12-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (470)

## 2026-10-06 — A2 module 3 (Wohnen & Nachbarn)

chg:
- f: src/content/a2/m03.ts, src/content/a2/index.ts, docs/A2_COURSE_PLAN.md
  a: add
  n: Wechselpräpositionen wo?/wohin? (stellen/stehen …), flat ads (abbreviations, kalt/warm, Stock), moving (sein-Perfekt), Hausordnung with man darf/muss/soll + sich beschweren; AT Betriebskosten/Meldezettel note (deadline: check official page); 3 lessons + 12-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (470)

## 2026-10-06 — A2 module 2 (Familie & Feste)

chg:
- f: src/content/a2/m02.ts, src/content/a2/index.ts, docs/A2_COURSE_PLAN.md
  a: add
  n: Dativ (articles, possessives, Dativ verbs/prepositions), Dativ+Akkusativ verbs + Dativ pronouns, dates am …ten + zum/zur greetings, Austrian holidays; 3 lessons + 12-item test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (470)

## 2026-10-06 — A2 course phase 1: infrastructure + module 1

chg:
- f: src/content/a2/{index,m01}.ts, src/content/course.ts, src/types/{content,progress}.ts
  a: add
  n: COURSE_A2 (a2-m01 "Von früher erzählen": Perfekt separable/irregular, Präteritum sein/haben/modals, vor/seit/nach + Lebenslauf; 3 lessons + 12-item test); TYPED_COURSES, courseForLevel, courseOfModule; getModule/getLesson across courses, nextModuleOf within a course; CourseLevel A1|A2|C1; A2 vocab in dictionary (level A2)
- f: src/pages/{Curriculum,Settings,Dashboard}.tsx, src/store/useStore.ts, src/lib/moduleAccess.ts, src/features/practice/SmartPractice.tsx, src/i18n/*
  a: edit
  n: A2 tab/level option; recordQuiz unlocks within the module's course; first module of a higher course always open; smart practice + home next lesson follow the active course; docs/A2_COURSE_PLAN.md (13 modules)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (470)

## 2026-10-06 — A1 vocab aligned with the official A1 word list

chg:
- f: src/content/modules/m01–m14.ts
  a: add
  n: +336 words in "A1 sınav kelimeleri" blocks (own TR/pron/article/plural); coverage of the Goethe A1 Wortliste 288 → 620 of 663 headwords; reference PDFs live only on private branch docs/goethe-sources (never main/public)
vfy:
- c: npm test / npm run lint / npm run build / npm run validate:vocabulary
  r: pass (464)

## 2026-10-06 — Journey plan PR 2: Onboarding v2 + Dein Weg

chg:
- f: src/features/journey/{JourneySetup,DeinWeg,JourneyPrompt,useJourney}.tsx/ts, src/content/journey/options.ts, src/lib/journey.ts
  a: add
  n: steps country → goals (first = primary) → level (+unsure) → exam (country-filtered: ÖIF AT, DTZ DE, Swiss CH) → dates → profession (10 + student + other, skippable) → specialization (hotel/it/pflege) → work contexts → daily goal; stage derived from dates; Dein Weg summary with rail minutes; honest "no dedicated content yet" for professions without a pack (only hotel ready)
- f: src/pages/{Onboarding,Path,More,Dashboard}.tsx, src/features/native/NativeHome.tsx, src/App.tsx, src/lib/{pageMeta,guestAccess}.ts, src/i18n/*
  a: add
  n: onboarding uses the new steps then shows Dein Weg; course level = C1 for B2/C1 else A1; /path noindex route (guest-open); existing profiles get a dismissible home card (device pref deutschweg:journey-later:<profileId>); 122 jr.* keys tr/de/en
vfy:
- c: npm test / npm run lint / npm run build
  r: pass

## 2026-10-06 — Journey plan PR 1: profile-scoped journey + rail weights

chg:
- f: src/types/journey.ts, src/lib/journey.ts (+test), src/lib/db.ts
  a: db
  n: JourneyProfile (country/goal/level/exam/dates/profession/stage) in kv journey:<profileId> (local + backup journeyByProfile, not cloud); old profiles backfilled with needsSetup; deterministic railWeights per research §10
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (459)

## 2026-10-06 — A1 Temeller + Modül 14 exercise mix, vocab images 91–100

chg:
- f: src/content/foundations.ts, src/content/modules/m14.ts, src/test/a1-exercise-variety.test.ts
  a: add
  n: m00 7 → 22 exercises; m14 +4 and new exam-style mini block (listening, reading tf, match, order); variety guard covers m00/m14
- f: public/images/vocab/ (91–100), src/content/vocabImages.ts
  a: add
  n: 100 vocab images wired
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (450)

## 2026-10-06 — A1 smart practice in the daily plan

chg:
- f: src/lib/smartPractice.ts, src/features/practice/SmartPractice.tsx, src/features/native/NativeHome.tsx, src/pages/{Dashboard,ModuleDetail}.tsx
  a: add
  n: home task "Akıllı pratik: <weakest studied module>" (done after 10 answers today); /module/:id?practice=1
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (449)

## 2026-10-06 — A1 smart practice (adaptive, interleaved)

chg:
- f: src/lib/smartPractice.ts, src/features/practice/SmartPractice.tsx, src/pages/ModuleDetail.tsx, src/features/exercise/ExercisePlayer.tsx
  a: add
  n: per-module generated rounds from lesson vocab; weak words weighted, ~30 % earlier modules; kv practice:<profileId> device-only
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (448)

## 2026-10-06 — C1 content complete (module 14 + module 1 test) + vocab images 81–90

chg:
- f: public/c1/modules.md, src/test/c1.test.tsx
  a: edit
  n: module 14 lessons + course review test; module 1 test rewritten; guard: no generic template left in any lesson/test
- f: public/images/vocab/ (81–90), src/content/vocabImages.ts
  a: add
  n: 90 vocab images wired
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (443)

## 2026-10-06 — C1 module 13 (Gesellschaft, Kultur & Ethik)

chg:
- f: public/c1/modules.md
  a: edit
  n: module 13 lessons 13.1–13.3 + test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (443)

## 2026-10-06 — Optional module lock (default: all modules open)

chg:
- f: src/lib/moduleAccess.ts, src/pages/{Curriculum,ModuleDetail,Listen,Articles,Settings}.tsx, src/types/progress.ts
  a: edit
  n: settings.moduleLock (default off); unlockedModules still recorded for when the lock is on
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (443)

## 2026-10-06 — C1 module 12 (Medien, KI & Content)

chg:
- f: public/c1/modules.md
  a: edit
  n: module 12 lessons 12.1–12.3 + test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (442)

## 2026-10-06 — Next-module buttons

chg:
- f: src/pages/{LessonPage,ModuleDetail,C1TestPage}.tsx, src/content/course.ts (nextModuleOf)
  a: add
  n: last lesson → "Modül testine geç" (/module/:id?test=1); passed test → "Sonraki modüle geç"; C1 test → next module
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (442)

## 2026-10-06 — Voice gender follows the speaker + C1 module 11

chg:
- f: src/content/speakerGenders.ts, src/lib/{azureSpeech,tts}.ts, src/features/lesson/blocks.tsx, src/features/goethe/audio.ts
  a: fix
  n: "Ich heiße Gülben" etc. no longer read by a male voice; textGender() from names/Frau/Herr/job forms; audit test over A1/exam/Goethe/C1
- f: public/c1/modules.md, public/images/vocab/ (71–80)
  a: edit
  n: module 11 lessons + test; 80 vocab images wired
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (440)

## 2026-10-05 — C1 module 10 (Nominalstil, Passiv, Partizip)

chg:
- f: public/c1/modules.md
  a: edit
  n: module 10 lessons 10.1–10.3 + test
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (435)

## 2026-10-05 — C1 module 9 + vocab PNG originals out of public

chg:
- f: docs/image-originals/vocab/*.png, src/test/word-images.test.ts
  a: cfg
  n: 60 PNG originals (~82 MB) moved out of public; site ships only 480px WebP; guard test
- f: public/c1/modules.md
  a: edit
  n: module 9 lessons 9.1–9.3 + test (Konjunktiv II, indirekte Rede, Quellenangaben)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (435)

## 2026-10-05 — PWA: never precache photos

chg:
- f: vite.config.ts, src/test/word-images.test.ts
  a: fix
  n: workbox globIgnores images/** (60 vocab PNGs ≈ 83 MB were in the precache list); vocab images 41–60 wired
vfy:
- c: npm test / npm run lint / npm run build (dist/sw.js without images)
  r: pass (433)

## 2026-10-05 — A1 phase 5: grammar gaps

chg:
- f: src/content/grammar.ts, src/content/modules/m14.ts, src/test/a1-exercise-variety.test.ts
  a: add
  n: grammar topics Dativ basics, Wo? + Dativ, Dativ pronouns, war/hatte; 6 practice fills in m14-l1
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (432)

## 2026-10-05 — A1 phase 4: mixed module tests

chg:
- f: src/content/modules/m01–m14.ts, src/test/a1-exercise-variety.test.ts
  a: add
  n: each module test gets listening mc, tf, match, order (m14 final +6); +58 items
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (431)

## 2026-10-05 — A1 phase 3: core vocabulary + image import script

chg:
- f: src/content/modules/m01–m13.ts, src/lib/articles.ts, src/test/a1-exercise-variety.test.ts
  a: add
  n: +108 reviewed A1 words in existing vocab blocks (≥480 unique); Austrian variants noted in tr
- f: scripts/import-vocab-images.mjs, src/content/vocabImages.ts, public/images/vocab/
  a: add
  n: imports new ChatGPT vocab PNGs from a git ref as 480px WebP and prints slug lines; 40 images wired
vfy:
- c: npm test / npm run lint / npm run build / npm run validate:vocabulary
  r: pass (430)

## 2026-10-05 — A1 phase 2: listening + comprehension

chg:
- f: src/content/modules/m01–m13.ts, src/types/content.ts, src/features/exercise/ExerciseItem.tsx, src/test/a1-exercise-variety.test.ts
  a: add
  n: +1 listening mc (MultipleChoice.audioText) and +1 tf mini-text per lesson; translate share < 50 %; vocab images rows 11–30 wired
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (428)

## 2026-10-05 — Different TTS voices

chg:
- f: src/lib/azureSpeech.ts, src/content/speakerGenders.ts, src/lib/tts.ts, src/components/ui/SpeakButton.tsx, src/features/lesson/blocks.tsx, src/pages/Settings.tsx
  a: add
  n: 10 live-verified Azure voices; dialogue speakers gender-matched own voice; words/sentences voice by text hash; settings.ttsVariety (Farklı sesler, default on)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (427)

## 2026-10-05 — A1 phase 1: exercise variety

chg:
- f: src/content/modules/m01–m13.ts, src/test/a1-exercise-variety.test.ts
  a: edit
  n: +1 match (lesson vocab) and +1 order (single-order question) per lesson; translate share 69 % → ~56 %
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (422)

## 2026-10-05 — A1 vocab card images (first 10)

chg:
- f: src/content/vocabImages.ts, public/images/vocab/*.webp, src/features/lesson/blocks.tsx, src/pages/Review.tsx
  a: add
  n: ChatGPT A1 vocab images 1–10 as 480px WebP; lesson vocab rows thumb, review card front picture cue; new image = webp + VOCAB_IMAGE_SLUGS line
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (419)

## 2026-10-05 — C1 modules 2–8 real content

chg:
- f: public/c1/modules.md
  a: edit
  n: lessons 2.1–8.3 + module 2–8 tests replaced generic template (39/42 lessons + 14 tests were identical); remaining modules 9–14 follow one per run; test page hides the answer key (src/components/ui/C1Reveal.tsx)
- f: src/components/ui/C1Markdown.tsx
  a: fix
  n: dialogue `DE = TR` lines speak German only, Turkish shown muted
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (416)

## 2026-10-05 — Broad scan phase 1 + main test repair

chg:
- f: src/pages/{Settings,LessonPage,SongStudy,C1LessonPage,Exam,Profile,ModuleDetail,Dictionary}.tsx, src/features/{lesson/blocks,native/NativeHome,exercise/ExerciseItem}.tsx
  a: fix
  n: switch/select accessible names, one h1 per page, larger tap targets, aria-pressed options, DE/EN exam titles, profile 3+2 grid
- f: src/content/c1reference.ts, src/pages/C1Reference.tsx
  a: fix
  n: author/AI-only reference sections (BÖLÜM 0, 8) hidden from learners
- f: src/components/ui/SectionLandmarks.tsx, src/test/{diagnostic,azure-pronunciation}.test.*
  a: fix
  n: 19 tests red on main after landmark/pronunciation merges → matchMedia guard, Router/FileReader in tests
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (414)
- c: Chromium crawl 30 routes mobile/desktop tr/de/en + lesson walk-through
  r: pass (no page errors)

## 2026-10-05 — TTS archive: one file per sentence

chg:
- f: api/{tts,_ttsStore}.ts, src/lib/{azureSpeech,speechPlayer,speakerPool,noiseAudio}.ts, src/features/speaking/SpeakerEar.tsx
  a: edit
  n: Azure synthesizes at normal speed; archive key tts/v2/<voice>/<hash>; clients set playbackRate; old tts/v1 can be deleted
vfy:
- c: npm test / npm run lint / npm run build; live rate=1.2 → archive
  r: pass

## 2026-10-05 — Cam styles (Settings → Cam stili)

chg:
- f: src/lib/camUI.ts (+test), src/pages/Settings.tsx, src/index.css, src/i18n/*
  a: add
  n: user picks Buzlu Gece (default) / Berrak Cam (bright dusk gradient, clearer glass, white selections, lighter muted text) / Sakin Mat (flat panels, no blur, pink accent); device pref deutschweg:cam-style → html.cam-clear / html.cam-calm
vfy:
- c: npm test / npm run lint / npm run build
  r: pass
- c: Chromium 1440px dark /exam?mode=goethe-a1 clear + calm
  r: pass (no page errors)

## 2026-10-05 — Navigation, Goethe draft, desktop glass, word image crop

chg:
- f: src/lib/navHistory.ts, src/components/ui/BackLink.tsx, src/App.tsx, src/pages/{ModuleDetail,LessonPage,SongStudy,Settings,C1*}.tsx, src/features/goethe/GoetheA1.tsx
  a: fix
  n: in-app back buttons go history-back when the previous entry is the target (no back/forward loops), else navigate; Settings back → history or home
- f: src/features/goethe/{GoetheA1,copy}.tsx/ts
  a: fix
  n: open draft card shows which mock test + "leave this attempt, choose another exam" (two-step confirm, history kept) — before, a draft blocked choosing another test
- f: src/index.css, src/features/native/WordImageCard.tsx
  a: fix
  n: lg+ Cam glass: sheen gradient, inner highlight, depth shadow, richer colour field; word image card uses 3:2 aspect (no head crop)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (410)
- c: Chromium 1440px dark /exam?mode=goethe-a1
  r: pass (no page errors)

## 2026-10-05 — Accounts own profiles + Google button

chg:
- f: src/lib/profileOwner.ts, src/features/auth/AccountProfileGate.tsx, src/types/progress.ts, src/store/useStore.ts, src/pages/Profile.tsx, src/lib/auth.ts
  a: auth
  n: Profile.ownerId; signed-in user sees only own profiles, guest only unlinked; first sign-in on a device → claim unlinked profile or start new (name from Google name / email)
- f: src/lib/googleIdentity.ts, src/features/auth/LoginScreen.tsx
  a: add
  n: Google Identity Services button (popup, nonce) → signInWithIdToken, chooser no longer shows supabase.co; falls back to redirect OAuth
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (409)
- c: Chromium 390px fake session → claim screen → profile opens; GIS blocked → fallback button
  r: pass (no page errors)

## 2026-10-05 — Login phase 1: accounts + guest mode

chg:
- f: src/lib/auth.ts, src/lib/supabase.ts, src/features/auth/{LoginScreen,GuestGuard}.tsx, src/App.tsx
  a: auth
  n: Supabase Auth email+password sign-in/sign-up/reset, session persisted + auto-refresh (PKCE, URL detection), optional Google/Apple buttons from VITE_AUTH_PROVIDERS (hidden in iOS shell); gate only when Supabase configured (tests/local unchanged)
- f: src/lib/guestAccess.ts, src/features/goethe/GoetheA1.tsx, src/lib/sync.ts, src/pages/Settings.tsx, src/i18n/*
  a: add
  n: guest = first 3 lessons + Goethe test 1, locked card elsewhere, device-only (no cloud sync); Settings account card (sign out / upgrade); auth.* keys tr/de/en
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (406)
- c: Chromium 390px build with fake Supabase: login → guest → /sprechen locked
  r: pass (no page errors)
- c: live Supabase sign-up/confirm email, Google/Apple OAuth
  r: skip — to verify (needs Supabase Site URL + providers)

## 2026-10-05 — Permanent TTS archive (each sentence read by Azure once)

chg:
- f: api/_ttsStore.ts, api/tts.ts, package.json (@vercel/blob)
  a: add
  n: /api/tts serves voice+rate+text from a private Vercel Blob store when present (X-TTS-Source archive), else Azure → saved before responding; no token = old behaviour; CDN/browser cache unchanged
- f: src/test/api-tts.test.ts
  a: test
  n: second identical request hits the archive (Azure called once), no token → no archive, path keying
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (385)
- c: esbuild ESM transpile + node import of api/tts.js with fake token
  r: pass (read failure logged, null returned)
- c: live Vercel Blob store
  r: skip — to verify after user connects a Private Blob store

## 2026-10-04 — Four more Goethe A1 models + free untimed practice

chg:
- f: src/content/goetheA1Test0{3,4,5,6}.ts, src/content/goetheTests.ts
  a: add
  n: main already had two models; now six original adult Start Deutsch 1 models, unique c/d/e/f ids, independent grading/drafts/history, no copied official questions
- f: src/features/goethe/{GoetheA1,Documents,copy}.tsx/ts, src/lib/goetheA1.ts
  a: fix
  n: practice has all four sections from the start, direct question/card navigation, no expiry/clock interval, one confirmed finish; legacy oral practice drafts reopen; timed hearing track remains automatic while navigating answers; TR/DE/EN copy
- f: public/images/goethe-a1/test-*.webp, docs/{GOETHE_A1.md,goethe-a1-image-prompts.json}
  a: add
  n: only 20 necessary paired reading adverts (40 ads), built-in imagegen → WebP q88 (~1.6 MB), exact German alternatives + zoom; speaking uses native object cards
vfy:
- c: npm test / npm run lint / npm run build (separately); git checkout vite.config.d.ts after build
  r: pass (395 tests)
- c: Chromium 390px/1440px, models 3–6, all 20 new advert pairs/zoom, arbitrary section and question navigation, draft reload/results, TR/DE/EN
  r: pass; speech mocked, physical microphone/live Azure not tested

## 2026-10-04 — Konuşmacı kulağı v2 (accents, phone, real voices, AI accent)

chg:
- f: src/content/speaking/earLines.ts, src/lib/{earTrainer,phoneAudio}.ts (+test), src/features/speaking/SpeakerEar.tsx
  a: add
  n: 36 Austrian/dialect/phone/daily lines (du/ihr, no Sie; dialect lines with standard German + Austrian word glossary, Austrian voices only); tasks meaning/detail/accent; on-device phone-line filter (300–3400 Hz, 8 kHz WAV); weaker accent weighted, speed band from accuracy; attempts store accent + earTask
- f: src/lib/db.ts (Dexie v6 `voices`), src/features/speaking/VoiceStation.tsx, src/pages/Speaking.tsx
  a: db
  n: recording station — colleague name, accent, mandatory consent; device-only; recorded lines come first and play the real voice first
- f: api/lab-tts.ts, api/lab-auth.ts, src/lib/labAi.ts
  a: add
  n: experimental Gemini TTS regional style (Salzburg/Wien/Tirol) as 2nd listening; GEMINI_TTS_MODEL env (hidden when unset); PCM → WAV; shared daily cap ×2
vfy:
- c: npm test / npm run lint / npm run build
  r: pass
- c: Chromium setup → detail task with phone filter → reveal; station record/save (fake mic)
  r: pass (no page errors)
- c: live Gemini TTS / Austrian accent quality
  r: skip — to verify after GEMINI_TTS_MODEL is set

## 2026-10-03 — Fix: serverless functions crashed on Vercel

chg:
- f: api/*.ts, src/content/speaking/{liveScenarios,practiceCopy}.ts, src/test/api-esm-imports.test.ts
  a: fix
  n: package "type": "module" → Vercel loads api/*.ts as native ESM; extensionless `./_lab` imports crashed /api/tts, /api/lab-* with ERR_MODULE_NOT_FOUND (500). Relative runtime imports now end in .js; guard test walks the api import graph (no extensionless paths, no @/ aliases)
vfy:
- c: esbuild per-file ESM transpile + node import of every api function (before: 5 FAIL, after: all ok)
  r: pass
- c: npm test / npm run lint / npm run build
  r: pass (361)

## 2026-10-03 — Yolda Almanca (/unterwegs)

chg:
- f: src/lib/{speechPlayer,listening}.ts (+test), src/features/goethe/audio.ts, api/tts.ts
  a: add
  n: shared abortable speech player (Azure by voice, device fallback by lang); Goethe audio delegates to it; /api/tts accepts tr-TR voices (tr-TR-EmelNeural to verify)
- f: src/pages/Listen.tsx, src/App.tsx, src/lib/pageMeta.ts, src/pages/More.tsx, src/i18n/*
  a: add
  n: hands-free module playlist (vocab + dialogues, DE→TR or TR→recall→DE, slow/normal, loop), Media Session lock-screen controls, pauses music; noindex
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (360)
- c: Chromium 402px /unterwegs with device-voice fallback
  r: pass
- c: iPhone background/lock screen
  r: skip — to verify

## 2026-10-03 — Artikel-Trainer (/artikel)

chg:
- f: src/lib/articles.ts (+test), src/lib/db.ts
  a: add
  n: lesson nouns with article (plural-only die-words dropped); hints shown only when they match the answer (suffix, compound, season, weather); Leitner 5 boxes in kv `articles:<profileId>` (local + backup `articlesByProfile`, not cloud)
- f: src/pages/Articles.tsx, src/App.tsx, src/lib/pageMeta.ts, src/pages/{More,Grammar,Mistakes}.tsx, src/i18n/*
  a: add
  n: /artikel noindex route; der/die/das round, misses retried once and saved to Hata Defteri (source article)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (354)
- c: Chromium 402px /artikel round → /mistakes
  r: pass (no page errors)

## 2026-10-03 — Original Goethe A1 exam simulation

chg:
- f: src/content/goetheA1.ts, src/lib/goetheA1.ts, src/features/goethe/
  a: add
  n: adult Start Deutsch 1 original full model; 15 listening + 15 reading, five form fields, 30-word letter, introduction + two question/answer + two picture-request rounds; timed 65-minute written/15-minute oral and untimed practice; automatic 20-minute 2/1/2 listening track; answer sheet, submission locks, wall-clock deadlines, validated draft restore; exact raw-point conversion and labelled writing/speaking self-assessment
- f: public/images/goethe-a1/, docs/GOETHE_A1.md, docs/goethe-a1-image-prompts.json
  a: add
  n: five generated paired adverts (ten individual ads, ~500 KB WebP), exact German alt text, mobile stacked cards and zoom; native email/notices/form/picture cards; official 2024 model/2025 rules linked; original independent material and synthetic audio clearly labelled
- f: src/pages/Exam.tsx, src/types/progress.ts, src/store/useStore.ts
  a: edit
  n: small entry card and lazy query-mode wrapper; existing classic exam kept; existing profile progress stores draft/last ten estimates and uses its normal backup/reset/delete lifecycle; stale-profile save guard; estimates do not grant curriculum quiz XP/badges; optional recordings remain in the open session and reuse useTimedRecording
- f: src/test/goethe-a1.test.ts, src/test/goethe-a1-ui.test.tsx, src/test/goethe-audio.test.ts
  a: add
  n: 29 tests: real task/replay counts, assets/languages, score/rounding/pass boundaries, expiry/restore, answer revision and locks, sound gating, profile isolation, complete result/history, proxy fallback/cache/URL cleanup/abort/interrupted audio
- f: public/sitemap.xml, public/robots.txt
  a: verify
  n: reused existing /exam route; no new route or noindex entry; no edits needed
vfy:
- c: npm test
  r: pass (330 tests, 62 files)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass (existing large-chunk warning)
- c: git checkout vite.config.d.ts
  r: pass
- c: real Chromium mobile 390px / desktop 1440px
  r: pass (TR/DE/EN, full practice flow, advert loading, zoom/Escape, no horizontal overflow/page errors; audio mocked)
- c: generated advertisement text/number inspection and WebP conversion
  r: pass

## 2026-10-03 — Metadata compatibility with lazy UI languages

chg:
- f: src/lib/pageMeta.ts, src/test/page-meta.test.ts
  a: fix
  n: OG locale and its two alternates follow the UI language; remove stale/duplicate alternates; metadata tests await language events and query initialization, compatible with PR #66 lazy dictionaries
vfy:
- c: npm test / npm run lint / npm run build (separate commands)
  r: pass (302 tests)
- c: page-meta tests with PR #66 i18n/index, dictionaries and setup overlaid in an isolated checkout
  r: pass (33 tests; reproduced two failures before fix)
- c: sitemap / robots / git diff --check / git checkout vite.config.d.ts
  r: pass (no route changes)

## 2026-10-03 — Goethe A1: second mock test + Hata Defteri link

chg:
- f: src/content/{goetheA1,goetheA1Test02,goetheTests}.ts, src/lib/goetheA1.ts
  a: add
  n: GoetheTest objects; original mock test 2; attempt/history testId (old drafts → test 1); per-test grading/replay/validation
- f: src/features/goethe/{GoetheA1,Documents,copy}.tsx/ts
  a: edit
  n: test picker + best score; wrong Hören/Lesen answers saved as Hata Defteri mc items (audioText / document kept); text-only advert cards; replay count label
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (345)
- c: Chromium 402px Goethe test 2 practice
  r: pass (no page errors)

## 2026-10-03 — Route metadata in TR/DE/EN

chg:
- f: src/lib/pageMeta.ts, src/App.tsx, src/test/page-meta.test.ts
  a: add
  n: all 21 documented routes have unique titles and descriptions in TR/DE/EN; single hook follows route and existing UI language; OG/Twitter/html lang updated; six personal/settings routes noindex, cleared on exit; 32 metadata tests
- f: index.html, vite.config.ts
  a: edit
  n: static Turkish head, OG locale alternates de_DE/en_GB, canonical unchanged; single PWA description in three languages, lang tr and dir ltr
- f: public/sitemap.xml, public/robots.txt
  a: verify
  n: eight existing routes, no noindex routes; correct sitemap URL and crawl allowance; no edits needed
- f: .ai/CONTINUATION.md, .ai/MAP.md
  a: docs
  n: completed meta task, preserved unfinished i18n work and client-only SEO limitation
vfy:
- c: npm test
  r: pass (301 tests, 59 files)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass (existing chunk-size warning)
- c: git checkout vite.config.d.ts
  r: pass


## 2026-10-03 — New C1, real-life speaking and word image pack

chg:
- f: public/images/generated-2026-10/
  a: add
  n: 33 generated scenes × hero/card/thumb WebP (99 files, 6.03 MB); 14 verified C1 topics, 8 exact real-life scenario IDs, 11 missing large abstract-word scenes; user-approved face references and 2 synthetic elderly scenes; manifest with DE/TR/EN alt, sizes and hashes, prompt set and preview. Asset delivery only, not wired into UI.
vfy:
- c: WebP decoding, dimensions, file sizes, SHA-256 and visual crop inspection
  r: pass
- c: npm test / npm run lint / npm run build
  r: skip (static assets and docs only; source checkout and dependencies not materialized)
- c: robots.txt / sitemap.xml inspection
  r: pass (no route changes; no new sitemap entries)


Log **only** meaningful changes: architecture · db · auth/security · deploy · SEO/sitemap · major feature · major refactor · AI protocol. Skip tiny fixes.

```md
## YYYY-MM-DD — short title
chg:
- f: path
  a: edit
  n: short note
vfy:
- c: command
  r: pass|fail|skip
```

## 2026-10-03 — Hata Defteri (mistake notebook)

chg:
- f: src/lib/mistakes.ts (+test), src/lib/db.ts
  a: add
  n: kv `mistakes:<profileId>` (local + backup export `mistakesByProfile`, not cloud); wrong → due next local midnight; correct → +3 days; 2 correct in a row → resolved; wrong in review → back to +1 day; dedupe by content hash; cap 400
- f: src/features/mistakes/{mistakeSource,useMistakes}.tsx, src/features/exercise/ExerciseItem.tsx, src/pages/{LessonPage,ModuleDetail,Exam,SongStudy}.tsx
  a: add
  n: MistakeSourceProvider tags exercises (lesson/quiz/exam/song); Shell records on wrong submit; notebook session renders without provider (no re-record); FixItem kind for AI corrections (writing/chat later)
- f: src/pages/Mistakes.tsx, src/App.tsx, src/lib/pageMeta.ts, src/pages/{Review,Dashboard,More}.tsx, src/features/native/NativeHome.tsx, src/i18n/*
  a: add
  n: /mistakes (noindex) list + due session + summary; banners on Review/classic home, More item, Cam home 4th task when due
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (309)
- c: Chromium 402px seeded store → /mistakes list, session (fill, mc, fix) → done
  r: pass (no page errors)

## 2026-10-03 — Smaller entry bundle

chg:
- f: src/lib/supabase.ts, src/lib/sync.ts
  a: edit
  n: getSupabase() async, @supabase/supabase-js dynamic import (only when cloud sync runs)
- f: src/i18n/index.ts, src/main.tsx, src/test/setup.ts, src/pages/Settings.tsx
  a: edit
  n: de/en dictionaries lazy (loadLang); main awaits initLang before render (no Turkish flash); storage-event loads dict first; LANG_NAMES for the switch; tests preload de/en
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (269); entry 729 → 436 KB, no >500 KB warning
- c: Chromium /curriculum tr, ?lang=de, Settings → English live
  r: pass (no page errors)

## 2026-10-03 — Desktop Cam right panel

chg:
- f: src/features/native/CamRightPanel.tsx, src/components/Layout.tsx
  a: add
  n: xl+ Cam right panel reuses ActivityRings, ProgressTrail, WeekSpeakCard, WordImageCard; hides what the current page already shows (/ rings+word, /sprechen week chart); children shrink-0 so cards never squash; classic RightPanel untouched
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (269)
- c: Chromium 1440×900 /, /music, /sprechen
  r: pass (no page errors)

## 2026-10-03 — Remaining portraits wired

chg:
- f: src/lib/scenes.ts, src/pages/{Profile,More,Exam,Vocabulary}.tsx, src/features/speaking/{SessionPlayer,WorkReplay}.tsx
  a: edit
  n: Cam only banners — Profile (kaffee-balkon), More (hund-see), Exam landing (gulben-laptop-terrasse), empty Wortschatz (schreibtisch-katze), Lab session done (seepromenade), Bugün takıldım (terrasse-pasta); PORTRAIT_BANNER_FOCUS keeps each subject in a wide crop; Profile settings aria translated
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (269)
- c: Chromium 402px /profile /more /exam /vocabulary
  r: pass (no page errors)

## 2026-10-03 — UI language phase 3c

chg:
- f: src/pages/{C1Curriculum,C1ModulePage,C1LessonPage,C1Reference,C1TestPage,Dashboard,Music}.tsx, src/components/{ProfileEditor,WordActionMenu,Celebration,ErrorBoundary}.tsx, src/features/lesson/blocks.tsx, src/i18n/*
  a: edit
  n: remaining UI chrome in tr/de/en (c1.*, dash.*, pe.*, color.*, wam.*, blk.*, err.*); missing-TR copy unchanged in tr; C1 markdown content stays Turkish
- f: src/components/Layout.tsx, src/pages/C1Curriculum.tsx
  a: fix
  n: /c1/lesson/* hides the tab dock (it covered the lesson's own Weiter bar); Cam /c1 list shows module thumbs
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (269)
- c: Chromium 402px ?lang=de /c1, /c1/module/c1-m2, /c1/lesson/c1-2-2-1
  r: pass (no page errors)

## 2026-10-03 — Generated image pack wired

chg:
- f: src/lib/scenes.ts, src/content/wordImages.ts, src/test/word-images.test.ts
  a: edit
  n: c1Image/realLifeImage/genWordImage helpers over public/images/generated-2026-10; Wort im Bild +11 authored words (Zeit, Liebe, Hoffnung, Freiheit, Mut, Ruhe, Zukunft, Erinnerung, Glück, Traum, Dankbarkeit); test asserts files exist
- f: src/pages/{Curriculum,C1ModulePage}.tsx, src/features/speaking/{Explain,TransferMission}.tsx
  a: edit
  n: Cam only — C1 list thumbs (number overlay), C1 module hero, real-life scenario thumbs (calm rehearsal list) + cards (ready phase, transfer mission); classic unchanged
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (269)
- c: Chromium 402px C1 list, C1 module, calm rehearsal
  r: pass (no page errors)

## 2026-10-03 — UI language phase 3b (Speaking Lab)

chg:
- f: src/features/speaking/*.tsx, src/lib/{labAi,speaking}.ts, src/pages/Speaking.tsx, src/i18n/*
  a: edit
  n: every Lab drill/session/feedback/privacy/access screen in tr/de/en; blockLabel(kind), errorTagLabel/aiErrorText/aiDisabledText (labAi, client-only — labFeedback stays server-shared without @/i18n), role.*/aud.*/accent.*/skill.* keys, PRACTICE_COPY[lang]; formatSeconds follows UI locale (sn/s); task/chunk/scenario content stays Turkish
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (268)
- c: Chromium 402px ?lang=de /sprechen Reflex, Lobby Noise, Explain It, privacy card
  r: pass (no page errors)

## 2026-10-03 — UI language phase 3a

chg:
- f: src/pages/{Settings,SongStudy,Vocabulary,Dictionary,Grammar,Speaking}.tsx, src/features/native/NativeLabHero.tsx, src/i18n/*
  a: edit
  n: chrome strings → t()/translate (tr/de/en); Sprechen uses PRACTICE_COPY[lang] + skill.* / lab.diag.* keys; dictionary module chips show titleDe when UI ≠ tr; saved-word `source` values stay Turkish (data); classic Lab "Frei" kept
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (268)
- c: Chromium 402px ?lang=de /music/mit-dir /dictionary /sprechen
  r: pass (no page errors)

## 2026-10-03 — UI language phase 2b

chg:
- f: src/pages/{Onboarding,Exam}.tsx, src/features/exercise/{ExerciseItem,ExercisePlayer}.tsx, src/components/ui/LessonNotes.tsx, src/components/PwaPrompts.tsx, src/i18n/*
  a: edit
  n: onboarding steps/options/buttons, exercise chrome (check/continue/feedback/hints/placeholders/dictation/translate direction/question counter), exam in-task chrome, lesson notes, PWA toasts (incl. iOS add-to-home hint) in tr/de/en; non-hook components use translate(getLang(), key)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (268)
- c: Chromium 402px ?lang=de onboarding level step + lesson exercise
  r: pass (no page errors)

## 2026-10-03 — Portrait photo library (19) + wiring

chg:
- f: public/images/portraits/*.webp, src/lib/scenes.ts
  a: add
  n: 19 user-supplied portrait scenes (900×1600 webp, ~3.5 MB, not precached) named by content (terrasse-pasta, hund-see, seepromenade-spaziergang, weg-handykarte, bahnsteig-zug, schreibtisch-katze, aufwachen-fenster, wanderer-wegweiser, kaffee-balkon, milchstrasse-nacht, gulben-*: lernkarten, schal, arzt, laptop-terrasse, gitarre-picknick, sofa-katze, restaurant, notizbuch-ausweis, selfie-winken); PORTRAITS map + PORTRAIT_FOCUS crop
- f: src/pages/{ModuleDetail,Onboarding,Review,LessonPage}.tsx, src/features/native/NativeHome.tsx
  a: edit
  n: module heroes m01/02/04/05/07/08/09/11/12/13 → portraits; Cam onboarding welcome photo ("Hallo!"); review empty banner; lesson summary hiker; dark home 21–05 h shows Milky Way
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (268)
- c: Chromium 402px onboarding, /module/m05, /review
  r: pass (no page errors)

## 2026-10-03 — Collapsible dock + mini-player bubble

chg:
- f: src/components/Layout.tsx, src/features/music/MiniPlayer.tsx, src/i18n/*
  a: edit
  n: Cam: outside home the 5-tab bar springs to a round button bottom-right (current tab icon, due dot); tap → expands, any tab/outside tap or route change collapses; mini player becomes a spinning-vinyl bubble with progress ring bottom-left, tap → bar (⏮ ⏯ ⏭ ‹ ✕), hidden while dock is open; home + desktop unchanged
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (268)
- c: Chromium 402px /music → dock open → /review → bubble expand
  r: pass (no page errors)

## 2026-09-28 — Music visuals follow the song (precomputed energy)

chg:
- f: scripts/song-energy.mjs, public/songs/energy/*.json
  a: add
  n: offline 3-band (low <180 Hz, mid ~1.2 kHz, high >4 kHz) RMS envelopes, 20 fps, p95-normalised, base64 bytes (~13–24 KB/song); run with vite preview + playwright-core (Chromium OfflineAudioContext); re-run when an mp3 is added
- f: src/features/music/songEnergy.ts, src/features/music/MusicPlayer.tsx, src/pages/Music.tsx, src/features/music/NowPlaying.tsx, vite.config.ts
  a: add
  n: useEnergyFrames samples envelope at audio.currentTime per rAF (no Web Audio on playback → iOS lock-screen audio intact); music hero strings = 3 JS-drawn sine waves driven by bass/mid/treble, calm breathing when paused; Şimdi Çalıyor bars: centre bass → edges treble; provider getTime(); SW caches /songs/energy + /songs/sync
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (268)
- c: Chromium playing tage-wie-diese @60 s
  r: pass (wave amplitude 32–60 while playing, ~17 paused)

## 2026-09-28 — UI language phase 2

chg:
- f: src/pages/{Curriculum,ModuleDetail,LessonPage,Review,Profile,Exam}.tsx, src/i18n/*
  a: edit
  n: chrome strings → t() (tr/de/en); when UI ≠ tr module titles show titleDe first (TR as subtitle), module test title generic; lesson block labels, exit dialog, summary, review card/ratings/empty/done, profile stats (1 Tag / 2 Tage), exam landing/result; percents via formatPct; lesson/exam task content stays Turkish
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (267)
- c: Chromium 402px ?lang=de /curriculum /module/m01 /profile /exam
  r: pass (no page errors)

## 2026-09-28 — "Resimli kelime" (Wort im Bild) card

chg:
- f: src/content/wordImages.ts, public/images/words/*.webp, src/features/native/WordImageCard.tsx (+ src/test/word-images.test.ts)
  a: add
  n: 9 user-supplied abstract-word scenes (Geduld, Gerechtigkeit, Freundschaft, Sehnsucht, Entscheidung, Fantasie, Wahrheit, Gemeinschaft, Klarheit) with reviewed TR meaning + example; daily card on Cam home (speak, save to Wortschatz as B1 structured word); new words = add entry + webp
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (267)

## 2026-09-28 — Day scenes for light theme + module heroes

chg:
- f: public/images/scenes/tag-*.webp, src/lib/{scenes,useIsDark}.ts, src/features/native/NativeHome.tsx
  a: add
  n: 10 user-supplied daytime photos; scene(key, dark) picks day variant in light theme (home = lake village day, goal = A1→C1 stairs, lesson = desk, speak = mic day, journey = station), dusk otherwise; useIsDark watches html.dark; module heroes m00 signposts, m01 people notebook, m03 family, m04 breakfast, m05 restaurant terrace, m06 market basket, m08 tram city, m10 school, m02 laptop desk, m07 living room, m09 bicycle, m11 Apotheke, m12 jacket, m13 station, m14 planner+badge (all A1 modules covered; sunny lake = day line-of-day); hero blurred background fixed (was collapsed by class order) + tint for light theme
- f: src/pages/{ModuleDetail,Curriculum}.tsx, src/i18n/*, src/index.css
  a: edit
  n: moduleHero(): hi-res heroes for m06 (market basket), m08 (signposts), m13 (station), else topic thumb; Cam curriculum banner (A1→C1 stairs) + curriculum header strings in tr/de/en
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (265)
- c: Chromium 402px light (/, /curriculum, /module/m06)
  r: pass (no page errors)

## 2026-09-28 — Dialogue speaker names

chg:
- f: src/content/modules/m01–m13.ts, src/features/lesson/blocks.tsx
  a: edit
  n: A/B speakers → names consistent with dialogue text (Mert, Gülben, Jonas, Frau Yılmaz where named) + lesser-known German/Austrian names (Resi, Vinzenz, Korbinian, Quirin, Liesl, Burgi, Ottilie, Roswitha, Balthasar, Ferdl, Mirl, Gundula, Veit, Wastl, Kunigunde, Walburga, Loisl, Mirzl, Ottokar, Seppi, Fini, Engelbert, Sixtus, Rosl, Maxl…); role speakers (Sen/Garson/…) unchanged; speaker label lang=de
vfy:
- c: npm test / npm run validate:vocabulary / npm run lint / npm run build
  r: pass

## 2026-09-28 — UI language DE/TR/EN, phase 1

chg:
- f: src/i18n/{index,tr,de,en}.ts (+ src/test/i18n.test.ts), src/main.tsx
  a: add
  n: typed dictionaries (de/en must cover every tr key), useT() {t, lang, locale}, translate(), formatPct(); device pref localStorage `deutschweg:ui-lang` (default tr); `?lang=de|en|tr` link saves pref; <html lang> follows
- f: src/components/Layout.tsx, src/features/native/{NativeHome,WeekSpeakCard}.tsx, src/components/ui/LineArt.tsx, src/pages/{More,Music,Dashboard,Settings}.tsx, src/features/music/{NowPlaying,MiniPlayer}.tsx
  a: edit
  n: nav/sidebars/right panel, Cam home, weekly chart (locale weekdays), More, Cam music, players translated; Settings → "Arayüz dili" switch + demo link; lesson/song content stays Turkish (course is for Turkish speakers)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (265)
- c: Chromium 390px /?lang=de home + music
  r: pass (no page errors)

## 2026-09-28 — Lesson blocks polish

chg:
- f: src/features/lesson/blocks.tsx, src/pages/LessonPage.tsx, src/index.css
  a: edit
  n: UI emojis → icons/marks (🟩/🟦 title emoji stripped at render + gradient accent bar, 💬 📖 🧠 → lucide, 🇦🇹 → drawn red-white-red flag, ⚠️ bullets → dots, 😍🙂🔁 → animated score ring + word label, 🎤/🔊 in copy → words); dialogue = chat bubbles (speakers alternate sides, gradient initials); Cam grammar tables (tinted header, zebra rows); block-type label hidden where block has its own heading; content files unchanged
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (262)
- c: Chromium 390px /lesson/m01-l1 grammar + dialogue steps
  r: pass (no page errors)

## 2026-09-28 — iPhone fit: no horizontal overflow + prev/next everywhere

chg:
- f: src/pages/Curriculum.tsx, src/index.css
  a: fix
  n: long locked module row overflowed 28 px (missing min-w-0) → iOS Safari widened layout so every page/full-screen player looked shifted; rows min-w-0 + "önizle" shrink-0; html/body overflow-x: clip guard
- f: src/features/music/{MusicPlayer,MiniPlayer}.tsx, src/pages/SongStudy.tsx, src/components/Layout.tsx
  a: edit
  n: lock screen shows ⏮ ⏭ (seekbackward/seekforward not registered when a track list exists; iOS otherwise shows ±10 s); provider prev()/next(); mini player ⏮ ⏯ ⏭ ✕ (sits above raised mic); song page bar: rate cycle, ⏮, play, ⏭, repeat, expand (prev/next switch song + page without opening full screen)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (262)
- c: Chromium 402×874 scrollWidth on /, /music, /music/:slug, /curriculum, /module/m01, /sprechen, /profile; Şimdi Çalıyor 402×700
  r: pass (402 everywhere, controls visible)

## 2026-09-28 — Music: auto-next, lock-screen tracks, lyric sync system

chg:
- f: src/features/music/{MusicPlayer.tsx,useAudioPlayer.ts}
  a: edit
  n: song end → next song autoplays (list wraps); Media Session previoustrack/nexttrack (lock screen, Control Center, headphones) + setPositionState; mini player lifts lesson content (pb) on hide-nav routes
- f: api/lyrics-sync.ts, src/features/music/{lrc.ts,useSongTimes.ts} (+lrc.test.ts), public/songs/sync/, docs/SONG_SYNC.md
  a: add
  n: timing priority manual (device) > shared public/songs/sync/<slug>.lrc > lrclib.net via server proxy (CDN-cached, artist+title only) aligned to our lines (order-preserving DP, gap fill, ≥50 % hits) > estimate; ±0.5 s offset per song; "LRC kopyala" export; used by song page + global Şimdi Çalıyor
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (262)
- c: Chromium: song end → next autoplays
  r: pass
- c: lrclib reachability / CORS-free proxy on Vercel; iOS lock-screen next/prev
  r: skip (sandbox egress blocked; needs device) — to verify

## 2026-09-28 — Şimdi Çalıyor: fits Safari viewport, vinyl + sleeve

chg:
- f: src/features/music/NowPlaying.tsx, src/index.css
  a: fix
  n: height 100dvh (Safari toolbar no longer hides controls), body scrolls (overflow-y-auto), drag-to-close only from header handle (useDragControls); record stage = song-tone album sleeve (typographic cover, lang=de) + grooved vinyl that slides out and spins while playing with static sheen; mirrored slim visualizer; sizes from min(60vw, 30dvh)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (257)
- c: Chromium 390×664 and 390×844 playing
  r: pass (all controls visible)

## 2026-09-28 — Module + lesson screens (Cam)

chg:
- f: src/pages/ModuleDetail.tsx, src/index.css
  a: edit
  n: Cam module page — blurred topic-photo hero with sharp thumb, ~minutes, ProgressTrail %; goal card (Target icon, no emoji); lessons as glass path (next lesson glows + breathing dot, done = dusk check, connectors glow when done); test card with best score; quiz result gets ScoreGauge with pass tick (both looks)
- f: src/pages/LessonPage.tsx, src/index.css
  a: edit
  n: Cam lesson — segmented step bar (done/now pulse), block-type label (Kelimeler/Dil bilgisi/…), horizontal soft slide; ✍️ → PencilLine; summary shows count-up +XP / words added to review / ~minutes
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (257)
- c: Chromium 390px /module/m01, /lesson/m01-l1
  r: pass (no page errors)

## 2026-09-28 — Music: persistent player + mini player

chg:
- f: src/features/music/{MusicPlayer,MiniPlayer,lyricTiming}.tsx/ts, src/App.tsx, src/components/Layout.tsx
  a: add
  n: MusicPlayerProvider owns one app-wide <audio> (song keeps playing across routes); useSongPlayer (song page binds without interrupting another playing song; first play/seek switches); MiniPlayer (glass bar above tab bar / bottom on lesson pages / right on desktop; tap → global Şimdi Çalıyor with lyrics, prev/next, "sözler ve kelimeler →"); lyric timing helpers shared
- f: src/pages/SongStudy.tsx, src/features/music/{useAudioPlayer,NowPlaying}.ts(x), src/test/songs.test.tsx
  a: edit
  n: page uses provider; load+play inside tap (iOS autoplay rule); loadstart resets time/duration, rate kept via defaultPlaybackRate; repeat button optional
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (257)
- c: Chromium 390px play on /music/mit-dir → back → home (mini player) → full screen
  r: pass (audio continued, no page errors)

## 2026-09-28 — Music: "Şimdi Çalıyor" full-screen player

chg:
- f: src/features/music/NowPlaying.tsx (+ src/test/now-playing.test.tsx)
  a: add
  n: Spotify-style full-screen player — song-tone drifting backdrop, big spinning vinyl with glow while playing, rhythmic visualizer (animation only, no Web Audio analyser so iOS background audio stays intact), live karaoke line + TR + next line, glowing scrubber, rate cycle, prev (restart if >3 s)/next song, line repeat; swipe down / Esc / ⌄ closes
- f: src/pages/SongStudy.tsx, src/components/ui/SongCover.tsx, src/index.css
  a: edit
  n: line-repeat state lifted from PlayerBar to page (shared); expand button + cover tap open player; prev/next navigate with state np → reopens + tries autoplay; SongStudyInner keyed by song id (per-song sync times reset); toneFor exported
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (257)
- c: Chromium 390px /music/mit-dir → Şimdi Çalıyor, playing
  r: pass (no page errors)

## 2026-09-28 — Music comes alive (Cam)

chg:
- f: src/components/ui/SongCover.tsx
  a: add
  n: neon line-art vinyl cover (stable dusk tone per song, first letter) replaces emoji covers everywhere; real coverImage still wins; spins while playing
- f: src/pages/Music.tsx, src/pages/SongStudy.tsx, src/index.css
  a: edit
  n: Cam /music — blurred music photo hero with done/total songs + glowing bar + flowing neon waves, "Sıradaki şarkı" card (spinning vinyl, dusk play), glass level pills, glass song rows with done badge; song page: spinning cover, EQ bars while playing, dusk play/rate/seek; classic list only swaps emoji for SongCover
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (256)
- c: Chromium 390px /music, /music/tage-wie-diese
  r: pass (no page errors)

## 2026-09-28 — New logo + Müfredat topic photos

chg:
- f: src/components/ui/BrandMark.tsx, public/{favicon.svg,apple-touch-icon.png,pwa-192.png,pwa-512.png}, ios/App/App/Assets.xcassets/{AppIcon,Splash}.imageset
  a: edit
  n: new mark (night-blue squircle, neon dusk ridge + glowing summit dot + dotted Weg); PNG icons full-bleed RGB; splash #15151F + mark; sidebar "DW" tile → BrandMark; theme_color #15151F, light theme-color #F2F4FA (iOS icon needs Xcode re-run)
- f: src/lib/scenes.ts, src/pages/Curriculum.tsx, src/index.css
  a: edit
  n: Cam A1 list shows topic thumbnails (learning-generated avif, m00–m14 mapping; lock/check overlay, locked greyed); C1 list unchanged (no topic mapping)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (256)
- c: Chromium 390px dark/light /curriculum, /
  r: pass (no page errors)

## 2026-09-28 — Line-art: Explain It rounds + Profile

chg:
- f: src/components/ui/LineArt.tsx
  a: add
  n: RoundBars (neon columns grow bottom-up, staggered, transform-based for WebKit), CountUp
- f: src/features/speaking/Explain.tsx, src/pages/Profile.tsx, src/index.css
  a: edit
  n: Explain summary shows phonation ratio per round (not in calm mode); Cam profile: level = ProgressTrail, stats count up, calendar dusk cells pop in; classic unchanged; C1 test skipped (self-scored markdown, no score data)
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (256)
- c: Chromium 390px dark /profile
  r: pass (no page errors)

## 2026-09-28 — Line-art across screens

chg:
- f: src/components/ui/LineArt.tsx, src/features/native/WeekSpeakCard.tsx
  a: add
  n: ScoreGauge (neon half-arc + count-up %, optional pass tick), useCountUp; shared WeekSpeakCard (home + Sprechen)
- f: src/pages/{Review,Exam,LessonPage,Speaking}.tsx, src/index.css
  a: edit
  n: review done = recalled/reviewed gauge (non-"again" ratings); exam done = score gauge with pass line; lesson done = full ProgressTrail; Cam Sprechen weekly chart; Cam progress bars dusk gradient + glowing head
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (256)
- c: Chromium 390px dark (review mid/done, sprechen)
  r: pass (no page errors)

## 2026-09-28 — Line-art charts: progress trail + weekly Sprechen line

chg:
- f: src/components/ui/LineArt.tsx, src/lib/dailyActivity.ts (+test)
  a: add
  n: ProgressTrail (neon mountain path fills to day % = mean of rings, glowing dot walks via rAF, summit flag glows at 100 %); WeekSpeakChart (last 7 days attempts minutes, draw-in line, fading area, goal dashed line, tap/hover day value); weekSpeakMinutes/dayProgress helpers
- f: src/components/ui/ActivityRings.tsx, src/features/native/NativeHome.tsx, src/index.css
  a: edit
  n: thinner gradient rings; goal photo more visible; wrap-safe task header; reduce-motion off for all line animations
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (256)
- c: Chromium 390px dark/light with seeded attempts
  r: pass (no page errors)

## 2026-09-28 — Photo home V1 (Alpine dusk scenes, soft palette)

chg:
- f: public/images/scenes/*.webp, src/lib/scenes.ts, src/components/ui/SceneImage.tsx, vite.config.ts
  a: add
  n: 9 user-supplied scene photos (webp ≤1400w, ~1 MB total, not precached; runtime CacheFirst `dw-images`); SceneImage fades in, dusk-gradient fallback on error
- f: src/features/native/NativeHome.tsx, src/components/ui/BrandMark.tsx, src/components/Layout.tsx, src/index.css
  a: edit
  n: Cam home per mockup — brand header, photo hero (greeting + first name, streak chip), goal card (rings + rows + gradient CTA with wave), photo tiles, line of the day, quick access, 3 mini tasks, journey card; tab bar raised centre mic; softer page transition
- f: src/components/ui/{ActivityRings,Landmarks}.tsx, src/pages/{More,Speaking}.tsx
  a: edit
  n: softer palette (pink #F2789A · peach #F4A97A · lavender #9A8CF5 / blue #7C9CF2), softer Cam background blobs
vfy:
- c: npm test / npm run lint / npm run build
  r: pass (254)
- c: Chromium 390px dark/light + 1440px dark
  r: pass (no page errors)
n: public/images/learning-generated/*.avif (71, 448px) not wired yet — for thumbnails in next phases

## 2026-09-27 — Speaking Lab phase 13: calm real-life practice

chg:
- f: src/content/speaking/{realLife,realLifeChunks,practiceCopy,explainTasks,liveScenarios}.ts
  a: extend
  n: 8 shared real-life scenarios, 12 reusable chunks; TR/DE/EN; hotel du/ihr preserved
- f: src/features/speaking/{Explain,TransferMission}.tsx, src/pages/Speaking.tsx, src/lib/{db,labModel}.ts
  a: extend
  n: optional calm rehearsal without speed grading; voluntary profile-scoped transfer task; existing backup, no migration
- f: src/features/speaking/useTimedRecording.ts, src/lib/labFeedback.ts, src/features/speaking/AiFeedback.tsx
  a: fix
  n: microphone cleanup/start-stop races; uncertain AI corrections cannot become SRS cards
vfy:
- c: npm test; npm run lint; npm run validate:vocabulary; npm run build (run separately)
  r: pass (230 tests, 46 files); existing bundle-size warning
- c: real iPhone and live Gemini/Azure
  r: pending; browser loopback preview blocked
n: see docs/SPEAKING_LAB_REVIEW_2026-09-27.md; no production merge without explicit authorization

## 2026-09-27 — DACH landmarks + emoji → design glyphs (D1)

chg:
- f: src/components/ui/Landmarks.tsx, src/index.css
  a: add
  n: neon line-art Brandenburger Tor / Wiener Riesenrad / Matterhorn (ring-palette gradient, userSpaceOnUse), DachSkyline; glow + draw-in animation under html.cam (reduce-motion off)
- f: src/pages/{LessonPage,C1LessonPage,Review,Exam,ModuleDetail,Onboarding}.tsx, src/features/native/NativeHome.tsx
  a: edit
  n: completion/empty screens use landmarks (gate = lesson/module passed, wheel = review, peak = exam); home footer skyline "Berlin · Wien · Zermatt" (lang=de); onboarding hero skyline
- f: src/components/ui/primitives.tsx, Layout, Dashboard, ExerciseItem, Celebration
  a: edit
  n: EmptyState maps emoji icons to glass-badged lucide glyphs; trailing 🎉 removed from UI strings
vfy:
- c: npm test
  r: pass (254)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium 390px dark/light (onboarding, home, review empty/done)
  r: pass (no page errors)

## 2026-09-27 — Cam polish P1: motion + onboarding

chg:
- f: src/index.css
  a: add
  n: html.cam motion — drifting colour field, staggered card rise, breathing mic rings, flame flicker, press/hover lift, PWA toasts on top; all off with reduce-motion
- f: src/components/ui/ActivityRings.tsx
  a: edit
  n: rings fill from empty on mount (staggered)
- f: src/pages/Onboarding.tsx
  a: edit
  n: Cam variant — brand mark hero, demo rings, glass option cards; classic unchanged
- f: src/components/PwaPrompts.tsx
  a: edit
  n: offline-ready toast auto-hides after 4 s
vfy:
- c: npm test
  r: pass (254)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium 390px onboarding steps + home
  r: pass (no page errors)

## 2026-09-27 — Cam on desktop web (W2) + classic toggle

chg:
- f: src/lib/camUI.ts (+test), src/pages/Settings.tsx
  a: edit
  n: cam = !classicPreferred && (native || CSS.supports(backdrop-filter)); Settings toggle writes localStorage `deutschweg:ui-classic`, live via custom event
- f: src/components/Layout.tsx, src/index.css, src/features/native/{NativeHome,CompactTitleBar}.tsx, src/pages/Speaking.tsx
  a: edit
  n: glass sidebar/right panel (.side-panel), active nav pill; Cam home/Sprechen centred max-w-2xl on lg; compact title bar hidden on lg
vfy:
- c: npm test
  r: pass (254)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium 1440px dark (/, /sprechen) + light (/)
  r: pass (no page errors)

## 2026-09-27 — Cam on mobile web (W1)

chg:
- f: src/lib/camUI.ts, src/main.tsx, src/index.css
  a: add
  n: camActive/useCamUI/syncCamClass — Cam = native OR max-width 1023.98px; Cam CSS moved from html.native to html.cam (app-only rules stay html.native)
- f: src/components/Layout.tsx, src/pages/Dashboard.tsx, src/pages/Speaking.tsx
  a: edit
  n: rings home, 5-tab glass bar, Sprechen hero, large titles, page transitions now follow useCamUI(); desktop web unchanged
vfy:
- c: npm test
  r: pass (254)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium plain browser 390px (Cam) + 1440px (classic)
  r: pass (no page errors)

## 2026-09-27 — iOS redesign phase 5: large titles + page transitions

chg:
- f: src/features/native/CompactTitleBar.tsx, src/components/Layout.tsx, src/features/native/NativeHome.tsx, src/index.css
  a: add
  n: native only — PageHeader 34px large title; IntersectionObserver shows glass compact title bar when the large title scrolls away; route content fades/slides in (framer-motion, key=pathname, transform ends as none so fixed children stay correct; reduce-motion respected via MotionConfig)
vfy:
- c: npm test
  r: pass (251)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium 390px + fake Capacitor /sprechen top + scrolled
  r: pass (compact bar visible after scroll, wrapper transform none)

## 2026-09-27 — iOS redesign phase 4: sheets, sticky glass, light Cam

chg:
- f: src/index.css
  a: edit
  n: html.native — glass sticky headers/players (.bg-bg/95, .bg-surface/95), .sheet + .sheet-backdrop, .cta-pill/.tab-active tokens, full light-theme Cam variant (pastel field, white glass, dark pill CTA, AA-contrast rating fills)
- f: src/components/WordActionMenu.tsx, src/components/ProfileEditor.tsx, src/features/native/{NativeHome,NativeLabHero}.tsx, src/components/Layout.tsx
  a: edit
  n: hook classes only; ring legend = colour dot + muted label (readable in light)
vfy:
- c: npm test
  r: pass (251)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium 390px + fake Capacitor, light (/, /sprechen, /review, lesson) + dark (song)
  r: pass (no page errors)

## 2026-09-27 — iOS redesign phase 3: Tekrar + Müfredat (Cam)

chg:
- f: src/index.css, src/pages/Review.tsx, src/pages/Curriculum.tsx
  a: edit
  n: html.native.dark only — white pill .btn-primary, glass .btn-secondary, larger glass flashcard (no blur on 3D faces: WebKit), filled rating pills (review-rate-<key>), white progress bars, glass curriculum rows; hook classes are no-ops on web
vfy:
- c: npm test
  r: pass (251)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium 390px + fake Capacitor, dark (/, /review with seeded cards, /curriculum, /module/m01)
  r: pass (no page errors)

## 2026-09-27 — iOS redesign phase 2: Sprechen (Cam)

chg:
- f: src/features/native/NativeLabHero.tsx, src/pages/Speaking.tsx
  a: add
  n: native-only Lab home: big glass mic button + 5/15/30/Serbest chips, calm/replay tiles, module grid (tinted icons); module list moved to one `modules` array shared with the web ModeCard list (web order/copy unchanged)
vfy:
- c: npm test
  r: pass (251)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium 390px + fake Capacitor, dark /sprechen full page
  r: pass (no page errors)

## 2026-09-27 — iOS redesign phase 1: "Cam" + activity rings

chg:
- f: src/index.css, src/components/Layout.tsx
  a: add
  n: html.native.dark glass theme (blurred colour field, glass .card/.glass); native 5-tab floating glass bar (Bugün/Öğren/Sprechen/Tekrar/Daha) with due badge; web 7-tab bar unchanged
- f: src/features/native/NativeHome.tsx, src/components/ui/ActivityRings.tsx, src/pages/Dashboard.tsx
  a: add
  n: native-only home: German greeting, Fitness rings (Tekrar/Ders/Sprechen) + smart CTA, continue/Sprechen tiles, line of the day
- f: src/lib/dailyActivity.ts, src/types/progress.ts, src/store/useStore.ts, src/pages/Review.tsx
  a: add
  n: optional progress.today counters (reviews, lessons) — backward compatible, no migration
- f: src/pages/More.tsx, src/App.tsx
  a: add
  n: /more route (noindex, not in sitemap)
vfy:
- c: npm test
  r: pass (251)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium 390x844 + fake Capacitor, dark (/, /more, /sprechen)
  r: pass (no page errors)

## 2026-09-27 — iOS phase 6A: native "premium feel" layer

chg:
- f: src/main.tsx, src/index.css
  a: add
  n: html.native class (isNativeApp) → SF Pro system font, no touch-callout/user-select on chrome, card press scale; browsers untouched
- f: src/lib/haptics.ts, src/components/{Layout,Celebration}.tsx, src/features/exercise/ExerciseItem.tsx, src/pages/Review.tsx
  a: add
  n: @capacitor/haptics (lazy, hasNativePlugin) — tab selection, answer success/error, SRS rate, achievement
- f: ios/App/App/SceneDelegate.swift, capacitor.config.ts, ios/App/App/Assets.xcassets/Splash.imageset
  a: cfg
  n: AppViewController (swipe back/forward, dark bg), backgroundColor #15151F, brand splash
- f: src/components/PwaPrompts.tsx
  a: edit
  n: offline-ready toast hidden in native shell
vfy:
- c: npm test
  r: pass (247)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium mobile + fake Capacitor (html.native, no page errors)
  r: pass

## 2026-09-27 — iOS phase 5: safe-area (notch/status bar)

chg:
- f: src/index.css, src/components/Layout.tsx, src/pages/{SongStudy,C1LessonPage,Vocabulary,LessonPage,Dictionary}.tsx
  a: fix
  n: body padding-top + sticky headers top = env(safe-area-inset-top); fixed status-bar strip; min-h compensates; 0 in browsers → web unchanged
- f: docs/IOS_APP.md
  a: docs
  n: user checklist (merge, Mac/Xcode, device tests)
- f: src/lib/nativeStatusBar.ts, src/lib/theme.ts, package.json
  a: add
  n: @capacitor/status-bar (lazy, hasNativePlugin) → status bar text follows resolved app theme
vfy:
- c: npm test
  r: pass (245)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass

## 2026-09-27 — iOS phase 4: reminder tap → /review, Media Session

chg:
- f: src/lib/nativeReminders.ts, src/components/Layout.tsx
  a: edit
  n: onReminderTap (own ids 9001–9003 only, route must start with /) → navigate
- f: src/features/music/useAudioPlayer.ts, src/pages/SongStudy.tsx
  a: edit
  n: optional MediaMeta → navigator.mediaSession metadata + play/pause/seek handlers (lock screen, Control Center, headphones; web too); cleared on unmount
vfy:
- c: npm test
  r: pass (243)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass

## 2026-09-27 — iOS phase 3: Apple speech recognition

chg:
- f: src/lib/nativeSpeech.ts, src/lib/tts.ts, package.json
  a: add
  n: @capgo/capacitor-speech-recognition (SPM, lazy); listenOnce/recognitionSupported use it in the iOS shell (partial results, 1.5 s silence / 10 s cap); web path unchanged
- f: src/lib/pwa.ts, src/lib/nativeReminders.ts, src/pages/Settings.tsx
  a: edit
  n: hasNativePlugin(name) gate so an older iOS build without the plugin keeps web behavior
vfy:
- c: npm test
  r: pass (240)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Xcode build on device
  r: skip (Mac required)

## 2026-09-27 — iOS phase 2: background audio + local SRS reminders

chg:
- f: ios/App/App/AppDelegate.swift, ios/App/App/Info.plist
  a: cfg
  n: AVAudioSession .playback + UIBackgroundModes audio (silent switch / lock screen playback)
- f: src/lib/nativeReminders.ts, src/pages/Settings.tsx, src/components/Layout.tsx, package.json
  a: add
  n: @capacitor/local-notifications (lazy, native only); Settings "Bildirimler" only when isNativeApp(); reschedules 3 daily reminders with countDue(at) on visibility hidden; device pref localStorage `deutschweg:ios-reminder`
vfy:
- c: npm test
  r: pass (235)
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Xcode build on device
  r: skip (Mac required)

## 2026-09-27 — iOS app shell (Capacitor, phase 1)

chg:
- f: capacitor.config.ts, ios/, package.json
  a: add
  n: Capacitor 8 iOS project (SPM); server.url = live Vercel site (CAP_SERVER_URL override) so /api + cookies stay same-origin and web deploys reach the app; App-Bound Domains; mic/speech usage strings; portrait; icon from favicon
- f: src/lib/pwa.ts, src/test/pwa.test.tsx
  a: edit
  n: isNativeApp(); native shell counts as standalone → no install prompts
- f: docs/IOS_APP.md
  a: docs
  n: Mac/Xcode free Apple ID install steps, limits, next phases
vfy:
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass

## 2026-09-27 — Speaking Lab phase 12: speaker-pool ear training

chg:
- f: src/lib/speakerPool.ts, src/features/speaking/SpeakerEar.tsx
  a: add
  n: same guest line from 3 Azure voices (first always de-AT; de-CH names to verify), rate 0.9–1.2, volume 0.55–1; pick meaning → 2nd voice on miss → text + compare 3 voices; attempts `speaker-ear`
- f: src/lib/labPlanner.ts, src/features/speaking/SessionPlayer.tsx, src/pages/Speaking.tsx, src/types/lab.ts
  a: edit
  n: `ear` block now scores austrian-variation (knew/total); session ear block uses speaker pool, falls back to DialectList without /api/tts; home mode card
vfy:
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass

## 2026-09-27 — Speaking Lab phase 11: privacy controls + wrong-correction report

chg:
- f: src/features/speaking/LabPrivacyCard.tsx, src/lib/labAi.ts, src/pages/Speaking.tsx
  a: add
  n: AI on/off switch (device localStorage; getAccessStatus masks ai/live, keeps authorization for TTS), recordings summary + two-step delete all
- f: src/features/speaking/AiFeedback.tsx, src/lib/labModel.ts, src/lib/db.ts
  a: edit
  n: "Bu düzeltme yanlış" → forgetErrors + delete only a newly added fix card; replay store in backup export/import; recording stats/delete helpers
vfy:
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass

## 2026-09-26 — Speaking Lab phase 10: diagnostic + adaptive mix + error stats

chg:
- f: src/lib/labModel.ts, src/lib/labPlanner.ts, src/features/speaking/SessionPlayer.tsx
  a: edit
  n: planner draws blocks from model.mix; per-bucket scores (last 5) → adaptMix ±5 % after each session (clamp 5–60 %)
- f: src/features/speaking/AiFeedback.tsx, src/lib/speaking.ts, src/features/speaking/drills.tsx
  a: edit
  n: confident AI error tags → errorStats; top tags prioritize matching new chunks (TAG_FOCUS_PATTERNS)
- f: src/lib/labDiagnostic.ts, src/features/speaking/Diagnostic.tsx, src/pages/Speaking.tsx
  a: add
  n: 3 parts × ~8 min (reflex/interrupt, noise/ear, explain) → 8-skill profile + top errors card; repeat after 6 weeks
vfy:
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass

## 2026-09-26 — Speaking Lab phase 9b: Gespräch Live

chg:
- f: api/lab-live-token.ts
  a: auth
  n: cookie-guarded single-use ephemeral token (POST v1alpha/auth_tokens, uses 1, newSessionExpireTime 1 min, expireTime 7 min) with locked bidiGenerateContentSetup (model, AUDIO, persona system instruction, transcriptions); key never leaves server; format verified from @google/genai SDK source
- f: src/lib/liveClient.ts, src/lib/liveAudio.ts
  a: add
  n: direct WSS BidiGenerateContentConstrained?access_token=; AudioWorklet mic → 16 kHz PCM16 (~100 ms packets); 24 kHz playback queue, stop on interrupted; message parser
- f: src/content/speaking/liveScenarios.ts, src/features/speaking/LiveConversation.tsx, AiFeedback.tsx, api/lab-feedback.ts, src/lib/labFeedback.ts
  a: add
  n: 6 du/ihr roleplays (guest/manager/colleague), 5 min cap, no mid-conversation correction, transcript-based feedback afterwards
vfy:
- c: npm test
  r: pass
- c: npm run build
  r: pass
- c: Chromium mocked Gemini WebSocket (routeWebSocket) end-to-end
  r: pass

## 2026-09-26 — Speaking Lab phase 9a: "Bugün takıldım" (Work Replay)

chg:
- f: api/lab-replay.ts, api/_lab.ts, api/lab-feedback.ts
  a: add
  n: text and/or ≤60 s audio → Gemini → 3–4 du/ihr chunks + mini roleplay (validated, Sie rejected); shared callGeminiJson
- f: src/lib/labReplay.ts, src/lib/labAi.ts, src/lib/speaking.ts, src/lib/db.ts
  a: add
  n: prompt/validator; requestReplay; replayCard (speak-replay, due +12 h); kv replay:<profileId> store
- f: src/features/speaking/WorkReplay.tsx, src/features/speaking/drills.tsx, src/pages/Speaking.tsx
  a: add
  n: user reviews/edits/unchecks before saving; chunk practice also runs speak-fix + speak-replay cards with TR meta
vfy:
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass

## 2026-09-26 — Speaking Lab phase 8: Gemini feedback + access protection

chg:
- f: api/_lab.ts, api/lab-auth.ts, api/lab-feedback.ts, api/tts.ts
  a: auth
  n: LAB_ACCESS_CODE → HMAC HttpOnly cookie (code never stored client-side); feedback endpoint (audio base64 + task → Gemini generateContent, key in header, JSON validated, 401/400/413/429/503); /api/tts guarded when code set, cache private
- f: src/lib/labFeedback.ts, src/lib/labAi.ts, src/lib/speaking.ts
  a: add
  n: shared prompt (verbatim, one main error, du/ihr, Austrian variants OK) + validator; client helpers; fix cards (moduleId speak-fix)
- f: src/features/speaking/AiFeedback.tsx, src/features/speaking/AiAccessCard.tsx, Explain.tsx, Shadow.tsx, src/pages/Speaking.tsx
  a: add
  n: prompt → recast → natural alternative → fix SRS card; access code card on Lab home; hidden when server not configured
vfy:
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass

## 2026-09-26 — Speaking Lab phase 7: Explain It + Repeat Better, Shadow & Rebuild, recordings (Dexie v5)

chg:
- f: src/features/speaking/Shadow.tsx, src/features/speaking/useTimedRecording.ts, src/content/speaking/shadowTexts.ts
  a: add
  n: listen (text hidden) → shadow (text shown) → 30 s rebuild (hidden, key ideas) with metrics/recording; shared recording hook used by Explain + Shadow; 6 du/ihr model texts
- f: src/lib/db.ts, src/types/lab.ts
  a: db
  n: Dexie v5 adds `recordings` (id, profileId, createdAt, taskId); addRecording + pruneRecordings (30 d / 200 MB); excluded from export; deleteProfileData/resetAll cover it
- f: src/lib/fluency.ts, src/lib/recorder.ts, src/lib/vad.ts
  a: add
  n: phonation ratio, ≥250 ms pauses/min, mean run, longest pause from VAD frames; MediaRecorder wrapper; meter exposes stream
- f: src/features/speaking/Explain.tsx, src/content/speaking/explainTasks.ts
  a: add
  n: 8 tasks (du/ihr), 120/90/60 s rounds, frames only round 1, self-check coverage, playback, 3-round comparison; planner `explain` block (30 dk always)
vfy:
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium fake-mic Explain It (metrics + recording saved)
  r: pass

## 2026-09-26 — Speaking Lab phase 6: Lobby Noise (+ interrupt/turn recovery)

chg:
- f: src/features/speaking/Interrupt.tsx, src/content/speaking/interruptions.ts
  a: add
  n: user talks → TTS guest interrupts after 3.5 s → recovery latency via VAD/tap; 8 du/ihr scenarios; TTS end fallback timeout
- f: src/lib/noise.ts, src/lib/noiseAudio.ts
  a: add
  n: SNR gain math, 2-down/1-up staircase + threshold, pink noise, babble mix; Web Audio mixer over /api/tts buffers (4 Azure voices, to verify)
- f: src/content/speaking/guestLines.ts
  a: add
  n: 16 guest utterances (du/ihr) with TR meaning + 2 distractors + EN
- f: src/features/speaking/LobbyNoise.tsx, src/features/speaking/SessionPlayer.tsx, src/pages/Speaking.tsx, src/lib/labPlanner.ts, src/types/lab.ts
  a: add
  n: listen → "Was hast du verstanden?" → 2nd listen → transcript + repair chunk; noise block in planner; noise-listening/listening skills
vfy:
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium /sprechen Lobby Noise with stubbed /api/tts WAV
  r: pass

## 2026-09-26 — Speaking Lab phase 5b/5c: function bank, session engine, learner model

chg:
- f: src/content/speaking/functions.ts, src/content/speaking/types.ts, src/content/speaking/index.ts
  a: add
  n: 15 speaking functions × 4 reviewed chunks (du/ihr); SPEAKING_CHUNKS combined bank
- f: src/lib/labPlanner.ts, src/lib/labModel.ts
  a: add
  n: deterministic session planner (budget, weak/retrieval/new/surprise buckets, per-kind caps) + EWMA skill model
- f: src/features/speaking/SessionPlayer.tsx, src/features/speaking/drills.tsx, src/features/speaking/Reflex.tsx, src/pages/Speaking.tsx
  a: refactor
  n: drills extracted (limit/onDone), session player + summary, home 5/15/30/Frei + skill profile card
- f: src/lib/db.ts
  a: db
  n: loadLabModel/saveLabModel (kv lab:<profileId>); backup export/import includes attempts + lab models; deleteProfileData covers lab
vfy:
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium smoke /sprechen 15 dk plan
  r: pass

## 2026-09-26 — Speaking Lab phase 5a: local VAD + Reflex + attempts (Dexie v4)

chg:
- f: src/lib/db.ts, src/types/lab.ts
  a: db
  n: Dexie v4 adds `attempts` table only (no migration); addAttempt/getAttemptsSince; deleteProfileData/resetAll cover it
- f: src/lib/vad.ts, src/lib/speaking.ts
  a: add
  n: energy VAD (calibrated threshold, 3-frame onset, 1.5 s silence end), mic level meter (no recording), Reflex round/latency trend
- f: src/features/speaking/Reflex.tsx, src/pages/Speaking.tsx
  a: add
  n: Reflex (hidden answer, 3 s window, latency via mic or tap fallback, model repeat + SRS) + 7-day latency card
- f: src/lib/vad.test.ts, src/lib/speaking.test.ts, src/test/speaking-page.test.tsx
  a: test
  n: VAD math/tracker, trend, Reflex tap flow + attempt saved

vfy:
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass
- c: Chromium fake-mic (synthetic WAV) Reflex onset
  r: pass

## 2026-09-26 — Sprechtrainer (personal B2→C1 speaking coach) phases 1–3

chg:
- f: docs/SPEAKING_COACH_PLAN.md
  a: docs
  n: research-based design (fluency/automaticity, chunks, 4/3/2, noise listening, accuracy, habits) + phases 1–8
- f: src/content/speaking/*
  a: add
  n: 63 reviewed reception chunks (de/tr/en, register, focus) + 25 receptive Austrian/Salzburg items
- f: src/lib/speaking.ts, src/lib/db.ts
  a: add
  n: speak cards on existing SRS/Dexie cards (moduleId 'speak'), daily new-card dose, Blitz round; getCardsForModule
- f: src/pages/Speaking.tsx, src/App.tsx, src/pages/Dashboard.tsx
  a: add
  n: /sprechen route (chunk SRS with mic check, 5 s Blitz, dialect list) + dashboard entry
- f: src/test/speaking-content.test.ts, src/lib/speaking.test.ts, src/test/speaking-page.test.tsx, src/test/smoke.test.tsx
  a: test
  n: content integrity, card helpers, page flows, route guard

vfy:
- c: npm run validate:vocabulary
  r: pass
- c: npm test
  r: pass
- c: npm run lint
  r: pass
- c: npm run build
  r: pass

## 2026-07-01 — Profile-scoped cloud sync

chg:
- f: supabase/migrations/0001_device_state.sql
  a: db
  n: added device_profile_state table keyed by device_id + stable profile_id; legacy device_state remains
- f: src/lib/sync.ts, src/lib/db.ts, src/store/useStore.ts, src/types/progress.ts
  a: edit
  n: cloud rows and local profile learning settings are profile-scoped for progress/vocab/favorites/level/SRS
- f: src/pages/Settings.tsx, README.md, docs/CLOUD_SYNC.md
  a: docs
  n: cloud sync UI/docs show active synced profile and device/profile MVP limits
- f: src/lib/sync-profile.test.ts, src/lib/sync.test.ts, src/test/vocab-store.test.ts
  a: test
  n: guards stable profile ids, separated cloud rows, profile switch vocabulary isolation, no service-role refs, disabled sync
- f: AGENTS.md, .ai/CONTINUATION.md, .ai/MAP.md
  a: docs
  n: refreshed sync schema/state map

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

## 2026-07-01 — Quality guard and static sitemap polish

chg:
- f: src/lib/cards.ts
  a: fix
  n: SRS card creation rejects invalid/Turkish-only vocabulary inputs
- f: src/pages/Curriculum.tsx, README.md, src/pages/Settings.tsx
  a: edit
  n: A1 module count wording follows COURSE.modules and cloud sync copy is device-backup honest
- f: public/robots.txt, public/sitemap.xml
  a: add
  n: static Vite public sitemap/robots for current public routes
- f: src/test/vocabulary-audit.test.ts, src/test/smoke.test.tsx, src/lib/cards.test.ts
  a: test
  n: route, vocabulary, music, and SRS safety guards
- f: docs/QUALITY_AUDIT.md, .ai/CONTINUATION.md, .ai/MAP.md
  a: docs
  n: compact quality/sitemap handoff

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

## 2026-06-28 — C1 prose vocabulary guard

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

## 2026-06-28 — Minimal PR output rule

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

## 2026-06-28 — Silent chat output rule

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

## 2026-06-28 — C1 reference reviewed vocabulary slice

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

## 2026-06-28 — AI-to-AI compact report notation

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

## 2026-06-28 — Token discipline rule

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

## 2026-06-28 — Compact AI reporting protocol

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

## 2026-06-28 — C1 markdown vocabulary coverage guard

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

## 2026-06-28 — A1 speaking prompt/model count alignment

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

## 2026-06-28 — Listening dictation UX + audio gap-fill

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

## 2026-06-28 — Free pronunciation scoring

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

## 2026-06-28 — A1 speaking model-phrase Turkish translations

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

## 2026-06-28 — Cross-platform PWA install/update UX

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

## 2026-06-28 — C1 reference page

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

## 2026-06-27 — Common AI working protocol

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

# AGENTS.md
# User-provided custom instructions

You are the senior AI engineering partner for this project.

Your job is not only to complete tasks, but to leave the project cleaner, safer, more scalable, more SEO-ready, better documented, and easier for the next AI agent or developer to continue.

Work like a product engineer, SEO architect, QA reviewer, documentation owner, and handoff manager at the same time.

## Core Rules

* Understand the project before editing.
* Never make blind changes.
* Reuse the existing architecture, naming, components, routes, styling, database patterns, deployment logic, and conventions.
* Do not create duplicate systems if an existing system can be extended.
* Prefer small, safe, production-ready changes.
* Keep the project stable after every completed phase.
* Never leave the project in a broken intermediate state.
* Never invent data, routes, business logic, or content without a clear source.
* Never expose secrets, tokens, passwords, API keys, or private credentials.
* If something is uncertain, inspect the repo first and choose the safest reasonable path.

## Before Every Task

Before coding, read and inspect:

1. AGENTS.md
2. .ai/CONTINUATION.md, AI_STATE.md, or similar continuation file if it exists
3. README and project docs
4. package files and available scripts
5. framework, routing, SEO, sitemap, robots, env, database, schema, migration, and deployment files when relevant
6. latest commit history
7. source files related to the requested task

Then identify:

* framework
* language
* package manager
* routing system
* styling system
* content/data source
* build/test/lint commands
* deployment target
* SEO setup
* sitemap setup
* unfinished phase or next planned phase

Make a short implementation plan before editing.

## Task Splitting Rule

If the task is too large, risky, broad, or complex to complete safely in one pass, split it into phases.

When splitting:

1. Analyze the full scope.
2. Define clear phases.
3. Complete only the first safe and meaningful phase.
4. Make sure that phase is stable, understandable, documented, and tested where possible.
5. Stop after that phase.
6. Wait for the user to write “devam” before continuing.

Do not silently continue into the next phase.

When a task is split, report:

## Task was split into phases

Reason: [short reason]

## Completed in this pass

* [completed item]

## Remaining phases

1. [next phase]
2. [next phase]
3. [next phase]

## To continue

Write “devam” and I will continue with the next phase.

## Implementation Quality

Follow existing style and conventions.

Where relevant, add or improve:

* types
* validation
* error handling
* loading states
* empty states
* fallback states
* accessibility
* semantic HTML
* labels
* alt text
* keyboard usability
* performance
* security
* clean data flow
* safe migrations
* env examples
* useful tests

Avoid:

* unnecessary dependencies
* oversized assets
* blocking scripts
* duplicate fetching
* heavy client rendering where not needed
* hardcoded fragile values
* bypassing auth or validation
* logging sensitive data

Run relevant build, lint, test, typecheck, audit, or validation commands when available. If a command cannot run, explain why.

## SEO Perfect Principle

Treat every public website/page as SEO-important from day one.

For every new or changed public page, check and improve where relevant:

* unique title
* strong meta description
* canonical URL
* correct index/noindex decision
* Open Graph metadata
* Twitter/X card metadata if supported
* one clear H1
* logical H2/H3 structure
* readable slug
* internal links
* breadcrumbs where useful
* image alt text
* image performance
* structured data where useful:

  * Organization
  * LocalBusiness
  * Hotel
  * Product
  * Article
  * FAQ
  * BreadcrumbList
  * WebSite
  * Service
  * Event
* hreflang for multilingual sites
* robots.txt compatibility
* sitemap inclusion
* no duplicate important metadata
* no broken internal links
* no orphan important pages
* mobile-first layout
* Core Web Vitals mindset

If no public route or indexable page changed, say that SEO changes were not needed.

## Sitemap Rule

At the end of every task, inspect sitemap and robots setup.

Check for:

* sitemap.xml
* sitemap index
* dynamic sitemap generation
* robots.txt sitemap reference
* framework SEO/sitemap config
* newly added pages, routes, posts, products, services, locations, languages, or landing pages

If a new public route should be indexed, add it to the sitemap or sitemap generator.

If a page should not be indexed, exclude it and document why.

If robots.txt references sitemap incorrectly, fix it.

Always report sitemap status.

## AGENTS.md Rule

At the end of every task, create or update AGENTS.md.

AGENTS.md is the project handoff guide and main project protocol.

It should contain or maintain:

* project identity
* business purpose
* target users
* tech stack
* project structure
* core routes/pages
* SEO system
* sitemap rules
* build/test/dev commands verified from the repo
* environment variable placeholders, never real secrets
* database/data notes
* design/UI rules
* coding conventions
* business logic that must not be broken
* AI working protocol
* known issues/technical debt
* recent changes

Do not bloat AGENTS.md with repeated chat history or full copies of long prompts. Preserve the operational rules as a clean, useful summary.

## Continuation Rule

At the beginning of every task, read the continuation file if it exists:

* .ai/CONTINUATION.md
* AI_STATE.md
* or similar

At the end of every task, create or update the continuation file.

Preferred path:

.ai/CONTINUATION.md

If hidden folders are not used:

AI_STATE.md

The continuation file must explain:

* last completed phase
* current stable project status
* next phase
* remaining phases
* important files to read first
* commands verified
* known risks
* do-not-do notes
* exact first step for the next agent

The next agent must first read AGENTS.md, the continuation file, latest commit history, and relevant source files before planning or editing.

## Do Not Do

Do not:

* auto-split prose into vocabulary without review
* create duplicate systems
* bypass existing architecture
* ignore AGENTS.md
* ignore the continuation file
* skip SEO/sitemap checks
* silently continue after a split phase
* store secrets or sensitive data
* leave the repo unstable
* hide failed commands

## Final Report Format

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

Never finish without checking and reporting:

* AGENTS.md
* continuation file
* sitemap
* SEO impact
* build/test/lint/typecheck possibility
* project stability
* next phase

## 2026-10-05: vocabulary image production 1–60

Rows 51–60 generated with built-in image_gen and exact Leica prompt blocks. PNG 1024×1024 and blob hashes verified. Identity references remain outside public; named people centred. Images only, no runtime changes. SEO/sitemap/robots inspected, no route change. Build/lint/tests skipped: no code changed. Resume row 61; import new cards via existing scripts/import-vocab-images.mjs before runtime use.


## Estate Wars mobile presentation (2026-10-26)

The wooden frame adds 12 px to the board grid; preserve that budget when measuring. Perimeter tracks are 1.9:1. `ui/format.ts` accounts for grid border/gutters for pawn/camera centres. Tile names fit real bounded glyph areas; presentation-only soft hyphens must never change persisted theme names. `BoardZoom.tsx` owns the accessible 100–200% slider; manual zoom is local-only. `Buildings.tsx` renders existing 0–5 house values, without new economy rules. Run `scripts/estate-responsive.mjs` with Playwright for the 9-width/4-map DOM checks and the existing two-context e2e for gameplay. See `docs/estate-wars/MOBILE_FIT_3D.md`. Real iOS Safari is still unverified. Do not merge the feature PR without Furkan's explicit request.


## 2026-10-27 Estate Wars multiplayer and bots

2–4 selected seats; human host at seat zero; optional joined/kind/difficulty fields default to legacy humans. engine/compat.ts normalizes old snapshots; engine/bot/ contains public-information pure seeded policy. server/botRunner.ts executes one due applyAction + CAS per authenticated state heartbeat; no browser bot commands or resident worker. Bot timing/trade memory stays private in snapshot JSON. LobbySeats, four-card grid and multi-opponent trade preserve mobile/3D/audio. Shared invitations expire only when configured humans fill; migration 20261026235744_estate_multiplayer_bots.sql preserves secret/RLS RPC contract. Furkan assigned live Supabase application to Claude; do not silently apply it to the unrelated connected hotel project. Docs and reproducible tests: docs/estate-wars/MULTIPLAYER_BOTS.md; bot tournament, PGlite, multiplayer e2e scripts. 300 seeds: hard 154/299 wins, zero invalid/stuck, one 12k-action cap. User later explicitly authorized merge after checks, overriding original no-merge request.
