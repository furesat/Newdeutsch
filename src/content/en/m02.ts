import type { Module } from '@/types/content';

// English-medium A1 — Module 2. Written for English speakers: German letter names that sound like
// different English letters, phone numbers and e-mail addresses, haben vs. sein, dates with "am",
// questions without "do", and the details a German form asks for.
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM02: Module = {
  id: 'en-m02',
  order: 2,
  title: 'Personal Details and Numbers',
  titleDe: 'Persönliche Daten & Zahlen',
  goal: 'I can spell my name, give my phone number and e-mail address, say my age and birthday, and fill in a simple form.',
  icon: 'IdCard',
  lessons: [
    {
      id: 'en-m02-l1',
      order: 1,
      title: 'Spelling, Phone Numbers and E-mail',
      canDo: 'I can spell my name with German letter names and give my phone number and e-mail address.',
      estMinutes: 10,
      blocks: [
        {
          type: 'grammar',
          title: '🔤 Letter names that trick English speakers',
          explanationMd:
            'Most letters sound almost as in English, but a few German letter names sound like **a different English letter**. That is why "E" and "I" get mixed up so often when people spell names on the phone.',
          tables: [
            {
              headers: ['Letter', 'German name', 'Sounds like English …'],
              rows: [
                ['A', 'ah', '"ah" as in "father"'],
                ['E', 'ay', 'the letter A'],
                ['I', 'ee', 'the letter E'],
                ['J', 'yot', '"yacht"'],
                ['R', 'air', '"air" (in the throat)'],
                ['V', 'fow', '"fow" — like F'],
                ['W', 'vay', '"vay" — like V'],
                ['Y', 'ÜP-si-lon', 'no English match'],
                ['Z', 'tset', '"tset" — like TS'],
              ],
            },
          ],
          examples: [
            { de: 'Wie schreibt man das?', tr: 'How do you spell that?' },
            { de: 'Können Sie das bitte buchstabieren?', tr: 'Could you spell that, please?' },
          ],
          pitfalls: [
            'Spelling "Emma": ay – em – em – ah. Saying the English "ee" for E makes a German listener write I.',
            'W is "vay" and V is "fow": the names of these two letters are swapped compared with what English ears expect.',
          ],
        },
        {
          type: 'vocab',
          title: 'Phone and e-mail',
          items: [
            { de: 'buchstabieren', tr: 'to spell', pron: 'bookh-shtah-BEE-ren' },
            { de: 'die Telefonnummer', tr: 'the phone number', pron: 'dee teh-leh-FOHN-noom-mer', article: 'die', plural: 'die Telefonnummern' },
            { de: 'die Handynummer', tr: 'the mobile number', pron: 'dee HEN-dee-noom-mer', article: 'die', plural: 'die Handynummern' },
            { de: 'die Vorwahl', tr: 'the dialling code', pron: 'dee FOR-vahl', article: 'die', plural: 'die Vorwahlen' },
            { de: 'zwo', tr: 'two (on the phone, so it is not confused with "drei")', pron: 'tsvoh' },
            { de: 'die E-Mail-Adresse', tr: 'the e-mail address', pron: 'dee EE-mail-ah-DRESS-uh', article: 'die', plural: 'die E-Mail-Adressen' },
            { de: 'ät', tr: '@ (at)', pron: 'et' },
            { de: 'der Punkt', tr: 'the dot, full stop', pron: 'dair POONKT', article: 'der', plural: 'die Punkte' },
            { de: 'der Bindestrich', tr: 'the hyphen', pron: 'dair BIN-duh-shtrikh', article: 'der', plural: 'die Bindestriche' },
            { de: 'der Unterstrich', tr: 'the underscore', pron: 'dair OON-ter-shtrikh', article: 'der', plural: 'die Unterstriche' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Saying a phone number',
          explanationMd:
            'Phone numbers are usually read **digit by digit** or in pairs: *null sechs sechs vier …* On the phone many people say **zwo** instead of *zwei*, because *zwei* and *drei* sound alike on a bad line. In an e-mail address **@** is *ät*, **.** is *Punkt* — and "dot com" becomes *Punkt com*.',
          examples: [
            { de: 'Meine Nummer ist null sechs sechs vier, zwo drei, fünf eins.', tr: 'My number is 0664 23 51.' },
            { de: 'Meine E-Mail-Adresse ist anna Punkt berger ät mail Punkt at.', tr: 'My e-mail address is anna.berger@mail.at.' },
          ],
          pitfalls: [
            'Don’t say "double six" — German simply repeats the number: sechs sechs.',
            '"0" is null, never "oh".',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Booking an appointment by phone',
          register: 'formell',
          lines: [
            { speaker: 'Frau Berger', de: 'Wie ist Ihr Name, bitte?', tr: 'What is your name, please?' },
            { speaker: 'Tom', de: 'Tom Walsh.', tr: 'Tom Walsh.' },
            { speaker: 'Frau Berger', de: 'Wie schreibt man das?', tr: 'How do you spell that?' },
            { speaker: 'Tom', de: 'W – A – L – S – H.', tr: 'W – A – L – S – H (vay – ah – el – es – hah).' },
            { speaker: 'Frau Berger', de: 'Danke. Und Ihre Telefonnummer?', tr: 'Thank you. And your phone number?' },
            { speaker: 'Tom', de: 'Null sechs sechs vier, zwo drei, fünf eins.', tr: '0664 23 51.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            {
              kind: 'mc',
              promptMd: 'Which German letter name sounds like the English letter "E"?',
              options: ['I (ee)', 'E (ay)', 'A (ah)'],
              correctIndex: 0,
              explanation: 'German I is pronounced "ee".',
            },
            {
              kind: 'mc',
              promptMd: 'Which letter is "vay" in German?',
              options: ['W', 'V', 'F'],
              correctIndex: 0,
            },
            { kind: 'fill', promptMd: 'Wie ___ man das? (schreiben)', blanks: [{ answer: 'schreibt' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"Could you spell that, please?" (formal)', answer: 'Können Sie das bitte buchstabieren', alts: ['Können Sie das bitte buchstabieren?', 'Können Sie das buchstabieren, bitte?'] },
            { kind: 'dictation', audioText: 'null sechs sechs vier', answer: 'null sechs sechs vier', tr: '0664' },
            {
              kind: 'mc',
              promptMd: '🎧 Listen: which number do you hear?',
              audioText: 'Meine Nummer ist null sechs sechs vier, zwo drei, fünf eins.',
              options: ['0664 23 51', '0664 33 51', '0646 23 15'],
              correctIndex: 0,
            },
            {
              kind: 'match',
              promptMd: 'Match the symbol with its German name.',
              pairs: [
                { left: 'ät', right: '@' },
                { left: 'Punkt', right: '.' },
                { left: 'Bindestrich', right: '-' },
                { left: 'Unterstrich', right: '_' },
              ],
            },
            { kind: 'tf', textDe: 'Am Telefon sagt man oft „zwo“.', statement: '„Zwo“ bedeutet drei.', answer: false, explanation: 'zwo = zwei (two).' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Spell your first name and your surname aloud with German letter names, then say your phone number digit by digit.',
          modelPhrases: [
            'Mein Name ist Emma Clark. = My name is Emma Clark.',
            'Ay, em, em, ah. = E, M, M, A.',
            'Meine Nummer ist null sechs sechs vier. = My number is 0664.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'How do you spell that?', back: 'Wie schreibt man das?' },
            { front: 'to spell', back: 'buchstabieren' },
            { front: '@ in an e-mail address', back: 'ät' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: '+43 and the "0664"',
          bodyMd:
            'Austria’s country code is **+43**; Germany’s is +49 and Switzerland’s +41. Austrian mobile numbers usually start with **06…** (for example 0664 or 0676). Austrian e-mail addresses and websites often end in **.at** — read as *Punkt at*.',
        },
        {
          type: 'task',
          instruction: 'Write your e-mail address the way you would say it in German (with ät and Punkt), then read it aloud twice.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Phone number or e-mail address?',
              buckets: ['Phone number', 'E-mail address'],
              items: [
                { text: 'die Vorwahl', bucket: 0 },
                { text: 'zwo', bucket: 0 },
                { text: 'die Handynummer', bucket: 0 },
                { text: 'ät', bucket: 1 },
                { text: 'der Unterstrich', bucket: 1 },
                { text: 'Punkt at', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Wie schreibst man das?',
              wrongIndex: 1,
              fix: 'schreibt',
              explanation: 'man takes the same verb form as er/sie: man schreibt.',
            },
            {
              kind: 'spot',
              promptMd: 'Ask formally.',
              sentence: 'Können Sie das bitte buchstabiert?',
              wrongIndex: 4,
              fix: 'buchstabieren',
              explanation: 'After können the second verb stays in the infinitive at the end: buchstabieren.',
            },
            {
              kind: 'spot',
              sentence: 'Am Telefon sagt man oft „zwo“ statt „drei“.',
              wrongIndex: 7,
              fix: 'zwei',
              explanation: 'zwo replaces zwei, so it is not confused with drei.',
            },
            { kind: 'speak', text: 'Können Sie das bitte buchstabieren?', tr: 'Could you spell that, please? (formal)' },
            { kind: 'speak', text: 'Wie schreibt man das?', tr: 'How do you spell that?', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m02-l2',
      order: 2,
      title: 'Age, Birthday and Family',
      canDo: 'I can say how old I am, when my birthday is and who is in my family.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Age, dates and family',
          items: [
            { de: 'alt', tr: 'old', pron: 'alt' },
            { de: 'Wie alt bist du?', tr: 'How old are you? (informal)', pron: 'vee ALT bist doo' },
            { de: 'der Geburtstag', tr: 'the birthday', pron: 'dair geh-BOORTS-tahk', article: 'der', plural: 'die Geburtstage' },
            { de: 'Wann hast du Geburtstag?', tr: 'When is your birthday? (lit. "When do you have birthday?")', pron: 'van hast doo geh-BOORTS-tahk' },
            { de: 'der Mai', tr: 'May', pron: 'dair MY', article: 'der' },
            { de: 'die Familie', tr: 'the family', pron: 'dee fah-MEE-lee-uh', article: 'die', plural: 'die Familien' },
            { de: 'der Bruder', tr: 'the brother', pron: 'dair BROO-der', article: 'der', plural: 'die Brüder' },
            { de: 'die Schwester', tr: 'the sister', pron: 'dee SHVES-ter', article: 'die', plural: 'die Schwestern' },
            { de: 'die Geschwister', tr: 'brothers and sisters, siblings (plural only)', pron: 'dee geh-SHVIS-ter', article: 'die' },
            { de: 'das Kind', tr: 'the child', pron: 'dass KINT', article: 'das', plural: 'die Kinder' },
            { de: 'verheiratet', tr: 'married', pron: 'fer-HY-rah-tet' },
            { de: 'ledig', tr: 'single, not married', pron: 'LAY-dikh' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 haben — and "einen" after it',
          explanationMd:
            '**haben** = to have. Age works as in English, with *sein*: *Ich bin 25 (Jahre alt).* But a birthday is something you **have**: *Wann hast du Geburtstag?* After *haben* a masculine noun changes its article: **ein Bruder → Ich habe einen Bruder.** English has no such change — German marks the object of the sentence (more on this "accusative" later).',
          tables: [
            {
              headers: ['', 'haben'],
              rows: [
                ['ich', 'habe'],
                ['du', 'hast'],
                ['er / sie', 'hat'],
                ['wir', 'haben'],
                ['Sie (formal)', 'haben'],
              ],
            },
            {
              headers: ['Noun', 'After haben'],
              rows: [
                ['der Bruder', 'Ich habe einen Bruder.'],
                ['die Schwester', 'Ich habe eine Schwester.'],
                ['das Kind', 'Ich habe ein Kind.'],
                ['die Kinder', 'Ich habe zwei Kinder. / Ich habe keine Kinder.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich habe einen Bruder und eine Schwester.', tr: 'I have a brother and a sister.' },
            { de: 'Wann hast du Geburtstag? – Am 3. Mai.', tr: 'When is your birthday? – On 3 May.' },
          ],
          pitfalls: [
            'Dates use am: am 3. Mai ("on 3 May"), am dritten Mai. The dot after the number makes it "3rd".',
            'Only masculine nouns change: einen Bruder — but eine Schwester and ein Kind stay the same.',
          ],
        },
        {
          type: 'grammar',
          title: '🔢 Big numbers and years',
          explanationMd:
            '**hundert** (100), **tausend** (1000). Years before 2000 are said like English "nineteen ninety" — but with *hundert*: **neunzehnhundertneunzig** (1990). From 2000 on: **zweitausendfünf** (2005). Don’t put "in" before a year: *Ich bin 1995 geboren.*',
          examples: [
            { de: 'Ich bin 1995 geboren.', tr: 'I was born in 1995.' },
            { de: 'Das kostet hundertzwanzig Euro.', tr: 'That costs a hundred and twenty euros.' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Chatting during a break in the course',
          register: 'informell',
          lines: [
            { speaker: 'Lukas', de: 'Wie alt bist du, Anna?', tr: 'How old are you, Anna?' },
            { speaker: 'Anna', de: 'Ich bin neunundzwanzig. Und du?', tr: 'I’m twenty-nine. And you?' },
            { speaker: 'Lukas', de: 'Ich bin einunddreißig. Hast du Geschwister?', tr: 'I’m thirty-one. Do you have brothers or sisters?' },
            { speaker: 'Anna', de: 'Ja, ich habe einen Bruder. Er wohnt in Linz.', tr: 'Yes, I have a brother. He lives in Linz.' },
            { speaker: 'Lukas', de: 'Und wann hast du Geburtstag?', tr: 'And when is your birthday?' },
            { speaker: 'Anna', de: 'Am 3. Mai!', tr: 'On 3 May!' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading',
          textDe: 'Das ist Lukas. Er ist einunddreißig Jahre alt und verheiratet. Er hat zwei Kinder. Sein Geburtstag ist im Mai.',
          textTr: 'This is Lukas. He is thirty-one years old and married. He has two children. His birthday is in May.',
          questions: [
            { q: 'Wie alt ist Lukas?', a: 'Einunddreißig.' },
            { q: 'Ist Lukas ledig? (richtig/falsch)', a: 'falsch — er ist verheiratet.' },
            { q: 'Wie viele Kinder hat er?', a: 'Zwei.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Du ___ einen Bruder. (haben)', blanks: [{ answer: 'hast' }] },
            { kind: 'fill', promptMd: 'Er ___ zwei Kinder. (haben)', blanks: [{ answer: 'hat' }] },
            { kind: 'fill', promptMd: 'Ich habe ___ Bruder.', blanks: [{ answer: 'einen' }], hint: 'der Bruder → after haben …' },
            { kind: 'fill', promptMd: 'Wann hast du Geburtstag? – ___ 3. Mai.', blanks: [{ answer: 'Am' }] },
            {
              kind: 'mc',
              promptMd: '"I was born in 1995." — which one is correct?',
              options: ['Ich bin 1995 geboren.', 'Ich bin in 1995 geboren.', 'Ich habe 1995 geboren.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"How old are you?" (informal)', answer: 'Wie alt bist du', alts: ['Wie alt bist du?'] },
            { kind: 'order', promptMd: '"I have a sister."', words: ['eine', 'habe', 'Ich', 'Schwester.'], answer: 'Ich habe eine Schwester.' },
            { kind: 'tf', textDe: 'Lukas ist einunddreißig Jahre alt und verheiratet. Er hat zwei Kinder.', statement: 'Lukas hat keine Kinder.', answer: false, explanation: 'Er hat zwei Kinder.' },
            { kind: 'mc', promptMd: '🎧 Listen: which year do you hear?', audioText: 'Ich bin neunzehnhundertneunzig geboren.', options: ['1990', '1919', '2009'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Talk about yourself: your age, your birthday and your family (brothers, sisters, children).',
          modelPhrases: [
            'Ich bin neunundzwanzig Jahre alt. = I’m twenty-nine years old.',
            'Ich habe am 3. Mai Geburtstag. = My birthday is on 3 May.',
            'Ich habe einen Bruder, aber keine Kinder. = I have a brother but no children.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'When is your birthday? (informal)', back: 'Wann hast du Geburtstag?' },
            { front: 'I have a brother.', back: 'Ich habe einen Bruder.' },
            { front: 'brothers and sisters', back: 'die Geschwister' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Alles Gute zum Geburtstag!',
          bodyMd:
            'The usual birthday wish is **Alles Gute zum Geburtstag!** Wishing someone a happy birthday **before** the day is widely seen as bad luck, so people wait until the day itself. At work it is common for the person with the birthday to bring cake or snacks for colleagues.',
        },
        {
          type: 'task',
          instruction: 'Write four sentences about your family: how old you are, your birthday, and who your brothers, sisters or children are.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'sein or haben?',
              buckets: ['sein', 'haben'],
              items: [
                { text: 'Ich ___ 25 Jahre alt.', bucket: 0 },
                { text: 'Er ___ verheiratet.', bucket: 0 },
                { text: 'Wir ___ ledig.', bucket: 0 },
                { text: 'Ich ___ zwei Kinder.', bucket: 1 },
                { text: 'Sie ___ einen Bruder.', bucket: 1 },
                { text: 'Wann ___ du Geburtstag?', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Er haben zwei Kinder.',
              wrongIndex: 1,
              fix: 'hat',
              explanation: 'er hat.',
            },
            {
              kind: 'spot',
              sentence: 'Hast du Geschwister? – Ja, ich habe ein Bruder.',
              wrongIndex: 7,
              fix: 'einen',
              explanation: 'der Bruder → Ich habe einen Bruder.',
            },
            {
              kind: 'spot',
              sentence: 'Wann hast du Geburtstag? – Im 3. Mai.',
              wrongIndex: 5,
              fix: 'Am',
              explanation: 'With a date: am 3. Mai ("on 3 May"). Im is for the month alone: im Mai.',
            },
            { kind: 'speak', text: 'Ich habe einen Bruder und eine Schwester.', tr: 'I have a brother and a sister.' },
            { kind: 'speak', text: 'Wann hast du Geburtstag?', tr: 'When is your birthday? (informal)', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m02-l3',
      order: 3,
      title: 'Forms and Questions Without "Do"',
      canDo: 'I can fill in a simple form and ask and answer questions about personal details.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'On a form',
          items: [
            { de: 'das Formular', tr: 'the form', pron: 'dass for-moo-LAHR', article: 'das', plural: 'die Formulare' },
            { de: 'der Vorname', tr: 'the first name', pron: 'dair FOR-nah-muh', article: 'der', plural: 'die Vornamen' },
            { de: 'das Geburtsdatum', tr: 'the date of birth', pron: 'dass geh-BOORTS-dah-toom', article: 'das' },
            { de: 'die Adresse', tr: 'the address', pron: 'dee ah-DRESS-uh', article: 'die', plural: 'die Adressen' },
            { de: 'die Straße', tr: 'the street', pron: 'dee SHTRAH-suh', article: 'die', plural: 'die Straßen' },
            { de: 'die Hausnummer', tr: 'the house number', pron: 'dee HOWSS-noom-mer', article: 'die', plural: 'die Hausnummern' },
            { de: 'die Postleitzahl', tr: 'the postcode', pron: 'dee POST-lite-tsahl', article: 'die', plural: 'die Postleitzahlen' },
            { de: 'der Wohnort', tr: 'the place of residence', pron: 'dair VOHN-ort', article: 'der', plural: 'die Wohnorte' },
            { de: 'der Familienstand', tr: 'marital status', pron: 'dair fah-MEE-lee-en-shtant', article: 'der' },
            { de: 'die Staatsangehörigkeit', tr: 'the nationality, citizenship', pron: 'dee SHTAHTS-an-geh-hur-ikh-kite', article: 'die' },
            { de: 'der Beruf', tr: 'the job, occupation', pron: 'dair beh-ROOF', article: 'der', plural: 'die Berufe' },
            { de: 'die Unterschrift', tr: 'the signature', pron: 'dee OON-ter-shrift', article: 'die', plural: 'die Unterschriften' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Questions without "do"',
          explanationMd:
            'English needs "do" for most questions: *Do you live in Vienna?* German never does — **the verb itself moves to the front**: **Wohnst du in Wien?** In a question with a question word (*wo, wie, woher, wann, was, wer*), the verb comes **second**, right after the question word: **Wo wohnst du?**',
          tables: [
            {
              headers: ['English', 'German'],
              rows: [
                ['Do you live in Vienna?', 'Wohnst du in Wien?'],
                ['Do you have children?', 'Hast du Kinder?'],
                ['Where do you live?', 'Wo wohnst du?'],
                ['What do you do (for a living)?', 'Was sind Sie von Beruf?'],
              ],
            },
          ],
          examples: [
            { de: 'Sprechen Sie Deutsch? – Ja, ein bisschen.', tr: 'Do you speak German? – Yes, a little.' },
            { de: 'Was sind Sie von Beruf? – Ich bin Krankenpfleger.', tr: 'What do you do? – I’m a nurse.' },
          ],
          pitfalls: [
            'No "a" before a job: Ich bin Krankenpfleger (not "ein Krankenpfleger").',
            'Answers to yes/no questions: ja, nein — and doch to say "yes" to a negative question (Hast du keine Kinder? – Doch!).',
          ],
        },
        {
          type: 'grammar',
          title: '📮 Writing an address',
          explanationMd:
            'In German-speaking countries the **street comes first, then the house number**: *Hauptstraße 5*. The **postcode goes before the town**: *5020 Salzburg*. Dates are written day.month.year with dots: *03.05.1995*.',
          examples: [
            { de: 'Ich wohne in der Hauptstraße 5.', tr: 'I live at 5 Hauptstraße.' },
            { de: 'Meine Postleitzahl ist 5020.', tr: 'My postcode is 5020.' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Signing up at the language school',
          register: 'formell',
          lines: [
            { speaker: 'Herr Huber', de: 'Guten Tag! Wie ist Ihr Vorname?', tr: 'Good afternoon! What is your first name?' },
            { speaker: 'Emma', de: 'Emma. Und mein Nachname ist Clark.', tr: 'Emma. And my surname is Clark.' },
            { speaker: 'Herr Huber', de: 'Wo wohnen Sie?', tr: 'Where do you live?' },
            { speaker: 'Emma', de: 'In der Hauptstraße 5, in 5020 Salzburg.', tr: 'At 5 Hauptstraße, 5020 Salzburg.' },
            { speaker: 'Herr Huber', de: 'Sind Sie verheiratet?', tr: 'Are you married?' },
            { speaker: 'Emma', de: 'Nein, ich bin ledig.', tr: 'No, I’m single.' },
            { speaker: 'Herr Huber', de: 'Danke. Bitte hier unterschreiben.', tr: 'Thank you. Please sign here.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: a filled-in form',
          textDe:
            'Vorname: Tom. Nachname: Walsh. Geburtsdatum: 14.08.1992. Adresse: Bahnhofstraße 12, 8010 Graz. Familienstand: verheiratet. Beruf: Koch.',
          textTr:
            'First name: Tom. Surname: Walsh. Date of birth: 14 August 1992. Address: 12 Bahnhofstraße, 8010 Graz. Marital status: married. Occupation: cook.',
          questions: [
            { q: 'Wo wohnt Tom?', a: 'In Graz, in der Bahnhofstraße 12.' },
            { q: 'Was ist Tom von Beruf?', a: 'Koch.' },
            { q: 'Ist Tom ledig? (richtig/falsch)', a: 'falsch — er ist verheiratet.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'order', promptMd: '"Do you live in Graz?"', words: ['in', 'du', 'Wohnst', 'Graz?'], answer: 'Wohnst du in Graz?' },
            { kind: 'order', promptMd: '"Where do you live?" (formal)', words: ['Sie?', 'wohnen', 'Wo'], answer: 'Wo wohnen Sie?' },
            {
              kind: 'mc',
              promptMd: '"Do you have children?" — which one is German?',
              options: ['Hast du Kinder?', 'Machst du Kinder haben?', 'Du hast Kinder tun?'],
              correctIndex: 0,
            },
            {
              kind: 'mc',
              promptMd: '"I’m a cook." — which one is correct?',
              options: ['Ich bin Koch.', 'Ich bin ein Koch von Beruf.', 'Ich habe Koch.'],
              correctIndex: 0,
            },
            { kind: 'fill', promptMd: 'Wo ___ du? (wohnen)', blanks: [{ answer: 'wohnst' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"What do you do for a living?" (formal)', answer: 'Was sind Sie von Beruf', alts: ['Was sind Sie von Beruf?'] },
            {
              kind: 'match',
              promptMd: 'Match the form field with the answer.',
              pairs: [
                { left: 'Vorname', right: 'Tom' },
                { left: 'Postleitzahl', right: '8010' },
                { left: 'Familienstand', right: 'verheiratet' },
                { left: 'Geburtsdatum', right: '14.08.1992' },
              ],
            },
            { kind: 'tf', textDe: 'Adresse: Bahnhofstraße 12, 8010 Graz.', statement: 'Die Hausnummer ist 8010.', answer: false, explanation: '12 is the house number; 8010 is the postcode.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Ask a classmate four questions for a form — first name, address, marital status, job — once with du and once with Sie.',
          modelPhrases: [
            'Wie ist Ihr Vorname? = What is your first name?',
            'Wo wohnst du? = Where do you live?',
            'Sind Sie verheiratet? = Are you married?',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Do you live in Vienna? (informal)', back: 'Wohnst du in Wien?' },
            { front: 'the postcode', back: 'die Postleitzahl' },
            { front: 'What do you do for a living? (formal)', back: 'Was sind Sie von Beruf?' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Forms, forms, forms',
          bodyMd:
            'Austrian offices, landlords and employers often ask for the same details: **Vorname, Nachname, Geburtsdatum, Adresse, Staatsangehörigkeit**. When you move flat in Austria you register your address with the authorities on a form called the **Meldezettel** — check the official pages for what you need and by when.',
        },
        {
          type: 'task',
          instruction: 'Fill in a form for yourself in German: Vorname, Nachname, Geburtsdatum, Adresse, Familienstand, Beruf. Then read it aloud as full sentences.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Where does the verb go?',
              buckets: ['Question word + verb', 'Verb first (yes/no)'],
              items: [
                { text: 'Wo wohnen Sie?', bucket: 0 },
                { text: 'Wie alt bist du?', bucket: 0 },
                { text: 'Woher kommst du?', bucket: 0 },
                { text: 'Wohnst du in Wien?', bucket: 1 },
                { text: 'Sind Sie verheiratet?', bucket: 1 },
                { text: 'Hast du Kinder?', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Wo wohnen du?',
              wrongIndex: 1,
              fix: 'wohnst',
              explanation: 'du wohnst.',
            },
            {
              kind: 'spot',
              promptMd: 'die Postleitzahl — ask formally.',
              sentence: 'Wie ist Ihr Postleitzahl?',
              wrongIndex: 2,
              fix: 'Ihre',
              explanation: 'die Postleitzahl → Ihre Postleitzahl.',
            },
            {
              kind: 'spot',
              sentence: 'Sprichst du Deutsch? – Ja, ich sprechen ein bisschen.',
              wrongIndex: 6,
              fix: 'spreche',
              explanation: 'ich spreche.',
            },
            { kind: 'speak', text: 'Ich wohne in der Hauptstraße fünf.', tr: 'I live at 5 Hauptstraße.' },
            { kind: 'speak', text: 'Wo wohnen Sie?', tr: 'Where do you live? (formal)', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m02-test',
    title: 'Module 2 Test',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: 'How is the German letter "I" pronounced?', options: ['ee', 'eye', 'ay'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Wie ___ man das? (schreiben)', blanks: [{ answer: 'schreibt' }] },
      { kind: 'mc', promptMd: '🎧 Listen: which number do you hear?', audioText: 'null sechs sieben sechs', options: ['0676', '0667', '0766'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Ich ___ zwei Kinder. (haben)', blanks: [{ answer: 'habe' }] },
      { kind: 'fill', promptMd: 'Ich habe ___ Bruder.', blanks: [{ answer: 'einen' }] },
      { kind: 'fill', promptMd: 'Mein Geburtstag ist ___ 14. August.', blanks: [{ answer: 'am' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Do you live in Graz?" (informal)', answer: 'Wohnst du in Graz', alts: ['Wohnst du in Graz?'] },
      { kind: 'order', promptMd: '"Where do you come from?" (informal)', words: ['du?', 'Woher', 'kommst'], answer: 'Woher kommst du?' },
      { kind: 'tf', statement: 'In a German address the postcode comes before the town.', answer: true, explanation: 'For example: 5020 Salzburg.' },
      {
        kind: 'match',
        promptMd: 'Match each word with its meaning.',
        pairs: [
          { left: 'ledig', right: 'single' },
          { left: 'die Unterschrift', right: 'the signature' },
          { left: 'die Geschwister', right: 'siblings' },
          { left: 'der Beruf', right: 'the job' },
        ],
      },
    ],
  },
};
