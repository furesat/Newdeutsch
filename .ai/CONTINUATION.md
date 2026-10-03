st: stable
phase: split
last: "OG locale/alternates now follow UI language; metadata tests compatible with PR #66 asynchronous dictionary events (two integration failures reproduced and fixed)"
chg:
- f: src/lib/pageMeta.ts, src/App.tsx
  a: add
  n: "route table; usePageMeta via existing useLang; title, description, OG, Twitter, html lang; noindex removed when leaving personal routes"
- f: index.html, vite.config.ts
  a: edit
  n: "OG tr_TR with de_DE/en_GB alternates; PWA description in three languages, lang tr and dir ltr; canonical unchanged"
- f: src/test/page-meta.test.ts
  a: add
  n: "32 tests: exact route coverage, three languages, unique titles, dynamic matching, head fields, language events/query/storage, noindex exit and sitemap/robots"
- f: AGENTS.md, .ai/MAP.md
  a: docs
  n: "metadata architecture and verified handoff"
vfy:
- c: "npm test"
  r: pass (302 tests, 59 files)
- c: "npm run lint"
  r: pass
- c: "npm run build"
  r: pass (existing large-chunk warning)
- c: "git checkout vite.config.d.ts"
  r: pass
- c: "public/sitemap.xml / public/robots.txt"
  r: pass (eight existing routes; no noindex routes; correct sitemap URL; crawling allowed)
next: ["i18n phase 3c: C1 pages, classic Dashboard/Music, ProfileEditor, WordActionMenu, CHUNK_CATEGORY/REGISTER/FUNCTION chips (decide)","use manifest alt texts (de/tr/en) if any generated image becomes informative","unused portraits: terrasse-pasta, hund-see, seepromenade-spaziergang, schreibtisch-katze, kaffee-balkon, gulben-laptop-terrasse","user: Xcode re-run for new icon","desktop right panel restyle"]
avoid: ["no @/i18n import in src/lib/labFeedback.ts, labReplay.ts, content/speaking/liveScenarios.ts (shared with api/ serverless)","do not translate lesson/song/C1 content (Turkish course for Turkish speakers)","every new UI string needs tr+de+en","do not use public/images/learning-generated/03-lernen-motivation.avif","no precaching of photos","keep classic look untouched (html.cam only)","never Sie in Speaking Lab content","production merge only on explicit user instruction"]
risk: "Client-only metadata: non-JavaScript crawlers/share previews still read the static Turkish head; no SSR or prerender added."
pr: "codex/meta-language-integration -> main; do not merge; PR #66 remains open and owns UI translations/portraits/panel/lazy dictionaries"
