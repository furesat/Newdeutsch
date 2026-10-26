# Grammar Bank

The existing `/grammar` entry is now a single reference and learning bank. It is linked from the dashboard and More menu; the existing lesson references still use `GRAMMAR` and `grammarById` without ID changes.

## Content

| Suggested stage | Topics | Scope |
| --- | ---: | --- |
| A1 | 26 | Personal pronouns, conjugation, sein/haben, articles and plural, basic cases, negation, word order, questions, modals, prefixes, imperative, possessives, prepositions, Perfekt, adjectives, es gibt, conjunctions, time/date, Dativ, war/hatte, numbers |
| A2 | 18 | Two-way prepositions, reflexives, Präteritum, Partizip II, subordinate clauses, comparison, adjective endings, two objects, prepositional verbs, time prepositions, indirect questions, relatives, indefinites, deshalb/trotzdem, welch-/was für ein, possessive pronouns, prepositions by case, Ablaut patterns |
| B1 | 17 | Genitiv, n-declension, Plusquamperfekt, Futur I, Konjunktiv II, passive, zu-infinitive, purpose/accompaniment, temporal clauses, concession/condition, extended relatives, paired connectors, da-/wo-words, lassen, hin/her, modal particles, Mittelfeld order |
| B2 | 13 | Full adjective tables, passive tenses/state/modals, passive alternatives, Konjunktiv I, unreal past, subjective modals, participles, nominalization, consequence/method/comparison, Genitiv prepositions, Futur II, word formation, es as placeholder/correlate |
| C1 | 8 | Field model, Ersatzinfinitiv, extended attributes/Gerundiv, functional verb constructions, focus/negation/particles, cohesion/register, reported-speech time/passive, advanced unreal conditions/comparison |

These are an editorial learning sequence, not a claim that CEFR assigns each structure to exactly one level or an official examination checklist. A topic may be revisited with greater complexity at another stage. The bank is extensible and does not claim to enumerate every possible German construction or lexical exception.

Each topic contains a formula, a worked sequence of steps, a verbal analogy/context, reference explanation, translated German examples, pitfalls and a mini-check with an explained answer. Existing A1 reference tables are reused; additional tables cover case articles, all adjective-ending patterns, relatives, reflexives, strong verbs, Konjunktiv I/II and passive tenses. Three overgeneralized A1 explanations were clarified (plural articles by case, verb second as a constituent position, separable verbs in clauses/Perfekt).

The explanations and questions are newly authored in Turkish, consistent with the existing course. Interface labels are available in TR/DE/EN. German examples retain the existing `GrammarBlockView` audio and pronunciation controls. No new AI calls, remote content requests or audio-generation service were added.

## Development phases (Claude, from 2026-10-25)

1. ✅ Practice sets and links: every topic has `checks` (the original check first, then extras), shown one question at a time with a score at the end; `moreExamples` (with audio); `related` bank topics (open in place, new history entry); `modules` = course modules where the topic is practised (links to /module/:id). Extras live in `extras<Level>.ts` keyed by topic id and are merged in `index.ts`; the A1 reference blocks shared with the course stay unchanged. A1: all 25 topics have 4 questions, 2 more examples and related topics; 24 have course links (3.15 Akkusativ pronouns has no single module that teaches it, so no link). Practice options are shown in a stable per-attempt shuffled order (`shuffleMc`), answers compared as text. Opening a related topic clears search/level/category filters so it is always visible, and adds a history entry.
2. ✅ A2 (14), B1 (12), B2 (11) and C1 (8) topics: same enrichment (`extrasA2.ts`, `extrasB1.ts`, `extrasB2C1.ts`) — 4 questions, 2 more examples, related topics; course links where a module teaches the topic (A2 a2-mNN, B1 b1-mNN; B2 topics link the B1 module where their basis is taught; indefinite pronouns and most C1 topics have no module). All 70 topics now have a 4-question practice set.
3. ✅ Missing topics (`added.ts` + `extrasAdded.ts`, tables in `ADDED_TABLES`): A1 Zahlen (numbers, ordinals), A2 welch-/was für ein, isimsiz iyelik (meiner/meins), B1 da-/wo-Wörter, lassen, hin/her, B2 Wortbildung (Komposita + gender suffixes), „es“ (Platzhalter/Korrelat/kişisiz). Bank: 78 topics.
4. ✅ Phase 4: A2 Präpositionen nach Kasus (overview + contraction tables), A2 Ablaut patterns (table), B1 Modalpartikeln, B1 Mittelfeld/TeKaMoLo (table). Bank: 82 topics.
5. Next ideas: C1 links to /c1 chapters; more topics on request.

