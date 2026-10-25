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
3. Lesson warm-up: 3 quick retrieval items from earlier lessons before a new lesson (spacing + interleaving, never counted as mastery of the new lesson) + topic 3.
4. Topics 4–14: A1 m03–m14 and A2 a2-m03–a2-m13 one topic per step, same block pattern; smart practice also generates article `sort` rounds from lesson nouns.

A human German teacher should read the new items (to verify).
