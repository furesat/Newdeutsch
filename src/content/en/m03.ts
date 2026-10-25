import type { Module } from '@/types/content';

// English-medium A1 — Module 3. Written for English speakers: "my" changes with the noun
// (mein / meine), "ihr" means her, their and (Ihr) your, adjectives after sein have no ending,
// kein vs. nicht, and plurals that almost never take -s.
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM03: Module = {
  id: 'en-m03',
  order: 3,
  title: 'Family and People',
  titleDe: 'Familie & Menschen',
  goal: 'I can talk about my family, describe people in simple words and use the most common plural forms.',
  icon: 'Users',
  lessons: [
    {
      id: 'en-m03-l1',
      order: 1,
      title: 'My Family: mein or meine?',
      canDo: 'I can name family members and say "my", "your", "his" and "her" with the right ending.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'The family',
          items: [
            { de: 'die Mutter', tr: 'the mother', pron: 'dee MOO-ter', article: 'die', plural: 'die Mütter' },
            { de: 'der Vater', tr: 'the father', pron: 'dair FAH-ter', article: 'der', plural: 'die Väter' },
            { de: 'die Eltern', tr: 'the parents (plural only)', pron: 'dee EL-tern', article: 'die' },
            { de: 'die Tochter', tr: 'the daughter', pron: 'dee TOKH-ter', article: 'die', plural: 'die Töchter' },
            { de: 'der Sohn', tr: 'the son', pron: 'dair ZOHN', article: 'der', plural: 'die Söhne' },
            { de: 'die Oma', tr: 'the grandma', pron: 'dee OH-mah', article: 'die', plural: 'die Omas' },
            { de: 'der Opa', tr: 'the grandpa', pron: 'dair OH-pah', article: 'der', plural: 'die Opas' },
            { de: 'die Frau', tr: 'the woman; the wife', pron: 'dee FROW', article: 'die', plural: 'die Frauen' },
            { de: 'der Mann', tr: 'the man; the husband', pron: 'dair MAN', article: 'der', plural: 'die Männer' },
            { de: 'der Partner', tr: 'the (male) partner', pron: 'dair PART-ner', article: 'der', plural: 'die Partner' },
            { de: 'die Partnerin', tr: 'the (female) partner', pron: 'dee PART-ner-in', article: 'die', plural: 'die Partnerinnen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "my" changes with the noun',
          explanationMd:
            'English "my" never changes. German **mein** takes the ending of the article: **der/das → mein**, **die → meine**, and plural → **meine**. The same pattern works for **dein** (your, informal), **sein** (his) and **ihr** (her). Careful: **ihr** also means "their", and with a capital **Ihr** it means "your" (formal).',
          tables: [
            {
              headers: ['', 'der / das', 'die / plural'],
              rows: [
                ['my', 'mein Vater', 'meine Mutter'],
                ['your (du)', 'dein Sohn', 'deine Eltern'],
                ['his', 'sein Opa', 'seine Tochter'],
                ['her', 'ihr Mann', 'ihre Oma'],
                ['your (Sie)', 'Ihr Name', 'Ihre Adresse'],
              ],
            },
          ],
          examples: [
            { de: 'Das ist meine Mutter, und das ist mein Vater.', tr: 'This is my mother, and this is my father.' },
            { de: 'Lena und ihr Mann wohnen in Graz.', tr: 'Lena and her husband live in Graz.' },
          ],
          pitfalls: [
            '"his" and "her" depend on the owner, the ending depends on the noun: seine Mutter (his mother), ihr Vater (her father).',
            '"Frau" and "Mann" also mean "wife" and "husband": meine Frau = my wife.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Looking at photos on a phone',
          register: 'informell',
          lines: [
            { speaker: 'Jonas', de: 'Wer ist das?', tr: 'Who is that?' },
            { speaker: 'Lena', de: 'Das ist meine Schwester, und das ist ihr Sohn.', tr: 'That’s my sister, and that’s her son.' },
            { speaker: 'Jonas', de: 'Und die Frau hier?', tr: 'And the woman here?' },
            { speaker: 'Lena', de: 'Das ist meine Oma. Sie ist neunzig!', tr: 'That’s my grandma. She’s ninety!' },
            { speaker: 'Jonas', de: 'Wow! Wo wohnen deine Eltern?', tr: 'Wow! Where do your parents live?' },
            { speaker: 'Lena', de: 'In Innsbruck.', tr: 'In Innsbruck.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading',
          textDe: 'Tom wohnt mit seiner Familie in Wien. Seine Frau heißt Anna. Ihre Tochter ist sechs, ihr Sohn ist drei. Toms Eltern wohnen in Dublin.',
          textTr: 'Tom lives with his family in Vienna. His wife is called Anna. Their daughter is six, their son is three. Tom’s parents live in Dublin.',
          questions: [
            { q: 'Wie heißt Toms Frau?', a: 'Anna.' },
            { q: 'Wie alt ist die Tochter?', a: 'Sechs.' },
            { q: 'Wo wohnen Toms Eltern?', a: 'In Dublin.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Das ist ___ Mutter. (my)', blanks: [{ answer: 'meine' }] },
            { kind: 'fill', promptMd: 'Das ist ___ Vater. (my)', blanks: [{ answer: 'mein' }] },
            { kind: 'fill', promptMd: 'Wo wohnen ___ Eltern? (your, du)', blanks: [{ answer: 'deine' }] },
            { kind: 'fill', promptMd: 'Lena und ___ Mann. (her)', blanks: [{ answer: 'ihr' }] },
            {
              kind: 'mc',
              promptMd: '"Tom and his daughter" — which one is correct?',
              options: ['Tom und seine Tochter', 'Tom und ihre Tochter', 'Tom und sein Tochter'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"This is my wife."', answer: 'Das ist meine Frau', alts: ['Das ist meine Frau.'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'die Eltern', right: 'the parents' },
                { left: 'der Sohn', right: 'the son' },
                { left: 'die Tochter', right: 'the daughter' },
                { left: 'der Opa', right: 'the grandpa' },
              ],
            },
            { kind: 'tf', textDe: 'Tom wohnt in Wien. Seine Frau heißt Anna.', statement: 'Anna ist Toms Tochter.', answer: false, explanation: 'Anna is his wife (seine Frau).' },
            { kind: 'mc', promptMd: '🎧 Listen: who lives in Innsbruck?', audioText: 'Meine Eltern wohnen in Innsbruck.', options: ['my parents', 'my sister', 'my grandma'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Show (or imagine) three family photos and say who each person is: "Das ist mein … / meine …".',
          modelPhrases: [
            'Das ist meine Mutter. = This is my mother.',
            'Das ist mein Bruder und seine Frau. = This is my brother and his wife.',
            'Meine Eltern wohnen in Leeds. = My parents live in Leeds.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'my mother / my father', back: 'meine Mutter / mein Vater' },
            { front: 'her husband', back: 'ihr Mann' },
            { front: 'the parents', back: 'die Eltern' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Oma, Opa and the Bub',
          bodyMd:
            'Grandparents are usually **Oma** and **Opa**. In Austria a boy is often **der Bub** (in Germany mostly *der Junge*), and you may hear people call their grandmother **Omi**. Children usually call adults outside the family **Frau …** / **Herr …** until they are offered *du*.',
        },
        {
          type: 'task',
          instruction: 'Draw a small family tree and write one sentence for each person: "Das ist mein … / meine …".',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'mein or meine?',
              buckets: ['mein', 'meine'],
              items: [
                { text: '___ Vater', bucket: 0 },
                { text: '___ Sohn', bucket: 0 },
                { text: '___ Kind', bucket: 0 },
                { text: '___ Mutter', bucket: 1 },
                { text: '___ Tochter', bucket: 1 },
                { text: '___ Eltern', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Das ist mein Schwester.',
              wrongIndex: 2,
              fix: 'meine',
              explanation: 'die Schwester → meine Schwester.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "Tom and his wife".',
              sentence: 'Tom und ihre Frau wohnen in Wien.',
              wrongIndex: 2,
              fix: 'seine',
              explanation: 'The owner is Tom (a man) → sein; die Frau → seine Frau.',
            },
            {
              kind: 'spot',
              promptMd: 'Ask a friend.',
              sentence: 'Wo wohnen dein Eltern?',
              wrongIndex: 2,
              fix: 'deine',
              explanation: 'Plural → deine Eltern.',
            },
            { kind: 'speak', text: 'Das ist meine Mutter, und das ist mein Vater.', tr: 'This is my mother, and this is my father.' },
            { kind: 'speak', text: 'Wo wohnen deine Eltern?', tr: 'Where do your parents live? (informal)', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m03-l2',
      order: 2,
      title: 'Describing People',
      canDo: 'I can describe what someone is like and say what someone is not.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'What is someone like?',
          items: [
            { de: 'groß', tr: 'tall; big', pron: 'grohss' },
            { de: 'klein', tr: 'short; small', pron: 'kline' },
            { de: 'jung', tr: 'young', pron: 'yoong' },
            { de: 'nett', tr: 'nice, kind', pron: 'net' },
            { de: 'freundlich', tr: 'friendly', pron: 'FROYNT-likh' },
            { de: 'lustig', tr: 'funny, fun', pron: 'LOOS-tikh' },
            { de: 'ruhig', tr: 'quiet, calm', pron: 'ROO-ikh' },
            { de: 'fleißig', tr: 'hard-working', pron: 'FLY-sikh' },
            { de: 'sehr', tr: 'very', pron: 'zair' },
            { de: 'ziemlich', tr: 'quite, fairly', pron: 'TSEEM-likh' },
            { de: 'nicht', tr: 'not', pron: 'nikht' },
            { de: 'kein', tr: 'no, not a (before a noun)', pron: 'kine' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 After "sein" the adjective stays short',
          explanationMd:
            'When the adjective comes after **sein** (to be), it has **no ending** — just as in English: *Mein Bruder ist groß.* *Meine Oma ist lustig.* (Endings only appear when the adjective stands before a noun — that comes later.) Use **sehr** (very), **ziemlich** (quite) or **nicht so** (not so) to make it softer or stronger.',
          examples: [
            { de: 'Meine Schwester ist sehr nett.', tr: 'My sister is very nice.' },
            { de: 'Mein Opa ist nicht so groß.', tr: 'My grandpa isn’t that tall.' },
          ],
          pitfalls: [
            'groß means both "tall" (people) and "big" (things); klein means "short" and "small".',
          ],
        },
        {
          type: 'grammar',
          title: '🟦 nicht or kein?',
          explanationMd:
            'English says "not" and "no / not a". German splits it too: **nicht** negates an adjective or a verb — *Er ist nicht groß.* **kein** replaces *ein* before a noun — *Ich habe keinen Bruder.* — and also stands before plurals with no article: *Ich habe keine Kinder.* **kein** takes the same endings as *ein*.',
          tables: [
            {
              headers: ['Positive', 'Negative'],
              rows: [
                ['Er ist nett.', 'Er ist nicht nett.'],
                ['Ich habe einen Bruder.', 'Ich habe keinen Bruder.'],
                ['Ich habe eine Schwester.', 'Ich habe keine Schwester.'],
                ['Ich habe Kinder.', 'Ich habe keine Kinder.'],
              ],
            },
          ],
          examples: [
            { de: 'Das ist kein Problem.', tr: 'That’s no problem.' },
            { de: 'Sie ist nicht verheiratet.', tr: 'She isn’t married.' },
          ],
          pitfalls: [
            'Never "nicht ein": Ich habe kein Auto (not "Ich habe nicht ein Auto").',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Talking about a new colleague',
          register: 'informell',
          lines: [
            { speaker: 'Emma', de: 'Wie ist dein neuer Kollege?', tr: 'What’s your new colleague like?' },
            { speaker: 'Tom', de: 'Sehr nett und ziemlich lustig.', tr: 'Very nice and quite funny.' },
            { speaker: 'Emma', de: 'Ist er jung?', tr: 'Is he young?' },
            { speaker: 'Tom', de: 'Nicht so jung. Er hat zwei Kinder.', tr: 'Not that young. He has two children.' },
            { speaker: 'Emma', de: 'Und ist er fleißig?', tr: 'And is he hard-working?' },
            { speaker: 'Tom', de: 'Ja, aber er hat nie Zeit für eine Pause!', tr: 'Yes, but he never has time for a break!' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading',
          textDe: 'Meine Oma ist achtzig, aber sie ist sehr aktiv. Sie ist klein und lustig. Mein Opa ist ruhig. Er spricht nicht viel, aber er ist sehr nett.',
          textTr: 'My grandma is eighty, but she is very active. She is short and funny. My grandpa is quiet. He doesn’t talk much, but he is very nice.',
          questions: [
            { q: 'Wie alt ist die Oma?', a: 'Achtzig.' },
            { q: 'Wie ist der Opa?', a: 'Er ist ruhig und sehr nett.' },
            { q: 'Spricht der Opa viel?', a: 'Nein, nicht viel.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Er ist ___ groß. (not)', blanks: [{ answer: 'nicht' }] },
            { kind: 'fill', promptMd: 'Ich habe ___ Kinder. (no)', blanks: [{ answer: 'keine' }] },
            { kind: 'fill', promptMd: 'Das ist ___ Problem. (no)', blanks: [{ answer: 'kein' }] },
            {
              kind: 'mc',
              promptMd: '"I don’t have a car." — which one is correct?',
              options: ['Ich habe kein Auto.', 'Ich habe nicht ein Auto.', 'Ich nicht habe ein Auto.'],
              correctIndex: 0,
            },
            {
              kind: 'mc',
              promptMd: '"My brother is tall." — which one is correct?',
              options: ['Mein Bruder ist groß.', 'Mein Bruder ist großer.', 'Mein Bruder ist ein groß.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"My sister is very nice."', answer: 'Meine Schwester ist sehr nett', alts: ['Meine Schwester ist sehr nett.'] },
            {
              kind: 'match',
              promptMd: 'Match the opposites.',
              pairs: [
                { left: 'groß', right: 'klein' },
                { left: 'jung', right: 'alt' },
                { left: 'lustig', right: 'ernst' },
                { left: 'laut', right: 'ruhig' },
              ],
            },
            { kind: 'order', promptMd: '"She isn’t married."', words: ['nicht', 'Sie', 'verheiratet.', 'ist'], answer: 'Sie ist nicht verheiratet.' },
            { kind: 'tf', textDe: 'Mein Opa ist ruhig. Er spricht nicht viel.', statement: 'Der Opa spricht sehr viel.', answer: false, explanation: 'Er spricht nicht viel.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Describe two people you know with three adjectives each — and say one thing they are not.',
          modelPhrases: [
            'Meine Mutter ist freundlich und sehr fleißig. = My mother is friendly and very hard-working.',
            'Mein Freund ist lustig, aber nicht so ruhig. = My friend is funny, but not that quiet.',
            'Ich habe keine Geschwister. = I have no brothers or sisters.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'That’s no problem.', back: 'Das ist kein Problem.' },
            { front: 'hard-working', back: 'fleißig' },
            { front: 'quite, fairly', back: 'ziemlich' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: '"Passt schon" and polite understatement',
          bodyMd:
            'Austrians often describe things a little more softly than they mean: **nicht schlecht** (not bad) can be real praise, and **passt schon** means "it’s fine" or "no worries". Saying someone is **sehr nett** is a warm compliment.',
        },
        {
          type: 'task',
          instruction: 'Write four sentences about a friend: what they are like (with sehr, ziemlich or nicht so) and one thing with kein.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'nicht or kein?',
              buckets: ['nicht', 'kein / keine'],
              items: [
                { text: 'Er ist ___ groß.', bucket: 0 },
                { text: 'Sie ist ___ verheiratet.', bucket: 0 },
                { text: 'Das ist ___ lustig.', bucket: 0 },
                { text: 'Das ist ___ Problem.', bucket: 1 },
                { text: 'Ich habe ___ Kinder.', bucket: 1 },
                { text: 'Er hat ___ Auto.', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Ich habe nicht Kinder.',
              wrongIndex: 2,
              fix: 'keine',
              explanation: 'Before a noun: kein / keine — Ich habe keine Kinder.',
            },
            {
              kind: 'spot',
              sentence: 'Meine Schwester ist sehr nette.',
              wrongIndex: 4,
              fix: 'nett',
              explanation: 'After sein the adjective has no ending: ist nett.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "He is not tall."',
              sentence: 'Er ist kein groß.',
              wrongIndex: 2,
              fix: 'nicht',
              explanation: 'groß is an adjective → nicht.',
            },
            { kind: 'speak', text: 'Meine Oma ist klein und sehr lustig.', tr: 'My grandma is short and very funny.' },
            { kind: 'speak', text: 'Das ist kein Problem.', tr: 'That’s no problem.', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m03-l3',
      order: 3,
      title: 'Plurals: Almost Never -s',
      canDo: 'I can use the most common plural forms and count people and things.',
      estMinutes: 10,
      blocks: [
        {
          type: 'grammar',
          title: '🟦 German plurals',
          explanationMd:
            'English adds **-s** to almost every noun. German has **five main patterns** — and -s is the rarest one, mostly for words from English or French (*die Handys, die Autos, die Omas*). The article in the plural is always **die**. Learn every noun with its plural: *der Mann, die Männer*.',
          tables: [
            {
              headers: ['Pattern', 'Singular', 'Plural'],
              rows: [
                ['-e', 'der Tag', 'die Tage'],
                ['-(e)n', 'die Frau', 'die Frauen'],
                ['-er (often with umlaut)', 'das Kind / der Mann', 'die Kinder / die Männer'],
                ['no ending (sometimes umlaut)', 'der Lehrer / die Mutter', 'die Lehrer / die Mütter'],
                ['-s', 'das Handy', 'die Handys'],
              ],
            },
          ],
          examples: [
            { de: 'Ich habe zwei Brüder und drei Schwestern.', tr: 'I have two brothers and three sisters.' },
            { de: 'Die Kinder sind im Park.', tr: 'The children are in the park.' },
          ],
          pitfalls: [
            'In the plural der, die and das all become die: der Mann → die Männer, das Kind → die Kinder.',
            'Nouns ending in -in add -nen: die Lehrerin → die Lehrerinnen.',
          ],
        },
        {
          type: 'vocab',
          title: 'People and their plurals',
          items: [
            { de: 'der Mensch', tr: 'the person, human being', pron: 'dair MENSH', article: 'der', plural: 'die Menschen' },
            { de: 'die Leute', tr: 'people (plural only)', pron: 'dee LOY-tuh', article: 'die' },
            { de: 'der Freund', tr: 'the (male) friend; the boyfriend', pron: 'dair FROYNT', article: 'der', plural: 'die Freunde' },
            { de: 'die Freundin', tr: 'the (female) friend; the girlfriend', pron: 'dee FROYN-din', article: 'die', plural: 'die Freundinnen' },
            { de: 'der Kollege', tr: 'the (male) colleague', pron: 'dair ko-LAY-guh', article: 'der', plural: 'die Kollegen' },
            { de: 'die Kollegin', tr: 'the (female) colleague', pron: 'dee ko-LAY-gin', article: 'die', plural: 'die Kolleginnen' },
            { de: 'der Nachbar', tr: 'the (male) neighbour', pron: 'dair NAKH-bar', article: 'der', plural: 'die Nachbarn' },
            { de: 'die Nachbarin', tr: 'the (female) neighbour', pron: 'dee NAKH-bar-in', article: 'die', plural: 'die Nachbarinnen' },
            { de: 'das Baby', tr: 'the baby', pron: 'dass BAY-bee', article: 'das', plural: 'die Babys' },
            { de: 'wie viele', tr: 'how many', pron: 'vee FEE-luh' },
          ],
        },
        {
          type: 'dialogue',
          situation: 'Planning a birthday party',
          register: 'informell',
          lines: [
            { speaker: 'Anna', de: 'Wie viele Leute kommen zu deiner Party?', tr: 'How many people are coming to your party?' },
            { speaker: 'Lukas', de: 'Zwölf: meine Eltern, zwei Kollegen und acht Freunde.', tr: 'Twelve: my parents, two colleagues and eight friends.' },
            { speaker: 'Anna', de: 'Und Kinder?', tr: 'And children?' },
            { speaker: 'Lukas', de: 'Ja, drei Kinder und ein Baby.', tr: 'Yes, three children and a baby.' },
            { speaker: 'Anna', de: 'Dann brauchen wir viele Stühle!', tr: 'Then we need lots of chairs!' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading',
          textDe: 'In unserem Haus wohnen viele Leute: vier Familien, zwei Studentinnen und ein alter Mann. Die Nachbarn sind nett. Im Sommer spielen die Kinder zusammen im Hof.',
          textTr: 'Lots of people live in our building: four families, two (female) students and an old man. The neighbours are nice. In summer the children play together in the courtyard.',
          questions: [
            { q: 'Wie viele Familien wohnen im Haus?', a: 'Vier.' },
            { q: 'Wie sind die Nachbarn?', a: 'Nett.' },
            { q: 'Wo spielen die Kinder?', a: 'Im Hof.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'ein Kind → zwei ___', blanks: [{ answer: 'Kinder' }] },
            { kind: 'fill', promptMd: 'ein Mann → drei ___', blanks: [{ answer: 'Männer' }] },
            { kind: 'fill', promptMd: 'eine Frau → vier ___', blanks: [{ answer: 'Frauen' }] },
            { kind: 'fill', promptMd: 'ein Freund → viele ___', blanks: [{ answer: 'Freunde' }] },
            {
              kind: 'mc',
              promptMd: 'What is the article of every plural noun?',
              options: ['die', 'der', 'das'],
              correctIndex: 0,
            },
            {
              kind: 'mc',
              promptMd: 'Which plural ends in -s?',
              options: ['die Handys', 'die Tags', 'die Kinds'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"How many people are coming?"', answer: 'Wie viele Leute kommen', alts: ['Wie viele Leute kommen?', 'Wie viele Menschen kommen?'] },
            {
              kind: 'match',
              promptMd: 'Match singular and plural.',
              pairs: [
                { left: 'die Mutter', right: 'die Mütter' },
                { left: 'der Tag', right: 'die Tage' },
                { left: 'die Kollegin', right: 'die Kolleginnen' },
                { left: 'der Nachbar', right: 'die Nachbarn' },
              ],
            },
            { kind: 'mc', promptMd: '🎧 Listen: how many colleagues are coming?', audioText: 'Zwei Kollegen und acht Freunde kommen.', options: ['two', 'eight', 'ten'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Say how many people live in your home, how many friends you meet often and how many colleagues you have.',
          modelPhrases: [
            'Bei uns wohnen vier Leute. = Four people live in our home.',
            'Ich habe drei gute Freundinnen. = I have three good (female) friends.',
            'Ich habe zehn Kollegen. = I have ten colleagues.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'the children', back: 'die Kinder' },
            { front: 'people', back: 'die Leute' },
            { front: 'how many', back: 'wie viele' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Kollege, Kollegin — and gender-fair writing',
          bodyMd:
            'Jobs and roles have a male and a female form: **der Kollege / die Kollegin**. In official texts you will often see both, or forms like **Kolleg:innen** or **KollegInnen**. When you speak, saying *Kolleginnen und Kollegen* is always polite.',
        },
        {
          type: 'task',
          instruction: 'Write the plural of ten nouns you know with their article (die …). Mark which ones use -e, -(e)n, -er, no ending or -s.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Which plural pattern?',
              buckets: ['-er', '-(e)n', '-s'],
              items: [
                { text: 'das Kind → die Kinder', bucket: 0 },
                { text: 'der Mann → die Männer', bucket: 0 },
                { text: 'die Frau → die Frauen', bucket: 1 },
                { text: 'der Kollege → die Kollegen', bucket: 1 },
                { text: 'das Handy → die Handys', bucket: 2 },
                { text: 'das Baby → die Babys', bucket: 2 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Ich habe zwei Kinds.',
              wrongIndex: 3,
              fix: 'Kinder',
              explanation: 'das Kind → die Kinder.',
            },
            {
              kind: 'spot',
              sentence: 'Der Kinder spielen im Park.',
              wrongIndex: 0,
              fix: 'Die',
              explanation: 'Every plural takes die: die Kinder.',
            },
            {
              kind: 'spot',
              sentence: 'Meine zwei Brüder und drei Schwester kommen.',
              wrongIndex: 5,
              fix: 'Schwestern',
              explanation: 'die Schwester → die Schwestern.',
            },
            { kind: 'speak', text: 'Ich habe zwei Brüder und drei Schwestern.', tr: 'I have two brothers and three sisters.' },
            { kind: 'speak', text: 'Wie viele Leute kommen?', tr: 'How many people are coming?', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m03-test',
    title: 'Module 3 Test',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Das ist ___ Tochter. (my)', blanks: [{ answer: 'meine' }] },
      { kind: 'fill', promptMd: 'Tom und ___ Frau. (his)', blanks: [{ answer: 'seine' }] },
      { kind: 'mc', promptMd: 'What can "ihr" mean?', options: ['her or their', 'his', 'my'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Ich habe ___ Bruder. (no)', blanks: [{ answer: 'keinen' }] },
      { kind: 'fill', promptMd: 'Sie ist ___ verheiratet. (not)', blanks: [{ answer: 'nicht' }] },
      { kind: 'mc', promptMd: '"My grandpa is quiet." — which one is correct?', options: ['Mein Opa ist ruhig.', 'Mein Opa ist ruhiger.', 'Meine Opa ist ruhig.'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'eine Schwester → zwei ___', blanks: [{ answer: 'Schwestern' }] },
      { kind: 'mc', promptMd: '🎧 Listen: how many children?', audioText: 'Wir haben drei Kinder.', options: ['three', 'two', 'four'], correctIndex: 0 },
      { kind: 'tf', statement: 'Most German plurals end in -s.', answer: false, explanation: '-s is the rarest pattern, mostly for loanwords (die Handys).' },
      {
        kind: 'match',
        promptMd: 'Match each word with its meaning.',
        pairs: [
          { left: 'die Eltern', right: 'the parents' },
          { left: 'fleißig', right: 'hard-working' },
          { left: 'die Leute', right: 'people' },
          { left: 'der Sohn', right: 'the son' },
        ],
      },
    ],
  },
};
