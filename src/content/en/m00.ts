import type { Module } from '@/types/content';

// English-medium A1 — Foundations. Written for English speakers (not a translation of the Turkish
// m00): it builds on cognates, warns about letters that look English but sound different, false
// friends, noun capitals + gender, and the du/Sie distinction English does not have.
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM00: Module = {
  id: 'en-m00',
  order: 0,
  title: 'Foundations',
  titleDe: 'Die Grundlagen',
  goal: 'I can read German words aloud, count to 100 and get through my first conversations politely.',
  icon: 'Compass',
  lessons: [
    {
      id: 'en-m00-l1',
      order: 1,
      title: 'Sounds, Spelling and Words You Already Know',
      canDo: 'I can read German words aloud and avoid the sounds English speakers most often get wrong.',
      estMinutes: 10,
      blocks: [
        {
          type: 'grammar',
          title: '🔊 Pronunciation: where English misleads you',
          explanationMd:
            'German spelling is far more regular than English: once you know a handful of rules you can read almost any word aloud. The traps are letters that **look English but sound different** — above all **w, v, z, j** and the pairs **ei / ie**. Get these right and you will be understood from day one.',
          tables: [
            {
              headers: ['Letters', 'Sounds like', 'Example'],
              rows: [
                ['w', 'English v', 'Wasser [VAH-ser] = water'],
                ['v', 'English f (in most words)', 'Vater [FAH-ter] = father'],
                ['z', 'ts, as in "cats"', 'Zeit [tsite] = time'],
                ['j', 'English y', 'ja [yah] = yes'],
                ['s before a vowel', 'English z', 'Sonne [ZON-uh] = sun'],
                ['sch', 'sh', 'Schule [SHOO-luh] = school'],
                ['st / sp at the start', 'sht / shp', 'Straße [SHTRAH-suh] = street'],
                ['ei', 'eye', 'mein [mine] = my'],
                ['ie', 'ee', 'Liebe [LEE-buh] = love'],
                ['eu / äu', 'oy', 'Deutsch [doytch] = German'],
                ['ch after a, o, u', 'throaty h, as in Scottish "loch"', 'Buch [booh] = book'],
                ['ch after e, i', 'soft hiss, like the h in "huge"', 'ich [ikh] = I'],
              ],
            },
          ],
          examples: [
            { de: 'Ich spreche ein bisschen Deutsch.', tr: 'I speak a little German.' },
            { de: 'Wie schreibt man das?', tr: 'How do you spell that?' },
          ],
          pitfalls: [
            'ei and ie are mirror images — say the second letter: Wein [vine] = wine, Wien [veen] = Vienna.',
            'A final e is never silent: Name is [NAH-muh], not "name".',
            'At the end of a word b, d, g sound like p, t, k: Hund [hoont] = dog, Tag [tahk] = day.',
          ],
        },
        {
          type: 'vocab',
          title: 'Letters English does not have',
          items: [
            { de: 'ä', tr: 'a-umlaut: like the "e" in "bed"', pron: 'eh', example: { de: 'Käse', tr: 'cheese' } },
            { de: 'ö', tr: 'o-umlaut: say "ay" with rounded lips', pron: 'ur (no r)', example: { de: 'schön', tr: 'beautiful' } },
            { de: 'ü', tr: 'u-umlaut: say "ee" with rounded lips', pron: 'ew', example: { de: 'Tür', tr: 'door' } },
            { de: 'ß', tr: 'sharp s: sounds like "ss"', pron: 'ess-TSET', example: { de: 'Straße', tr: 'street' } },
          ],
        },
        {
          type: 'vocab',
          title: 'Words you already know',
          items: [
            { de: 'das Haus', tr: 'the house', pron: 'dass HOWSS', article: 'das', plural: 'die Häuser' },
            { de: 'das Wasser', tr: 'the water', pron: 'dass VAH-ser', article: 'das' },
            { de: 'das Buch', tr: 'the book', pron: 'dass BOOH', article: 'das', plural: 'die Bücher' },
            { de: 'der Apfel', tr: 'the apple', pron: 'dair AP-fel', article: 'der', plural: 'die Äpfel' },
            { de: 'die Hand', tr: 'the hand', pron: 'dee HANT', article: 'die', plural: 'die Hände' },
            { de: 'der Name', tr: 'the name', pron: 'dair NAH-muh', article: 'der', plural: 'die Namen' },
            { de: 'die Milch', tr: 'the milk', pron: 'dee MILKH', article: 'die' },
            { de: 'das Glas', tr: 'the glass', pron: 'dass GLAHSS', article: 'das', plural: 'die Gläser' },
            { de: 'gut', tr: 'good', pron: 'goot' },
            { de: 'kalt', tr: 'cold', pron: 'kalt' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Every noun has a capital letter and a gender',
          explanationMd:
            'In German **every noun starts with a capital letter** — not just names: *das Haus, der Apfel, die Milch*. And every noun is **masculine (der)**, **feminine (die)** or **neuter (das)**. English has one word for "the"; German has three, and the gender is often not logical (*das Mädchen* = the girl). So never learn a bare noun: learn it **with its article**, as one unit.',
          tables: [
            {
              headers: ['der (masculine)', 'die (feminine)', 'das (neuter)'],
              rows: [
                ['der Apfel', 'die Milch', 'das Wasser'],
                ['der Name', 'die Hand', 'das Haus'],
              ],
            },
          ],
          examples: [
            { de: 'Das Wasser ist kalt.', tr: 'The water is cold.' },
            { de: 'Der Apfel ist gut.', tr: 'The apple is good.' },
          ],
          pitfalls: ['Don’t learn "Haus = house". Learn "das Haus = the house" — the article is part of the word.'],
        },
        {
          type: 'vocab',
          title: '⚠️ False friends',
          items: [
            { de: 'bekommen', tr: 'to get, to receive (not "to become")', pron: 'buh-KOM-en' },
            { de: 'das Gift', tr: 'poison (a gift is "das Geschenk")', pron: 'dass GIFT', article: 'das' },
            { de: 'also', tr: 'so, therefore (not "also" — that is "auch")', pron: 'AL-zo' },
            { de: 'der Chef', tr: 'the boss (a chef is "der Koch")', pron: 'dair SHEFF', article: 'der', plural: 'die Chefs' },
            { de: 'das Handy', tr: 'the mobile phone', pron: 'dass HEN-dee', article: 'das', plural: 'die Handys' },
            { de: 'eventuell', tr: 'possibly, maybe (not "eventually")', pron: 'ay-ven-too-ELL' },
            { de: 'der Rat', tr: 'advice (a rat is "die Ratte")', pron: 'dair RAHT', article: 'der' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'mc', promptMd: 'How do you pronounce the **w** in "Wasser"?', options: ['like English v', 'like English w', 'like English f'], correctIndex: 0 },
            {
              kind: 'mc',
              promptMd: '**Wien** or **Wein** — which one is the city of Vienna?',
              options: ['Wien', 'Wein'],
              correctIndex: 0,
              explanation: 'ie = ee → Wien [veen]. Wein [vine] means wine.',
            },
            { kind: 'mc', promptMd: 'What does **bekommen** mean?', options: ['to get', 'to become', 'to come back'], correctIndex: 0, explanation: '"To become" is werden.' },
            { kind: 'tf', statement: 'The German word for "table", Tisch, is written with a capital T.', answer: true, explanation: 'All German nouns start with a capital letter.' },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'das Haus', right: 'the house' },
                { left: 'das Wasser', right: 'the water' },
                { left: 'das Buch', right: 'the book' },
                { left: 'die Milch', right: 'the milk' },
                { left: 'die Hand', right: 'the hand' },
              ],
            },
            { kind: 'dictation', audioText: 'Schule', answer: 'Schule', tr: 'school' },
            { kind: 'fill', promptMd: '🎧 Listen and complete: Ich spreche ein ___ Deutsch.', blanks: [{ answer: 'bisschen' }], audioText: 'Ich spreche ein bisschen Deutsch.', hint: 'I speak a little German.' },
            { kind: 'mc', promptMd: '🎧 Listen: which word did you hear?', audioText: 'Zeit', options: ['Zeit', 'Seite', 'Zug'], correctIndex: 0, explanation: 'z = ts → Zeit [tsite], time.' },
          ],
        },
        {
          type: 'task',
          instruction:
            'Spell your first name and surname aloud with the German letter names (A = ah, E = ay, I = ee, J = yot, V = fow, W = vay, Z = tset). You will need it every time someone asks "Wie schreibt man das?".',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Which sound does the first letter make?',
              buckets: ['like English v', 'like English f'],
              items: [
                { text: 'Wasser', bucket: 0 },
                { text: 'Wien', bucket: 0 },
                { text: 'Wein', bucket: 0 },
                { text: 'Vater', bucket: 1 },
                { text: 'viel', bucket: 1 },
                { text: 'vier', bucket: 1 },
              ],
              explanation: 'w = English v; v = English f (viel sounds like "feel", vier like "fear").',
            },
            {
              kind: 'sort',
              promptMd: 'der, die or das? Put each noun in the right box.',
              buckets: ['der', 'die', 'das'],
              items: [
                { text: 'Apfel', bucket: 0 },
                { text: 'Name', bucket: 0 },
                { text: 'Milch', bucket: 1 },
                { text: 'Hand', bucket: 1 },
                { text: 'Haus', bucket: 2 },
                { text: 'Wasser', bucket: 2 },
                { text: 'Buch', bucket: 2 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "The cook works in the kitchen."',
              sentence: 'Der Chef arbeitet in der Küche.',
              wrongIndex: 1,
              fix: 'Koch',
              explanation: 'der Chef = the boss; a cook or chef is der Koch.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "I also speak English."',
              sentence: 'Ich spreche also Englisch.',
              wrongIndex: 2,
              fix: 'auch',
              explanation: 'auch = also, too; also = so, therefore.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "That is a present for you."',
              sentence: 'Das ist ein Gift für dich.',
              wrongIndex: 3,
              fix: 'Geschenk',
              explanation: 'das Gift = poison! A present is das Geschenk.',
            },
            { kind: 'speak', text: 'Ich spreche ein bisschen Deutsch.', tr: 'I speak a little German.' },
            { kind: 'speak', text: 'Wie schreibt man das?', tr: 'How do you spell that?', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m00-l2',
      order: 2,
      title: 'Numbers and First-Day Phrases',
      canDo: 'I can say numbers up to 100, ask for help politely and choose between du and Sie.',
      estMinutes: 11,
      blocks: [
        {
          type: 'vocab',
          title: '🔢 Numbers 0–12',
          items: [
            { de: 'null', tr: 'zero', pron: 'nool' },
            { de: 'eins', tr: 'one', pron: 'ines' },
            { de: 'zwei', tr: 'two', pron: 'tsvy' },
            { de: 'drei', tr: 'three', pron: 'dry' },
            { de: 'vier', tr: 'four', pron: 'feer' },
            { de: 'fünf', tr: 'five', pron: 'fewnf' },
            { de: 'sechs', tr: 'six', pron: 'zeks' },
            { de: 'sieben', tr: 'seven', pron: 'ZEE-ben' },
            { de: 'acht', tr: 'eight', pron: 'akht' },
            { de: 'neun', tr: 'nine', pron: 'noyn' },
            { de: 'zehn', tr: 'ten', pron: 'tsayn' },
            { de: 'elf', tr: 'eleven', pron: 'elf' },
            { de: 'zwölf', tr: 'twelve', pron: 'tsvurlf' },
          ],
        },
        {
          type: 'grammar',
          title: '🔢 13–100: the ones come first',
          explanationMd:
            '13–19 are the digit + **zehn**: *dreizehn, vierzehn* (note *sechzehn* and *siebzehn* drop letters). The tens end in **-zig**, except *dreißig*. From 21 on, German says **the ones first**: *einundzwanzig* = "one-and-twenty" — just like the old English rhyme "four-and-twenty blackbirds". The whole number is written as **one word**.',
          tables: [
            {
              headers: ['Number', 'German', 'Literally'],
              rows: [
                ['13', 'dreizehn', 'three-ten'],
                ['16', 'sechzehn', 'six-ten (no s)'],
                ['17', 'siebzehn', 'seven-ten (no en)'],
                ['20', 'zwanzig', 'twenty'],
                ['21', 'einundzwanzig', 'one-and-twenty'],
                ['30', 'dreißig', 'thirty'],
                ['34', 'vierunddreißig', 'four-and-thirty'],
                ['57', 'siebenundfünfzig', 'seven-and-fifty'],
                ['99', 'neunundneunzig', 'nine-and-ninety'],
                ['100', 'hundert', 'hundred'],
              ],
            },
          ],
          examples: [
            { de: 'Ich bin vierunddreißig Jahre alt.', tr: 'I’m thirty-four years old.' },
            { de: 'Das kostet zwölf Euro.', tr: 'That costs twelve euros.' },
          ],
          pitfalls: [
            'When you hear "vierundzwanzig", write the 4 last: you hear the ones first, but the number is 24.',
            'eins becomes ein inside a number: einundzwanzig, not "einsundzwanzig".',
          ],
        },
        {
          type: 'vocab',
          title: 'First-day phrases',
          items: [
            { de: 'danke', tr: 'thank you', pron: 'DAN-kuh' },
            { de: 'bitte', tr: 'please; you’re welcome', pron: 'BIT-tuh' },
            { de: 'Entschuldigung', tr: 'excuse me; sorry', pron: 'ent-SHOOL-di-goong' },
            { de: 'ja', tr: 'yes', pron: 'yah' },
            { de: 'nein', tr: 'no', pron: 'nine' },
            { de: 'Ich verstehe nicht.', tr: 'I don’t understand.', pron: 'ikh fer-SHTAY-uh nikht' },
            { de: 'Wie bitte?', tr: 'Sorry? / Pardon?', pron: 'vee BIT-tuh' },
            { de: 'Langsamer, bitte.', tr: 'Slower, please.', pron: 'LANG-zah-mer BIT-tuh' },
            { de: 'Noch einmal, bitte.', tr: 'Once more, please.', pron: 'nokh INE-mahl BIT-tuh' },
            { de: 'Sprechen Sie Englisch?', tr: 'Do you speak English? (formal)', pron: 'SHPREKH-en zee ENG-lish' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 du or Sie: two words for "you"',
          explanationMd:
            'English has one "you"; German has two. **du** is for friends, family, children and many colleagues. **Sie** (always with a capital S) is for strangers, officials, shop staff and anyone you call *Herr* or *Frau*. The verb changes too. When in doubt, use **Sie** — people will offer you *du* when they are ready (*Wir können du sagen.*).',
          tables: [
            {
              headers: ['', 'du (informal)', 'Sie (formal)'],
              rows: [
                ['How are you?', 'Wie geht es dir?', 'Wie geht es Ihnen?'],
                ['Do you speak English?', 'Sprichst du Englisch?', 'Sprechen Sie Englisch?'],
                ['Can you repeat that?', 'Kannst du das wiederholen?', 'Können Sie das wiederholen?'],
              ],
            },
          ],
          examples: [
            { de: 'Entschuldigung, sprechen Sie Englisch?', tr: 'Excuse me, do you speak English?' },
            { de: 'Können Sie das wiederholen, bitte?', tr: 'Could you repeat that, please?' },
          ],
          pitfalls: ['Sie (you, formal) and sie (she / they) sound the same — only the capital letter shows it means "you".'],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'mc', promptMd: 'Which number is **zwölf**?', options: ['12', '2', '20'], correctIndex: 0 },
            { kind: 'fill', promptMd: '21 in German (one word): ___', blanks: [{ answer: 'einundzwanzig' }] },
            {
              kind: 'mc',
              promptMd: '🎧 Listen: which number?',
              audioText: 'siebenundvierzig',
              options: ['47', '74', '17'],
              correctIndex: 0,
              explanation: 'sieben-und-vierzig = seven and forty → 47.',
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"Slower, please."', answer: 'Langsamer, bitte', alts: ['Langsamer bitte', 'Bitte langsamer', 'Langsamer, bitte.'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Ask a stranger: "Do you speak English?"', answer: 'Sprechen Sie Englisch', alts: ['Sprechen Sie Englisch?'] },
            { kind: 'mc', promptMd: 'You ask a shop assistant for help. Which "you" do you use?', options: ['Sie', 'du'], correctIndex: 0 },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'danke', right: 'thank you' },
                { left: 'bitte', right: 'please' },
                { left: 'Entschuldigung', right: 'excuse me' },
                { left: 'ja', right: 'yes' },
                { left: 'nein', right: 'no' },
              ],
            },
            { kind: 'order', promptMd: 'Put the words in order: "I don’t understand."', words: ['verstehe', 'Ich', 'nicht.'], answer: 'Ich verstehe nicht.' },
            { kind: 'dictation', audioText: 'Noch einmal, bitte.', answer: 'Noch einmal, bitte.', tr: 'Once more, please.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Say each phrase aloud three times, then act out a mini scene: you are at a ticket machine and need help from a stranger.',
          modelPhrases: [
            'Entschuldigung, sprechen Sie Englisch? = Excuse me, do you speak English?',
            'Ich verstehe nicht. Langsamer, bitte. = I don’t understand. Slower, please.',
            'Danke schön! = Thank you very much!',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'I don’t understand.', back: 'Ich verstehe nicht.' },
            { front: 'Slower, please.', back: 'Langsamer, bitte.' },
            { front: '24 (in words)', back: 'vierundzwanzig' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Bitte, bitte, bitte',
          bodyMd:
            '**Bitte** does many jobs: "please", "you’re welcome" (after *Danke*), "here you are" (when you hand something over) and "pardon?" (*Wie bitte?*). After *Danke* you will also often hear **Gern geschehen** or simply **Gerne**.',
        },
        {
          type: 'task',
          instruction: 'Say your phone number digit by digit, then your age and the year you were born as whole numbers — aloud, in German.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'du or Sie?',
              buckets: ['du', 'Sie'],
              items: [
                { text: 'Wie geht es dir?', bucket: 0 },
                { text: 'Sprichst du Englisch?', bucket: 0 },
                { text: 'Kannst du das wiederholen?', bucket: 0 },
                { text: 'Wie geht es Ihnen?', bucket: 1 },
                { text: 'Sprechen Sie Englisch?', bucket: 1 },
                { text: 'Können Sie das wiederholen?', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'You are talking to a stranger.',
              sentence: 'Entschuldigung, sprichst Sie Englisch?',
              wrongIndex: 1,
              fix: 'sprechen',
              explanation: 'With Sie the verb ends in -en: Sprechen Sie …?',
            },
            {
              kind: 'spot',
              promptMd: 'You are 25.',
              sentence: 'Ich bin zweiundfünfzig Jahre alt.',
              wrongIndex: 2,
              fix: 'fünfundzwanzig',
              explanation: '25 = fünf-und-zwanzig (five-and-twenty). zweiundfünfzig is 52.',
            },
            {
              kind: 'spot',
              promptMd: 'Talk about yourself (ich).',
              sentence: 'Ich verstehen nicht.',
              wrongIndex: 1,
              fix: 'verstehe',
              explanation: 'With ich the verb ends in -e: ich verstehe.',
            },
            { kind: 'speak', text: 'Langsamer, bitte. Ich verstehe nicht.', tr: 'Slower, please. I don’t understand.' },
            { kind: 'speak', text: 'Sprechen Sie Englisch?', tr: 'Do you speak English? (formal)', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m00-test',
    title: 'Foundations Test',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: 'How does **sch** sound?', options: ['like "sh"', 'like "s"', 'like "sk"'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '34 (in words)', answer: 'vierunddreißig', alts: ['vierunddreissig'] },
      { kind: 'mc', promptMd: 'Which number is **zwölf**?', options: ['12', '2', '20'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"Excuse me!"', answer: 'Entschuldigung', alts: ['Entschuldigung!', 'Entschuldigen Sie'] },
      { kind: 'tf', statement: 'In most German words, v sounds like English f (Vater).', answer: true },
      { kind: 'mc', promptMd: '**Wien** [veen] means …', options: ['Vienna', 'wine', 'when'], correctIndex: 0 },
      { kind: 'mc', promptMd: 'Which "you" do you use with a police officer?', options: ['Sie', 'du'], correctIndex: 0 },
      { kind: 'mc', promptMd: '**das Handy** is …', options: ['a mobile phone', 'a handy tool', 'a hand cream'], correctIndex: 0 },
      { kind: 'mc', promptMd: 'Which noun is spelled correctly?', options: ['das Haus', 'das haus', 'Das haus'], correctIndex: 0, explanation: 'Nouns always start with a capital letter.' },
      { kind: 'mc', promptMd: '🎧 Listen: which number?', audioText: 'dreiundsechzig', options: ['63', '36', '13'], correctIndex: 0 },
    ],
  },
};
