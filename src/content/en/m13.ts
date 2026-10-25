import type { Module } from '@/types/content';

// English-medium A1 — Module 13. Written for English speakers: the German Perfekt looks like
// "I have done" but is the normal spoken past ("I did"), ge-…-t / ge-…-en participles at the end,
// sein instead of haben for movement (like old English "he is come"), and making, moving and
// cancelling appointments with dates (am ersten Mai).
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM13: Module = {
  id: 'en-m13',
  order: 13,
  title: 'Travel and Appointments',
  titleDe: 'Reisen & Termine',
  goal: 'I can say what I did on a trip, where I went, and make, move or cancel an appointment.',
  icon: 'Luggage',
  lessons: [
    {
      id: 'en-m13-l1',
      order: 1,
      title: 'What Did You Do? Perfekt with haben',
      canDo: 'I can say what I did yesterday or on holiday with haben + past participle.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Travel',
          items: [
            { de: 'die Reise', tr: 'the trip, the journey', pron: 'dee RYE-zuh', article: 'die', plural: 'die Reisen' },
            { de: 'der Urlaub', tr: 'the holiday, the vacation', pron: 'dair OOR-lowp', article: 'der' },
            { de: 'das Hotel', tr: 'the hotel', pron: 'dass ho-TEL', article: 'das', plural: 'die Hotels' },
            { de: 'das Gepäck', tr: 'the luggage', pron: 'dass geh-PECK', article: 'das' },
            { de: 'der Koffer', tr: 'the suitcase', pron: 'dair KOF-fer', article: 'der', plural: 'die Koffer' },
            { de: 'das Foto', tr: 'the photo', pron: 'dass FOH-toh', article: 'das', plural: 'die Fotos' },
            { de: 'die Stadt', tr: 'the town, the city', pron: 'dee SHTAT', article: 'die', plural: 'die Städte' },
            { de: 'besuchen', tr: 'to visit', pron: 'beh-ZOO-khen' },
            { de: 'buchen', tr: 'to book', pron: 'BOO-khen' },
            { de: 'gestern', tr: 'yesterday', pron: 'GES-tern' },
            { de: 'letzte Woche', tr: 'last week', pron: 'LETS-tuh VO-khuh' },
            { de: 'gemacht', tr: 'done, made (past participle of machen)', pron: 'geh-MAKHT' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Perfekt: "I have done" = the normal German past',
          explanationMd:
            'In spoken German the past is usually the **Perfekt**: **haben** in position 2 + a **past participle at the end**. It looks like English "I have done", but it means **"I did"** too: *Ich **habe** gestern Pizza **gegessen*** = I ate pizza yesterday. Regular verbs: **ge- + stem + -t** (*machen → gemacht, kaufen → gekauft, spielen → gespielt*). Many common verbs end in **-en** and often change the vowel — learn them like English *eat – eaten*: *essen → gegessen, trinken → getrunken, sehen → gesehen, schreiben → geschrieben*. Verbs ending in **-ieren** and verbs starting with **be-/ver-** have **no ge-**: *telefoniert, besucht, verkauft*.',
          tables: [
            {
              headers: ['Infinitive', 'Participle', 'Example'],
              rows: [
                ['machen', 'gemacht', 'Ich habe Fotos gemacht.'],
                ['kaufen', 'gekauft', 'Wir haben Souvenirs gekauft.'],
                ['essen', 'gegessen', 'Er hat Schnitzel gegessen.'],
                ['sehen', 'gesehen', 'Hast du den Dom gesehen?'],
                ['besuchen', 'besucht', 'Sie hat ein Museum besucht.'],
              ],
            },
          ],
          examples: [
            { de: 'Letzte Woche habe ich ein Hotel in Wien gebucht.', tr: 'Last week I booked a hotel in Vienna.' },
            { de: 'Was hast du am Wochenende gemacht?', tr: 'What did you do at the weekend?' },
          ],
          pitfalls: [
            'The participle goes to the very end: "Ich habe gestern einen Koffer gekauft" — not "Ich habe gekauft einen Koffer".',
            'Do not translate "I did" with "tun": just use the Perfekt — Ich habe … gemacht.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Back from a weekend in Vienna',
          register: 'informell',
          lines: [
            { speaker: 'Lena', de: 'Hallo Tom! Was hast du am Wochenende gemacht?', tr: 'Hi Tom! What did you do at the weekend?' },
            { speaker: 'Tom', de: 'Ich habe meine Schwester in Wien besucht.', tr: 'I visited my sister in Vienna.' },
            { speaker: 'Lena', de: 'Schön! Was habt ihr gesehen?', tr: 'Nice! What did you see?' },
            { speaker: 'Tom', de: 'Wir haben das Schloss Schönbrunn gesehen und viele Fotos gemacht.', tr: 'We saw Schönbrunn Palace and took lots of photos.' },
            { speaker: 'Lena', de: 'Und habt ihr Sachertorte gegessen?', tr: 'And did you eat Sachertorte?' },
            { speaker: 'Tom', de: 'Natürlich! Und wir haben Kaffee getrunken.', tr: 'Of course! And we drank coffee.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: a postcard',
          textDe: 'Liebe Emma, ich bin in Salzburg! Gestern habe ich die Altstadt besucht und viele Fotos gemacht. Am Abend habe ich in einem kleinen Restaurant Kaspressknödel gegessen. Heute habe ich Souvenirs gekauft. Liebe Grüße, Anna',
          textTr: 'Dear Emma, I’m in Salzburg! Yesterday I visited the old town and took lots of photos. In the evening I ate cheese dumplings (Kaspressknödel) in a small restaurant. Today I bought souvenirs. Love, Anna',
          questions: [
            { q: 'Was hat Anna gestern besucht?', a: 'Die Altstadt.' },
            { q: 'Was hat sie am Abend gegessen?', a: 'Kaspressknödel.' },
            { q: 'Was hat sie heute gemacht?', a: 'Sie hat Souvenirs gekauft.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Ich ___ gestern Fotos gemacht. (haben)', blanks: [{ answer: 'habe' }] },
            { kind: 'fill', promptMd: 'Wir haben ein Hotel ___. (buchen)', blanks: [{ answer: 'gebucht' }] },
            { kind: 'fill', promptMd: 'Er hat Schnitzel ___. (essen)', blanks: [{ answer: 'gegessen' }] },
            { kind: 'fill', promptMd: 'Sie hat ihre Oma ___. (besuchen — no ge-)', blanks: [{ answer: 'besucht' }] },
            {
              kind: 'mc',
              promptMd: '"I bought a suitcase."',
              options: ['Ich habe einen Koffer gekauft.', 'Ich habe gekauft einen Koffer.', 'Ich bin einen Koffer gekauft.'],
              correctIndex: 0,
            },
            { kind: 'order', promptMd: '"What did you do yesterday?"', words: ['gemacht?', 'Was', 'gestern', 'du', 'hast'], answer: 'Was hast du gestern gemacht?' },
            { kind: 'translate', direction: 'tr-de', prompt: '"We drank coffee."', answer: 'Wir haben Kaffee getrunken', alts: ['Wir haben Kaffee getrunken.'] },
            {
              kind: 'match',
              promptMd: 'Match each infinitive with its participle.',
              pairs: [
                { left: 'sehen', right: 'gesehen' },
                { left: 'trinken', right: 'getrunken' },
                { left: 'kaufen', right: 'gekauft' },
                { left: 'schreiben', right: 'geschrieben' },
              ],
            },
            { kind: 'tf', textDe: 'Heute habe ich Souvenirs gekauft.', statement: 'Anna hat heute Souvenirs gekauft.', answer: true, explanation: 'Heute … gekauft.' },
            { kind: 'mc', promptMd: '🎧 Listen: what did the speaker do?', audioText: 'Am Samstag habe ich ein Museum besucht.', options: ['visited a museum', 'bought a ticket', 'ate in a restaurant'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Say three things you did last weekend.',
          modelPhrases: [
            'Am Samstag habe ich Fußball gespielt. = On Saturday I played football.',
            'Ich habe meine Freunde besucht. = I visited my friends.',
            'Am Sonntag habe ich ein Buch gelesen. = On Sunday I read a book.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'I did / I have done', back: 'Ich habe … gemacht.' },
            { front: 'eaten', back: 'gegessen' },
            { front: 'visited (no ge-)', back: 'besucht' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Perfekt in speech, Präteritum in writing',
          bodyMd:
            'In everyday speech — especially in Austria and southern Germany — people use the **Perfekt** almost always. The simple past (*ich kaufte, ich sah*) appears mainly in books and news. Only a few verbs are common in the simple past in speech too: **war** (was) and **hatte** (had).',
        },
        {
          type: 'task',
          instruction: 'Write a short postcard (4–5 sentences) about a trip you made: where you were and what you did, saw and ate.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'With ge- or without ge-?',
              buckets: ['ge- participle', 'no ge-'],
              items: [
                { text: 'gemacht', bucket: 0 },
                { text: 'gekauft', bucket: 0 },
                { text: 'gesehen', bucket: 0 },
                { text: 'besucht', bucket: 1 },
                { text: 'telefoniert', bucket: 1 },
                { text: 'verkauft', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Ich habe gestern Pizza geesst.',
              wrongIndex: 4,
              fix: 'gegessen',
              explanation: 'essen → gegessen.',
            },
            {
              kind: 'spot',
              sentence: 'Wir haben ein Museum gebesucht.',
              wrongIndex: 4,
              fix: 'besucht',
              explanation: 'Verbs with be- take no ge-: besucht.',
            },
            {
              kind: 'spot',
              promptMd: 'Talk about yourself (ich).',
              sentence: 'Ich hat viele Fotos gemacht.',
              wrongIndex: 1,
              fix: 'habe',
              explanation: 'ich habe, du hast, er/sie hat.',
            },
            { kind: 'speak', text: 'Am Wochenende habe ich meine Freunde besucht.', tr: 'At the weekend I visited my friends.' },
            { kind: 'speak', text: 'Was hast du gestern gemacht?', tr: 'What did you do yesterday? (informal)', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m13-l2',
      order: 2,
      title: 'Where Did You Go? Perfekt with sein',
      canDo: 'I can say where I went and how I travelled with sein + past participle.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Going and travelling',
          items: [
            { de: 'fahren — ist gefahren', tr: 'to go (by vehicle), to drive — went', pron: 'FAH-ren — ist geh-FAH-ren' },
            { de: 'fliegen — ist geflogen', tr: 'to fly — flew', pron: 'FLEE-gen — ist geh-FLOH-gen' },
            { de: 'gehen — ist gegangen', tr: 'to go (on foot) — went', pron: 'GAY-en — ist geh-GANG-en' },
            { de: 'kommen — ist gekommen', tr: 'to come — came', pron: 'KOM-men — ist geh-KOM-men' },
            { de: 'ankommen — ist angekommen', tr: 'to arrive — arrived', pron: 'AN-kom-men — ist AN-geh-kom-men' },
            { de: 'bleiben — ist geblieben', tr: 'to stay — stayed', pron: 'BLY-ben — ist geh-BLEE-ben' },
            { de: 'der Flughafen', tr: 'the airport', pron: 'dair FLOOG-hah-fen', article: 'der', plural: 'die Flughäfen' },
            { de: 'der Bahnhof', tr: 'the railway station', pron: 'dair BAHN-hohf', article: 'der', plural: 'die Bahnhöfe' },
            { de: 'das Flugzeug', tr: 'the plane', pron: 'dass FLOOG-tsoyk', article: 'das', plural: 'die Flugzeuge' },
            { de: 'die Verspätung', tr: 'the delay', pron: 'dee fair-SHPAY-toong', article: 'die', plural: 'die Verspätungen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 sein + participle for movement',
          explanationMd:
            'Verbs of **moving from A to B** (and *bleiben*, *passieren*) form the Perfekt with **sein**, not haben: *Ich **bin** nach Wien **gefahren**. Wir **sind** nach Berlin **geflogen**. Er **ist** zu Hause **geblieben**.* Old English had this too ("he is come"). Separable verbs put **-ge-** in the middle: *an**ge**kommen, ab**ge**fahren, ein**ge**kauft*. Reminder: for **was** and **had** people simply say **war** and **hatte**: *Der Flug **war** lang. Ich **hatte** viel Gepäck.*',
          tables: [
            {
              headers: ['haben (doing)', 'sein (moving / staying)'],
              rows: [
                ['Ich habe Fotos gemacht.', 'Ich bin nach Graz gefahren.'],
                ['Wir haben Kaffee getrunken.', 'Wir sind ins Café gegangen.'],
                ['Sie hat ein Ticket gekauft.', 'Sie ist um acht angekommen.'],
              ],
            },
          ],
          examples: [
            { de: 'Wann bist du angekommen? – Um neun Uhr.', tr: 'When did you arrive? – At nine o’clock.' },
            { de: 'Der Zug hatte Verspätung, aber wir sind pünktlich angekommen.', tr: 'The train was late, but we arrived on time.' },
          ],
          pitfalls: [
            'Not "Ich habe nach Wien gefahren" — movement → ich bin … gefahren.',
            'Separable verbs: "angekommen", not "geankommen".',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Picking up a friend at the airport',
          register: 'informell',
          lines: [
            { speaker: 'Jonas', de: 'Hallo Emma! Wie war der Flug?', tr: 'Hi Emma! How was the flight?' },
            { speaker: 'Emma', de: 'Gut, aber das Flugzeug hatte eine Stunde Verspätung.', tr: 'Good, but the plane was an hour late.' },
            { speaker: 'Jonas', de: 'Bist du direkt aus London geflogen?', tr: 'Did you fly straight from London?' },
            { speaker: 'Emma', de: 'Nein, ich bin zuerst nach Frankfurt geflogen und dann nach Salzburg.', tr: 'No, I flew to Frankfurt first and then to Salzburg.' },
            { speaker: 'Jonas', de: 'Du bist sicher müde. Komm, wir fahren nach Hause.', tr: 'You must be tired. Come on, let’s go home.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: a weekend trip',
          textDe: 'Am Freitag ist Lukas mit dem Zug nach Innsbruck gefahren. Der Zug hatte zwanzig Minuten Verspätung. Am Samstag ist er in die Berge gegangen. Am Sonntag hat es geregnet, deshalb ist er im Hotel geblieben und hat gelesen. Am Abend ist er nach Hause gefahren.',
          textTr: 'On Friday Lukas went to Innsbruck by train. The train was twenty minutes late. On Saturday he went into the mountains. On Sunday it rained, so he stayed in the hotel and read. In the evening he went home.',
          questions: [
            { q: 'Wie ist Lukas nach Innsbruck gefahren?', a: 'Mit dem Zug.' },
            { q: 'Was hat er am Samstag gemacht?', a: 'Er ist in die Berge gegangen.' },
            { q: 'Warum ist er am Sonntag im Hotel geblieben?', a: 'Weil es geregnet hat.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Ich ___ nach Wien gefahren. (sein)', blanks: [{ answer: 'bin' }] },
            { kind: 'fill', promptMd: 'Wir ___ Kaffee getrunken. (haben)', blanks: [{ answer: 'haben' }] },
            { kind: 'fill', promptMd: 'Der Zug ist um acht ___. (ankommen)', blanks: [{ answer: 'angekommen' }] },
            { kind: 'fill', promptMd: 'Er ist zu Hause ___. (bleiben)', blanks: [{ answer: 'geblieben' }] },
            {
              kind: 'mc',
              promptMd: '"We flew to Berlin."',
              options: ['Wir sind nach Berlin geflogen.', 'Wir haben nach Berlin geflogen.', 'Wir sind nach Berlin fliegen.'],
              correctIndex: 0,
            },
            { kind: 'order', promptMd: '"When did you arrive?" (informal)', words: ['angekommen?', 'Wann', 'du', 'bist'], answer: 'Wann bist du angekommen?' },
            { kind: 'translate', direction: 'tr-de', prompt: '"The flight was long."', answer: 'Der Flug war lang', alts: ['Der Flug war lang.'] },
            {
              kind: 'match',
              promptMd: 'Match each verb with its participle.',
              pairs: [
                { left: 'fliegen', right: 'geflogen' },
                { left: 'gehen', right: 'gegangen' },
                { left: 'kommen', right: 'gekommen' },
                { left: 'bleiben', right: 'geblieben' },
              ],
            },
            { kind: 'tf', textDe: 'Der Zug hatte zwanzig Minuten Verspätung.', statement: 'Der Zug ist pünktlich angekommen.', answer: false, explanation: 'zwanzig Minuten Verspätung = twenty minutes late.' },
            { kind: 'mc', promptMd: '🎧 Listen: how did the speaker travel?', audioText: 'Ich bin mit dem Bus nach Linz gefahren.', options: ['by bus', 'by plane', 'on foot'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Tell someone about your last trip: where you went, how you travelled and when you arrived.',
          modelPhrases: [
            'Ich bin nach Graz gefahren. = I went to Graz.',
            'Ich bin mit dem Zug gefahren. = I went by train.',
            'Ich bin am Abend angekommen. = I arrived in the evening.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'I went (by car/train) to Vienna.', back: 'Ich bin nach Wien gefahren.' },
            { front: 'arrived', back: 'angekommen' },
            { front: 'The flight was long.', back: 'Der Flug war lang.' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Taking the train in Austria',
          bodyMd:
            'Austria’s national railway is the **ÖBB**. Station announcements always give the **Gleis** (platform), and delays are announced as *„… Minuten Verspätung“*. Tickets, discounts and passenger rights change over time — check the ÖBB website before you travel.',
        },
        {
          type: 'task',
          instruction: 'Write five sentences about a journey: two with haben (what you did) and three with sein (where you went, when you arrived, where you stayed).',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'haben or sein?',
              buckets: ['haben', 'sein'],
              items: [
                { text: 'Fotos gemacht', bucket: 0 },
                { text: 'Pizza gegessen', bucket: 0 },
                { text: 'ein Ticket gekauft', bucket: 0 },
                { text: 'nach Wien gefahren', bucket: 1 },
                { text: 'zu Hause geblieben', bucket: 1 },
                { text: 'um acht angekommen', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Ich habe gestern nach Linz gefahren.',
              wrongIndex: 1,
              fix: 'bin',
              explanation: 'Movement → sein: ich bin … gefahren.',
            },
            {
              kind: 'spot',
              sentence: 'Der Zug ist pünktlich geankommen.',
              wrongIndex: 4,
              fix: 'angekommen',
              explanation: 'Separable verb: an-ge-kommen.',
            },
            {
              kind: 'spot',
              promptMd: 'Talk about Emma and Jonas (sie, plural).',
              sentence: 'Emma und Jonas ist nach London geflogen.',
              wrongIndex: 3,
              fix: 'sind',
              explanation: 'Two people → sie sind … geflogen.',
            },
            { kind: 'speak', text: 'Ich bin mit dem Zug nach Wien gefahren.', tr: 'I went to Vienna by train.' },
            { kind: 'speak', text: 'Wann bist du angekommen?', tr: 'When did you arrive? (informal)', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m13-l3',
      order: 3,
      title: 'Making an Appointment',
      canDo: 'I can make, move or cancel an appointment and say dates like "on the first of May".',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Appointments',
          items: [
            { de: 'der Termin', tr: 'the appointment', pron: 'dair tair-MEEN', article: 'der', plural: 'die Termine' },
            { de: 'einen Termin vereinbaren', tr: 'to make an appointment', pron: 'EYE-nen tair-MEEN fair-INE-bah-ren' },
            { de: 'absagen', tr: 'to cancel', pron: 'AP-zah-gen' },
            { de: 'verschieben', tr: 'to postpone, to move', pron: 'fair-SHEE-ben' },
            { de: 'Zeit haben', tr: 'to have time, to be free', pron: 'TSITE HAH-ben' },
            { de: 'passen', tr: 'to suit, to be convenient', pron: 'PAS-sen' },
            { de: 'leider', tr: 'unfortunately', pron: 'LYE-der' },
            { de: 'pünktlich', tr: 'on time, punctual', pron: 'PEWNKT-likh' },
            { de: 'der Kalender', tr: 'the calendar, the diary', pron: 'dair ka-LEN-der', article: 'der', plural: 'die Kalender' },
            { de: 'von … bis', tr: 'from … until', pron: 'fon … bis' },
            { de: 'nächste Woche', tr: 'next week', pron: 'NEKS-tuh VO-khuh' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Dates: am ersten Mai — and polite questions',
          explanationMd:
            'For a date, German uses an **ordinal number with -en after am**: *am **ersten** Mai, am **zweiten**, am **dritten**, am **siebten**, am **zwanzigsten*** (1–19 add **-ten**, from 20 add **-sten**; irregular: ersten, dritten, siebten, and achten with only one t). Written: *am 1. Mai* — the dot means "-th". Polite questions for appointments: **Passt es Ihnen am Dienstag?** (Does Tuesday suit you?) **Haben Sie am Freitag Zeit?** **Geht es um zehn Uhr?** To move or cancel: *Ich muss den Termin leider **absagen** / **verschieben**.*',
          tables: [
            {
              headers: ['Written', 'Spoken'],
              rows: [
                ['am 1. Juni', 'am ersten Juni'],
                ['am 3. März', 'am dritten März'],
                ['am 7. Mai', 'am siebten Mai'],
                ['am 21. Oktober', 'am einundzwanzigsten Oktober'],
              ],
            },
          ],
          examples: [
            { de: 'Ich möchte einen Termin vereinbaren. – Passt es Ihnen am zehnten?', tr: 'I’d like to make an appointment. – Does the tenth suit you?' },
            { de: 'Ich kann am Montag leider nicht. Geht es auch am Mittwoch?', tr: 'Unfortunately I can’t on Monday. Is Wednesday possible too?' },
          ],
          pitfalls: [
            '"Termin" is an appointment or date in a diary — a romantic "date" is usually "ein Date" or "eine Verabredung".',
            'Do not say "am eins Mai": dates always use the ordinal — am ersten Mai.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Calling the doctor’s surgery',
          register: 'formell',
          lines: [
            { speaker: 'Frau Berger', de: 'Praxis Dr. Huber, Berger am Apparat. Guten Morgen!', tr: 'Dr Huber’s surgery, Berger speaking. Good morning!' },
            { speaker: 'Tom', de: 'Guten Morgen, hier ist Tom Clark. Ich möchte einen Termin vereinbaren.', tr: 'Good morning, this is Tom Clark. I’d like to make an appointment.' },
            { speaker: 'Frau Berger', de: 'Passt es Ihnen am Donnerstag um neun Uhr?', tr: 'Does Thursday at nine suit you?' },
            { speaker: 'Tom', de: 'Am Donnerstag kann ich leider nicht. Geht es auch am Freitag?', tr: 'Unfortunately I can’t on Thursday. Is Friday possible too?' },
            { speaker: 'Frau Berger', de: 'Ja, am Freitag, dem fünfzehnten, um halb elf.', tr: 'Yes, on Friday the fifteenth at half past ten.' },
            { speaker: 'Tom', de: 'Sehr gut, vielen Dank. Auf Wiederhören!', tr: 'Very good, thank you. Goodbye! (on the phone)' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: a message',
          textDe: 'Hallo Anna, leider muss ich unseren Termin am Dienstag absagen. Ich habe einen Arzttermin. Können wir das Treffen auf nächste Woche verschieben? Am Mittwoch habe ich von 14 bis 17 Uhr Zeit. Liebe Grüße, Lukas',
          textTr: 'Hi Anna, unfortunately I have to cancel our appointment on Tuesday. I have a doctor’s appointment. Can we move the meeting to next week? On Wednesday I’m free from 2 to 5 pm. Best wishes, Lukas',
          questions: [
            { q: 'Warum sagt Lukas den Termin ab?', a: 'Er hat einen Arzttermin.' },
            { q: 'Wann möchte er Anna treffen?', a: 'Nächste Woche.' },
            { q: 'Wann hat er am Mittwoch Zeit?', a: 'Von 14 bis 17 Uhr.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Ich möchte einen Termin ___. (make an appointment)', blanks: [{ answer: 'vereinbaren' }] },
            { kind: 'fill', promptMd: 'Mein Geburtstag ist am ___ Mai. (1st)', blanks: [{ answer: 'ersten' }] },
            { kind: 'fill', promptMd: 'Der Kurs beginnt am ___ März. (3rd)', blanks: [{ answer: 'dritten' }] },
            { kind: 'fill', promptMd: '___ es Ihnen am Montag? (Does Monday suit you?)', blanks: [{ answer: 'Passt' }] },
            {
              kind: 'mc',
              promptMd: '"Unfortunately I have to cancel the appointment."',
              options: ['Ich muss den Termin leider absagen.', 'Ich muss den Termin leider vereinbaren.', 'Ich muss leider den Termin abholen.'],
              correctIndex: 0,
            },
            { kind: 'order', promptMd: '"Are you free on Friday?" (formal)', words: ['Zeit?', 'Haben', 'am', 'Sie', 'Freitag'], answer: 'Haben Sie am Freitag Zeit?' },
            { kind: 'translate', direction: 'tr-de', prompt: '"Can we move the appointment?" (informal: wir)', answer: 'Können wir den Termin verschieben?', alts: ['Können wir den Termin verschieben'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'absagen', right: 'to cancel' },
                { left: 'verschieben', right: 'to postpone' },
                { left: 'pünktlich', right: 'on time' },
                { left: 'leider', right: 'unfortunately' },
              ],
            },
            { kind: 'tf', textDe: 'Am Mittwoch habe ich von 14 bis 17 Uhr Zeit.', statement: 'Lukas hat am Mittwoch am Vormittag Zeit.', answer: false, explanation: '14–17 Uhr = afternoon.' },
            { kind: 'mc', promptMd: '🎧 Listen: when is the appointment?', audioText: 'Ihr Termin ist am siebten Juli um zehn Uhr.', options: ['7 July, 10:00', '17 July, 10:00', '7 June, 2:00'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Phone a hairdresser or a doctor: ask for an appointment, say one day that does not work, and agree on another.',
          modelPhrases: [
            'Ich möchte einen Termin vereinbaren. = I’d like to make an appointment.',
            'Am Montag kann ich leider nicht. = Unfortunately I can’t on Monday.',
            'Geht es am Mittwoch um zehn Uhr? = Is Wednesday at ten possible?',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'I’d like to make an appointment.', back: 'Ich möchte einen Termin vereinbaren.' },
            { front: 'on the first of May', back: 'am ersten Mai (am 1. Mai)' },
            { front: 'to cancel', back: 'absagen' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Being on time',
          bodyMd:
            'In Austria and Germany, being **pünktlich** for appointments matters — at the doctor’s, at work or at an office, people arrive a few minutes early. If you are late or cannot come, call or write before the appointment. Many doctors and offices only see you **mit Termin** (with an appointment).',
        },
        {
          type: 'task',
          instruction: 'Write a short message to a friend: cancel a meeting, give a reason, and suggest a new day and time.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Making, moving or cancelling?',
              buckets: ['make', 'move', 'cancel'],
              items: [
                { text: 'Ich möchte einen Termin vereinbaren.', bucket: 0 },
                { text: 'Haben Sie am Freitag Zeit?', bucket: 0 },
                { text: 'Können wir den Termin verschieben?', bucket: 1 },
                { text: 'Geht es auch nächste Woche?', bucket: 1 },
                { text: 'Ich muss leider absagen.', bucket: 2 },
                { text: 'Ich kann leider nicht kommen.', bucket: 2 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Der Termin ist am eins Mai.',
              wrongIndex: 4,
              fix: 'ersten',
              explanation: 'Dates use the ordinal: am ersten Mai.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "I have to cancel the appointment."',
              sentence: 'Ich muss den Termin leider vereinbaren.',
              wrongIndex: 5,
              fix: 'absagen',
              explanation: 'cancel = absagen; vereinbaren = make (an appointment).',
            },
            {
              kind: 'spot',
              promptMd: 'Formal question (Sie).',
              sentence: 'Passt es Sie am Dienstag?',
              wrongIndex: 2,
              fix: 'Ihnen',
              explanation: 'passen + dative: Passt es Ihnen?',
            },
            { kind: 'speak', text: 'Ich möchte einen Termin vereinbaren.', tr: 'I’d like to make an appointment.' },
            { kind: 'speak', text: 'Passt es Ihnen am Freitag?', tr: 'Does Friday suit you? (formal)', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m13-test',
    title: 'Module 13 Test',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Ich ___ gestern einen Film gesehen. (haben)', blanks: [{ answer: 'habe' }] },
      { kind: 'fill', promptMd: 'Wir sind nach Graz ___. (fahren)', blanks: [{ answer: 'gefahren' }] },
      { kind: 'mc', promptMd: '"She visited her grandmother."', options: ['Sie hat ihre Oma besucht.', 'Sie hat ihre Oma gebesucht.', 'Sie ist ihre Oma besucht.'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"I arrived at nine."', options: ['Ich bin um neun angekommen.', 'Ich habe um neun angekommen.', 'Ich bin um neun geankommen.'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Er hat einen Kaffee ___. (trinken)', blanks: [{ answer: 'getrunken' }] },
      { kind: 'fill', promptMd: 'Der Termin ist am ___ Juni. (2nd)', blanks: [{ answer: 'zweiten' }] },
      { kind: 'order', promptMd: '"Where did you go at the weekend?" (informal)', words: ['gefahren?', 'Wohin', 'am', 'du', 'bist', 'Wochenende'], answer: 'Wohin bist du am Wochenende gefahren?' },
      { kind: 'mc', promptMd: '🎧 Listen: what does the caller want?', audioText: 'Guten Tag, ich muss meinen Termin am Montag leider absagen.', options: ['to cancel an appointment', 'to make an appointment', 'to buy a ticket'], correctIndex: 0 },
      { kind: 'tf', statement: 'In spoken German, "Ich habe gegessen" can mean "I ate".', answer: true },
      {
        kind: 'match',
        promptMd: 'Match each word with its meaning.',
        pairs: [
          { left: 'der Termin', right: 'the appointment' },
          { left: 'verschieben', right: 'to postpone' },
          { left: 'die Verspätung', right: 'the delay' },
          { left: 'geblieben', right: 'stayed' },
        ],
      },
    ],
  },
};