## Behavior

- Search checks topic titles and full reference headings, not paragraph prose. German terminology and Turkish headings are indexed together. Case/diacritics and common German ae/oe/ue spellings are normalized.
- All levels appear together by default. Optional level and category filters intersect with the search. Empty results offer a reset.
- `?q=`, `?level=`, `?category=`, `?view=formula|story`, `?topic=` preserve the browsing state. A topic toggle adds a history entry; typing/filter/view changes replace it. Filters clear the selected topic and preserve unrelated parameters such as `lang`.
- Only an opened topic renders the full lesson. Direct links scroll it into view. Native buttons, labels, fieldsets, radios, expanded state and controlled regions support keyboard use.
- A mini-check compares answer strings, not screen positions. Feedback explains both correct and incorrect answers; retry clears the choice. Check state is temporary and resets when changing/closing a topic. It adds no progress, XP, saved words, SRS cards or mastery evidence.
- The route remains lazy loaded through the existing App route. No package, auth, schema or deployment change.

## Implementation

- `src/content/grammarBank/types.ts`: typed topic and authoring format.
- `a1.ts`: enrichment keyed by the original 25 topic IDs.
- `a2.ts`, `b1.ts`, `b2.ts`, `c1.ts`: authored topic rows.
- `tables.ts`: bank reference tables.
- `index.ts`: aggregation and heading search.
- `src/pages/Grammar.tsx`: filters, accordion, explanation views and mini-checks.

To add a topic, append a complete row to the appropriate level file, use a unique stable ID and provide all teaching/check fields. Do not insert blocks into the course lesson sequence. Add optional tables by the same ID. Run the grammar content/UI tests and normal type/build checks.

## SEO

TR/DE/EN `/grammar` title, description and existing OG/Twitter metadata source were updated to A1–C1. `public/sitemap.xml` already contains `/grammar`; its entry is retained. No new route or query URL is added to the sitemap. Existing canonical/hreflang and access decisions remain in the app's metadata/auth layer. `public/robots.txt` was inspected. One page H1, level H2s and topic H3s structure the bank.

## Validation

- `npm run lint`: passed.
- `npm run build`: passed, including PWA generation. Existing large-chunk warnings remain; Grammar is a separate lazy chunk (about 108 kB before gzip).
- `npm run validate:vocabulary`: 9 tests passed.
- Grammar + metadata + smoke run: 62 tests passed.
- Grammar + native menu + placement follow-up: 16 tests passed. This includes the navigation-label assertion updated after the rename.
- Real Chromium flow: 320, 390 and 1440 px; no horizontal page overflow; title search, both explanation panels, wrong/correct answers and retry, TR/DE/EN labels, direct topic links and refresh; no page JavaScript errors. Audio service output itself was not exercised.
- Final whole-suite run: **161 files and 1186 tests passed**, with the standard `npm test` command. The incomplete local checkout was restored with 121 original repository files (landing/screen/vocabulary images, the content-rights manifest and the academy migration); every restored file was verified against its Git blob SHA. Those files already exist in GitHub and are not additions or changes in this PR.
- Placement regression: removed ten unnecessary 260 ms sleeps from the UI test. The component advances synchronously; the existing awaited answer-button queries and final result assertions still verify both level blocks and the applied result. This removes 2.6 seconds of artificial delay without raising timeouts, skipping tests or changing application behavior.
- `git diff --check`: passed for the delivered files.

## Reference context

Rules were checked against primary grammar/level references where relevant. All explanations, examples and questions here are independently authored; no official examination questions or textbook prose were copied. The bank has automated structural validation, not a claimed human teacher certification.

- [IDS grammis: word order and sentence fields](https://grammis.ids-mannheim.de/systematische-grammatik/748)
- [IDS grammis: passive and valency conversion](https://grammis.ids-mannheim.de/systematische-grammatik/1526)
- [IDS grammis: modal verbs](https://grammis.ids-mannheim.de/systematische-grammatik/380)
- [IDS grammis: Konjunktiv II](https://grammis.ids-mannheim.de/terminologie/401)
- [Goethe-Institut: CEFR levels](https://www.goethe.de/ins/de/de/uun/dln/ger.html)

The unrelated English-medium course work remains separate. Its main-branch changes through `64834dc` were synchronized locally without modifying those modules for this feature.
