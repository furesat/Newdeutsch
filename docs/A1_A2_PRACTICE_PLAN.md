# A1/A2 practice expansion (topic by topic)

Goal: more and more varied practice per topic, built on the existing exercise engine (ExercisePlayer, retry queue, Hata Defteri, LearningEvidence), so that lessons stick faster and longer: retrieval instead of re-reading, error noticing, categorising, spacing and interleaving.

## New exercise kinds (engine)

| kind | What the learner does | Evidence |
|---|---|---|
| `spot` (Hata avcısı) | one word in a sentence is wrong: tap it, type the correct form | grammar-in-context, recall |
| `sort` (Kategorilere ayır) | put items into 2–3 groups (formal/informal, haben/sein, vor/seit/nach) | grammar-in-context, recognition |
| `speak` (Dinle ve söyle / Hafızadan söyle) | hear and say the sentence (or say it from the Turkish prompt with `fromMemory`); existing pronunciation check, pass ≥ 60; without speech recognition, or on request, the learner types the sentence instead | speech path records no mastery evidence (score is approximate); typed path is an objective recall answer |

Rules: `spot` has exactly one wrong word and one correction (`alts` for other correct spellings); the correction may be two words when the fix needs them (`in 2015` → `im Jahr 2015`). `sort` has every bucket used and no duplicate items. Both are checked for all courses by `src/test/practice-kinds.test.tsx`. Wrong answers go to the Hata Defteri like every other kind.

## Phases

1. **done** — `spot` + `sort` in the engine; topic 1: A1 m01 and A2 a2-m01 get a "Pekiştirme: hatayı bul, grupla" block per lesson (sort ×1–2, spot ×3–4, plus one fill/mc/order).
2. **done** — `speak` kind + topic 2: A1 m02 (numbers, age/job + haben, contact form) and A2 a2-m02 (Dativ, Dativ + Akkusativ, dates + zum/zur) get a "Pekiştirme: hatayı bul, grupla, söyle" block per lesson (sort, 3 spot, 2 speak — one from memory).
3. **done** — lesson warm-up (src/lib/warmup.ts, src/features/lesson/Warmup.tsx): on the first step of a lesson, an optional card offers 3 short items from completed earlier lessons of the same course (half from the most recent one, the rest from older lessons; no microphone/dictation items; same choice per day). Skippable, records no evidence or mistakes for the new lesson. Topic 3: A1 m03 (possessives, haben + kein, describing people) and A2 a2-m03 (wo?/wohin?, flat ad + moving, house rules).
4. **done** — topics 4–5: A1 m04 (clock times, separable verbs, daily routine + word order) and A2 a2-m04 (adjective endings after der / ein, complaint steps); A1 m05 (Akkusativ ein/einen, ordering, mögen/schmecken) and A2 a2-m05 (mich/mir + wehtun, imperative Sie/du/ihr + sollen, advice with solltest / Wie wäre es mit …) — same block (sort, 3 spot, 2 speak; m04-l3 also one order item).
5. **done** — topics 6–7: A1 m06 (kostet/kosten, quantities + paying, clothes shop) and A2 a2-m06 (weil/denn, dass, wenn + verb-first main clause); A1 m07 (es gibt + Akkusativ, im / in der, flat ad + rent) and A2 a2-m07 (modal Präteritum, um … zu, deshalb/trotzdem) — same block.
6. **done** — topics 8–9: A1 m08 (es gibt + places, mit dem/der, Sie-imperative directions) and A2 a2-m08 (wohin/wo, zuerst/dann + verb second, Perfekt sein/haben); A1 m09 (gern, wie oft, invitations) and A2 a2-m09 (Komparativ als / so … wie, Superlativ, opinions with gefallen) — same block.
7. **done** — topics 10–11: A1 m10 (arbeiten bei/in/im + müssen/können, studieren vs. lernen, möchten/wollen + denn) and A2 a2-m10 (indirect W-questions, Konjunktiv II politeness, ob); A1 m11 (body plurals, tut/tun weh + Schmerzen, doctor appointment) and A2 a2-m11 (als/wenn, connector groups, man sollte / müssen / dass) — same block, now appended at the end of each lesson.
8. **done** — topics 12–14: A1 m12 (weather, im/am, brauchen/anziehen + Akkusativ), A2 a2-m12 (würde, Relativsatz, invitations), A1 m13 (Perfekt haben/sein, am/um + Termin), A2 a2-m13 (mixed review: Dativ/Perfekt, verb position, polite/compare/plan), A1 m14 (mixed review + exam parts) — every A1/A2 lesson now has a Pekiştirme block.
9. **done** — smart practice (src/lib/smartPractice.ts) ends every round with an article `sort` item: up to two singular lesson nouns per der/die/das (own + earlier modules, weighted to weak words, never a word already asked in that round, Turkish meaning shown); one answer updates all its words' stats., same block pattern; smart practice also generates article `sort` rounds from lesson nouns.
10. **B1** — same Pekiştirme block at the end of each B1 lesson, three modules per step: **done** b1-m01 (Präteritum, Plusquamperfekt + nachdem/bevor, narrative sequence), b1-m02 (zu + Infinitiv, um/ohne/statt … zu, zu-less infinitive + nicht brauchen zu), b1-m03 (Relativsatz der/den/dem/denen, prepositions + dessen/deren, was/wo/wo(r)-); **done** b1-m04 (Passiv Präsens / Präteritum / Perfekt, Modalverb + Passiv), b1-m05 (Genitiv, wegen/trotz/während, n-Deklination), b1-m06 (verbs + prepositions, da-words vs. preposition + pronoun, wo-words vs. preposition + wen/wem); **done** b1-m07 (Konjunktiv II past, wishes + hätte … sollen, present vs. past unreal), b1-m08 (sowohl/weder/entweder, nicht nur … sondern auch / zwar … aber, je … desto), b1-m09 (Futur I vs. Passiv, Vermutung, argumentation); **done** b1-m10 (lassen, aufgrund/bezüglich/innerhalb + Genitiv, sein/haben + zu), b1-m11 (adjectives without article, Partizip I / II as adjectives), b1-m12 (reflexive verbs + preposition, obwohl/trotzdem, sodass / so … dass), b1-m13 (mixed review). Every A1, A2 and B1 lesson now ends with a Pekiştirme block.

A human German teacher should read the new items (to verify).
