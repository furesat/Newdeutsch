import type { Module } from '@/types/content';

// English-medium A1 — Module 1. Written for English speakers: "How are you?" is a real question,
// formal vs. informal address, verb endings that English lost, and the verb-second rule.
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM01: Module = {
  id: 'en-m01',
  order: 1,
  title: 'Greetings and Introductions',
  titleDe: 'Begrüßung & Vorstellung',
  goal: 'I can greet people and say goodbye, introduce myself, and say where I come from and which languages I speak.',
  icon: 'Hand',
  lessons: [
    {
      id: 'en-m01-l1',
      order: 1,
      title: 'Hello and Goodbye',
      canDo: 'I can greet people at any time of day, say goodbye and answer "How are you?" formally or informally.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Greetings and goodbyes',
          items: [
            { de: 'Hallo', tr: 'hello (neutral, any time)', pron: 'HAL-lo' },
            { de: 'Grüß Gott', tr: 'hello (🇦🇹 the standard daytime greeting)', pron: 'grewss GOT' },
            { de: 'Servus', tr: 'hi / bye (🇦🇹 informal)', pron: 'ZAIR-voos' },
            { de: 'Guten Morgen', tr: 'good morning (until about 10 a.m.)', pron: 'GOO-ten MOR-gen' },
            { de: 'Guten Tag', tr: 'hello, good day (daytime, formal)', pron: 'GOO-ten TAHK' },
            { de: 'Guten Abend', tr: 'good evening (from about 6 p.m.)', pron: 'GOO-ten AH-bent' },
            { de: 'Gute Nacht', tr: 'good night (only when going to bed)', pron: 'GOO-tuh NAKHT' },
            { de: 'Tschüss', tr: 'bye (informal)', pron: 'chewss' },
            { de: 'Auf Wiedersehen', tr: 'goodbye (formal)', pron: 'owf VEE-der-zay-en' },
            { de: 'Bis später', tr: 'see you later', pron: 'biss SHPAY-ter' },
            { de: 'Bis morgen', tr: 'see you tomorrow', pron: 'biss MOR-gen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "How are you?" is a real question',
          explanationMd:
            'In English "How are you?" often just means "hi". In German **Wie geht’s?** is a real question: people expect a short, honest answer — and then you return it. Informal: **Wie geht’s? / Wie geht es dir?** → **Und dir?** Formal: **Wie geht es Ihnen?** → **Und Ihnen?**',
          tables: [
            {
              headers: ['Answer', 'Meaning'],
              rows: [
                ['Sehr gut!', 'Very good!'],
                ['Gut, danke.', 'Fine, thanks.'],
                ['Es geht.', 'So-so.'],
                ['Nicht so gut.', 'Not so good.'],
              ],
            },
          ],
          examples: [
            { de: 'Wie geht es Ihnen? – Sehr gut, danke. Und Ihnen?', tr: 'How are you? – Very well, thank you. And you?' },
            { de: 'Wie geht’s? – Es geht. Und dir?', tr: 'How’s it going? – So-so. And you?' },
          ],
          pitfalls: [
            '"Gute Nacht" is not "good evening": you only say it when someone goes to bed or you part very late.',
            'The greetings are fixed: Guten Morgen, Guten Tag, Guten Abend — but Gute Nacht.',
            'With officials, teachers or customers don’t say "Hi" or "Servus" → "Grüß Gott" or "Guten Tag".',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Two friends meet',
          register: 'informell',
          lines: [
            { speaker: 'Lena', de: 'Hallo Tom! Wie geht’s?', tr: 'Hi Tom! How are you?' },
            { speaker: 'Tom', de: 'Hi! Gut, danke. Und dir?', tr: 'Hi! Fine, thanks. And you?' },
            { speaker: 'Lena', de: 'Auch gut. Bis später!', tr: 'Fine too. See you later!' },
            { speaker: 'Tom', de: 'Tschüss!', tr: 'Bye!' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Neighbours greet each other',
          register: 'formell',
          lines: [
            { speaker: 'Herr Huber', de: 'Grüß Gott, Frau Berger! Wie geht es Ihnen?', tr: 'Hello, Mrs Berger! How are you?' },
            { speaker: 'Frau Berger', de: 'Guten Tag, Herr Huber! Sehr gut, danke. Und Ihnen?', tr: 'Good day, Mr Huber! Very well, thank you. And you?' },
            { speaker: 'Herr Huber', de: 'Danke, auch gut. Schönen Tag noch!', tr: 'Thanks, fine too. Have a nice day!' },
            { speaker: 'Frau Berger', de: 'Auf Wiedersehen!', tr: 'Goodbye!' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading',
          textDe:
            'Es ist acht Uhr. Emma trifft ihre Nachbarin, Frau Berger. „Guten Morgen, Frau Berger!“, sagt Emma. „Guten Morgen! Wie geht es Ihnen?“, fragt Frau Berger. „Danke, sehr gut!“',
          textTr:
            'It is eight o’clock. Emma meets her neighbour, Mrs Berger. "Good morning, Mrs Berger!" says Emma. "Good morning! How are you?" asks Mrs Berger. "Very well, thank you!"',
          questions: [
            { q: 'Es ist Abend. (richtig/falsch)', a: 'falsch — it is eight in the morning.' },
            { q: 'Emma sagt „Guten Morgen“. (richtig/falsch)', a: 'richtig.' },
            { q: 'Emma sagt „Nicht so gut“. (richtig/falsch)', a: 'falsch — she says "sehr gut".' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'dictation', audioText: 'Hallo Tom! Wie geht’s?', answer: 'Hallo Tom! Wie geht’s?', tr: 'Hi Tom! How are you?' },
            { kind: 'fill', promptMd: '🎧 Listen and complete: Hi! Gut, ___. Und dir?', blanks: [{ answer: 'danke' }], audioText: 'Hi! Gut, danke. Und dir?', hint: 'Hi! Fine, thanks. And you?' },
            { kind: 'translate', direction: 'tr-de', prompt: 'What do you say at 9 a.m.?', answer: 'Guten Morgen', alts: ['Guten Morgen!', 'Grüß Gott', 'Hallo'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'What do you say before going to bed?', answer: 'Gute Nacht', alts: ['Gute Nacht!'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Formal "How are you?"', answer: 'Wie geht es Ihnen', alts: ['Wie geht es Ihnen?'] },
            {
              kind: 'mc',
              promptMd: '🇦🇹 Which informal word means both "hi" and "bye"?',
              options: ['Servus', 'Grüß Gott', 'Auf Wiedersehen'],
              correctIndex: 0,
            },
            { kind: 'tf', textDe: 'Es ist acht Uhr. Emma sagt „Guten Morgen“.', statement: 'Es ist Abend.', answer: false, explanation: 'Eight o’clock and "Guten Morgen" → it is morning.' },
            {
              kind: 'match',
              promptMd: 'Match each phrase with its meaning.',
              pairs: [
                { left: 'Guten Morgen', right: 'good morning' },
                { left: 'Gute Nacht', right: 'good night' },
                { left: 'Tschüss', right: 'bye' },
                { left: 'Bis morgen', right: 'see you tomorrow' },
                { left: 'Auf Wiedersehen', right: 'goodbye (formal)' },
              ],
            },
            { kind: 'order', promptMd: 'Formal "How are you?" — put the words in order.', words: ['Wie', 'geht', 'es', 'Ihnen?'], answer: 'Wie geht es Ihnen?' },
            { kind: 'mc', promptMd: '🎧 Listen: what time of day is it?', audioText: 'Guten Abend, Frau Berger!', options: ['In the evening', 'In the morning', 'At bedtime'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Greet three people aloud — a friend, your neighbour and a shop assistant — and change the greeting each time.',
          modelPhrases: [
            'Hallo Tom! Wie geht’s? = Hi Tom! How are you?',
            'Grüß Gott, Frau Berger! Wie geht es Ihnen? = Hello, Mrs Berger! How are you?',
            'Servus! Bis später! = Hi! See you later!',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'How are you? (formal)', back: 'Wie geht es Ihnen?' },
            { front: 'Have a nice day!', back: 'Schönen Tag noch!' },
            { front: '🇦🇹 hi = bye (informal)', back: 'Servus' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Grüß Gott and Servus',
          bodyMd:
            'In Austria the everyday daytime greeting is **Grüß Gott** — a fixed polite formula, not a religious statement. Friends say **Servus** for both hello and goodbye, and you will also hear **Pfiat di** as an informal goodbye.',
        },
        {
          type: 'task',
          instruction: 'Write three short messages — one for the morning, one for midday and one for the evening — each starting with the right greeting.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Formal or informal?',
              buckets: ['Formal (Sie)', 'Informal (du)'],
              items: [
                { text: 'Grüß Gott', bucket: 0 },
                { text: 'Auf Wiedersehen', bucket: 0 },
                { text: 'Wie geht es Ihnen?', bucket: 0 },
                { text: 'Und Ihnen?', bucket: 0 },
                { text: 'Servus', bucket: 1 },
                { text: 'Tschüss', bucket: 1 },
                { text: 'Wie geht’s?', bucket: 1 },
                { text: 'Und dir?', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Es ist 20 Uhr. Ich treffe Lena und sage: „Guten Morgen!“',
              wrongIndex: 10,
              fix: 'Abend',
              explanation: 'At 8 p.m. you say Guten Abend.',
            },
            {
              kind: 'spot',
              promptMd: 'You are speaking formally to Mr Huber.',
              sentence: 'Grüß Gott, Herr Huber! Wie geht es dir?',
              wrongIndex: 7,
              fix: 'Ihnen',
              explanation: 'Formal: Wie geht es Ihnen? — dir is informal.',
            },
            {
              kind: 'spot',
              sentence: 'Hallo Tom! Wie geht’s? – Gute, danke!',
              wrongIndex: 5,
              fix: 'Gut',
              explanation: 'The answer is "Gut, danke." (Gute only appears in "Gute Nacht".)',
            },
            { kind: 'speak', text: 'Gut, danke. Und Ihnen?', tr: 'Fine, thank you. And you? (formal)' },
            { kind: 'speak', text: 'Wie geht es dir?', tr: 'How are you? (informal)', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m01-l2',
      order: 2,
      title: 'Introducing Yourself',
      canDo: 'I can say my name in three ways, ask for someone’s name and say "nice to meet you".',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Names',
          items: [
            { de: 'heißen', tr: 'to be called', pron: 'HY-sen' },
            { de: 'der Name', tr: 'the name', pron: 'dair NAH-muh', article: 'der', plural: 'die Namen' },
            { de: 'der Vorname', tr: 'the first name', pron: 'dair FOR-nah-muh', article: 'der', plural: 'die Vornamen' },
            { de: 'der Nachname', tr: 'the surname', pron: 'dair NAKH-nah-muh', article: 'der', plural: 'die Nachnamen' },
            { de: 'Wie heißt du?', tr: 'What’s your name? (informal)', pron: 'vee HYST doo' },
            { de: 'Wie heißen Sie?', tr: 'What’s your name? (formal)', pron: 'vee HY-sen zee' },
            { de: 'Freut mich!', tr: 'Nice to meet you!', pron: 'froyt mikh' },
            { de: 'neu', tr: 'new', pron: 'noy' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 heißen and sein: endings English lost',
          explanationMd:
            'For names German usually says **heißen** ("to be called"): *Ich heiße Emma* — literally "I am called Emma". You can also say *Ich bin Emma* or *Mein Name ist Emma*. In English only "am / is / are" change with the person; in German **every verb changes its ending**: *ich heiße, du heißt, wir heißen*.',
          tables: [
            {
              headers: ['', 'heißen', 'sein (to be)'],
              rows: [
                ['ich', 'heiße', 'bin'],
                ['du', 'heißt', 'bist'],
                ['er / sie', 'heißt', 'ist'],
                ['wir', 'heißen', 'sind'],
                ['Sie (formal)', 'heißen', 'sind'],
              ],
            },
          ],
          examples: [
            { de: 'Ich heiße Emma. Und du?', tr: 'My name is Emma. And you?' },
            { de: 'Wie heißen Sie? – Ich heiße Paul Weber.', tr: 'What is your name? – My name is Paul Weber.' },
          ],
          pitfalls: [
            'Don’t translate "My name is" word for word as "Mein Name heißt". Say "Mein Name ist …" or simply "Ich heiße …".',
            'du heißt, not "heißst": the s of the ending merges with ß.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'First day at the language course',
          register: 'informell',
          lines: [
            { speaker: 'Emma', de: 'Hallo! Ich bin Emma. Und du?', tr: 'Hi! I’m Emma. And you?' },
            { speaker: 'Lukas', de: 'Hi! Ich heiße Lukas. Freut mich!', tr: 'Hi! My name is Lukas. Nice to meet you!' },
            { speaker: 'Emma', de: 'Freut mich auch! Bist du neu hier?', tr: 'Nice to meet you too! Are you new here?' },
            { speaker: 'Lukas', de: 'Ja, ich bin neu im Kurs.', tr: 'Yes, I’m new in the course.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading',
          textDe: 'Hallo! Mein Name ist Paul Weber. Mein Vorname ist Paul, mein Nachname ist Weber. Ich bin neu in Wien.',
          textTr: 'Hello! My name is Paul Weber. My first name is Paul, my surname is Weber. I’m new in Vienna.',
          questions: [
            { q: 'Wie ist sein Vorname?', a: 'Paul.' },
            { q: 'Wie ist sein Nachname?', a: 'Weber.' },
            { q: 'Ist Paul neu in Wien?', a: 'Ja.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Ich ___ Emma. (heißen)', blanks: [{ answer: 'heiße' }] },
            { kind: 'fill', promptMd: 'Wie ___ du? (heißen)', blanks: [{ answer: 'heißt' }] },
            { kind: 'fill', promptMd: 'Wie ___ Sie? (heißen)', blanks: [{ answer: 'heißen' }] },
            {
              kind: 'mc',
              promptMd: 'Which one sounds natural?',
              options: ['Ich heiße Tom.', 'Mein Name heißt Tom.', 'Ich heißen Tom.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"Nice to meet you!"', answer: 'Freut mich', alts: ['Freut mich!'] },
            { kind: 'translate', direction: 'tr-de', prompt: 'Ask a friend: "What’s your name?"', answer: 'Wie heißt du', alts: ['Wie heißt du?'] },
            { kind: 'order', promptMd: 'Put the words in order: "My name is Paul."', words: ['Name', 'ist', 'Mein', 'Paul.'], answer: 'Mein Name ist Paul.' },
            { kind: 'tf', textDe: 'Mein Vorname ist Paul, mein Nachname ist Weber.', statement: 'Weber ist der Vorname.', answer: false, explanation: 'Weber is the surname (Nachname).' },
            {
              kind: 'match',
              promptMd: 'Match the pronoun with the form of sein.',
              pairs: [
                { left: 'ich', right: 'bin' },
                { left: 'du', right: 'bist' },
                { left: 'er', right: 'ist' },
                { left: 'wir', right: 'sind' },
              ],
            },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Introduce yourself in three different ways, then ask your partner’s name — once informally, once formally.',
          modelPhrases: [
            'Ich heiße Emma. = My name is Emma.',
            'Mein Name ist Emma Smith. = My name is Emma Smith.',
            'Wie heißen Sie? = What is your name? (formal)',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Nice to meet you!', back: 'Freut mich!' },
            { front: 'What’s your name? (formal)', back: 'Wie heißen Sie?' },
            { front: 'surname', back: 'der Nachname' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Herr, Frau and first names',
          bodyMd:
            'At work and with officials people are addressed with **Herr** or **Frau** + surname: *Guten Tag, Frau Berger.* First names usually go together with **du**. In Austria academic titles are often used too — if someone introduces themselves as *Doktor* or *Magister*, use the title.',
        },
        {
          type: 'task',
          instruction: 'Record a 20-second introduction: your name, your first name and surname spelled out, and "Freut mich!".',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'bin, bist or ist?',
              buckets: ['bin', 'bist', 'ist'],
              items: [
                { text: 'Ich ___ neu hier.', bucket: 0 },
                { text: 'Ich ___ müde.', bucket: 0 },
                { text: 'Du ___ neu hier.', bucket: 1 },
                { text: '___ du müde?', bucket: 1 },
                { text: 'Er ___ neu hier.', bucket: 2 },
                { text: 'Lena ___ müde.', bucket: 2 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Mein Name heißt Tom.',
              wrongIndex: 2,
              fix: 'ist',
              explanation: 'Mein Name ist Tom — or simply: Ich heiße Tom.',
            },
            {
              kind: 'spot',
              promptMd: 'You are talking to a friend.',
              sentence: 'Wie heißen du?',
              wrongIndex: 1,
              fix: 'heißt',
              explanation: 'du heißt.',
            },
            {
              kind: 'spot',
              promptMd: 'Talk about yourself (ich).',
              sentence: 'Ich bist neu im Kurs.',
              wrongIndex: 1,
              fix: 'bin',
              explanation: 'ich bin, du bist.',
            },
            { kind: 'speak', text: 'Ich heiße Emma. Freut mich!', tr: 'My name is Emma. Nice to meet you!' },
            { kind: 'speak', text: 'Wie heißen Sie?', tr: 'What is your name? (formal)', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m01-l3',
      order: 3,
      title: 'Where Are You From?',
      canDo: 'I can say where I come from and where I live, and which languages I speak.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Countries and languages',
          items: [
            { de: 'kommen aus', tr: 'to come from', pron: 'KOM-en owss' },
            { de: 'wohnen in', tr: 'to live in', pron: 'VOH-nen in' },
            { de: 'sprechen', tr: 'to speak', pron: 'SHPREKH-en' },
            { de: 'Woher kommst du?', tr: 'Where are you from? (informal)', pron: 'vo-HAIR komst doo' },
            { de: 'Wo wohnst du?', tr: 'Where do you live? (informal)', pron: 'vo VOHNST doo' },
            { de: 'die Sprache', tr: 'the language', pron: 'dee SHPRAH-khuh', article: 'die', plural: 'die Sprachen' },
            { de: 'Englisch', tr: 'English (the language)', pron: 'ENG-lish' },
            { de: 'Deutsch', tr: 'German (the language)', pron: 'doytch' },
            { de: 'ein bisschen', tr: 'a little', pron: 'ine BISS-khen' },
            { de: 'Österreich', tr: 'Austria', pron: 'UR-ster-rykh' },
            { de: 'die Schweiz', tr: 'Switzerland', pron: 'dee SHVYTS', article: 'die' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 aus, in — and the verb in second place',
          explanationMd:
            '**aus** = from, **in** = in: *Ich komme aus Irland. Ich wohne in Wien.* Most countries have no article, but a few do: *die Schweiz* → **aus der Schweiz**, *die USA* → **aus den USA**. Unlike English, the **verb is always the second element** of a German statement — even when the sentence starts with a place or time: *In Wien wohne ich seit Mai.* (not "In Wien ich wohne").',
          tables: [
            {
              headers: ['Question', 'Answer'],
              rows: [
                ['Woher kommst du?', 'Ich komme aus Kanada.'],
                ['Wo wohnst du?', 'Ich wohne in Graz.'],
                ['Welche Sprachen sprichst du?', 'Ich spreche Englisch und ein bisschen Deutsch.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich komme aus England, aber ich wohne in Salzburg.', tr: 'I come from England, but I live in Salzburg.' },
            { de: 'In Wien wohne ich seit Mai.', tr: 'I’ve been living in Vienna since May.' },
          ],
          pitfalls: [
            'sprechen changes its vowel: ich spreche, but du sprichst, er spricht.',
            '"from" a country is aus, not von: Ich komme aus England.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Getting to know each other at a café',
          register: 'informell',
          lines: [
            { speaker: 'Anna', de: 'Woher kommst du, Tom?', tr: 'Where are you from, Tom?' },
            { speaker: 'Tom', de: 'Ich komme aus Irland. Und du?', tr: 'I’m from Ireland. And you?' },
            { speaker: 'Anna', de: 'Ich komme aus Graz, aber ich wohne in Wien.', tr: 'I’m from Graz, but I live in Vienna.' },
            { speaker: 'Tom', de: 'Sprichst du Englisch?', tr: 'Do you speak English?' },
            { speaker: 'Anna', de: 'Ja, ein bisschen.', tr: 'Yes, a little.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading',
          textDe: 'Emma kommt aus England. Sie wohnt jetzt in Salzburg. Sie spricht Englisch, Französisch und ein bisschen Deutsch.',
          textTr: 'Emma comes from England. She now lives in Salzburg. She speaks English, French and a little German.',
          questions: [
            { q: 'Woher kommt Emma?', a: 'Aus England.' },
            { q: 'Wo wohnt sie?', a: 'In Salzburg.' },
            { q: 'Spricht sie gut Deutsch?', a: 'Nein, ein bisschen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Ich komme ___ Kanada.', blanks: [{ answer: 'aus' }] },
            { kind: 'fill', promptMd: 'Ich wohne ___ Wien.', blanks: [{ answer: 'in' }] },
            { kind: 'fill', promptMd: 'Ich komme aus ___ Schweiz.', blanks: [{ answer: 'der' }] },
            { kind: 'fill', promptMd: 'Du ___ Englisch. (sprechen)', blanks: [{ answer: 'sprichst' }] },
            {
              kind: 'mc',
              promptMd: 'Which one is correct?',
              options: ['Ich komme aus den USA.', 'Ich komme aus USA.', 'Ich komme von USA.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"Where are you from?" (informal)', answer: 'Woher kommst du', alts: ['Woher kommst du?'] },
            { kind: 'order', promptMd: 'Start with "In Wien": "I live in Vienna."', words: ['In', 'wohne', 'Wien', 'ich.'], answer: 'In Wien wohne ich.' },
            { kind: 'tf', textDe: 'Emma kommt aus England. Sie wohnt jetzt in Salzburg.', statement: 'Emma wohnt in England.', answer: false, explanation: 'She comes from England but lives in Salzburg.' },
            {
              kind: 'mc',
              promptMd: '🎧 Listen: where does the speaker live?',
              audioText: 'Ich komme aus Kanada, aber ich wohne in Linz.',
              options: ['in Linz', 'in Kanada', 'in Wien'],
              correctIndex: 0,
            },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Answer the three questions about yourself aloud: Woher kommst du? Wo wohnst du? Welche Sprachen sprichst du?',
          modelPhrases: [
            'Ich komme aus England. = I come from England.',
            'Ich wohne in Wien. = I live in Vienna.',
            'Ich spreche Englisch und ein bisschen Deutsch. = I speak English and a little German.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Where are you from? (informal)', back: 'Woher kommst du?' },
            { front: 'from Switzerland', back: 'aus der Schweiz' },
            { front: 'a little', back: 'ein bisschen' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Österreich, not Australia',
          bodyMd:
            'Austria is **Österreich**; Australia is **Australien**. Vienna is **Wien**, and the people who live there are **Wiener**. German is the official language of Austria, Germany and (together with French, Italian and Romansh) Switzerland.',
        },
        {
          type: 'task',
          instruction: 'Write a short profile of 3–4 sentences: your name, where you come from, where you live and which languages you speak.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'aus or in?',
              buckets: ['aus (from)', 'in (in)'],
              items: [
                { text: 'Ich komme ___ Irland.', bucket: 0 },
                { text: 'Er kommt ___ Kanada.', bucket: 0 },
                { text: 'Sie kommt ___ der Schweiz.', bucket: 0 },
                { text: 'Ich wohne ___ Wien.', bucket: 1 },
                { text: 'Wir wohnen ___ Graz.', bucket: 1 },
                { text: 'Du wohnst ___ Salzburg.', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "I come from England."',
              sentence: 'Ich komme von England.',
              wrongIndex: 2,
              fix: 'aus',
              explanation: 'From a country: aus.',
            },
            {
              kind: 'spot',
              sentence: 'Ich komme aus die Schweiz.',
              wrongIndex: 3,
              fix: 'der',
              explanation: 'aus der Schweiz.',
            },
            {
              kind: 'spot',
              promptMd: 'Talk about Tom (er).',
              sentence: 'Er sprecht Englisch und ein bisschen Deutsch.',
              wrongIndex: 1,
              fix: 'spricht',
              explanation: 'sprechen changes its vowel: er spricht.',
            },
            { kind: 'speak', text: 'Ich komme aus England und wohne in Wien.', tr: 'I come from England and live in Vienna.' },
            { kind: 'speak', text: 'Woher kommst du?', tr: 'Where are you from? (informal)', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m01-test',
    title: 'Module 1 Test',
    passScore: 60,
    items: [
      { kind: 'translate', direction: 'tr-de', prompt: 'Greeting at 7 p.m.', answer: 'Guten Abend', alts: ['Guten Abend!'] },
      { kind: 'translate', direction: 'tr-de', prompt: 'Formal "How are you?"', answer: 'Wie geht es Ihnen', alts: ['Wie geht es Ihnen?'] },
      { kind: 'fill', promptMd: 'Ich ___ Lukas.', blanks: [{ answer: 'heiße', alts: ['bin'] }] },
      { kind: 'fill', promptMd: 'Woher ___ du? (kommen)', blanks: [{ answer: 'kommst' }] },
      { kind: 'mc', promptMd: 'Which goodbye is formal?', options: ['Auf Wiedersehen', 'Tschüss', 'Servus'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Ich komme aus ___ USA.', blanks: [{ answer: 'den' }] },
      { kind: 'mc', promptMd: '🎧 Listen: where does the speaker live?', audioText: 'Ich wohne in Graz.', options: ['in Graz', 'in Wien', 'in Linz'], correctIndex: 0 },
      { kind: 'order', promptMd: '"I speak a little German."', words: ['ein', 'Ich', 'Deutsch.', 'spreche', 'bisschen'], answer: 'Ich spreche ein bisschen Deutsch.' },
      { kind: 'tf', statement: 'You say "Gute Nacht" when you meet someone in the evening.', answer: false, explanation: 'Meeting someone in the evening: Guten Abend.' },
      {
        kind: 'match',
        promptMd: 'Match each phrase with its meaning.',
        pairs: [
          { left: 'Freut mich!', right: 'Nice to meet you!' },
          { left: 'Wie heißen Sie?', right: 'What is your name? (formal)' },
          { left: 'Bis später!', right: 'See you later!' },
          { left: 'ein bisschen', right: 'a little' },
        ],
      },
    ],
  },
};
