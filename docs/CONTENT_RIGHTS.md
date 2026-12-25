# Content rights manifest (audit P0-04)

Status 2026-10-20. Built from the repository only; **no licence document is in the repo**. "Not documented" means "do not assume we may publish". Decisions belong to the owner. This file is not legal advice.

## 1 · Song recordings and lyrics — HIGH RISK

These are commercial recordings by major artists, published as MP3 at `/songs/*.mp3`. The full lyrics are in `public/songs/lyrics.txt` and the translations in `public/songs/translate`. Buying a song does not grant the right to put it online for others. Even short excerpts may need a licence (AKM/austro mechana: https://www.akm.at/kontakt/musiknutzende/online-nutzung/).

| File | Song | Artist | Recording licence | Lyrics licence | Status |
|---|---|---|---|---|---|
| tage-wie-diese.mp3 | Tage wie diese | Die Toten Hosen | not documented | not documented | **to verify** |
| mit-dir.mp3 | Mit Dir | Sido | not documented | not documented | **to verify** |
| liebst-du-mich.mp3 | Liebst Du Mich | Sido | not documented | not documented | **to verify** |
| liebe-auf-der-rueckbank.mp3 | Liebe auf der Rückbank | FiNCH x TREAM | not documented | not documented | **to verify** |
| wunder.mp3 | Wunder | AYLIVA x Apache 207 | not documented | not documented | **to verify** |
| whatever.mp3 | Whatever | CRO | not documented | not documented | **to verify** |
| irgendwie-irgendwo-irgendwann.mp3 | Irgendwie, irgendwo, irgendwann | Nena | not documented | not documented | **to verify** |
| einer-dieser-steine.mp3 | Einer dieser Steine | Sido feat. Mark Forster | not documented | not documented | **to verify** |

**Switch:** set `VITE_SONGS_AUDIO="off"` in the Vercel environment and redeploy.
- `/music` and `/music/:id` then show "Şarkılar şu an kapalı" instead of audio and lyrics; menus, home, landing card, footer link, app shortcut and sitemap entry disappear.
- Song progress and saved song words stay.
- The default is unchanged (on), because removing the songs is the owner's decision.
- The build then leaves out the whole `songs` folder (recordings, lyrics, translations), so the URLs no longer work either. The files stay in the repo, which is public, until the owner removes them.
- Single words from the songs stay in the dictionary.

**Safe alternatives:** licensed tracks, original songs, or tracks whose licence explicitly allows online learning use.

## 2 · Images

`src/content/team/pictureArt.json` (staff picture rounds): Microsoft Fluent Emoji, flat style, MIT licence, © Microsoft Corporation (https://github.com/microsoft/fluentui-emoji), taken from the npm package `@iconify-json/fluent-emoji-flat`. `tisch`, `handtuch` and `polster` were drawn for this project. Licence text: `public/licenses/fluent-emoji.txt`.

| Folder | Count | Source (from docs/AGENTS.md) | Open point |
|---|---:|---|---|
| public/images/vocab | 128 | generated with ChatGPT image tools (docs/IMAGE_PHOTOGRAPHY_PROMPT.md) | generator terms; any real people? |
| public/images/lessons, c1-lessons, modules | 223 planned | generated with ChatGPT image tools (docs/image-prompts/education.json), no real people or hotels | generator terms |
| public/images/landing | 8 | generated (docs/LANDING_IMAGE_PROMPTS.md) | generator terms |
| public/images/goethe-a1, goethe-a2 | 26 | generated; original exam-style adverts | no official logos/forms (checked in docs/GOETHE_A1.md) |
| public/images/portraits | 19 | user-supplied photos, several showing a named person ("gulben-*") | **written consent of every person shown**, right of withdrawal |
| public/images/scenes | 29 | user-supplied photos | photographer/owner rights |
| public/images/generated-2026-10 | 7 | generated with user-approved face references | **consent for the face references** |
| public/images/learning-generated | 71 | generated | generator terms |
| public/images/words | 9 | user-supplied abstract scenes | owner rights |
| public/images/brand/las-eders.svg | 1 | official logo of The Eder Collection, from their website, used only in the staff area | **written permission of Eder Hotels GmbH** |
| public/images/brand, songs | 2 | own logo / song cover | — |

## 3 · Audio produced by services

- TTS audio comes from Microsoft Azure Speech and is stored in a private Vercel Blob store. Check the Azure terms for storing synthesized audio.
- Game sounds and music are synthesized in code; no sample files are included.

## 4 · Exam material

The A1/A2 mock exams are original texts in the public exam format (docs/GOETHE_A1.md, docs/GOETHE_A2_EXPANSION.md). They contain no official logos or questions. Keep it that way.
