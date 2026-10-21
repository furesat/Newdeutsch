# Teacher review log (first reviewer: AI, before a human German teacher)

Purpose: content and grading are checked from a teacher's point of view before a human expert reviews them.
This log records what was checked, what was changed and what still needs a human teacher.
Each row is one PR.

| Date | Area | Finding | Action |
|---|---|---|---|
| 2026-10-20 | Placement check (`src/content/placement.ts`) | All 15 keys correct (helfen + Dativ → der, gehen → bin, Passiv abgegeben werden); options shuffled | none |
| 2026-10-20 | Review typed recall | A noun without its article was graded fully correct, so the article was never measured | #233: missing article → hard, wrong article → again; noun cards only |
| 2026-10-20 | Answer checking | Curly apostrophe / German quotes in keys (e.g. „Wie geht’s?“ dictation in m01-l1) could not be typed on a keyboard | #234: ’ ‘ ‚ „ “ ” « » ignored when comparing |
| 2026-10-20 | m01-l1 farewell | Taught „Pfiat di“ and the Duden spelling „Tschüs“ were rejected | #234: accepted |
| 2026-10-20 | m01-l1 load | 31 words in a 9-minute first lesson; the „A1 sınav kelimeleri“ block mixed address words with greetings | die Anrede / der Herr / die Dame moved to m01-l2 (titles, Herr/Frau + surname); block renamed „Dilekler & nezaket kalıpları“. Card ids are per module, so saved cards are unaffected |
| 2026-10-20 | m01-l2 | heißen conjugation, du/Sie, „Schön, dich kennenzulernen“, exercise keys checked | none |
| 2026-10-20 | m01-l3 + module test | Natural correct answers rejected: two sentences / „und wohne“ for „Türkiye’denim, Viyana’da oturuyorum“, „etwas Deutsch“, formal „Wo wohnen Sie?“ | alts added, guarded by src/test/m01-accepted-answers.test.ts |
| 2026-10-20 | m02 | Module test „24 yaşındayım“ missed „vierundzwanzig Jahre alt“ (accepted in the lesson); gender-neutral „İçerik üreticisiyim“ accepted only the feminine form; „in einer Firma“ rejected | alts added, guarded by src/test/m02-accepted-answers.test.ts |
| 2026-10-20 | m03 | „Çocuğum yok“ (singular) rejected „Ich habe kein Kind“; gender-neutral „Bu kardeşim …“ accepted only „mein Bruder … Er“, not Schwester/Sie, „29 Jahre alt“ or „freundlich“ | alts added, guarded by src/test/m03-accepted-answers.test.ts |
| 2026-10-20 | m04 | Time answers rejected „Es ist …“; taught Austrian „viertel neun / dreiviertel zehn“ rejected; „Ich will früh aufstehen“, „Sport treiben“, „niemals“, „nachmittags / Videos drehen“ rejected. Digits („18 Uhr 20“) deliberately stay wrong: the item practises number words | alts added, guarded by src/test/m04-accepted-answers.test.ts |
| 2026-10-20 | m05 | Taught „Ich möchte bezahlen“ and Austrian „Zahlen, bitte“ rejected for „Hesap, lütfen“; „Ich bin hungrig/durstig“, „Ich hätte gern …“, „Ich will einen Tee“, „gerne“, „Schmeckt's dir?“, „Sonst noch was?“ rejected (translate items and the „Hesap, lütfen“ dialogue blank) | alts added, guarded by src/test/m05-accepted-answers.test.ts |
| 2026-10-20 | m06 | „Bu çok pahalı“ accepted only „zu teuer“, not the literal „sehr teuer“; module test lacked lesson alts („Wie viel kostet das“, „… zusammen“); „Ich hätte gern …“, „Darf ich das anprobieren?“, „Das passt“, spoken prices („zwei fünfzig“) rejected. Note: answer checking is umlaut-tolerant by design (Apfel = Äpfel) | alts added, guarded by src/test/m06-accepted-answers.test.ts |
| 2026-10-20 | m07 | „Kira ne kadar?“ rejected „Wie viel kostet die Miete?“; „Daire kaç m²?“ rejected the literal „Wie viele Quadratmeter …?“; position verb „steht“ (Fernseher, Kühlschrank) rejected; „im Monat / monatlich / beträgt“, „besichtigen“, „Wie viele Zimmer gibt es?“, „Die Wohnung hat keinen Garten“ rejected | alts added, guarded by src/test/m07-accepted-answers.test.ts |
| 2026-10-20 | m08 | Directions rejected „immer geradeaus“, „nach rechts abbiegen“, „bis zur Ampel geradeaus“ word order, colloquial „gegenüber vom“; „Wie fährst du zur Arbeit?“, „Der Park ist nah“, „… in der Nähe eine Bank?“ rejected | alts added, guarded by src/test/m08-accepted-answers.test.ts |
| 2026-10-20 | m09 | „gerne“ rejected wherever „gern“ was the key; adverb-first order („Manchmal gehe ich …“, „Jeden Tag lerne ich …“), „in der Woche“, „schwimmen gehen“, „Lust auf einen Kaffee“, „Willst du …?“, „Wann sollen wir uns treffen?“, „Leider nicht, …“ rejected. Verb-position mistakes stay wrong | alts added (gern → gerne generated per item), guarded by src/test/m09-accepted-answers.test.ts |
| 2026-10-21 | m10 | „Serbest çalışıyorum“ accepted only one form, not „selbständig / freiberuflich“; „von zu Hause / von daheim“, „Heute muss ich arbeiten“, „Mail“, „Ich will … studieren“, „Ich möchte B2 erreichen“, „Unterricht“, „in der Bibliothek“, „Zukunftspläne“, „Ich beginne bei null“, „Ich muss zuerst die Prüfung bestehen“ rejected. Verb-position mistakes stay wrong | alts added, guarded by src/test/m10-accepted-answers.test.ts |
| 2026-10-21 | m11 | „Başım/Ayaklarım/Boğazım ağrıyor“ rejected the common dative form („Der Kopf tut mir weh“, „Mir tun die Füße weh“), „Mein Hals tut weh“ (taught in the dialogue) and Austrian „Halsweh“; „Wir sehen mit den Augen“, „Arzttermin“, „Seit zwei Tagen habe ich Fieber“, „Könnten Sie …“, „Ich kaufe das Medikament …“ rejected. tut/tun agreement and verb-position mistakes stay wrong | alts added, guarded by src/test/m11-accepted-answers.test.ts |
| 2026-10-21 | m12 | „10 derece“ accepted only „Es sind 10 Grad“, not „Es ist …“, Austrian „Es hat 10 Grad“ or the number word; „Ich trage einen Pullover“ (trägt is in the reading), Austrian „Haube“ for Mütze, „deshalb / darum“ for also, the main-clause-first „Ich nehme einen Regenschirm, wenn es regnet“, „Wie ist heute das Wetter?“, „Es schneit im Winter“, „Welche Jahreszeit hast du gern?“ rejected. Akkusativ and verb-position mistakes stay wrong | alts added, guarded by src/test/m12-accepted-answers.test.ts |

## Still for a human teacher

- estMinutes of m01 lessons (9 min) look short for the block count; measure with real learners before changing.
- m01-l2 / m01-l3 also carry large exam-word blocks (l3: 16 extra words); judge whether they belong in later modules (card ids would change across modules).
- Gold-standard lessons (roadmap 16) and reading/listening variety (roadmap 24).
