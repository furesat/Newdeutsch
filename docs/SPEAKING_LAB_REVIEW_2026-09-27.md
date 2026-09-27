# Speaking Lab review: real-life speaking and calm practice

Reviewed base: `14904ab2b6d2bcc153740c927fb4f1f528b6d4e0` (main, PR #52).
GitHub's Vercel status for this commit was successful when checked.

## Findings and changes

| Finding | Implemented change |
| --- | --- |
| The first choices emphasized timed performance, including a five-second warm-up, despite the learner reporting overthinking. | A prominent optional calm rehearsal: prepare three keywords, speak for up to two minutes without a visible countdown, finish after one round or repeat once. Existing timed drills remain available. |
| Seven of eight explanation tasks and all six live scenarios were hotel situations. | Eight authored B2/C1 scenarios shared by Explain and Live: IT interview, nontechnical troubleshooting, workload negotiation, housing comparison, changed travel plans, nature small talk, AI argumentation and clarification. Twelve reusable function chunks support these scenes. Sixteen explanation tasks and fourteen live scenarios in total. |
| Practice ended at in-app metrics. | A voluntary next-conversation task, with self-reported “tried” / “still difficult”, no deadline or score. Only one current task is stored per profile. |
| Latency and energy-based microphone readings looked like general language proficiency scores. | Explain measurement detail is optional in calm mode; the home screen explains the limits of these proxies and no longer directs unmeasured users straight to speed drills. Calm attempts have a distinct type and do not update the timed skill model. |
| Missing or false AI confidence could still leave a correction eligible for an SRS card. | Validation requires explicit `confident: true`; otherwise main/secondary errors are removed. No unsupported “flow is good” claim for uncertain audio. Prompts prioritize one consequential correction and distinguish style alternatives from errors. |
| Microphone permission could resolve after navigation, and simultaneous stop requests could race. | Cancel late starts, release recorder/microphone on exit, share a pending stop result, prevent duplicate completed rounds. Preserve real elapsed time when microphone measurement is unavailable. |

The learner's advanced comprehension is the starting point. This work does not diagnose why speaking feels difficult. Real-life topics invite fictional examples; private memories are optional. Hotel speech keeps du/ihr. The new interview explicitly establishes du, and housing/travel examples are conversations with friends. Formal institutional Sie practice remains a distinct future content scope.

## Research informing the design

- Lambert, Kormos & Minn (2017), [Task repetition and second language speech processing](https://eprints.lancs.ac.uk/id/eprint/78248/): repeated oral tasks were associated with immediate fluency gains in a small study of Japanese learners of English. This supports keeping meaningful repetition; it does not validate this app or guarantee transfer to German conversation.
- Aubrey (2022), [Anxiety, enjoyment and breakdown fluency](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2022.968946/full): relationships varied with task design, planning, time constraints and individual experience. Optional preparation and reduced visible timing pressure are design inferences, not a psychological treatment claim.
- Council of Europe (2020), [CEFR Companion Volume](https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume-and-its-language-versions): an action-oriented framework with interaction and mediation descriptors. The new scenarios emphasize explaining, clarifying and negotiating a practical outcome. App proxy scores are not CEFR assessment.

## Storage and architecture

- Existing `/sprechen` route, `ExplainSession`, Live token scenario allowlist and UI primitives are extended; no dependency or database migration.
- New content and UI copy include TR/DE/EN. The existing Turkish UI remains Turkish.
- `lab:<profileId>.transfer` is optional and normalized on restore. Writes are transactional and use the initiating profile ID; other skill fields are preserved.
- This learner model is included in the existing local JSON backup, not in Supabase profile sync. Audio stays in the existing device-only recording store; AI sends still require the existing explicit action.
- `/sprechen` remains a personal app route, outside the static sitemap. No public route or sitemap change.

## Validation scope

Automated checks cover calm early finish, separate attempt type, absence of skill grading, elapsed time without microphone, translations/frames, both scenario surfaces, transfer profile changes and failed writes, AI confidence validation, late microphone permission, unmount cleanup and concurrent stop calls.

Real iPhone microphone/audio behavior and production Gemini/Azure responses require a device check. The cloud browser cannot access this workspace's loopback preview (`ERR_BLOCKED_BY_CLIENT`); local React interaction tests do not substitute for that hardware check. No live AI credential or microphone permission was changed.

Before production: review the branch/PR and merge only after explicit user authorization. Keep existing Azure voice, Live model/quota and Safari checks from the prior continuation.

Verification result: 230 tests across 46 files passed; TypeScript lint, vocabulary validation and production build passed. The existing bundle-size warning remains.
