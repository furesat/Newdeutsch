import type { Module } from '@/types/content';

// English-medium A1 — Module 9. Written for English speakers: "play football" vs. "do sport"
// (spielen / machen), going "to the cinema" = ins Kino, suggestions with wollen and Lust, and
// the big false friend "muss nicht" (= don't have to, not "must not").
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM09: Module = {
  id: 'en-m09',
  order: 9,
  title: 'Free Time and Hobbies',
  titleDe: 'Freizeit & Hobbys',
  goal: 'I can talk about my hobbies, make and answer suggestions, and say what I can, want to and have to do.',
  icon: 'Music',
  lessons: [
    {
      id: 'en-m09-l1',
      order: 1,
      title: 'Hobbies: spielen, machen, gern',
      canDo: 'I can say what I do in my free time and how often.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Free time',
          items: [
            { de: 'die Freizeit', tr: 'free time', pron: 'dee FRY-tsite', article: 'die' },
            { de: 'das Hobby', tr: 'the hobby', pron: 'dass HOB-bee', article: 'das', plural: 'die Hobbys' },
            { de: 'Fußball spielen', tr: 'to play football', pron: 'FOOS-bal SHPEE-len' },
            { de: 'Gitarre spielen', tr: 'to play the guitar', pron: 'gee-TAR-ruh SHPEE-len' },
            { de: 'Sport machen', tr: 'to do sport, exercise', pron: 'SHPORT MAKH-en' },
            { de: 'schwimmen', tr: 'to swim', pron: 'SHVIM-men' },
            { de: 'lesen', tr: 'to read', pron: 'LAY-zen' },
            { de: 'tanzen', tr: 'to dance', pron: 'TAN-tsen' },
            { de: 'wandern', tr: 'to hike', pron: 'VAN-dern' },
            { de: 'Rad fahren', tr: 'to cycle', pron: 'RAHT fah-ren' },
            { de: 'fotografieren', tr: 'to take photos', pron: 'fo-to-gra-FEE-ren' },
            { de: 'Musik hören', tr: 'to listen to music', pron: 'moo-ZEEK HUR-ren' },
            { de: 'treffen', tr: 'to meet', pron: 'TREF-fen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 spielen or machen? — and lesen, treffen',
          explanationMd:
            'Games and instruments take **spielen**: *Fußball spielen, Gitarre spielen* — when you name a hobby, Germans usually say it **without "the"** (*Ich spiele Gitarre*; *Ich spiele die Gitarre* is also possible). General activity takes **machen**: *Sport machen, Yoga machen*. Some verbs change their vowel with du / er: **lesen → du liest, er liest**; **treffen → du triffst, er trifft**; **fahren → du fährst, er fährt**.',
          tables: [
            {
              headers: ['', 'lesen', 'treffen', 'fahren'],
              rows: [
                ['ich', 'lese', 'treffe', 'fahre'],
                ['du', 'liest', 'triffst', 'fährst'],
                ['er / sie', 'liest', 'trifft', 'fährt'],
                ['wir', 'lesen', 'treffen', 'fahren'],
              ],
            },
          ],
          examples: [
            { de: 'Am Wochenende spiele ich Fußball.', tr: 'At the weekend I play football.' },
            { de: 'Lena liest gern und trifft oft Freunde.', tr: 'Lena likes reading and often meets friends.' },
          ],
          pitfalls: [
            'Not "Ich mache Gitarre" — instruments and games take spielen.',
            '"hören" = to listen to: Ich höre Musik (no extra word for "to").',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Getting to know a new colleague',
          register: 'informell',
          lines: [
            { speaker: 'Anna', de: 'Was machst du in deiner Freizeit?', tr: 'What do you do in your free time?' },
            { speaker: 'Lukas', de: 'Ich spiele Gitarre und gehe oft wandern.', tr: 'I play the guitar and often go hiking.' },
            { speaker: 'Anna', de: 'Wandern? Ich auch! Wo wanderst du?', tr: 'Hiking? Me too! Where do you hike?' },
            { speaker: 'Lukas', de: 'Meistens in den Bergen bei Salzburg. Und du, machst du Sport?', tr: 'Mostly in the mountains near Salzburg. And you, do you do sport?' },
            { speaker: 'Anna', de: 'Ja, ich schwimme zweimal pro Woche.', tr: 'Yes, I swim twice a week.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading',
          textDe: 'Tom hat viele Hobbys. Am Montag spielt er Tennis, am Mittwoch macht er Yoga. Er liest gern Krimis und hört viel Musik. Am Wochenende fährt er Rad oder trifft Freunde.',
          textTr: 'Tom has many hobbies. On Monday he plays tennis, on Wednesday he does yoga. He likes reading crime novels and listens to a lot of music. At the weekend he cycles or meets friends.',
          questions: [
            { q: 'Was macht Tom am Mittwoch?', a: 'Yoga.' },
            { q: 'Was liest er gern?', a: 'Krimis.' },
            { q: 'Was macht er am Wochenende?', a: 'Er fährt Rad oder trifft Freunde.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Ich ___ gern Fußball. (spielen)', blanks: [{ answer: 'spiele' }] },
            { kind: 'fill', promptMd: 'Er ___ ein Buch. (lesen)', blanks: [{ answer: 'liest' }] },
            { kind: 'fill', promptMd: 'Du ___ oft Freunde. (treffen)', blanks: [{ answer: 'triffst' }] },
            { kind: 'fill', promptMd: 'Wir ___ Sport. (machen)', blanks: [{ answer: 'machen' }] },
            {
              kind: 'mc',
              promptMd: '"I play the piano." — which one is correct?',
              options: ['Ich spiele Klavier.', 'Ich spielen Klavier.', 'Ich mache Klavier.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"What do you do in your free time?" (informal)', answer: 'Was machst du in deiner Freizeit', alts: ['Was machst du in deiner Freizeit?', 'Was machst du in der Freizeit?'] },
            {
              kind: 'match',
              promptMd: 'Match each activity with its meaning.',
              pairs: [
                { left: 'wandern', right: 'to hike' },
                { left: 'Rad fahren', right: 'to cycle' },
                { left: 'Musik hören', right: 'to listen to music' },
                { left: 'treffen', right: 'to meet' },
              ],
            },
            { kind: 'tf', textDe: 'Am Montag spielt Tom Tennis, am Mittwoch macht er Yoga.', statement: 'Tom spielt am Mittwoch Tennis.', answer: false, explanation: 'Am Montag Tennis, am Mittwoch Yoga.' },
            { kind: 'mc', promptMd: '🎧 Listen: what does the speaker do at the weekend?', audioText: 'Am Wochenende gehe ich wandern.', options: ['goes hiking', 'plays football', 'reads'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Talk about three hobbies: what you do, how often and with whom.',
          modelPhrases: [
            'Ich spiele zweimal pro Woche Tennis. = I play tennis twice a week.',
            'Am Wochenende gehe ich oft wandern. = At the weekend I often go hiking.',
            'Ich lese gern Krimis. = I like reading crime novels.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'to play the guitar', back: 'Gitarre spielen' },
            { front: 'to do sport', back: 'Sport machen' },
            { front: 'he reads', back: 'er liest' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Berge, Seen und Vereine',
          bodyMd:
            'Many Austrians spend their free time outdoors: **wandern** in summer, **Ski fahren** in winter, swimming in lakes. A lot of leisure life happens in a **Verein** (club) — football, music, hiking or the local fire brigade. Joining one is a good way to meet people and practise German.',
        },
        {
          type: 'task',
          instruction: 'Write five sentences about your week: one hobby per day, with spielen, machen or another verb.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'spielen or machen?',
              buckets: ['spielen', 'machen'],
              items: [
                { text: 'Fußball', bucket: 0 },
                { text: 'Gitarre', bucket: 0 },
                { text: 'Tennis', bucket: 0 },
                { text: 'Sport', bucket: 1 },
                { text: 'Yoga', bucket: 1 },
                { text: 'eine Pause', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Ich mache gern Fußball.',
              wrongIndex: 1,
              fix: 'spiele',
              explanation: 'Games take spielen: Ich spiele gern Fußball.',
            },
            {
              kind: 'spot',
              promptMd: 'Talk about Lena (sie).',
              sentence: 'Lena lest jeden Abend ein Buch.',
              wrongIndex: 1,
              fix: 'liest',
              explanation: 'lesen changes its vowel: sie liest.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "He meets friends."',
              sentence: 'Er treffst Freunde.',
              wrongIndex: 1,
              fix: 'trifft',
              explanation: 'treffen: er trifft.',
            },
            { kind: 'speak', text: 'Ich spiele Gitarre und gehe oft wandern.', tr: 'I play the guitar and often go hiking.' },
            { kind: 'speak', text: 'Was machst du in deiner Freizeit?', tr: 'What do you do in your free time? (informal)', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m09-l2',
      order: 2,
      title: 'Making Plans: ins Kino, Lust, wollen',
      canDo: 'I can suggest an activity, accept or decline, and agree on a time.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Going out',
          items: [
            { de: 'das Kino', tr: 'the cinema', pron: 'dass KEE-noh', article: 'das', plural: 'die Kinos' },
            { de: 'das Theater', tr: 'the theatre', pron: 'dass teh-AH-ter', article: 'das', plural: 'die Theater' },
            { de: 'das Konzert', tr: 'the concert', pron: 'dass kon-TSAIRT', article: 'das', plural: 'die Konzerte' },
            { de: 'das Schwimmbad', tr: 'the swimming pool', pron: 'dass SHVIM-baht', article: 'das', plural: 'die Schwimmbäder' },
            { de: 'die Party', tr: 'the party', pron: 'dee PAR-tee', article: 'die', plural: 'die Partys' },
            { de: 'Lust haben', tr: 'to feel like (doing something)', pron: 'LOOST HAH-ben' },
            { de: 'Zeit haben', tr: 'to be free, have time', pron: 'TSITE HAH-ben' },
            { de: 'Gute Idee!', tr: 'Good idea!', pron: 'GOO-tuh ee-DAY' },
            { de: 'leider', tr: 'unfortunately', pron: 'LY-der' },
            { de: 'Schade!', tr: 'What a pity!', pron: 'SHAH-duh' },
            { de: 'vielleicht', tr: 'maybe, perhaps', pron: 'fee-LYKHT' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "to the cinema" = ins Kino',
          explanationMd:
            'For going **into** a building for an event German uses **in** + accusative: **in das → ins** (*ins Kino, ins Theater, ins Konzert, ins Schwimmbad*), **in die** (*in die Disko*). To suggest something: **Wollen wir ins Kino gehen?** (Shall we go to the cinema?) — the verb **gehen** goes to the end. Or ask: **Hast du Lust auf Kino?** (Do you feel like the cinema?)',
          tables: [
            {
              headers: ['Suggest', 'Accept', 'Decline'],
              rows: [
                ['Wollen wir ins Kino gehen?', 'Ja, gern! / Gute Idee!', 'Leider habe ich keine Zeit.'],
                ['Hast du Lust auf ein Konzert?', 'Super, ich komme mit!', 'Schade, ich kann nicht.'],
                ['Gehen wir am Freitag schwimmen?', 'Okay, um wie viel Uhr?', 'Vielleicht am Samstag?'],
              ],
            },
          ],
          examples: [
            { de: 'Wollen wir am Samstag ins Theater gehen?', tr: 'Shall we go to the theatre on Saturday?' },
            { de: 'Hast du heute Abend Lust auf Pizza?', tr: 'Do you feel like pizza tonight?' },
          ],
          pitfalls: [
            'zum Kino would mean "to the cinema building (and wait outside)"; for watching a film say ins Kino.',
            'wollen: ich will, du willst, er will, wir wollen — "ich will" does not mean "I will" (future)!',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Planning the evening by phone',
          register: 'informell',
          lines: [
            { speaker: 'Emma', de: 'Hast du heute Abend Zeit?', tr: 'Are you free this evening?' },
            { speaker: 'Tom', de: 'Ja. Was wollen wir machen?', tr: 'Yes. What shall we do?' },
            { speaker: 'Emma', de: 'Wollen wir ins Kino gehen? Es gibt einen neuen Film.', tr: 'Shall we go to the cinema? There’s a new film.' },
            { speaker: 'Tom', de: 'Gute Idee! Um wie viel Uhr?', tr: 'Good idea! At what time?' },
            { speaker: 'Emma', de: 'Um acht. Treffen wir uns vor dem Kino?', tr: 'At eight. Shall we meet in front of the cinema?' },
            { speaker: 'Tom', de: 'Okay, bis dann!', tr: 'Okay, see you then!' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Wollen wir ___ Kino gehen?', blanks: [{ answer: 'ins' }] },
            { kind: 'fill', promptMd: 'Hast du Lust ___ ein Konzert?', blanks: [{ answer: 'auf' }] },
            { kind: 'fill', promptMd: '___ du heute Abend mitkommen? (wollen)', blanks: [{ answer: 'Willst' }] },
            { kind: 'order', promptMd: '"Shall we go to the theatre?"', words: ['ins', 'wir', 'gehen?', 'Wollen', 'Theater'], answer: 'Wollen wir ins Theater gehen?' },
            {
              kind: 'mc',
              promptMd: 'Which answer declines politely?',
              options: ['Leider habe ich keine Zeit.', 'Gute Idee!', 'Ja, gern!'],
              correctIndex: 0,
            },
            {
              kind: 'mc',
              promptMd: 'What does "Ich will schwimmen" mean?',
              options: ['I want to swim.', 'I will swim (future).', 'I must swim.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"Are you free this evening?" (informal)', answer: 'Hast du heute Abend Zeit', alts: ['Hast du heute Abend Zeit?'] },
            {
              kind: 'match',
              promptMd: 'Match each phrase with its meaning.',
              pairs: [
                { left: 'Schade!', right: 'What a pity!' },
                { left: 'leider', right: 'unfortunately' },
                { left: 'vielleicht', right: 'maybe' },
                { left: 'Gute Idee!', right: 'Good idea!' },
              ],
            },
            { kind: 'mc', promptMd: '🎧 Listen: where do they want to go?', audioText: 'Wollen wir am Samstag ins Schwimmbad gehen?', options: ['to the swimming pool', 'to the cinema', 'to a concert'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Invite a friend to two different activities; accept one invitation and decline another politely.',
          modelPhrases: [
            'Wollen wir am Freitag ins Kino gehen? = Shall we go to the cinema on Friday?',
            'Gute Idee! Um wie viel Uhr? = Good idea! At what time?',
            'Schade, am Sonntag habe ich leider keine Zeit. = What a pity, unfortunately I’m not free on Sunday.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'to the cinema', back: 'ins Kino' },
            { front: 'Shall we …?', back: 'Wollen wir …?' },
            { front: 'Do you feel like …?', back: 'Hast du Lust auf …?' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Ausgehen in Österreich',
          bodyMd:
            'Austrian cities have a lively cultural life — theatre, concerts and opera, but also small **Beisl** (traditional pubs) and, in summer, open-air cinema. If you are invited, being on time is appreciated; for a dinner invitation people often bring something small like flowers or a bottle of wine.',
        },
        {
          type: 'task',
          instruction: 'Write a short chat message inviting a friend to an event: what, where, when — and suggest a meeting point.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Yes or no?',
              buckets: ['Accept', 'Decline'],
              items: [
                { text: 'Ja, gern!', bucket: 0 },
                { text: 'Gute Idee!', bucket: 0 },
                { text: 'Super, ich komme mit.', bucket: 0 },
                { text: 'Leider kann ich nicht.', bucket: 1 },
                { text: 'Ich habe keine Zeit.', bucket: 1 },
                { text: 'Schade, heute nicht.', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Wollen wir in Kino gehen?',
              wrongIndex: 2,
              fix: 'ins',
              explanation: 'in das Kino → ins Kino.',
            },
            {
              kind: 'spot',
              promptMd: 'Ask a friend.',
              sentence: 'Wollst du mitkommen?',
              wrongIndex: 0,
              fix: 'Willst',
              explanation: 'wollen: du willst.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "Do you feel like a concert?"',
              sentence: 'Hast du Zeit auf ein Konzert?',
              wrongIndex: 2,
              fix: 'Lust',
              explanation: 'to feel like = Lust haben auf …',
            },
            { kind: 'speak', text: 'Wollen wir am Freitag ins Kino gehen?', tr: 'Shall we go to the cinema on Friday?' },
            { kind: 'speak', text: 'Hast du heute Abend Zeit?', tr: 'Are you free this evening? (informal)', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m09-l3',
      order: 3,
      title: 'Can, Must, May: Modal Verbs',
      canDo: 'I can say what I can, must, may and don’t have to do.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Modal verbs and more',
          items: [
            { de: 'können', tr: 'can, to be able to', pron: 'KUR-nen' },
            { de: 'müssen', tr: 'must, to have to', pron: 'MEW-sen' },
            { de: 'dürfen', tr: 'may, to be allowed to', pron: 'DEWR-fen' },
            { de: 'wollen', tr: 'to want to', pron: 'VOL-len' },
            { de: 'gut', tr: 'well (with a verb)', pron: 'goot' },
            { de: 'heute', tr: 'today', pron: 'HOY-tuh' },
            { de: 'morgen', tr: 'tomorrow', pron: 'MOR-gen' },
            { de: 'leise', tr: 'quiet(ly)', pron: 'LY-zuh' },
            { de: 'rauchen', tr: 'to smoke', pron: 'ROW-khen' },
            { de: 'parken', tr: 'to park', pron: 'PAR-ken' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Modal verbs — and the "must not" trap',
          explanationMd:
            'Modal verbs work like in English — **modal in second place, main verb at the end** in the infinitive: *Ich **kann** gut **schwimmen**.* Watch out: **müssen nicht** means **"don’t have to"**, NOT "must not"! *Du musst nicht kommen* = You don’t have to come. "You must not …" is **nicht dürfen**: *Hier darf man nicht rauchen* = You mustn’t smoke here.',
          tables: [
            {
              headers: ['', 'können', 'müssen', 'dürfen', 'wollen'],
              rows: [
                ['ich', 'kann', 'muss', 'darf', 'will'],
                ['du', 'kannst', 'musst', 'darfst', 'willst'],
                ['er / sie', 'kann', 'muss', 'darf', 'will'],
                ['wir / Sie', 'können', 'müssen', 'dürfen', 'wollen'],
              ],
            },
          ],
          examples: [
            { de: 'Morgen muss ich arbeiten, aber am Sonntag muss ich nicht arbeiten.', tr: 'Tomorrow I have to work, but on Sunday I don’t have to work.' },
            { de: 'Hier darf man nicht parken.', tr: 'You mustn’t park here.' },
          ],
          pitfalls: [
            'ich/er forms have no ending: ich kann, er muss, sie darf, er will.',
            '"man" = you / one (people in general): Hier darf man nicht rauchen.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'At the swimming pool',
          register: 'informell',
          lines: [
            { speaker: 'Lena', de: 'Kannst du gut schwimmen?', tr: 'Can you swim well?' },
            { speaker: 'Jonas', de: 'Ja, aber ich muss heute früh nach Hause.', tr: 'Yes, but I have to go home early today.' },
            { speaker: 'Lena', de: 'Darf man hier eigentlich springen?', tr: 'Are you actually allowed to jump here?' },
            { speaker: 'Jonas', de: 'Nein, hier darf man nicht springen. Das steht da.', tr: 'No, you mustn’t jump here. It says so there.' },
            { speaker: 'Lena', de: 'Okay. Und morgen? Musst du arbeiten?', tr: 'Okay. And tomorrow? Do you have to work?' },
            { speaker: 'Jonas', de: 'Nein, morgen muss ich nicht arbeiten!', tr: 'No, tomorrow I don’t have to work!' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: Hausordnung Schwimmbad',
          textDe: 'Im Schwimmbad darf man nicht rauchen. Kinder unter 10 Jahren dürfen nur mit Erwachsenen ins Wasser. Man muss vor dem Schwimmen duschen. Den Eintritt muss man nicht bar zahlen — Kartenzahlung ist möglich.',
          textTr: 'You mustn’t smoke in the swimming pool. Children under 10 may only go into the water with adults. You have to shower before swimming. You don’t have to pay the entrance fee in cash — card payment is possible.',
          questions: [
            { q: 'Darf man im Schwimmbad rauchen?', a: 'Nein.' },
            { q: 'Was muss man vor dem Schwimmen machen?', a: 'Duschen.' },
            { q: 'Muss man bar zahlen?', a: 'Nein, Kartenzahlung ist möglich.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Ich ___ gut tanzen. (können)', blanks: [{ answer: 'kann' }] },
            { kind: 'fill', promptMd: '___ du morgen arbeiten? (müssen)', blanks: [{ answer: 'Musst' }] },
            { kind: 'fill', promptMd: 'Hier ___ man nicht rauchen. (dürfen)', blanks: [{ answer: 'darf' }] },
            { kind: 'order', promptMd: '"I can swim well."', words: ['gut', 'Ich', 'schwimmen.', 'kann'], answer: 'Ich kann gut schwimmen.' },
            {
              kind: 'mc',
              promptMd: 'What does "Du musst nicht kommen" mean?',
              options: ['You don’t have to come.', 'You mustn’t come.', 'You can’t come.'],
              correctIndex: 0,
            },
            {
              kind: 'mc',
              promptMd: '"You mustn’t park here." — which one is correct?',
              options: ['Hier darf man nicht parken.', 'Hier muss man nicht parken.', 'Hier kann man parken.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"Tomorrow I have to work."', answer: 'Morgen muss ich arbeiten', alts: ['Morgen muss ich arbeiten.', 'Ich muss morgen arbeiten', 'Ich muss morgen arbeiten.'] },
            { kind: 'tf', textDe: 'Man muss vor dem Schwimmen duschen.', statement: 'Duschen ist im Schwimmbad verboten.', answer: false, explanation: 'Man muss duschen — it is required.' },
            { kind: 'mc', promptMd: '🎧 Listen: what is not allowed?', audioText: 'Hier darf man nicht springen.', options: ['jumping', 'swimming', 'smoking'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Say two things you can do well, one thing you have to do tomorrow, and one thing you don’t have to do at the weekend.',
          modelPhrases: [
            'Ich kann gut kochen. = I can cook well.',
            'Morgen muss ich früh aufstehen. = Tomorrow I have to get up early.',
            'Am Sonntag muss ich nicht arbeiten. = On Sunday I don’t have to work.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'You don’t have to come.', back: 'Du musst nicht kommen.' },
            { front: 'You mustn’t smoke here.', back: 'Hier darf man nicht rauchen.' },
            { front: 'I can swim well.', back: 'Ich kann gut schwimmen.' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Rules and signs',
          bodyMd:
            'Signs often use **verboten** (forbidden) or **Bitte nicht …** (please don’t …): *Rauchen verboten*, *Bitte nicht füttern*. Quiet hours (**Ruhezeiten**) are common in apartment buildings and on Sundays — the exact rules depend on the house rules and the local authority.',
        },
        {
          type: 'task',
          instruction: 'Write five rules for your home or workplace with "man muss", "man darf (nicht)" and "man muss nicht".',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Not allowed or not necessary?',
              buckets: ['Not allowed (mustn’t)', 'Not necessary (don’t have to)'],
              items: [
                { text: 'Hier darf man nicht rauchen.', bucket: 0 },
                { text: 'Du darfst nicht parken.', bucket: 0 },
                { text: 'Man darf nicht springen.', bucket: 0 },
                { text: 'Du musst nicht kommen.', bucket: 1 },
                { text: 'Man muss nicht bar zahlen.', bucket: 1 },
                { text: 'Am Sonntag muss ich nicht arbeiten.', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "You mustn’t park here."',
              sentence: 'Hier muss man nicht parken.',
              wrongIndex: 1,
              fix: 'darf',
              explanation: 'mustn’t = nicht dürfen; muss nicht = don’t have to.',
            },
            {
              kind: 'spot',
              sentence: 'Ich kann gut schwimme.',
              wrongIndex: 3,
              fix: 'schwimmen',
              explanation: 'After a modal verb: infinitive at the end — schwimmen.',
            },
            {
              kind: 'spot',
              promptMd: 'Talk about Tom (er).',
              sentence: 'Tom musst morgen arbeiten.',
              wrongIndex: 1,
              fix: 'muss',
              explanation: 'er muss — no ending.',
            },
            { kind: 'speak', text: 'Am Sonntag muss ich nicht arbeiten.', tr: 'On Sunday I don’t have to work.' },
            { kind: 'speak', text: 'Hier darf man nicht rauchen.', tr: 'You mustn’t smoke here.', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m09-test',
    title: 'Module 9 Test',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Ich ___ Tennis. (spielen)', blanks: [{ answer: 'spiele' }] },
      { kind: 'fill', promptMd: 'Lena ___ gern Bücher. (lesen)', blanks: [{ answer: 'liest' }] },
      { kind: 'mc', promptMd: '"I play the guitar."', options: ['Ich spiele Gitarre.', 'Ich spielt Gitarre.', 'Ich mache Gitarre.'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Wollen wir ___ Theater gehen?', blanks: [{ answer: 'ins' }] },
      { kind: 'order', promptMd: '"Shall we go swimming?"', words: ['schwimmen', 'wir', 'Wollen', 'gehen?'], answer: 'Wollen wir schwimmen gehen?' },
      { kind: 'mc', promptMd: '"Ich muss nicht arbeiten." means …', options: ['I don’t have to work.', 'I mustn’t work.', 'I can’t work.'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Hier ___ man nicht rauchen. (dürfen)', blanks: [{ answer: 'darf' }] },
      { kind: 'mc', promptMd: '🎧 Listen: why can’t the speaker come?', audioText: 'Leider kann ich nicht, ich muss arbeiten.', options: ['has to work', 'is ill', 'has no money'], correctIndex: 0 },
      { kind: 'tf', statement: '"Ich will" means "I will" (future).', answer: false, explanation: 'Ich will = I want.' },
      {
        kind: 'match',
        promptMd: 'Match each word with its meaning.',
        pairs: [
          { left: 'wandern', right: 'to hike' },
          { left: 'Lust haben', right: 'to feel like' },
          { left: 'dürfen', right: 'to be allowed to' },
          { left: 'das Kino', right: 'the cinema' },
        ],
      },
    ],
  },
};
