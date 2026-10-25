import type { Module } from '@/types/content';

// English-medium A1 — Module 14. Mixed review of the whole A1 course for English speakers
// (verb second, der/die/das + accusative, modal + infinitive at the end, Perfekt, prepositions of
// time) and an introduction to the four parts of an A1 exam with useful exam phrases.
// Exam details (scoring, fees, recognition) change — learners are sent to the official pages.
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM14: Module = {
  id: 'en-m14',
  order: 14,
  title: 'Review and Exam Practice',
  titleDe: 'Wiederholung & Prüfung',
  goal: 'I can use the A1 grammar in mixed tasks and I know the four parts of an A1 exam.',
  icon: 'GraduationCap',
  lessons: [
    {
      id: 'en-m14-l1',
      order: 1,
      title: 'A1 Grammar Check',
      canDo: 'I can apply the main A1 grammar rules in mixed exercises.',
      estMinutes: 12,
      blocks: [
        {
          type: 'grammar',
          title: '🟦 The A1 checklist — five rules English speakers forget',
          explanationMd:
            '1. **Verb second**: whatever comes first, the verb is in position 2 — *Heute **gehe** ich ins Kino.* 2. **Two verbs → the second goes to the end**: modal + infinitive (*Ich **muss** heute **arbeiten***), Perfekt (*Ich **habe** Pizza **gegessen***), separable verbs (*Ich **rufe** dich **an***). 3. **der/die/das** — learn every noun with its article; only **der → den** changes in the accusative (*Ich habe **einen** Bruder*). 4. **Questions without "do"**: *Wohnst du in Wien?* 5. **Time words**: **um** + clock, **am** + day/date, **im** + month/season.',
          tables: [
            {
              headers: ['Rule', 'Example'],
              rows: [
                ['verb second', 'Am Montag fahre ich nach Linz.'],
                ['modal + infinitive at the end', 'Kannst du mir helfen?'],
                ['Perfekt with haben / sein', 'Ich habe gekocht. / Ich bin gefahren.'],
                ['accusative der → den', 'Ich sehe den Bus.'],
                ['um / am / im', 'um 8 Uhr, am Freitag, im Juli'],
              ],
            },
          ],
          examples: [
            { de: 'Morgen kann ich leider nicht kommen.', tr: 'Unfortunately I can’t come tomorrow.' },
            { de: 'Gestern bin ich zu Hause geblieben und habe gelesen.', tr: 'Yesterday I stayed at home and read.' },
          ],
          pitfalls: [
            'After "und", "aber", "oder" the word order does not change: … und ich gehe nach Hause.',
            'After "weil" and "wenn" the verb goes to the end: …, weil ich müde bin.',
          ],
        },
        {
          type: 'reading',
          title: 'Reading: an e-mail',
          textDe: 'Hallo Tom, wie geht es dir? Ich wohne jetzt in Graz und arbeite in einem Hotel. Am Wochenende habe ich meine Eltern besucht. Nächsten Samstag möchte ich ins Konzert gehen. Hast du Zeit? Das Konzert beginnt um acht Uhr. Wir können uns um halb acht vor dem Theater treffen. Viele Grüße, Lena',
          textTr: 'Hi Tom, how are you? I live in Graz now and work in a hotel. At the weekend I visited my parents. Next Saturday I’d like to go to a concert. Are you free? The concert starts at eight o’clock. We can meet at half past seven in front of the theatre. Best wishes, Lena',
          questions: [
            { q: 'Wo arbeitet Lena?', a: 'In einem Hotel in Graz.' },
            { q: 'Was hat sie am Wochenende gemacht?', a: 'Sie hat ihre Eltern besucht.' },
            { q: 'Wann und wo treffen sie sich?', a: 'Um halb acht vor dem Theater.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Mixed practice (all topics)',
          items: [
            { kind: 'fill', promptMd: 'Ich ___ Tom. (heißen)', blanks: [{ answer: 'heiße' }] },
            { kind: 'fill', promptMd: 'Woher ___ du? (kommen)', blanks: [{ answer: 'kommst' }] },
            { kind: 'fill', promptMd: 'Ich habe ___ Bruder und eine Schwester. (a)', blanks: [{ answer: 'einen' }] },
            { kind: 'fill', promptMd: 'Der Film beginnt ___ acht Uhr.', blanks: [{ answer: 'um' }] },
            { kind: 'fill', promptMd: 'Ich ___ heute lange arbeiten. (müssen)', blanks: [{ answer: 'muss' }] },
            { kind: 'fill', promptMd: 'Wir ___ nach Salzburg gefahren. (sein)', blanks: [{ answer: 'sind' }] },
            {
              kind: 'mc',
              promptMd: 'Which sentence is correct?',
              options: ['Heute gehe ich ins Kino.', 'Heute ich gehe ins Kino.', 'Heute ins Kino ich gehe.'],
              correctIndex: 0,
            },
            {
              kind: 'mc',
              promptMd: '"Do you live in Vienna?"',
              options: ['Wohnst du in Wien?', 'Tust du in Wien wohnen?', 'Du wohnst in Wien?'],
              correctIndex: 0,
              explanation: 'No "do" in German questions: the verb comes first.',
            },
            { kind: 'order', promptMd: '"Can you help me?" (informal)', words: ['helfen?', 'Kannst', 'mir', 'du'], answer: 'Kannst du mir helfen?' },
            { kind: 'order', promptMd: '"I get up at seven."', words: ['auf.', 'Ich', 'um', 'sieben', 'stehe'], answer: 'Ich stehe um sieben auf.' },
            { kind: 'translate', direction: 'tr-de', prompt: '"I would like a coffee, please."', answer: 'Ich hätte gern einen Kaffee, bitte', alts: ['Ich hätte gern einen Kaffee, bitte.', 'Ich möchte einen Kaffee, bitte.', 'Ich möchte einen Kaffee, bitte', 'Einen Kaffee, bitte.'] },
            {
              kind: 'match',
              promptMd: 'Match the false friends with their real meaning.',
              pairs: [
                { left: 'bekommen', right: 'to get, to receive' },
                { left: 'das Gift', right: 'poison' },
                { left: 'also', right: 'so, therefore' },
                { left: 'will (ich will)', right: 'want (I want)' },
              ],
            },
            { kind: 'tf', textDe: 'Das Konzert beginnt um acht Uhr.', statement: 'Lena und Tom treffen sich um acht Uhr.', answer: false, explanation: 'They meet at half past seven (um halb acht).' },
            { kind: 'mc', promptMd: '🎧 Listen: what does the speaker have to do?', audioText: 'Ich kann heute nicht kommen, ich muss arbeiten.', options: ['work', 'go shopping', 'see a doctor'], correctIndex: 0 },
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'verb position in a main clause', back: 'position 2 — Heute gehe ich …' },
            { front: 'I have to work today.', back: 'Ich muss heute arbeiten.' },
            { front: 'at 8 / on Monday / in July', back: 'um 8 / am Montag / im Juli' },
          ],
        },
        {
          type: 'task',
          instruction: 'Go back to the module where you scored lowest in the module tests and repeat its practice block. Then write five sentences, one for each rule in the checklist.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'What stands at the end of the sentence?',
              buckets: ['infinitive (modal verb)', 'participle (Perfekt)', 'separable prefix'],
              items: [
                { text: 'Ich kann gut schwimmen.', bucket: 0 },
                { text: 'Wir müssen heute arbeiten.', bucket: 0 },
                { text: 'Ich habe Pizza gegessen.', bucket: 1 },
                { text: 'Sie ist nach Wien gefahren.', bucket: 1 },
                { text: 'Ich stehe um sieben auf.', bucket: 2 },
                { text: 'Ich rufe dich morgen an.', bucket: 2 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Der Kurs beginnt am acht Uhr.',
              wrongIndex: 3,
              fix: 'um',
              explanation: 'Clock time takes um: um acht Uhr (am + day).',
            },
            {
              kind: 'spot',
              sentence: 'Ich kann heute nicht komme.',
              wrongIndex: 4,
              fix: 'kommen',
              explanation: 'Modal verb + infinitive at the end: kommen.',
            },
            {
              kind: 'spot',
              sentence: 'Ich habe ein Bruder in London.',
              wrongIndex: 2,
              fix: 'einen',
              explanation: 'der Bruder → accusative einen Bruder.',
            },
            { kind: 'speak', text: 'Heute muss ich lange arbeiten.', tr: 'Today I have to work late.' },
            { kind: 'speak', text: 'Am Wochenende bin ich nach Wien gefahren.', tr: 'At the weekend I went to Vienna.', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m14-l2',
      order: 2,
      title: 'Getting Ready for the A1 Exam',
      canDo: 'I know the four parts of an A1 exam and can use set phrases for writing and speaking.',
      estMinutes: 12,
      blocks: [
        {
          type: 'grammar',
          title: '📝 The four parts of an A1 exam',
          explanationMd:
            'A1 exams such as the Goethe-Zertifikat A1 (Start Deutsch 1) or the ÖSD A1 have **four parts**: **Hören** (listening), **Lesen** (reading), **Schreiben** (writing) and **Sprechen** (speaking). Scoring, fees, dates and which exam an office accepts can change — **check the official pages** of the exam provider and of the office that asks for the certificate. For a full practice run use the app’s **Exam** tab (Goethe A1 mock tests).',
          tables: [
            {
              headers: ['Part', 'German', 'Typical tasks'],
              rows: [
                ['Listening', 'Hören', 'announcements, phone messages, short dialogues'],
                ['Reading', 'Lesen', 'adverts, signs, short e-mails (richtig/falsch, a/b)'],
                ['Writing', 'Schreiben', 'fill in a form + a short message (~30 words)'],
                ['Speaking', 'Sprechen', 'introduce yourself, ask and answer, make a request'],
              ],
            },
          ],
          examples: [
            { de: 'Können Sie das bitte wiederholen?', tr: 'Could you repeat that, please?' },
            { de: 'Wie bitte? Ich habe das nicht verstanden.', tr: 'Pardon? I didn’t understand that.' },
            { de: 'Wie schreibt man das?', tr: 'How do you spell that?' },
          ],
          pitfalls: [
            'In the writing task answer every point in the instructions — a missing point costs more than a small grammar mistake.',
            'Start and end the message: Liebe Anna / Lieber Tom … Viele Grüße.',
          ],
        },
        {
          type: 'reading',
          title: 'Writing — a model message',
          textDe: 'Liebe Anna, vielen Dank für die Einladung zu deiner Party! Leider kann ich am Samstag nicht kommen, ich muss arbeiten. Können wir uns am Sonntag treffen? Ich habe am Nachmittag Zeit. Viele Grüße, Tom',
          textTr: 'Dear Anna, thank you very much for the invitation to your party! Unfortunately I can’t come on Saturday, I have to work. Can we meet on Sunday? I’m free in the afternoon. Best wishes, Tom',
          questions: [
            { q: 'Which three points does Tom answer?', a: 'He thanks Anna, says why he can’t come, and suggests another day.' },
            { q: 'How does the message start and end?', a: 'Liebe Anna … Viele Grüße, Tom.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Speaking part 1 — introduce yourself: name, age, country, where you live, languages, job, hobby.',
          modelPhrases: [
            'Ich heiße Emma und ich bin 29 Jahre alt. = My name is Emma and I’m 29 years old.',
            'Ich komme aus England und wohne jetzt in Salzburg. = I’m from England and now live in Salzburg.',
            'Ich spreche Englisch und ein bisschen Deutsch. = I speak English and a little German.',
            'Ich bin Lehrerin. In meiner Freizeit wandere ich gern. = I’m a teacher. In my free time I like hiking.',
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'ÖIF integration exam',
          bodyMd:
            'In Austria, residence and citizenship procedures often ask for an exam from the **ÖIF** (Österreichischer Integrationsfonds). The ÖIF integration exam also tests **values and orientation knowledge** (*Werte- und Orientierungswissen*). Which level and which certificate you need depends on your procedure — check the ÖIF website and the office handling your case.',
        },
        {
          type: 'exercise',
          title: 'Exam-style mini test',
          items: [
            { kind: 'mc', promptMd: '🎧 Listen: which platform does the train leave from?', audioText: 'Achtung! Der Zug nach Linz fährt heute von Gleis vier ab.', options: ['platform 4', 'platform 14', 'platform 40'], correctIndex: 0 },
            { kind: 'mc', promptMd: '🎧 Listen: where is Jonas waiting?', audioText: 'Hallo Anna, hier ist Jonas. Ich warte vor dem Bahnhof, nicht im Café. Bis gleich!', options: ['in front of the station', 'in the café', 'at home'], correctIndex: 0 },
            { kind: 'mc', promptMd: '🎧 Listen: when is the surgery open?', audioText: 'Die Praxis ist heute nur am Vormittag geöffnet.', options: ['only in the morning', 'only in the afternoon', 'all day'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Öffnungszeiten: Montag bis Freitag 9–18 Uhr, Samstag 9–12 Uhr, Sonntag geschlossen.', statement: 'Das Geschäft ist am Sonntag geöffnet.', answer: false, explanation: 'Sonntag geschlossen = closed on Sunday.' },
            { kind: 'tf', textDe: 'Der Deutschkurs beginnt am Dienstag um 18 Uhr in Raum 3.', statement: 'Der Kurs ist am Abend.', answer: true, explanation: '18 Uhr = 6 pm.' },
            {
              kind: 'mc',
              promptMd: 'A form asks for "Familienstand". What do you write?',
              options: ['ledig / verheiratet', 'England', 'Englisch'],
              correctIndex: 0,
              explanation: 'Familienstand = marital status (single / married).',
            },
            {
              kind: 'mc',
              promptMd: 'In the speaking test you did not understand the question. What do you say?',
              options: ['Können Sie die Frage bitte wiederholen?', 'Ich bin müde.', 'Das kostet zehn Euro.'],
              correctIndex: 0,
            },
            { kind: 'order', promptMd: '"Could you open the window?" (formal)', words: ['öffnen?', 'Können', 'das', 'Sie', 'Fenster'], answer: 'Können Sie das Fenster öffnen?' },
            {
              kind: 'match',
              promptMd: 'Match each phrase with its meaning.',
              pairs: [
                { left: 'Wie viel kostet das?', right: 'How much is that?' },
                { left: 'Wo ist der Bahnhof?', right: 'Where is the station?' },
                { left: 'Ich habe einen Termin.', right: 'I have an appointment.' },
                { left: 'Wie bitte?', right: 'Pardon?' },
              ],
            },
          ],
        },
        {
          type: 'task',
          instruction: 'Do a full Goethe A1 mock test in the Exam tab. Then go back to the module of your weakest part and repeat it.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Which part of the exam?',
              buckets: ['Hören', 'Lesen', 'Schreiben', 'Sprechen'],
              items: [
                { text: 'Durchsage am Bahnhof', bucket: 0 },
                { text: 'Nachricht auf dem Anrufbeantworter', bucket: 0 },
                { text: 'Anzeige in der Zeitung', bucket: 1 },
                { text: 'Schild im Kaufhaus', bucket: 1 },
                { text: 'Formular ausfüllen', bucket: 2 },
                { text: 'kurze E-Mail', bucket: 2 },
                { text: 'sich vorstellen', bucket: 3 },
                { text: 'um etwas bitten', bucket: 3 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'You are writing to Anna (a woman).',
              sentence: 'Lieber Anna, vielen Dank für die Einladung.',
              wrongIndex: 0,
              fix: 'Liebe',
              explanation: 'To a woman: Liebe Anna; to a man: Lieber Tom.',
            },
            {
              kind: 'spot',
              sentence: 'Leider kann ich nicht kommen, ich muss arbeite.',
              wrongIndex: 7,
              fix: 'arbeiten',
              explanation: 'muss + infinitive: arbeiten.',
            },
            {
              kind: 'spot',
              sentence: 'Viele Grüß und bis bald!',
              wrongIndex: 1,
              fix: 'Grüße',
              explanation: 'The closing is Viele Grüße.',
            },
            { kind: 'speak', text: 'Können Sie das bitte wiederholen?', tr: 'Could you repeat that, please?' },
            { kind: 'speak', text: 'Wie schreibt man das?', tr: 'How do you spell that?', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m14-test',
    title: 'A1 Final Test',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Ich ___ aus England. (kommen)', blanks: [{ answer: 'komme' }] },
      { kind: 'mc', promptMd: 'Which sentence is correct?', options: ['Morgen fahre ich nach Graz.', 'Morgen ich fahre nach Graz.', 'Morgen nach Graz ich fahre.'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Ich sehe ___ Bus. (the — der Bus)', blanks: [{ answer: 'den' }] },
      { kind: 'fill', promptMd: 'Du ___ hier nicht rauchen. (dürfen)', blanks: [{ answer: 'darfst' }] },
      { kind: 'fill', promptMd: 'Ich rufe dich morgen ___. (anrufen)', blanks: [{ answer: 'an' }] },
      { kind: 'mc', promptMd: '"I went to Vienna."', options: ['Ich bin nach Wien gefahren.', 'Ich habe nach Wien gefahren.', 'Ich bin nach Wien fahren.'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Wir haben Pizza ___. (essen)', blanks: [{ answer: 'gegessen' }] },
      { kind: 'fill', promptMd: 'Mein Geburtstag ist ___ Juli.', blanks: [{ answer: 'im' }] },
      { kind: 'order', promptMd: '"If it rains, I stay at home."', words: ['ich', 'Wenn', 'zu', 'bleibe', 'es', 'regnet,', 'Hause.'], answer: 'Wenn es regnet, bleibe ich zu Hause.' },
      { kind: 'mc', promptMd: '"Ich muss nicht arbeiten" means …', options: ['I don’t have to work.', 'I must not work.', 'I want to work.'], correctIndex: 0 },
      { kind: 'mc', promptMd: '🎧 Listen: what time is the appointment?', audioText: 'Ihr Termin ist morgen um halb drei.', options: ['2:30', '3:30', '3:00'], correctIndex: 0 },
      { kind: 'tf', textDe: 'Die Apotheke ist am Samstag bis 12 Uhr geöffnet.', statement: 'Am Samstagnachmittag ist die Apotheke geöffnet.', answer: false, explanation: 'Only until 12 noon.' },
      {
        kind: 'match',
        promptMd: 'Match each word with its meaning.',
        pairs: [
          { left: 'der Termin', right: 'the appointment' },
          { left: 'die Rechnung', right: 'the bill' },
          { left: 'der Schlüssel', right: 'the key' },
          { left: 'das Wetter', right: 'the weather' },
        ],
      },
      { kind: 'translate', direction: 'tr-de', prompt: '"Where is the station?"', answer: 'Wo ist der Bahnhof?', alts: ['Wo ist der Bahnhof'] },
    ],
  },
};
