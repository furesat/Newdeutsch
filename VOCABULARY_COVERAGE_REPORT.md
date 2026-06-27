# Vocabulary Coverage Report

Date: 2026-06-27

## Scope scanned in this phase

This phase scanned current educational sources that contain German/Turkish learning text or vocabulary-related rendering logic:

* `src/content/**` A1 modules, grammar, exam, song metadata, extra vocabulary, C1 structured vocabulary.
* `public/c1/modules.md`, `public/c1/reference.md`, and legacy C1 package markdown files.
* `public/songs/lyrics.txt` and `public/songs/translate` as external song text/translation sources.
* Lesson, C1 markdown, song-study, dictionary, vocabulary and exercise renderers under `src/features/**`, `src/components/**`, and `src/pages/**`.
* Existing vocabulary validation tests under `src/test/**`.

## Summary metrics

| Metric | Count | Notes |
| --- | ---: | --- |
| Total education/content files scanned | 56 | Static scan of `src/content`, education renderers, and `public` markdown/text sources. |
| Total A1 lesson files scanned | 15 | `src/content/foundations.ts` plus `src/content/modules/m01.ts` … `m14.ts`. |
| Total German/Turkish paired field candidates found | 996 `de:` / 983 `tr:` | Static field count; includes examples, dialogues, song vocab and tests, so it is an audit signal rather than a final lexical count. |
| Already structured vocabulary ids found | 323 | Existing reviewed `vocab_*` ids, primarily C1 vocabulary. |
| Missing Turkish translations in addable vocabulary | 0 blocking in validation | `npm run validate:vocabulary` now checks dictionary and explicit lesson vocabulary blocks. |
| Not connected to a vocabulary object | Needs phased review | Arbitrary prose is intentionally not auto-split; only reviewed paired data is connected in this pass. |
| Not clickable/addable in lesson UI | Reduced in this pass | Grammar examples, dialogue German lines and reading German text now use structured dictionary matching. |

## Coverage changes made in this phase

| File | Lesson/source | German word/phrase | Current status before | Problem | Suggested Turkish | Action |
| --- | --- | --- | --- | --- | --- | --- |
| `src/content/modules/m01.ts` | A1 Selamlaşma grammar table | `Sehr gut!` | table text only | not exposed through dictionary matching | `çok iyi` | grammar-table DE/TR rows are now collected into dictionary coverage |
| `src/content/modules/m01.ts` | A1 Selamlaşma grammar example | `Wie geht es Ihnen? – Sehr gut, danke. Und Ihnen?` | paired example | not clickable in A1 lesson UI | existing paired translation | German example text now renders through `TappableText` |
| `src/content/modules/**` | A1 dialogues | German dialogue lines | paired examples | visible but not tappable in lesson renderer | existing paired translations | German lines now render through `TappableText`; Turkish lines stay plain translation text |
| `src/content/modules/**` | A1 readings | German reading text | paired reading content where `textTr` exists | visible but not tappable in lesson renderer | existing paired translations | German reading text now renders through `TappableText`; Turkish text stays plain translation text |
| `src/components/ui/TappableText.tsx` | All tappable educational text | Unknown German token | raw text fallback menu | could open an add action without structured data | n/a | unknown tokens are now plain text; only dictionary/glossary hits open vocabulary actions |

## Human-review queue

The following areas still need manual, reviewed extraction in later phases. They were not auto-converted because doing so would risk inventing translations or turning grammar prose into wrong vocabulary:

1. C1 markdown prose in `public/c1/modules.md` and `public/c1/reference.md` beyond already reviewed `src/content/c1-vocabulary.ts` entries.
2. A1 grammar explanations and pitfalls where German words appear inside Turkish explanatory markdown.
3. A1 speaking model phrases that do not have explicit Turkish translations in the data model.
4. Some exercise prompts that contain German inside Turkish instructions but do not provide a clean DE/TR pair.
5. Song lyric text in `public/songs/lyrics.txt` beyond existing reviewed `song.vocab`/`glossary` entries.

## Validation added or strengthened

`npm run validate:vocabulary` now additionally checks that:

* dictionary vocabulary remains valid and duplicate-id free;
* existing paired grammar table rows are included in dictionary coverage;
* paired grammar/dialogue education expressions are represented in structured dictionary coverage;
* every explicit lesson vocabulary block item can be converted to a valid structured vocabulary item with id, German, Turkish, level and lesson source;
* Turkish text and empty Turkish meanings remain rejected by the core vocabulary validator.

## SEO and sitemap status

No public route, metadata, indexable landing page or link structure changed. No sitemap update was needed. The project still has no `public/sitemap.xml`, sitemap generator or `robots.txt`.

## Phase 2 correction — 2026-06-27

The first pass made paired education text safer, but it still risked treating full example sentences as vocabulary phrases. This correction narrows addable education-document extraction to short learnable pairs only.

| Area | Correction |
| --- | --- |
| Long example/dialogue/reading sentences | Not collected as dictionary phrases unless they pass the short learnable-pair guard. |
| Grammar-table pairs | Still collected when the German side is a short learnable item and the Turkish side is present. |
| Tappable multi-word phrases | Phrase matching now uses the same short learnable-pair guard, so long sentences do not become one large tappable vocabulary card. |
| Current lesson vocabulary panel | A desktop side panel now shows validated lesson vocabulary from explicit vocab blocks and short paired grammar-table rows only. |
| Validation | `npm run validate:vocabulary` now checks the short-pair guard and verifies `m01-l1` panel vocabulary contains `Hallo` and `Sehr gut!` but not the full grammar example sentence. |

Remaining human-review work is unchanged: C1 prose, A1 grammar prose/pitfalls, speaking phrases, and lyric-only song vocabulary still need reviewed extraction before being made addable.
