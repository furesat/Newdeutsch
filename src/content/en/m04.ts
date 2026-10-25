import type { Module } from '@/types/content';

// English-medium A1 — Module 4. Written for English speakers: "halb drei" is 2:30 (half *to* three),
// the 24-hour clock in timetables, separable verbs that behave like English phrasal verbs
// ("get up" → aufstehen … auf), and the verb staying second when a sentence starts with a time.
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM04: Module = {
  id: 'en-m04',
  order: 4,
  title: 'Daily Routine and Time',
  titleDe: 'Tagesablauf & Zeit',
  goal: 'I can tell the time, describe my day with separable verbs and say when and how often I do things.',
  icon: 'Clock',
  lessons: [
    {
      id: 'en-m04-l1',
      order: 1,
      title: 'Telling the Time',
      canDo: 'I can ask and say the time, informally and with the 24-hour clock.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Time words',
          items: [
            { de: 'die Uhr', tr: 'the clock, watch; o’clock', pron: 'dee OOR', article: 'die', plural: 'die Uhren' },
            { de: 'Wie spät ist es?', tr: 'What time is it?', pron: 'vee SHPAYT ist es' },
            { de: 'Wie viel Uhr ist es?', tr: 'What time is it? (also common)', pron: 'vee feel OOR ist es' },
            { de: 'die Stunde', tr: 'the hour', pron: 'dee SHTOON-duh', article: 'die', plural: 'die Stunden' },
            { de: 'die Minute', tr: 'the minute', pron: 'dee mee-NOO-tuh', article: 'die', plural: 'die Minuten' },
            { de: 'halb', tr: 'half (halb drei = 2:30)', pron: 'halp' },
            { de: 'das Viertel', tr: 'the quarter', pron: 'dass FEER-tel', article: 'das' },
            { de: 'nach', tr: 'past, after', pron: 'nakh' },
            { de: 'vor', tr: 'to, before', pron: 'for' },
            { de: 'um', tr: 'at (a time)', pron: 'oom' },
            { de: 'Um wie viel Uhr?', tr: 'At what time?', pron: 'oom vee feel OOR' },
          ],
        },
        {
          type: 'grammar',
          title: '🕑 "halb drei" is 2:30',
          explanationMd:
            'German counts **towards the next hour**: **halb drei** = half *on the way to* three = **2:30**. (British "half two" means the same time — but the German number is one higher!) For a quarter: **Viertel nach zwei** (2:15), **Viertel vor drei** (2:45). Minutes: **zehn nach zwei** (2:10), **fünf vor halb drei** (2:25).',
          tables: [
            {
              headers: ['Time', 'Informal', 'Official (timetables, TV)'],
              rows: [
                ['8:00', 'acht (Uhr)', 'acht Uhr'],
                ['8:15', 'Viertel nach acht', 'acht Uhr fünfzehn'],
                ['8:30', 'halb neun', 'acht Uhr dreißig'],
                ['8:45', 'Viertel vor neun', 'acht Uhr fünfundvierzig'],
                ['20:10', 'zehn nach acht', 'zwanzig Uhr zehn'],
              ],
            },
          ],
          examples: [
            { de: 'Es ist halb neun.', tr: 'It’s half past eight (8:30).' },
            { de: 'Der Zug fährt um zwanzig Uhr zehn.', tr: 'The train leaves at 20:10 (8:10 p.m.).' },
          ],
          pitfalls: [
            'halb neun = 8:30, not 9:30. Think "half way to nine".',
            'There is no a.m./p.m.: timetables use the 24-hour clock; in speech people add morgens, nachmittags or abends.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'At the bus stop',
          register: 'formell',
          lines: [
            { speaker: 'Tom', de: 'Entschuldigung, wie spät ist es?', tr: 'Excuse me, what time is it?' },
            { speaker: 'Frau Berger', de: 'Es ist Viertel nach sieben.', tr: 'It’s quarter past seven.' },
            { speaker: 'Tom', de: 'Danke! Wann kommt der Bus?', tr: 'Thanks! When does the bus come?' },
            { speaker: 'Frau Berger', de: 'Um halb acht.', tr: 'At half past seven.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            {
              kind: 'mc',
              promptMd: 'What time is "halb drei"?',
              options: ['2:30', '3:30', '3:15'],
              correctIndex: 0,
            },
            {
              kind: 'mc',
              promptMd: 'How do you say 6:45 informally?',
              options: ['Viertel vor sieben', 'Viertel nach sechs', 'halb sieben'],
              correctIndex: 0,
            },
            { kind: 'fill', promptMd: '7:15 = Viertel ___ sieben', blanks: [{ answer: 'nach' }] },
            { kind: 'fill', promptMd: '9:30 = ___ zehn', blanks: [{ answer: 'halb' }] },
            { kind: 'fill', promptMd: 'Der Kurs beginnt ___ acht Uhr. (at)', blanks: [{ answer: 'um' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"What time is it?"', answer: 'Wie spät ist es', alts: ['Wie spät ist es?', 'Wie viel Uhr ist es', 'Wie viel Uhr ist es?'] },
            {
              kind: 'match',
              promptMd: 'Match the time.',
              pairs: [
                { left: 'halb fünf', right: '4:30' },
                { left: 'Viertel nach fünf', right: '5:15' },
                { left: 'zehn vor fünf', right: '4:50' },
                { left: 'siebzehn Uhr', right: '17:00' },
              ],
            },
            { kind: 'mc', promptMd: '🎧 Listen: when does the bus come?', audioText: 'Der Bus kommt um halb acht.', options: ['7:30', '8:30', '8:00'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Es ist Viertel nach sieben. Der Bus kommt um halb acht.', statement: 'Der Bus kommt in fünfzehn Minuten.', answer: true, explanation: '7:15 → 7:30 = fifteen minutes.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Look at a clock five times today and say the time aloud — once informally, once the official way.',
          modelPhrases: [
            'Es ist halb neun. = It’s half past eight.',
            'Es ist Viertel vor drei. = It’s quarter to three.',
            'Es ist vierzehn Uhr zwanzig. = It’s 14:20.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: '2:30 (informal)', back: 'halb drei' },
            { front: 'At what time?', back: 'Um wie viel Uhr?' },
            { front: 'quarter to eight', back: 'Viertel vor acht' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Dreiviertel acht',
          bodyMd:
            'In Austria and southern Germany you will also hear **Viertel acht** (7:15 — a quarter of the way to eight) and **dreiviertel acht** (7:45). If you are unsure, the standard forms *Viertel nach sieben* and *Viertel vor acht* are understood everywhere. Austrians are generally punctual: arriving on time for an appointment is expected.',
        },
        {
          type: 'task',
          instruction: 'Write down five times from your day (alarm, work, lunch, dinner, bed) both informally and with the 24-hour clock.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Before or after half past?',
              buckets: ['Before :30', 'After :30'],
              items: [
                { text: 'Viertel nach acht', bucket: 0 },
                { text: 'zehn nach acht', bucket: 0 },
                { text: 'fünf vor halb neun', bucket: 0 },
                { text: 'Viertel vor neun', bucket: 1 },
                { text: 'zehn vor neun', bucket: 1 },
                { text: 'fünf nach halb neun', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'The clock shows 8:30.',
              sentence: 'Es ist halb acht.',
              wrongIndex: 3,
              fix: 'neun',
              explanation: '8:30 = halb neun (half way to nine).',
            },
            {
              kind: 'spot',
              promptMd: 'The clock shows 6:15.',
              sentence: 'Es ist Viertel vor sechs.',
              wrongIndex: 3,
              fix: 'nach',
              explanation: '6:15 = Viertel nach sechs.',
            },
            {
              kind: 'spot',
              sentence: 'Der Kurs beginnt am acht Uhr.',
              wrongIndex: 3,
              fix: 'um',
              explanation: 'Clock times take um: um acht Uhr.',
            },
            { kind: 'speak', text: 'Es ist Viertel nach sieben.', tr: 'It’s quarter past seven.' },
            { kind: 'speak', text: 'Wie spät ist es?', tr: 'What time is it?', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m04-l2',
      order: 2,
      title: 'My Day: Separable Verbs',
      canDo: 'I can describe my daily routine with separable verbs.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Daily routine',
          items: [
            { de: 'aufstehen', tr: 'to get up', pron: 'OWF-shtay-en' },
            { de: 'frühstücken', tr: 'to have breakfast', pron: 'FREW-shtew-ken' },
            { de: 'anfangen', tr: 'to start, begin', pron: 'AN-fang-en' },
            { de: 'arbeiten', tr: 'to work', pron: 'AR-by-ten' },
            { de: 'einkaufen', tr: 'to go shopping, buy groceries', pron: 'INE-kow-fen' },
            { de: 'anrufen', tr: 'to call (on the phone)', pron: 'AN-roo-fen' },
            { de: 'kochen', tr: 'to cook', pron: 'KOKH-en' },
            { de: 'fernsehen', tr: 'to watch TV', pron: 'FAIRN-zay-en' },
            { de: 'aufräumen', tr: 'to tidy up', pron: 'OWF-roy-men' },
            { de: 'schlafen gehen', tr: 'to go to bed', pron: 'SHLAH-fen GAY-en' },
            { de: 'zuerst', tr: 'first', pron: 'tsoo-AIRST' },
            { de: 'dann', tr: 'then', pron: 'dan' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Separable verbs work like "get up"',
          explanationMd:
            'English has phrasal verbs: *get up, call back, tidy up* — and the little word can move to the end: "I **get** the kids **up**". German does this with **separable verbs**, but always: the prefix goes to **the end of the sentence**. **aufstehen** → *Ich **stehe** um sieben **auf**.* In the dictionary the prefix is written together with the verb, and it is stressed: **AUF**stehen.',
          tables: [
            {
              headers: ['Infinitive', 'Sentence'],
              rows: [
                ['aufstehen', 'Ich stehe um sieben Uhr auf.'],
                ['anfangen', 'Der Kurs fängt um neun an.'],
                ['einkaufen', 'Wir kaufen am Samstag ein.'],
                ['anrufen', 'Ich rufe meine Mutter an.'],
                ['fernsehen', 'Er sieht am Abend fern.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich stehe um halb sieben auf.', tr: 'I get up at half past six.' },
            { de: 'Rufst du mich heute an?', tr: 'Will you call me today?' },
          ],
          pitfalls: [
            'The prefix goes to the very end, even after a time or a name: Ich rufe heute Abend meine Mutter an.',
            'Some verbs also change their vowel: anfangen → er fängt an, fernsehen → er sieht fern.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Comparing routines',
          register: 'informell',
          lines: [
            { speaker: 'Emma', de: 'Wann stehst du auf?', tr: 'When do you get up?' },
            { speaker: 'Lukas', de: 'Um sechs. Meine Arbeit fängt um sieben an.', tr: 'At six. My work starts at seven.' },
            { speaker: 'Emma', de: 'So früh! Ich stehe erst um acht auf.', tr: 'So early! I only get up at eight.' },
            { speaker: 'Lukas', de: 'Und was machst du am Abend?', tr: 'And what do you do in the evening?' },
            { speaker: 'Emma', de: 'Ich koche, und dann sehe ich fern.', tr: 'I cook, and then I watch TV.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: Annas Tag',
          textDe: 'Anna steht um halb sieben auf. Zuerst frühstückt sie, dann fährt sie mit dem Rad zur Arbeit. Ihre Arbeit fängt um acht an. Nach der Arbeit kauft sie ein und ruft ihre Schwester an. Um elf geht sie schlafen.',
          textTr: 'Anna gets up at half past six. First she has breakfast, then she cycles to work. Her work starts at eight. After work she does the shopping and calls her sister. At eleven she goes to bed.',
          questions: [
            { q: 'Wann steht Anna auf?', a: 'Um halb sieben (6:30).' },
            { q: 'Wann fängt ihre Arbeit an?', a: 'Um acht.' },
            { q: 'Wen ruft sie an?', a: 'Ihre Schwester.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'order', promptMd: '"I get up at seven."', words: ['um', 'auf.', 'Ich', 'sieben', 'stehe'], answer: 'Ich stehe um sieben auf.' },
            { kind: 'order', promptMd: '"I call my mother."', words: ['meine', 'an.', 'rufe', 'Mutter', 'Ich'], answer: 'Ich rufe meine Mutter an.' },
            { kind: 'fill', promptMd: 'Der Film fängt um acht ___. (anfangen)', blanks: [{ answer: 'an' }] },
            { kind: 'fill', promptMd: 'Wir ___ am Samstag ein. (einkaufen)', blanks: [{ answer: 'kaufen' }] },
            { kind: 'fill', promptMd: 'Er ___ am Abend fern. (fernsehen)', blanks: [{ answer: 'sieht' }] },
            {
              kind: 'mc',
              promptMd: '"She gets up early." — which one is correct?',
              options: ['Sie steht früh auf.', 'Sie aufsteht früh.', 'Sie steht auf früh.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"When do you get up?" (informal)', answer: 'Wann stehst du auf', alts: ['Wann stehst du auf?'] },
            { kind: 'tf', textDe: 'Anna steht um halb sieben auf. Ihre Arbeit fängt um acht an.', statement: 'Anna steht um sieben Uhr dreißig auf.', answer: false, explanation: 'halb sieben = 6:30.' },
            { kind: 'mc', promptMd: '🎧 Listen: when does the course start?', audioText: 'Der Kurs fängt um neun Uhr an.', options: ['at nine', 'at half past eight', 'at ten'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Describe your typical weekday from getting up to going to bed with at least four separable verbs.',
          modelPhrases: [
            'Ich stehe um sieben Uhr auf. = I get up at seven.',
            'Meine Arbeit fängt um neun an. = My work starts at nine.',
            'Am Abend rufe ich meine Freundin an. = In the evening I call my girlfriend.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'to get up', back: 'aufstehen — ich stehe … auf' },
            { front: 'to watch TV', back: 'fernsehen — er sieht … fern' },
            { front: 'to call (phone)', back: 'anrufen — ich rufe … an' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Mahlzeit!',
          bodyMd:
            'Around lunchtime colleagues in Austria often greet each other with **Mahlzeit!** — even in the corridor, not only at the table. Many shops close earlier on Saturday than on weekdays and most stay **closed on Sunday**, so people plan their *Einkaufen* for the week.',
        },
        {
          type: 'task',
          instruction: 'Write your daily routine in six sentences with zuerst, dann and at least four separable verbs.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Separable (prefix goes to the end) or not?',
              buckets: ['Separable', 'Not separable'],
              items: [
                { text: 'aufstehen', bucket: 0 },
                { text: 'einkaufen', bucket: 0 },
                { text: 'anrufen', bucket: 0 },
                { text: 'arbeiten', bucket: 1 },
                { text: 'kochen', bucket: 1 },
                { text: 'frühstücken', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "I call my sister."',
              sentence: 'Ich rufe meine Schwester auf.',
              wrongIndex: 4,
              fix: 'an',
              explanation: 'anrufen → Ich rufe … an.',
            },
            {
              kind: 'spot',
              sentence: 'Der Kurs fangt um neun an.',
              wrongIndex: 2,
              fix: 'fängt',
              explanation: 'anfangen changes its vowel: er fängt an.',
            },
            {
              kind: 'spot',
              promptMd: 'Talk about Emma (sie).',
              sentence: 'Sie stehen um acht auf.',
              wrongIndex: 1,
              fix: 'steht',
              explanation: 'sie (she) steht … auf.',
            },
            { kind: 'speak', text: 'Ich stehe um halb sieben auf.', tr: 'I get up at half past six.' },
            { kind: 'speak', text: 'Wann stehst du auf?', tr: 'When do you get up? (informal)', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m04-l3',
      order: 3,
      title: 'Days, Week and How Often',
      canDo: 'I can say on which days and how often I do something, starting the sentence with a time.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'The week',
          items: [
            { de: 'der Montag', tr: 'Monday', pron: 'dair MOHN-tahk', article: 'der' },
            { de: 'der Dienstag', tr: 'Tuesday', pron: 'dair DEENS-tahk', article: 'der' },
            { de: 'der Mittwoch', tr: 'Wednesday', pron: 'dair MIT-vokh', article: 'der' },
            { de: 'der Donnerstag', tr: 'Thursday', pron: 'dair DON-ners-tahk', article: 'der' },
            { de: 'der Freitag', tr: 'Friday', pron: 'dair FRY-tahk', article: 'der' },
            { de: 'der Samstag', tr: 'Saturday', pron: 'dair ZAMS-tahk', article: 'der' },
            { de: 'der Sonntag', tr: 'Sunday', pron: 'dair ZON-tahk', article: 'der' },
            { de: 'das Wochenende', tr: 'the weekend', pron: 'dass VOKH-en-en-duh', article: 'das', plural: 'die Wochenenden' },
            { de: 'morgens', tr: 'in the mornings', pron: 'MOR-gens' },
            { de: 'abends', tr: 'in the evenings', pron: 'AH-bents' },
            { de: 'immer', tr: 'always', pron: 'IM-mer' },
            { de: 'oft', tr: 'often', pron: 'oft' },
            { de: 'manchmal', tr: 'sometimes', pron: 'MANKH-mahl' },
            { de: 'nie', tr: 'never', pron: 'nee' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Time first — the verb stays second',
          explanationMd:
            'English: *On Monday **I work**.* German puts the verb in **second place** no matter what comes first — so the subject moves behind the verb: **Am Montag arbeite ich.** Days take **am** (*am Montag*), the weekend too (*am Wochenende*). Words like **immer, oft, manchmal, nie** usually come right after the verb: *Ich koche oft.*',
          tables: [
            {
              headers: ['1st', 'verb (2nd)', 'rest'],
              rows: [
                ['Ich', 'arbeite', 'am Montag.'],
                ['Am Montag', 'arbeite', 'ich.'],
                ['Abends', 'sehe', 'ich oft fern.'],
                ['Am Wochenende', 'stehe', 'ich spät auf.'],
              ],
            },
          ],
          examples: [
            { de: 'Am Samstag kaufe ich ein.', tr: 'On Saturday I do the shopping.' },
            { de: 'Ich arbeite nie am Sonntag.', tr: 'I never work on Sunday.' },
          ],
          pitfalls: [
            'Not "Am Montag ich arbeite" — after a time word the verb comes immediately.',
            'Days with -s (montags, abends) mean "every Monday, in the evenings": Montags habe ich Kurs.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Finding a time to meet',
          register: 'informell',
          lines: [
            { speaker: 'Anna', de: 'Hast du am Mittwoch Zeit?', tr: 'Are you free on Wednesday?' },
            { speaker: 'Tom', de: 'Nein, am Mittwoch arbeite ich bis sieben.', tr: 'No, on Wednesday I work until seven.' },
            { speaker: 'Anna', de: 'Und am Freitag?', tr: 'And on Friday?' },
            { speaker: 'Tom', de: 'Am Freitag habe ich Zeit. Um sechs?', tr: 'On Friday I’m free. At six?' },
            { speaker: 'Anna', de: 'Super, bis Freitag!', tr: 'Great, see you on Friday!' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: Lenas Woche',
          textDe: 'Montags und mittwochs hat Lena Deutschkurs. Dienstags geht sie oft schwimmen. Am Freitag trifft sie manchmal Freunde. Am Wochenende steht sie spät auf. Am Sonntag arbeitet sie nie.',
          textTr: 'On Mondays and Wednesdays Lena has her German course. On Tuesdays she often goes swimming. On Friday she sometimes meets friends. At the weekend she gets up late. On Sunday she never works.',
          questions: [
            { q: 'Wann hat Lena Deutschkurs?', a: 'Montags und mittwochs.' },
            { q: 'Was macht sie dienstags?', a: 'Sie geht oft schwimmen.' },
            { q: 'Arbeitet sie am Sonntag?', a: 'Nein, nie.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'order', promptMd: '"On Monday I work." — start with "Am Montag".', words: ['ich.', 'Am', 'arbeite', 'Montag'], answer: 'Am Montag arbeite ich.' },
            { kind: 'order', promptMd: '"In the evenings I often watch TV." — start with "Abends".', words: ['oft', 'ich', 'Abends', 'fern.', 'sehe'], answer: 'Abends sehe ich oft fern.' },
            { kind: 'fill', promptMd: '___ Samstag kaufe ich ein.', blanks: [{ answer: 'Am' }] },
            { kind: 'fill', promptMd: 'Am Sonntag ___ ich nie. (arbeiten)', blanks: [{ answer: 'arbeite' }] },
            {
              kind: 'mc',
              promptMd: 'Which sentence is correct?',
              options: ['Am Freitag habe ich Zeit.', 'Am Freitag ich habe Zeit.', 'Am Freitag Zeit habe ich.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"Are you free on Wednesday?" (informal)', answer: 'Hast du am Mittwoch Zeit', alts: ['Hast du am Mittwoch Zeit?'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'immer', right: 'always' },
                { left: 'oft', right: 'often' },
                { left: 'manchmal', right: 'sometimes' },
                { left: 'nie', right: 'never' },
              ],
            },
            { kind: 'tf', textDe: 'Montags und mittwochs hat Lena Deutschkurs.', statement: 'Lena hat dienstags Deutschkurs.', answer: false, explanation: 'Montags und mittwochs.' },
            { kind: 'mc', promptMd: '🎧 Listen: when is Tom free?', audioText: 'Am Freitag habe ich Zeit.', options: ['on Friday', 'on Wednesday', 'at the weekend'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Describe your week: one sentence for three different days, each starting with "Am …", plus one with immer, oft, manchmal or nie.',
          modelPhrases: [
            'Am Montag arbeite ich bis fünf. = On Monday I work until five.',
            'Am Wochenende stehe ich spät auf. = At the weekend I get up late.',
            'Ich koche manchmal am Sonntag. = I sometimes cook on Sunday.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Wednesday', back: 'der Mittwoch' },
            { front: 'at the weekend', back: 'am Wochenende' },
            { front: 'On Monday I work.', back: 'Am Montag arbeite ich.' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Jänner and Feiertage',
          bodyMd:
            'In Austria January is usually **Jänner** (in Germany *Januar*). Austria has several public holidays (**Feiertage**) on which most shops are closed — check the calendar before planning your shopping.',
        },
        {
          type: 'task',
          instruction: 'Write your weekly plan: one sentence per day starting with "Am …" and the verb in second place.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'How often?',
              buckets: ['Often', 'Rarely or never'],
              items: [
                { text: 'immer', bucket: 0 },
                { text: 'oft', bucket: 0 },
                { text: 'jeden Tag', bucket: 0 },
                { text: 'nie', bucket: 1 },
                { text: 'selten', bucket: 1 },
                { text: 'fast nie', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'Talk about yourself (ich).',
              sentence: 'Am Freitag hast ich Zeit.',
              wrongIndex: 2,
              fix: 'habe',
              explanation: 'ich habe — and after "Am Freitag" the verb comes next, then ich.',
            },
            {
              kind: 'spot',
              sentence: 'Ich habe im Freitag Zeit.',
              wrongIndex: 2,
              fix: 'am',
              explanation: 'Days take am: am Freitag.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "At the weekend she gets up late."',
              sentence: 'Am Wochenende steht sie früh auf.',
              wrongIndex: 4,
              fix: 'spät',
              explanation: 'late = spät, early = früh.',
            },
            { kind: 'speak', text: 'Am Freitag habe ich Zeit.', tr: 'On Friday I’m free.' },
            { kind: 'speak', text: 'Hast du am Mittwoch Zeit?', tr: 'Are you free on Wednesday? (informal)', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m04-test',
    title: 'Module 4 Test',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: 'What time is "halb sechs"?', options: ['5:30', '6:30', '6:00'], correctIndex: 0 },
      { kind: 'fill', promptMd: '10:45 = Viertel ___ elf', blanks: [{ answer: 'vor' }] },
      { kind: 'fill', promptMd: 'Ich komme ___ acht Uhr. (at)', blanks: [{ answer: 'um' }] },
      { kind: 'order', promptMd: '"I go shopping on Saturday."', words: ['am', 'ein.', 'kaufe', 'Samstag', 'Ich'], answer: 'Ich kaufe am Samstag ein.' },
      { kind: 'fill', promptMd: 'Wann ___ du auf? (aufstehen)', blanks: [{ answer: 'stehst' }] },
      { kind: 'mc', promptMd: 'Which sentence is correct?', options: ['Am Sonntag schlafe ich lange.', 'Am Sonntag ich schlafe lange.', 'Ich am Sonntag schlafe lange.'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Listen: what time is it?', audioText: 'Es ist Viertel nach neun.', options: ['9:15', '8:45', '9:45'], correctIndex: 0 },
      { kind: 'translate', direction: 'tr-de', prompt: '"What time is it?"', answer: 'Wie spät ist es', alts: ['Wie spät ist es?', 'Wie viel Uhr ist es', 'Wie viel Uhr ist es?'] },
      { kind: 'tf', statement: 'In German timetables 8 p.m. is written as 20 Uhr.', answer: true, explanation: 'Timetables use the 24-hour clock.' },
      {
        kind: 'match',
        promptMd: 'Match each word with its meaning.',
        pairs: [
          { left: 'manchmal', right: 'sometimes' },
          { left: 'das Wochenende', right: 'the weekend' },
          { left: 'aufräumen', right: 'to tidy up' },
          { left: 'der Donnerstag', right: 'Thursday' },
        ],
      },
    ],
  },
};
