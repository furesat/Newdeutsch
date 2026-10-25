import type { Module } from '@/types/content';

// English-medium A1 — Module 7. Written for English speakers: "es gibt" covers "there is" and
// "there are" (and takes the accusative), location after in / auf / unter / neben changes the
// article (dem / der), and floors are counted like British English (Erdgeschoss, 1. Stock).
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM07: Module = {
  id: 'en-m07',
  order: 7,
  title: 'Home and Living',
  titleDe: 'Wohnen',
  goal: 'I can describe my flat, say where things are and understand a simple flat advert.',
  icon: 'Home',
  lessons: [
    {
      id: 'en-m07-l1',
      order: 1,
      title: 'Rooms and "es gibt"',
      canDo: 'I can name the rooms and furniture in a flat and say what there is.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Rooms and furniture',
          items: [
            { de: 'die Wohnung', tr: 'the flat, apartment', pron: 'dee VOH-noong', article: 'die', plural: 'die Wohnungen' },
            { de: 'das Zimmer', tr: 'the room', pron: 'dass TSIM-mer', article: 'das', plural: 'die Zimmer' },
            { de: 'die Küche', tr: 'the kitchen', pron: 'dee KEW-khuh', article: 'die', plural: 'die Küchen' },
            { de: 'das Bad', tr: 'the bathroom', pron: 'dass BAHT', article: 'das', plural: 'die Bäder' },
            { de: 'das Schlafzimmer', tr: 'the bedroom', pron: 'dass SHLAHF-tsim-mer', article: 'das', plural: 'die Schlafzimmer' },
            { de: 'das Wohnzimmer', tr: 'the living room', pron: 'dass VOHN-tsim-mer', article: 'das', plural: 'die Wohnzimmer' },
            { de: 'der Balkon', tr: 'the balcony', pron: 'dair bal-KOHN', article: 'der', plural: 'die Balkone' },
            { de: 'der Tisch', tr: 'the table', pron: 'dair TISH', article: 'der', plural: 'die Tische' },
            { de: 'der Stuhl', tr: 'the chair', pron: 'dair SHTOOL', article: 'der', plural: 'die Stühle' },
            { de: 'das Bett', tr: 'the bed', pron: 'dass BET', article: 'das', plural: 'die Betten' },
            { de: 'das Sofa', tr: 'the sofa', pron: 'dass ZOH-fah', article: 'das', plural: 'die Sofas' },
            { de: 'der Schrank', tr: 'the cupboard, wardrobe', pron: 'dair SHRANK', article: 'der', plural: 'die Schränke' },
            { de: 'die Lampe', tr: 'the lamp', pron: 'dee LAM-puh', article: 'die', plural: 'die Lampen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "es gibt" = there is / there are',
          explanationMd:
            'English switches between "there is" and "there are". German has **one** fixed phrase: **es gibt** — for one thing and for many. What follows is the object, so it takes the **accusative**: **ein → einen** for masculine nouns. Negative: **es gibt keinen / keine / kein**.',
          tables: [
            {
              headers: ['English', 'German'],
              rows: [
                ['There is a balcony.', 'Es gibt einen Balkon.'],
                ['There is a kitchen.', 'Es gibt eine Küche.'],
                ['There are two bedrooms.', 'Es gibt zwei Schlafzimmer.'],
                ['There is no lift.', 'Es gibt keinen Aufzug.'],
              ],
            },
          ],
          examples: [
            { de: 'In meiner Wohnung gibt es drei Zimmer.', tr: 'There are three rooms in my flat.' },
            { de: 'Gibt es hier einen Supermarkt?', tr: 'Is there a supermarket here?' },
          ],
          pitfalls: [
            'Not "es sind zwei Zimmer" — use "es gibt zwei Zimmer".',
            'If a place comes first, the verb is still second: In der Küche gibt es einen Tisch.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Describing a new flat on the phone',
          register: 'informell',
          lines: [
            { speaker: 'Anna', de: 'Und, wie ist deine neue Wohnung?', tr: 'So, what’s your new flat like?' },
            { speaker: 'Tom', de: 'Super! Es gibt zwei Zimmer, eine Küche und ein Bad.', tr: 'Great! There are two rooms, a kitchen and a bathroom.' },
            { speaker: 'Anna', de: 'Gibt es auch einen Balkon?', tr: 'Is there a balcony too?' },
            { speaker: 'Tom', de: 'Ja, einen kleinen. Aber es gibt keinen Aufzug.', tr: 'Yes, a small one. But there’s no lift.' },
            { speaker: 'Anna', de: 'In welchem Stock wohnst du?', tr: 'Which floor do you live on?' },
            { speaker: 'Tom', de: 'Im dritten Stock.', tr: 'On the third floor.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Es gibt ___ Balkon. (a)', blanks: [{ answer: 'einen' }] },
            { kind: 'fill', promptMd: 'Es gibt ___ Küche. (a)', blanks: [{ answer: 'eine' }] },
            { kind: 'fill', promptMd: 'Es gibt ___ Aufzug. (no)', blanks: [{ answer: 'keinen' }] },
            {
              kind: 'mc',
              promptMd: '"There are two bathrooms." — which one is correct?',
              options: ['Es gibt zwei Bäder.', 'Es sind zwei Bäder.', 'Es geben zwei Bäder.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"Is there a supermarket here?"', answer: 'Gibt es hier einen Supermarkt', alts: ['Gibt es hier einen Supermarkt?'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'das Schlafzimmer', right: 'the bedroom' },
                { left: 'der Schrank', right: 'the wardrobe' },
                { left: 'die Küche', right: 'the kitchen' },
                { left: 'der Stuhl', right: 'the chair' },
              ],
            },
            { kind: 'order', promptMd: '"There is a table in the kitchen." — start with "In der Küche".', words: ['gibt', 'In', 'einen', 'der', 'es', 'Küche', 'Tisch.'], answer: 'In der Küche gibt es einen Tisch.' },
            { kind: 'tf', textDe: 'Es gibt zwei Zimmer, eine Küche und ein Bad. Es gibt keinen Aufzug.', statement: 'Die Wohnung hat einen Aufzug.', answer: false, explanation: 'Es gibt keinen Aufzug.' },
            { kind: 'mc', promptMd: '🎧 Listen: how many rooms are there?', audioText: 'In meiner Wohnung gibt es drei Zimmer.', options: ['three', 'two', 'four'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Describe your home: how many rooms there are, what there is in the kitchen, and one thing there isn’t.',
          modelPhrases: [
            'Meine Wohnung hat zwei Zimmer. = My flat has two rooms.',
            'In der Küche gibt es einen Tisch und vier Stühle. = In the kitchen there is a table and four chairs.',
            'Es gibt keinen Balkon. = There is no balcony.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'There is a balcony.', back: 'Es gibt einen Balkon.' },
            { front: 'the living room', back: 'das Wohnzimmer' },
            { front: 'Is there a lift?', back: 'Gibt es einen Aufzug?' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Altbau and Neubau',
          bodyMd:
            'Flats are often described as **Altbau** (old building — high ceilings, often no lift) or **Neubau** (new building). In Austria a lift is often called **Lift** as well as *Aufzug*. Many flats are rented without a fitted kitchen, so always check whether *eine Küche* is included.',
        },
        {
          type: 'task',
          instruction: 'Draw a plan of your flat and label every room and three pieces of furniture with their articles.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Es gibt … einen, eine or ein?',
              buckets: ['einen', 'eine', 'ein'],
              items: [
                { text: 'Balkon', bucket: 0 },
                { text: 'Schrank', bucket: 0 },
                { text: 'Küche', bucket: 1 },
                { text: 'Lampe', bucket: 1 },
                { text: 'Bad', bucket: 2 },
                { text: 'Sofa', bucket: 2 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Es gibt ein Balkon.',
              wrongIndex: 2,
              fix: 'einen',
              explanation: 'der Balkon → es gibt einen Balkon.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "There are two bedrooms."',
              sentence: 'Es sind zwei Schlafzimmer.',
              wrongIndex: 1,
              fix: 'gibt',
              explanation: 'there is / there are = es gibt.',
            },
            {
              kind: 'spot',
              sentence: 'Es gibt kein Aufzug.',
              wrongIndex: 2,
              fix: 'keinen',
              explanation: 'der Aufzug → keinen Aufzug.',
            },
            { kind: 'speak', text: 'Es gibt zwei Zimmer und einen Balkon.', tr: 'There are two rooms and a balcony.' },
            { kind: 'speak', text: 'Gibt es hier einen Supermarkt?', tr: 'Is there a supermarket here?', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m07-l2',
      order: 2,
      title: 'Where Is It? in, auf, unter, neben',
      canDo: 'I can say where things are in a room.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Where?',
          items: [
            { de: 'in', tr: 'in', pron: 'in' },
            { de: 'auf', tr: 'on (top of)', pron: 'owf' },
            { de: 'unter', tr: 'under', pron: 'OON-ter' },
            { de: 'neben', tr: 'next to', pron: 'NAY-ben' },
            { de: 'vor', tr: 'in front of', pron: 'for' },
            { de: 'hinter', tr: 'behind', pron: 'HIN-ter' },
            { de: 'zwischen', tr: 'between', pron: 'TSVI-shen' },
            { de: 'an', tr: 'on (a wall), at', pron: 'an' },
            { de: 'der Schlüssel', tr: 'the key', pron: 'dair SHLEW-sel', article: 'der', plural: 'die Schlüssel' },
            { de: 'die Wand', tr: 'the wall', pron: 'dee VANT', article: 'die', plural: 'die Wände' },
            { de: 'das Regal', tr: 'the shelf', pron: 'dass reh-GAHL', article: 'das', plural: 'die Regale' },
            { de: 'liegen', tr: 'to lie (flat)', pron: 'LEE-gen' },
            { de: 'stehen', tr: 'to stand (upright)', pron: 'SHTAY-en' },
            { de: 'hängen', tr: 'to hang', pron: 'HENG-en' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Wo? → dem / der',
          explanationMd:
            'In English "on the table" and "the table" use the same "the". In German, when you say **where** something is (*Wo?*), the article after **in, auf, unter, neben, vor, hinter, zwischen, an** changes (this is the **dative**): **der / das → dem**, **die → der**. **in dem → im**, **an dem → am**. Germans also say *how* things are there: **liegen** (lying flat), **stehen** (standing), **hängen** (hanging).',
          tables: [
            {
              headers: ['Noun', 'Wo?'],
              rows: [
                ['der Tisch', 'auf dem Tisch'],
                ['das Regal', 'im Regal (in dem)'],
                ['die Wand', 'an der Wand'],
                ['die Küche', 'in der Küche'],
                ['der Schrank', 'neben dem Schrank'],
              ],
            },
          ],
          examples: [
            { de: 'Der Schlüssel liegt auf dem Tisch.', tr: 'The key is on the table.' },
            { de: 'Das Bild hängt an der Wand.', tr: 'The picture is on the wall.' },
          ],
          pitfalls: [
            'English says "is" for everything; German prefers liegen / stehen / hängen: Das Buch liegt auf dem Tisch.',
            'die → der here: in der Küche — it looks like a masculine article but it is the dative of die.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Looking for the keys',
          register: 'informell',
          lines: [
            { speaker: 'Lena', de: 'Wo ist mein Schlüssel?', tr: 'Where’s my key?' },
            { speaker: 'Jonas', de: 'Liegt er nicht auf dem Tisch?', tr: 'Isn’t it on the table?' },
            { speaker: 'Lena', de: 'Nein. Und auch nicht im Regal.', tr: 'No. And not on the shelf either.' },
            { speaker: 'Jonas', de: 'Vielleicht unter dem Sofa?', tr: 'Maybe under the sofa?' },
            { speaker: 'Lena', de: 'Ja, da ist er! Danke!', tr: 'Yes, there it is! Thanks!' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: Emmas Zimmer',
          textDe: 'Mein Zimmer ist klein, aber gemütlich. Das Bett steht an der Wand. Neben dem Bett steht eine Lampe. Meine Bücher stehen im Regal, und ein Bild hängt über dem Schreibtisch.',
          textTr: 'My room is small but cosy. The bed is against the wall. Next to the bed there is a lamp. My books are on the shelf, and a picture hangs above the desk.',
          questions: [
            { q: 'Wo steht das Bett?', a: 'An der Wand.' },
            { q: 'Was steht neben dem Bett?', a: 'Eine Lampe.' },
            { q: 'Wo hängt das Bild?', a: 'Über dem Schreibtisch.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Der Schlüssel liegt auf ___ Tisch.', blanks: [{ answer: 'dem' }] },
            { kind: 'fill', promptMd: 'Das Bild hängt an ___ Wand.', blanks: [{ answer: 'der' }] },
            { kind: 'fill', promptMd: 'Die Bücher stehen ___ Regal. (in dem)', blanks: [{ answer: 'im' }] },
            {
              kind: 'mc',
              promptMd: '"The cat is under the bed." — which one is correct?',
              options: ['Die Katze ist unter dem Bett.', 'Die Katze ist unter das Bett.', 'Die Katze ist unter der Bett.'],
              correctIndex: 0,
            },
            {
              kind: 'mc',
              promptMd: 'A book lying flat on the table: which verb?',
              options: ['liegt', 'steht', 'hängt'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"The lamp is next to the sofa." (steht)', answer: 'Die Lampe steht neben dem Sofa', alts: ['Die Lampe steht neben dem Sofa.'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'unter', right: 'under' },
                { left: 'neben', right: 'next to' },
                { left: 'hinter', right: 'behind' },
                { left: 'zwischen', right: 'between' },
              ],
            },
            { kind: 'tf', textDe: 'Das Bett steht an der Wand. Neben dem Bett steht eine Lampe.', statement: 'Die Lampe steht neben dem Bett.', answer: true },
            { kind: 'mc', promptMd: '🎧 Listen: where is the key?', audioText: 'Der Schlüssel liegt unter dem Sofa.', options: ['under the sofa', 'on the table', 'on the shelf'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Look around the room you are in and say where five things are — with liegt, steht or hängt.',
          modelPhrases: [
            'Mein Handy liegt auf dem Tisch. = My phone is on the table.',
            'Die Lampe steht neben dem Sofa. = The lamp is next to the sofa.',
            'Ein Bild hängt an der Wand. = A picture is hanging on the wall.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'on the table', back: 'auf dem Tisch' },
            { front: 'on the wall', back: 'an der Wand' },
            { front: 'Where’s my key?', back: 'Wo ist mein Schlüssel?' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Shoes off, please',
          bodyMd:
            'In many Austrian and German homes people take their shoes off at the door and wear **Hausschuhe** (slippers). Guests are often offered slippers — or you can ask: *Soll ich die Schuhe ausziehen?*',
        },
        {
          type: 'task',
          instruction: 'Hide an object in a photo of your room and write three sentences so a friend can find it (auf, unter, neben …).',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Wo? dem or der?',
              buckets: ['dem', 'der'],
              items: [
                { text: 'auf ___ Tisch', bucket: 0 },
                { text: 'unter ___ Bett', bucket: 0 },
                { text: 'neben ___ Schrank', bucket: 0 },
                { text: 'an ___ Wand', bucket: 1 },
                { text: 'in ___ Küche', bucket: 1 },
                { text: 'neben ___ Lampe', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Der Schlüssel liegt auf der Tisch.',
              wrongIndex: 4,
              fix: 'dem',
              explanation: 'der Tisch → Wo? auf dem Tisch.',
            },
            {
              kind: 'spot',
              sentence: 'Das Bild hängt an dem Wand.',
              wrongIndex: 4,
              fix: 'der',
              explanation: 'die Wand → Wo? an der Wand.',
            },
            {
              kind: 'spot',
              promptMd: 'The book is lying flat.',
              sentence: 'Das Buch hängt auf dem Tisch.',
              wrongIndex: 2,
              fix: 'liegt',
              explanation: 'Lying flat → liegen: Das Buch liegt auf dem Tisch.',
            },
            { kind: 'speak', text: 'Der Schlüssel liegt auf dem Tisch.', tr: 'The key is on the table.' },
            { kind: 'speak', text: 'Wo ist mein Schlüssel?', tr: 'Where’s my key?', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m07-l3',
      order: 3,
      title: 'Finding a Flat',
      canDo: 'I can understand a simple flat advert and ask about a flat on the phone.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Flat adverts',
          items: [
            { de: 'die Miete', tr: 'the rent', pron: 'dee MEE-tuh', article: 'die', plural: 'die Mieten' },
            { de: 'mieten', tr: 'to rent', pron: 'MEE-ten' },
            { de: 'der Vermieter', tr: 'the landlord', pron: 'dair fer-MEE-ter', article: 'der', plural: 'die Vermieter' },
            { de: 'die Vermieterin', tr: 'the landlady', pron: 'dee fer-MEE-ter-in', article: 'die', plural: 'die Vermieterinnen' },
            { de: 'der Quadratmeter (m²)', tr: 'the square metre', pron: 'dair kva-DRAHT-may-ter', article: 'der', plural: 'die Quadratmeter' },
            { de: 'das Erdgeschoss', tr: 'the ground floor', pron: 'dass AIRT-geh-shoss', article: 'das' },
            { de: 'der Stock', tr: 'the floor, storey', pron: 'dair SHTOK', article: 'der' },
            { de: 'hell', tr: 'bright, light', pron: 'hel' },
            { de: 'ruhig', tr: 'quiet', pron: 'ROO-ikh' },
            { de: 'möbliert', tr: 'furnished', pron: 'mur-BLEERT' },
            { de: 'besichtigen', tr: 'to view (a flat)', pron: 'beh-ZIKH-ti-gen' },
            { de: 'die Kaution', tr: 'the deposit', pron: 'dee kow-TSYOHN', article: 'die', plural: 'die Kautionen' },
          ],
        },
        {
          type: 'grammar',
          title: '🏢 Floors and advert abbreviations',
          explanationMd:
            'Floors are counted **like British English**: the street level is **das Erdgeschoss (EG)**, the next one up is **der 1. Stock** (first floor). Americans would call that the second floor! Adverts use short forms: **Zi.** = Zimmer, **m²** = Quadratmeter, **NK / BK** = Neben- / Betriebskosten (extra costs), **inkl.** = included, **ab sofort** = available now.',
          tables: [
            {
              headers: ['Advert', 'Meaning'],
              rows: [
                ['2-Zi.-Whg., 55 m²', 'two-room flat, 55 square metres'],
                ['3. Stock, mit Lift', 'third floor, with lift'],
                ['Miete inkl. BK', 'rent including service charges'],
                ['ab sofort frei', 'available now'],
              ],
            },
          ],
          examples: [
            { de: 'Die Wohnung liegt im Erdgeschoss.', tr: 'The flat is on the ground floor.' },
            { de: 'Wann kann ich die Wohnung besichtigen?', tr: 'When can I view the flat?' },
          ],
          pitfalls: [
            '"im ersten Stock" = on the first floor (British) = on the second floor (American).',
            'In Germany and Austria a "Zimmer" count usually means rooms without kitchen and bathroom: a 2-Zimmer-Wohnung has a bedroom and a living room.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Calling about a flat',
          register: 'formell',
          lines: [
            { speaker: 'Emma', de: 'Guten Tag, ich rufe wegen der Wohnung in der Lindengasse an.', tr: 'Hello, I’m calling about the flat in Lindengasse.' },
            { speaker: 'Herr Huber', de: 'Ja, die ist noch frei.', tr: 'Yes, it’s still available.' },
            { speaker: 'Emma', de: 'Wie groß ist die Wohnung?', tr: 'How big is the flat?' },
            { speaker: 'Herr Huber', de: 'Fünfundfünfzig Quadratmeter, zwei Zimmer, im zweiten Stock.', tr: 'Fifty-five square metres, two rooms, on the second floor.' },
            { speaker: 'Emma', de: 'Ist die Wohnung möbliert?', tr: 'Is the flat furnished?' },
            { speaker: 'Herr Huber', de: 'Nein, aber es gibt eine Küche.', tr: 'No, but there is a kitchen.' },
            { speaker: 'Emma', de: 'Wann kann ich die Wohnung besichtigen?', tr: 'When can I view the flat?' },
            { speaker: 'Herr Huber', de: 'Am Donnerstag um fünf?', tr: 'On Thursday at five?' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: an advert',
          textDe: 'Helle 2-Zi.-Wohnung, 55 m², 2. Stock, Balkon, ruhige Lage, nicht möbliert, ab sofort frei. Besichtigung nach Vereinbarung.',
          textTr: 'Bright two-room flat, 55 m², second floor, balcony, quiet location, unfurnished, available now. Viewing by appointment.',
          questions: [
            { q: 'Wie viele Zimmer hat die Wohnung?', a: 'Zwei.' },
            { q: 'Gibt es einen Balkon?', a: 'Ja.' },
            { q: 'Ist die Wohnung möbliert?', a: 'Nein, nicht möbliert.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            {
              kind: 'mc',
              promptMd: 'What is "das Erdgeschoss"?',
              options: ['the ground floor', 'the first floor', 'the basement'],
              correctIndex: 0,
            },
            {
              kind: 'mc',
              promptMd: 'In an advert, "ab sofort" means …',
              options: ['available now', 'from next month', 'furnished'],
              correctIndex: 0,
            },
            { kind: 'fill', promptMd: 'Wann kann ich die Wohnung ___? (to view)', blanks: [{ answer: 'besichtigen' }] },
            { kind: 'fill', promptMd: 'Die Wohnung liegt im zweiten ___. (floor)', blanks: [{ answer: 'Stock' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"How big is the flat?"', answer: 'Wie groß ist die Wohnung', alts: ['Wie groß ist die Wohnung?'] },
            {
              kind: 'match',
              promptMd: 'Match the advert word with its meaning.',
              pairs: [
                { left: 'möbliert', right: 'furnished' },
                { left: 'hell', right: 'bright' },
                { left: 'die Miete', right: 'the rent' },
                { left: 'die Kaution', right: 'the deposit' },
              ],
            },
            { kind: 'tf', textDe: 'Helle 2-Zi.-Wohnung, 55 m², 2. Stock, nicht möbliert.', statement: 'Die Wohnung hat Möbel.', answer: false, explanation: 'nicht möbliert = without furniture.' },
            { kind: 'mc', promptMd: '🎧 Listen: when is the viewing?', audioText: 'Sie können die Wohnung am Donnerstag um fünf besichtigen.', options: ['Thursday at five', 'Tuesday at five', 'Thursday at nine'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Role-play: call a landlord about an advert and ask three questions (size, floor, furnished, viewing).',
          modelPhrases: [
            'Ich rufe wegen der Wohnung an. = I’m calling about the flat.',
            'Ist die Wohnung noch frei? = Is the flat still available?',
            'Wann kann ich die Wohnung besichtigen? = When can I view the flat?',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'the ground floor', back: 'das Erdgeschoss' },
            { front: 'When can I view the flat?', back: 'Wann kann ich die Wohnung besichtigen?' },
            { front: 'furnished', back: 'möbliert' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Betriebskosten and the Meldezettel',
          bodyMd:
            'In Austria the rent in an advert may or may not include the **Betriebskosten** (service charges) and heating — always ask: *Ist das warm oder kalt?* A **Kaution** (deposit) is common. After moving in you register your address with a **Meldezettel**; check the official pages for the current rules.',
        },
        {
          type: 'task',
          instruction: 'Find a real flat advert online and explain every abbreviation in it in English.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Advert word: about the flat or about money?',
              buckets: ['The flat', 'Money'],
              items: [
                { text: 'möbliert', bucket: 0 },
                { text: '2. Stock', bucket: 0 },
                { text: 'mit Balkon', bucket: 0 },
                { text: 'die Miete', bucket: 1 },
                { text: 'die Kaution', bucket: 1 },
                { text: 'inkl. BK', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Die Wohnung liegt im zweite Stock.',
              wrongIndex: 4,
              fix: 'zweiten',
              explanation: 'im zweiten Stock (on the second floor).',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "The flat has no furniture."',
              sentence: 'Die Wohnung ist möbliert.',
              wrongIndex: 3,
              fix: 'unmöbliert',
              alts: ['leer'],
              explanation: 'Without furniture = unmöbliert (or nicht möbliert).',
            },
            {
              kind: 'spot',
              sentence: 'Wann kann ich die Wohnung besichtige?',
              wrongIndex: 5,
              fix: 'besichtigen',
              explanation: 'After können: infinitive at the end — besichtigen.',
            },
            { kind: 'speak', text: 'Ist die Wohnung noch frei?', tr: 'Is the flat still available?' },
            { kind: 'speak', text: 'Wann kann ich die Wohnung besichtigen?', tr: 'When can I view the flat?', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m07-test',
    title: 'Module 7 Test',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Es gibt ___ Tisch. (a)', blanks: [{ answer: 'einen' }] },
      { kind: 'mc', promptMd: '"There are three rooms."', options: ['Es gibt drei Zimmer.', 'Es sind drei Zimmer.', 'Da gibt drei Zimmer.'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Das Buch liegt auf ___ Tisch.', blanks: [{ answer: 'dem' }] },
      { kind: 'fill', promptMd: 'Die Lampe steht in ___ Küche.', blanks: [{ answer: 'der' }] },
      { kind: 'mc', promptMd: 'A picture on the wall:', options: ['Das Bild hängt an der Wand.', 'Das Bild liegt an der Wand.', 'Das Bild hängt an die Wand.'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"Is there a balcony?"', answer: 'Gibt es einen Balkon', alts: ['Gibt es einen Balkon?'] },
      { kind: 'order', promptMd: '"The key is under the sofa."', words: ['unter', 'liegt', 'Sofa.', 'Der', 'dem', 'Schlüssel'], answer: 'Der Schlüssel liegt unter dem Sofa.' },
      { kind: 'mc', promptMd: '🎧 Listen: which floor?', audioText: 'Die Wohnung ist im dritten Stock.', options: ['third floor', 'ground floor', 'second floor'], correctIndex: 0 },
      { kind: 'tf', statement: 'In German, "der erste Stock" is the floor at street level.', answer: false, explanation: 'Street level = das Erdgeschoss.' },
      {
        kind: 'match',
        promptMd: 'Match each word with its meaning.',
        pairs: [
          { left: 'die Miete', right: 'the rent' },
          { left: 'neben', right: 'next to' },
          { left: 'das Bad', right: 'the bathroom' },
          { left: 'der Vermieter', right: 'the landlord' },
        ],
      },
    ],
  },
};
