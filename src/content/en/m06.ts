import type { Module } from '@/types/content';

// English-medium A1 — Module 6. Written for English speakers: the decimal comma in prices
// (2,50 €), no plural after units (zwei Kilo Äpfel), "zu" = too, and things referred to as
// er / sie / es (ihn in the accusative) instead of "it".
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM06: Module = {
  id: 'en-m06',
  order: 6,
  title: 'Shopping',
  titleDe: 'Einkaufen',
  goal: 'I can ask for prices and quantities, buy clothes in the right size and pay at the till.',
  icon: 'ShoppingCart',
  lessons: [
    {
      id: 'en-m06-l1',
      order: 1,
      title: 'Prices and Quantities',
      canDo: 'I can ask what something costs, understand prices and buy food in the right quantity.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'At the supermarket and market',
          items: [
            { de: 'kosten', tr: 'to cost', pron: 'KOS-ten' },
            { de: 'Was kostet das?', tr: 'How much is that?', pron: 'vas KOS-tet dass' },
            { de: 'der Euro', tr: 'the euro', pron: 'dair OY-roh', article: 'der', plural: 'die Euro' },
            { de: 'der Cent', tr: 'the cent', pron: 'dair SENT', article: 'der', plural: 'die Cent' },
            { de: 'das Kilo', tr: 'the kilo', pron: 'dass KEE-loh', article: 'das' },
            { de: 'das Gramm', tr: 'the gram', pron: 'dass GRAM', article: 'das' },
            { de: 'die Flasche', tr: 'the bottle', pron: 'dee FLA-shuh', article: 'die', plural: 'die Flaschen' },
            { de: 'die Packung', tr: 'the packet', pron: 'dee PA-koong', article: 'die', plural: 'die Packungen' },
            { de: 'das Stück', tr: 'the piece', pron: 'dass SHTEWK', article: 'das', plural: 'die Stücke' },
            { de: 'der Apfel', tr: 'the apple', pron: 'dair AP-fel', article: 'der', plural: 'die Äpfel' },
            { de: 'die Tomate', tr: 'the tomato', pron: 'dee to-MAH-tuh', article: 'die', plural: 'die Tomaten' },
            { de: 'teuer', tr: 'expensive', pron: 'TOY-er' },
            { de: 'billig', tr: 'cheap', pron: 'BIL-likh' },
            { de: 'das Angebot', tr: 'the special offer', pron: 'dass AN-geh-boht', article: 'das', plural: 'die Angebote' },
          ],
        },
        {
          type: 'grammar',
          title: '💶 Prices: a comma, not a dot',
          explanationMd:
            'German writes prices with a **comma**: **2,50 €** (English: €2.50). You say **zwei Euro fünfzig** — the word "Cent" is usually left out. **Euro** and **Cent** don’t take a plural -s: *zehn Euro*. After a unit like **Kilo, Gramm, Stück** there is no plural on the unit and no "of": **zwei Kilo Äpfel** (two kilos of apples), **eine Flasche Wasser** (a bottle of water).',
          tables: [
            {
              headers: ['Written', 'Said'],
              rows: [
                ['0,99 €', 'neunundneunzig Cent'],
                ['2,50 €', 'zwei Euro fünfzig'],
                ['12,90 €', 'zwölf Euro neunzig'],
                ['1.500 €', 'tausendfünfhundert Euro'],
              ],
            },
          ],
          examples: [
            { de: 'Was kosten die Tomaten? – Zwei Euro zwanzig das Kilo.', tr: 'How much are the tomatoes? – Two euros twenty a kilo.' },
            { de: 'Ich nehme 200 Gramm Käse und eine Packung Reis.', tr: 'I’ll take 200 grams of cheese and a packet of rice.' },
          ],
          pitfalls: [
            'Big numbers use a dot as the thousands separator: 1.500 € = one thousand five hundred euros.',
            'Not "zwei Kilos von Äpfeln" — just "zwei Kilo Äpfel".',
            'Was kostet … ? for one thing, Was kosten … ? for several: Was kosten die Äpfel?',
          ],
        },
        {
          type: 'dialogue',
          situation: 'At the market',
          register: 'formell',
          lines: [
            { speaker: 'Verkäuferin', de: 'Guten Morgen! Was darf es sein?', tr: 'Good morning! What can I get you?' },
            { speaker: 'Tom', de: 'Was kosten die Äpfel?', tr: 'How much are the apples?' },
            { speaker: 'Verkäuferin', de: 'Zwei Euro achtzig das Kilo.', tr: 'Two euros eighty a kilo.' },
            { speaker: 'Tom', de: 'Dann nehme ich zwei Kilo, bitte. Und ein Stück Käse.', tr: 'Then I’ll take two kilos, please. And a piece of cheese.' },
            { speaker: 'Verkäuferin', de: 'Gern. Sonst noch etwas?', tr: 'Certainly. Anything else?' },
            { speaker: 'Tom', de: 'Nein, danke. Das ist alles.', tr: 'No, thanks. That’s all.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            {
              kind: 'mc',
              promptMd: 'How do you say 3,40 €?',
              options: ['drei Euro vierzig', 'drei Euro und vier', 'dreihundertvierzig Euro'],
              correctIndex: 0,
            },
            {
              kind: 'mc',
              promptMd: '"Two kilos of apples" — which one is correct?',
              options: ['zwei Kilo Äpfel', 'zwei Kilos Äpfel', 'zwei Kilo von Äpfeln'],
              correctIndex: 0,
            },
            { kind: 'fill', promptMd: 'Was ___ das? (kosten)', blanks: [{ answer: 'kostet' }] },
            { kind: 'fill', promptMd: 'Was ___ die Tomaten? (kosten)', blanks: [{ answer: 'kosten' }] },
            { kind: 'fill', promptMd: 'eine ___ Wasser (bottle)', blanks: [{ answer: 'Flasche' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"How much is that?"', answer: 'Was kostet das', alts: ['Was kostet das?', 'Wie viel kostet das', 'Wie viel kostet das?'] },
            { kind: 'dictation', audioText: 'zwölf Euro neunzig', answer: 'zwölf Euro neunzig', tr: '€12.90' },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'teuer', right: 'expensive' },
                { left: 'billig', right: 'cheap' },
                { left: 'das Angebot', right: 'the special offer' },
                { left: 'die Packung', right: 'the packet' },
              ],
            },
            { kind: 'mc', promptMd: '🎧 Listen: how much are the apples?', audioText: 'Die Äpfel kosten zwei Euro achtzig das Kilo.', options: ['€2.80 a kilo', '€2.18 a kilo', '€8.20 a kilo'], correctIndex: 0 },
            { kind: 'tf', textDe: 'Tom nimmt zwei Kilo Äpfel und ein Stück Käse.', statement: 'Tom kauft Tomaten.', answer: false, explanation: 'Er kauft Äpfel und Käse.' },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Read five prices from a receipt or a shop website aloud, then "buy" three things at a market stall.',
          modelPhrases: [
            'Was kosten die Tomaten? = How much are the tomatoes?',
            'Ich nehme ein Kilo Äpfel, bitte. = I’ll take a kilo of apples, please.',
            'Das ist alles, danke. = That’s all, thanks.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'How much is that?', back: 'Was kostet das?' },
            { front: 'Anything else?', back: 'Sonst noch etwas?' },
            { front: 'a bottle of water', back: 'eine Flasche Wasser' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Deka and the Naschmarkt',
          bodyMd:
            'At Austrian counters you will hear **Deka** (short for Dekagramm = 10 grams): *zehn Deka Schinken* = 100 grams of ham. Many towns have a weekly market; Vienna’s best-known one is the **Naschmarkt**.',
        },
        {
          type: 'task',
          instruction: 'Write a shopping list with quantities (Kilo, Gramm, Flasche, Packung, Stück) for a dinner for four.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Was kostet or Was kosten?',
              buckets: ['kostet (one thing)', 'kosten (several)'],
              items: [
                { text: 'Was ___ der Käse?', bucket: 0 },
                { text: 'Was ___ das Brot?', bucket: 0 },
                { text: 'Was ___ eine Flasche Wasser?', bucket: 0 },
                { text: 'Was ___ die Äpfel?', bucket: 1 },
                { text: 'Was ___ die Tomaten?', bucket: 1 },
                { text: 'Was ___ zwei Brötchen?', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Ich nehme zwei Kilos Äpfel.',
              wrongIndex: 3,
              fix: 'Kilo',
              explanation: 'Units stay singular: zwei Kilo Äpfel.',
            },
            {
              kind: 'spot',
              sentence: 'Was kostet die Tomaten?',
              wrongIndex: 1,
              fix: 'kosten',
              explanation: 'die Tomaten is plural → Was kosten …?',
            },
            {
              kind: 'spot',
              promptMd: 'The price tag says 2,50 €.',
              sentence: 'Das kostet zwei Euro fünfzehn.',
              wrongIndex: 4,
              fix: 'fünfzig',
              explanation: '2,50 € = zwei Euro fünfzig.',
            },
            { kind: 'speak', text: 'Ich nehme ein Kilo Äpfel, bitte.', tr: 'I’ll take a kilo of apples, please.' },
            { kind: 'speak', text: 'Was kostet das?', tr: 'How much is that?', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m06-l2',
      order: 2,
      title: 'Clothes: Size, Colour and "it"',
      canDo: 'I can ask for clothes in my size and colour, try them on and say what I think of them.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Clothes and colours',
          items: [
            { de: 'die Hose', tr: 'the trousers (singular in German!)', pron: 'dee HOH-zuh', article: 'die', plural: 'die Hosen' },
            { de: 'das Hemd', tr: 'the shirt', pron: 'dass HEMT', article: 'das', plural: 'die Hemden' },
            { de: 'der Pullover', tr: 'the jumper, sweater', pron: 'dair pool-OH-ver', article: 'der', plural: 'die Pullover' },
            { de: 'die Jacke', tr: 'the jacket', pron: 'dee YA-kuh', article: 'die', plural: 'die Jacken' },
            { de: 'der Schuh', tr: 'the shoe', pron: 'dair SHOO', article: 'der', plural: 'die Schuhe' },
            { de: 'das Kleid', tr: 'the dress', pron: 'dass KLITE', article: 'das', plural: 'die Kleider' },
            { de: 'die Größe', tr: 'the size', pron: 'dee GRUR-suh', article: 'die', plural: 'die Größen' },
            { de: 'anprobieren', tr: 'to try on', pron: 'AN-pro-bee-ren' },
            { de: 'passen', tr: 'to fit', pron: 'PAS-sen' },
            { de: 'zu', tr: 'too (zu groß = too big)', pron: 'tsoo' },
            { de: 'schwarz', tr: 'black', pron: 'shvarts' },
            { de: 'weiß', tr: 'white', pron: 'vice' },
            { de: 'blau', tr: 'blue', pron: 'blow' },
            { de: 'rot', tr: 'red', pron: 'roht' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "it" is er, sie or es',
          explanationMd:
            'English calls every thing "it". German uses the pronoun of the noun’s gender: **der Pullover → er**, **die Jacke → sie**, **das Hemd → es**. As the object (accusative) only the masculine one changes: **er → ihn**. So *Wie findest du den Pullover? – Ich finde **ihn** schön.*',
          tables: [
            {
              headers: ['Noun', 'Subject', 'Object (accusative)'],
              rows: [
                ['der Pullover', 'Er ist warm.', 'Ich nehme ihn.'],
                ['die Jacke', 'Sie ist zu groß.', 'Ich nehme sie.'],
                ['das Hemd', 'Es passt gut.', 'Ich nehme es.'],
                ['die Schuhe (pl.)', 'Sie sind bequem.', 'Ich nehme sie.'],
              ],
            },
          ],
          examples: [
            { de: 'Die Hose ist zu klein. Haben Sie sie in Größe 40?', tr: 'The trousers are too small. Do you have them in size 40?' },
            { de: 'Kann ich den Pullover anprobieren?', tr: 'Can I try the jumper on?' },
          ],
          pitfalls: [
            'die Hose is singular: Die Hose ist zu lang (English: the trousers ARE too long).',
            'zu = too: zu teuer (too expensive). Don’t confuse it with "zwei".',
          ],
        },
        {
          type: 'dialogue',
          situation: 'In a clothes shop',
          register: 'formell',
          lines: [
            { speaker: 'Emma', de: 'Entschuldigung, haben Sie diese Jacke in Größe M?', tr: 'Excuse me, do you have this jacket in size M?' },
            { speaker: 'Verkäufer', de: 'Ja, hier. Welche Farbe möchten Sie?', tr: 'Yes, here. Which colour would you like?' },
            { speaker: 'Emma', de: 'Blau, bitte. Kann ich sie anprobieren?', tr: 'Blue, please. Can I try it on?' },
            { speaker: 'Verkäufer', de: 'Natürlich. Die Kabine ist dort hinten.', tr: 'Of course. The fitting room is back there.' },
            { speaker: 'Emma', de: 'Sie passt gut! Ich nehme sie.', tr: 'It fits well! I’ll take it.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading',
          textDe: 'Lukas sucht einen Pullover. Der rote Pullover ist schön, aber zu teuer. Den schwarzen Pullover findet er auch gut. Er probiert ihn an. Er passt! Lukas nimmt ihn.',
          textTr: 'Lukas is looking for a jumper. The red jumper is nice, but too expensive. He also likes the black jumper. He tries it on. It fits! Lukas takes it.',
          questions: [
            { q: 'Was sucht Lukas?', a: 'Einen Pullover.' },
            { q: 'Warum nimmt er den roten Pullover nicht?', a: 'Er ist zu teuer.' },
            { q: 'Welchen Pullover nimmt er?', a: 'Den schwarzen.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Der Pullover ist schön. Ich nehme ___. (it)', blanks: [{ answer: 'ihn' }] },
            { kind: 'fill', promptMd: 'Die Jacke ist zu groß. ___ passt nicht. (it)', blanks: [{ answer: 'Sie' }] },
            { kind: 'fill', promptMd: 'Das Hemd ist toll. Ich nehme ___. (it)', blanks: [{ answer: 'es' }] },
            { kind: 'fill', promptMd: 'Die Hose ist ___ klein. (too)', blanks: [{ answer: 'zu' }] },
            {
              kind: 'mc',
              promptMd: '"The trousers are too long." — which one is correct?',
              options: ['Die Hose ist zu lang.', 'Die Hosen ist zu lang.', 'Die Hose sind zu lang.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"Can I try it on?" (die Jacke)', answer: 'Kann ich sie anprobieren', alts: ['Kann ich sie anprobieren?'] },
            {
              kind: 'match',
              promptMd: 'Match each noun with "it".',
              pairs: [
                { left: 'der Schuh', right: 'er' },
                { left: 'die Jacke', right: 'sie' },
                { left: 'das Kleid', right: 'es' },
              ],
            },
            { kind: 'tf', textDe: 'Der rote Pullover ist schön, aber zu teuer.', statement: 'Der rote Pullover ist billig.', answer: false, explanation: 'Er ist zu teuer.' },
            { kind: 'mc', promptMd: '🎧 Listen: what is the problem?', audioText: 'Die Schuhe sind zu klein.', options: ['The shoes are too small.', 'The shoes are too expensive.', 'The shoes are too big.'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Describe what you are wearing today (colour + item), then ask for a different size of one item.',
          modelPhrases: [
            'Ich trage eine blaue Jacke und schwarze Schuhe. = I’m wearing a blue jacket and black shoes.',
            'Haben Sie das Hemd in Größe L? = Do you have the shirt in size L?',
            'Die Hose ist zu lang. = The trousers are too long.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Can I try it on? (der Pullover)', back: 'Kann ich ihn anprobieren?' },
            { front: 'too big', back: 'zu groß' },
            { front: 'the trousers', back: 'die Hose' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Sizes and Tracht',
          bodyMd:
            'Clothes use European sizes (for example 38, 40, 42) or S, M, L; shoes use European numbers (for example 39, 42). In Austria you will also see traditional clothing — **Dirndl** and **Lederhose** — worn at festivals and some celebrations.',
        },
        {
          type: 'task',
          instruction: 'Write a short dialogue in a shop: ask for a size and colour, try something on, and say why you take it or not.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Which word for "it" (as the object)?',
              buckets: ['ihn', 'sie', 'es'],
              items: [
                { text: 'der Pullover', bucket: 0 },
                { text: 'der Schuh', bucket: 0 },
                { text: 'die Jacke', bucket: 1 },
                { text: 'die Hose', bucket: 1 },
                { text: 'das Hemd', bucket: 2 },
                { text: 'das Kleid', bucket: 2 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'You mean the jumper (der Pullover).',
              sentence: 'Der Pullover ist schön. Ich nehme es.',
              wrongIndex: 6,
              fix: 'ihn',
              explanation: 'der Pullover → ihn (accusative).',
            },
            {
              kind: 'spot',
              sentence: 'Die Hose sind zu lang.',
              wrongIndex: 2,
              fix: 'ist',
              explanation: 'die Hose is singular in German → ist.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "The jacket is too expensive."',
              sentence: 'Die Jacke ist sehr billig.',
              wrongIndex: 4,
              fix: 'teuer',
              explanation: 'expensive = teuer, cheap = billig.',
            },
            { kind: 'speak', text: 'Haben Sie die Jacke in Größe M?', tr: 'Do you have the jacket in size M?' },
            { kind: 'speak', text: 'Kann ich das anprobieren?', tr: 'Can I try that on?', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m06-l3',
      order: 3,
      title: 'At the Till and Opening Hours',
      canDo: 'I can pay by card or cash, ask for a bag or receipt and understand opening hours.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Paying and opening hours',
          items: [
            { de: 'die Kasse', tr: 'the till, checkout', pron: 'dee KAS-suh', article: 'die', plural: 'die Kassen' },
            { de: 'bar', tr: 'in cash', pron: 'bar' },
            { de: 'mit Karte', tr: 'by card', pron: 'mit KAR-tuh' },
            { de: 'zahlen', tr: 'to pay', pron: 'TSAH-len' },
            { de: 'der Kassenbon', tr: 'the receipt', pron: 'dair KAS-sen-bong', article: 'der', plural: 'die Kassenbons' },
            { de: 'die Tasche', tr: 'the bag', pron: 'dee TA-shuh', article: 'die', plural: 'die Taschen' },
            { de: 'geöffnet', tr: 'open', pron: 'geh-URF-net' },
            { de: 'geschlossen', tr: 'closed', pron: 'geh-SHLOS-sen' },
            { de: 'die Öffnungszeiten', tr: 'the opening hours (plural)', pron: 'dee URF-noongs-tsy-ten', article: 'die' },
            { de: 'von … bis …', tr: 'from … to / until …', pron: 'fon … biss' },
            { de: 'umtauschen', tr: 'to exchange (an item)', pron: 'OOM-tow-shen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Modal verb "können" — the main verb goes last',
          explanationMd:
            'To ask for permission or ability use **können** (can). Like English "can", the main verb stays in the infinitive — but German puts it **at the end**: *Kann ich **mit Karte zahlen**?* · *Sie können hier **umtauschen**.* Opening hours use **von … bis**: *von 8 bis 18 Uhr*.',
          tables: [
            {
              headers: ['', 'können'],
              rows: [
                ['ich', 'kann'],
                ['du', 'kannst'],
                ['er / sie', 'kann'],
                ['wir', 'können'],
                ['Sie (formal)', 'können'],
              ],
            },
          ],
          examples: [
            { de: 'Kann ich mit Karte zahlen? – Ja, natürlich.', tr: 'Can I pay by card? – Yes, of course.' },
            { de: 'Der Supermarkt hat von Montag bis Samstag geöffnet.', tr: 'The supermarket is open from Monday to Saturday.' },
          ],
          pitfalls: [
            'ich kann and er kann have no -t: not "ich kannt".',
            'The second verb goes to the very end: Kann ich hier bar zahlen? (not "Kann ich zahlen hier bar?").',
          ],
        },
        {
          type: 'dialogue',
          situation: 'At the supermarket checkout',
          register: 'formell',
          lines: [
            { speaker: 'Verkäuferin', de: 'Das macht 23,40 Euro. Brauchen Sie eine Tasche?', tr: 'That’s €23.40. Do you need a bag?' },
            { speaker: 'Lukas', de: 'Nein, danke. Kann ich mit Karte zahlen?', tr: 'No, thanks. Can I pay by card?' },
            { speaker: 'Verkäuferin', de: 'Ja, natürlich. Möchten Sie den Kassenbon?', tr: 'Yes, of course. Would you like the receipt?' },
            { speaker: 'Lukas', de: 'Ja, bitte. Und haben Sie am Sonntag geöffnet?', tr: 'Yes, please. And are you open on Sunday?' },
            { speaker: 'Verkäuferin', de: 'Nein, am Sonntag ist geschlossen.', tr: 'No, we’re closed on Sunday.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: a shop door',
          textDe: 'Öffnungszeiten — Montag bis Freitag: 8:00 bis 19:00 Uhr · Samstag: 8:00 bis 17:00 Uhr · Sonntag und Feiertag: geschlossen. Kartenzahlung möglich.',
          textTr: 'Opening hours — Monday to Friday: 8 a.m. to 7 p.m. · Saturday: 8 a.m. to 5 p.m. · Sunday and public holidays: closed. Card payment possible.',
          questions: [
            { q: 'Wann ist der Laden am Samstag geöffnet?', a: 'Von 8 bis 17 Uhr.' },
            { q: 'Ist der Laden am Sonntag geöffnet?', a: 'Nein, geschlossen.' },
            { q: 'Kann man mit Karte zahlen?', a: 'Ja.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'order', promptMd: '"Can I pay by card?"', words: ['mit', 'zahlen?', 'ich', 'Kann', 'Karte'], answer: 'Kann ich mit Karte zahlen?' },
            { kind: 'fill', promptMd: '___ ich hier bar zahlen? (können)', blanks: [{ answer: 'Kann' }] },
            { kind: 'fill', promptMd: '___ du mir helfen? (können)', blanks: [{ answer: 'Kannst' }] },
            { kind: 'fill', promptMd: 'Der Laden hat ___ 8 bis 19 Uhr geöffnet. (from)', blanks: [{ answer: 'von' }] },
            {
              kind: 'mc',
              promptMd: 'The sign says "geschlossen". What does it mean?',
              options: ['closed', 'open', 'on sale'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"Are you open on Sunday?" (formal)', answer: 'Haben Sie am Sonntag geöffnet', alts: ['Haben Sie am Sonntag geöffnet?', 'Haben Sie sonntags geöffnet?'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'die Kasse', right: 'the till' },
                { left: 'bar', right: 'in cash' },
                { left: 'der Kassenbon', right: 'the receipt' },
                { left: 'umtauschen', right: 'to exchange' },
              ],
            },
            { kind: 'tf', textDe: 'Samstag: 8:00 bis 17:00 Uhr · Sonntag: geschlossen.', statement: 'Am Samstag ist der Laden bis 19 Uhr geöffnet.', answer: false, explanation: 'Am Samstag bis 17 Uhr.' },
            { kind: 'mc', promptMd: '🎧 Listen: how much is it?', audioText: 'Das macht dreiundzwanzig Euro vierzig.', options: ['€23.40', '€32.40', '€23.14'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'At the till: say you don’t need a bag, ask to pay by card and ask whether the shop is open on Saturday.',
          modelPhrases: [
            'Nein, danke, ich brauche keine Tasche. = No, thanks, I don’t need a bag.',
            'Kann ich mit Karte zahlen? = Can I pay by card?',
            'Haben Sie am Samstag geöffnet? = Are you open on Saturday?',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'Can I pay by card?', back: 'Kann ich mit Karte zahlen?' },
            { front: 'the receipt', back: 'der Kassenbon' },
            { front: 'closed', back: 'geschlossen' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Sackerl, Bankomatkarte and Sunday',
          bodyMd:
            'In Austria a (shopping) bag is often called a **Sackerl**, and a debit card is a **Bankomatkarte**. Card payment is very common, but some small shops and market stalls prefer cash. Most shops are **closed on Sundays** and public holidays, so plan your shopping for Saturday.',
        },
        {
          type: 'task',
          instruction: 'Find the opening hours of a supermarket near you and write them in German with von … bis.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Who says it?',
              buckets: ['Cashier', 'Customer'],
              items: [
                { text: 'Das macht zwölf Euro.', bucket: 0 },
                { text: 'Brauchen Sie eine Tasche?', bucket: 0 },
                { text: 'Möchten Sie den Kassenbon?', bucket: 0 },
                { text: 'Kann ich mit Karte zahlen?', bucket: 1 },
                { text: 'Ich zahle bar.', bucket: 1 },
                { text: 'Kann ich das umtauschen?', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Kann ich mit Karte zahle?',
              wrongIndex: 4,
              fix: 'zahlen',
              explanation: 'After können the verb stays in the infinitive: zahlen.',
            },
            {
              kind: 'spot',
              promptMd: 'Ask a friend.',
              sentence: 'Kann du mir helfen?',
              wrongIndex: 0,
              fix: 'Kannst',
              explanation: 'du kannst.',
            },
            {
              kind: 'spot',
              promptMd: 'The sign says: Sonntag geschlossen.',
              sentence: 'Am Sonntag ist der Laden geöffnet.',
              wrongIndex: 5,
              fix: 'geschlossen',
              explanation: 'geschlossen = closed, geöffnet = open.',
            },
            { kind: 'speak', text: 'Kann ich mit Karte zahlen?', tr: 'Can I pay by card?' },
            { kind: 'speak', text: 'Haben Sie am Samstag geöffnet?', tr: 'Are you open on Saturday? (formal)', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m06-test',
    title: 'Module 6 Test',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: 'How is €4.90 written in German?', options: ['4,90 €', '4.90 €', '490 €'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Was ___ die Äpfel? (kosten)', blanks: [{ answer: 'kosten' }] },
      { kind: 'mc', promptMd: '"Three kilos of potatoes"', options: ['drei Kilo Kartoffeln', 'drei Kilos Kartoffeln', 'drei Kilo von Kartoffeln'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Der Pullover passt. Ich nehme ___. (it)', blanks: [{ answer: 'ihn' }] },
      { kind: 'fill', promptMd: 'Die Schuhe sind ___ klein. (too)', blanks: [{ answer: 'zu' }] },
      { kind: 'order', promptMd: '"Can I try the jacket on?"', words: ['die', 'anprobieren?', 'ich', 'Jacke', 'Kann'], answer: 'Kann ich die Jacke anprobieren?' },
      { kind: 'translate', direction: 'tr-de', prompt: '"Can I pay in cash?"', answer: 'Kann ich bar zahlen', alts: ['Kann ich bar zahlen?'] },
      { kind: 'mc', promptMd: '🎧 Listen: when is the shop open on Saturday?', audioText: 'Am Samstag haben wir von acht bis siebzehn Uhr geöffnet.', options: ['8:00–17:00', '8:00–19:00', '7:00–18:00'], correctIndex: 0 },
      { kind: 'tf', statement: 'In German "die Hose" is singular.', answer: true, explanation: 'Die Hose ist … (English: the trousers are …).' },
      {
        kind: 'match',
        promptMd: 'Match each word with its meaning.',
        pairs: [
          { left: 'teuer', right: 'expensive' },
          { left: 'die Größe', right: 'the size' },
          { left: 'geöffnet', right: 'open' },
          { left: 'die Kasse', right: 'the till' },
        ],
      },
    ],
  },
};
