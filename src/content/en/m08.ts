import type { Module } from '@/types/content';

// English-medium A1 — Module 8. Written for English speakers: "to the station" = zum Bahnhof /
// zur Post (zu + dative), polite directions with the Sie imperative (Gehen Sie …), and "by bus"
// = mit dem Bus (mit + dative), plus separable abfahren / ankommen / umsteigen.
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM08: Module = {
  id: 'en-m08',
  order: 8,
  title: 'Town, Directions and Transport',
  titleDe: 'Stadt, Wege & Verkehr',
  goal: 'I can name places in town, ask for and give directions, and travel by public transport.',
  icon: 'TramFront',
  lessons: [
    {
      id: 'en-m08-l1',
      order: 1,
      title: 'Places in Town: zum, zur',
      canDo: 'I can name places in town and say where I am going.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'In town',
          items: [
            { de: 'der Bahnhof', tr: 'the (train) station', pron: 'dair BAHN-hohf', article: 'der', plural: 'die Bahnhöfe' },
            { de: 'die Haltestelle', tr: 'the (bus / tram) stop', pron: 'dee HAL-tuh-shtel-luh', article: 'die', plural: 'die Haltestellen' },
            { de: 'die Post', tr: 'the post office', pron: 'dee POST', article: 'die' },
            { de: 'die Bank', tr: 'the bank', pron: 'dee BANK', article: 'die', plural: 'die Banken' },
            { de: 'die Apotheke', tr: 'the pharmacy', pron: 'dee a-po-TAY-kuh', article: 'die', plural: 'die Apotheken' },
            { de: 'das Krankenhaus', tr: 'the hospital', pron: 'dass KRAN-ken-hows', article: 'das', plural: 'die Krankenhäuser' },
            { de: 'der Supermarkt', tr: 'the supermarket', pron: 'dair ZOO-per-markt', article: 'der', plural: 'die Supermärkte' },
            { de: 'das Rathaus', tr: 'the town hall', pron: 'dass RAHT-hows', article: 'das', plural: 'die Rathäuser' },
            { de: 'der Park', tr: 'the park', pron: 'dair PARK', article: 'der', plural: 'die Parks' },
            { de: 'die Straße', tr: 'the street', pron: 'dee SHTRAH-suh', article: 'die', plural: 'die Straßen' },
            { de: 'der Platz', tr: 'the square', pron: 'dair PLATS', article: 'der', plural: 'die Plätze' },
            { de: 'gehen', tr: 'to go (on foot), walk', pron: 'GAY-en' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "to the …" = zum / zur',
          explanationMd:
            'To say where you are going to a building or place, German uses **zu** + the dative: **zu dem → zum** (der / das), **zu der → zur** (die). English just says "to the": *I’m going to the station* = **Ich gehe zum Bahnhof.** For towns and countries without an article use **nach**: *Ich fahre nach Wien.* For home: **nach Hause**.',
          tables: [
            {
              headers: ['Noun', 'Where to?'],
              rows: [
                ['der Bahnhof', 'zum Bahnhof'],
                ['das Rathaus', 'zum Rathaus'],
                ['die Post', 'zur Post'],
                ['die Apotheke', 'zur Apotheke'],
                ['Wien (city)', 'nach Wien'],
              ],
            },
          ],
          examples: [
            { de: 'Ich gehe zur Bank und dann zum Supermarkt.', tr: 'I’m going to the bank and then to the supermarket.' },
            { de: 'Am Abend fahre ich nach Hause.', tr: 'In the evening I go home.' },
          ],
          pitfalls: [
            'gehen = go on foot; fahren = go by vehicle: Ich fahre zum Bahnhof (by car, bus …).',
            'Not "zu Hause gehen" — going home is "nach Hause"; being at home is "zu Hause".',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Running errands',
          register: 'informell',
          lines: [
            { speaker: 'Jonas', de: 'Wohin gehst du?', tr: 'Where are you going?' },
            { speaker: 'Lena', de: 'Zur Post und dann zur Apotheke.', tr: 'To the post office and then to the pharmacy.' },
            { speaker: 'Jonas', de: 'Gehst du auch zum Supermarkt?', tr: 'Are you going to the supermarket too?' },
            { speaker: 'Lena', de: 'Nein, aber ich komme um sechs nach Hause.', tr: 'No, but I’ll be home at six.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Ich gehe ___ Bahnhof. (der)', blanks: [{ answer: 'zum' }] },
            { kind: 'fill', promptMd: 'Ich gehe ___ Post. (die)', blanks: [{ answer: 'zur' }] },
            { kind: 'fill', promptMd: 'Wir fahren ___ Salzburg.', blanks: [{ answer: 'nach' }] },
            { kind: 'fill', promptMd: 'Um sechs gehe ich ___ Hause.', blanks: [{ answer: 'nach' }] },
            {
              kind: 'mc',
              promptMd: '"I’m going to the pharmacy." — which one is correct?',
              options: ['Ich gehe zur Apotheke.', 'Ich gehe zum Apotheke.', 'Ich gehe nach Apotheke.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"Where are you going?" (informal)', answer: 'Wohin gehst du', alts: ['Wohin gehst du?', 'Wo gehst du hin?'] },
            {
              kind: 'match',
              promptMd: 'Match each place with its meaning.',
              pairs: [
                { left: 'die Haltestelle', right: 'the stop' },
                { left: 'das Rathaus', right: 'the town hall' },
                { left: 'die Apotheke', right: 'the pharmacy' },
                { left: 'der Bahnhof', right: 'the station' },
              ],
            },
            { kind: 'tf', textDe: 'Lena geht zur Post und dann zur Apotheke.', statement: 'Lena geht zum Supermarkt.', answer: false, explanation: 'Sie geht zur Post und zur Apotheke.' },
            { kind: 'mc', promptMd: '🎧 Listen: where is the person going?', audioText: 'Ich gehe jetzt zur Bank.', options: ['to the bank', 'to the station', 'home'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Plan your errands for Saturday aloud: say three places you go to, in order.',
          modelPhrases: [
            'Zuerst gehe ich zur Bank. = First I go to the bank.',
            'Dann gehe ich zum Supermarkt. = Then I go to the supermarket.',
            'Am Abend fahre ich nach Hause. = In the evening I go home.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'to the station', back: 'zum Bahnhof' },
            { front: 'to the post office', back: 'zur Post' },
            { front: '(to) home', back: 'nach Hause' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Hauptplatz and Gasse',
          bodyMd:
            'Many Austrian towns are built around a **Hauptplatz** (main square) with the **Rathaus** and a church. Small streets are often called **Gasse** (lane) in Austria — *Lindengasse, Getreidegasse* — while bigger ones are **Straße**.',
        },
        {
          type: 'task',
          instruction: 'Write five places near your home and next to each one write "zum …" or "zur …".',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'zum or zur?',
              buckets: ['zum', 'zur'],
              items: [
                { text: '___ Bahnhof', bucket: 0 },
                { text: '___ Supermarkt', bucket: 0 },
                { text: '___ Rathaus', bucket: 0 },
                { text: '___ Post', bucket: 1 },
                { text: '___ Bank', bucket: 1 },
                { text: '___ Haltestelle', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Ich gehe zum Post.',
              wrongIndex: 2,
              fix: 'zur',
              explanation: 'die Post → zur Post.',
            },
            {
              kind: 'spot',
              promptMd: 'You are going home.',
              sentence: 'Ich gehe jetzt zu Hause.',
              wrongIndex: 3,
              fix: 'nach',
              explanation: 'Going home = nach Hause; zu Hause = at home.',
            },
            {
              kind: 'spot',
              sentence: 'Wir fahren zu Wien.',
              wrongIndex: 2,
              fix: 'nach',
              explanation: 'Cities and countries without an article: nach Wien.',
            },
            { kind: 'speak', text: 'Ich gehe zur Post und dann zum Bahnhof.', tr: 'I’m going to the post office and then to the station.' },
            { kind: 'speak', text: 'Wohin gehst du?', tr: 'Where are you going? (informal)', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m08-l2',
      order: 2,
      title: 'Asking for Directions',
      canDo: 'I can ask the way and understand simple directions.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Directions',
          items: [
            { de: 'Wie komme ich zum …?', tr: 'How do I get to the …?', pron: 'vee KOM-muh ikh tsoom' },
            { de: 'geradeaus', tr: 'straight on', pron: 'geh-RAH-duh-OWS' },
            { de: 'links', tr: 'left', pron: 'links' },
            { de: 'rechts', tr: 'right', pron: 'rekhts' },
            { de: 'die erste Straße', tr: 'the first street', pron: 'dee AIR-stuh SHTRAH-suh' },
            { de: 'die Ampel', tr: 'the traffic lights', pron: 'dee AM-pel', article: 'die', plural: 'die Ampeln' },
            { de: 'die Kreuzung', tr: 'the crossroads, junction', pron: 'dee KROY-tsoong', article: 'die', plural: 'die Kreuzungen' },
            { de: 'die Ecke', tr: 'the corner', pron: 'dee EK-kuh', article: 'die', plural: 'die Ecken' },
            { de: 'weit', tr: 'far', pron: 'vite' },
            { de: 'nah', tr: 'near, close', pron: 'nah' },
            { de: 'hier', tr: 'here', pron: 'heer' },
            { de: 'dort', tr: 'there', pron: 'dort' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Directions: "Gehen Sie …"',
          explanationMd:
            'English directions use the plain verb: *Go straight on. Turn left.* German polite directions put the verb first and add **Sie**: **Gehen Sie geradeaus. Gehen Sie links.** With a friend take the verb stem without -en: **geh(en) → Geh geradeaus!**, **fahr(en) → Fahr bis zur Ampel!** Verbs that change e → i keep the i: **nehmen → du nimmst → Nimm die erste Straße rechts!** (but fahren → Fahr, without ä).',
          tables: [
            {
              headers: ['Sie (formal)', 'du (informal)'],
              rows: [
                ['Gehen Sie geradeaus.', 'Geh geradeaus.'],
                ['Nehmen Sie die erste Straße links.', 'Nimm die erste Straße links.'],
                ['Fahren Sie bis zur Ampel.', 'Fahr bis zur Ampel.'],
              ],
            },
          ],
          examples: [
            { de: 'Entschuldigung, wie komme ich zum Bahnhof?', tr: 'Excuse me, how do I get to the station?' },
            { de: 'Gehen Sie geradeaus und dann an der Ampel rechts.', tr: 'Go straight on and then right at the traffic lights.' },
          ],
          pitfalls: [
            'Don’t forget Sie in the polite form: "Gehen Sie links", not just "Gehen links".',
            'links = left, rechts = right — the s at the end is not a plural.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'In the street',
          register: 'formell',
          lines: [
            { speaker: 'Tom', de: 'Entschuldigung, wie komme ich zum Rathaus?', tr: 'Excuse me, how do I get to the town hall?' },
            { speaker: 'Frau Berger', de: 'Gehen Sie hier geradeaus bis zur Ampel.', tr: 'Go straight on here as far as the traffic lights.' },
            { speaker: 'Frau Berger', de: 'Dann nehmen Sie die zweite Straße links.', tr: 'Then take the second street on the left.' },
            { speaker: 'Tom', de: 'Ist es weit?', tr: 'Is it far?' },
            { speaker: 'Frau Berger', de: 'Nein, nur fünf Minuten zu Fuß.', tr: 'No, only five minutes on foot.' },
            { speaker: 'Tom', de: 'Vielen Dank!', tr: 'Thank you very much!' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'order', promptMd: '"Go straight on." (formal)', words: ['Sie', 'geradeaus.', 'Gehen'], answer: 'Gehen Sie geradeaus.' },
            { kind: 'order', promptMd: '"How do I get to the station?"', words: ['komme', 'Bahnhof?', 'Wie', 'zum', 'ich'], answer: 'Wie komme ich zum Bahnhof?' },
            { kind: 'fill', promptMd: '___ Sie die erste Straße rechts. (nehmen)', blanks: [{ answer: 'Nehmen' }] },
            { kind: 'fill', promptMd: 'Geh bis zur ___ und dann links. (traffic lights)', blanks: [{ answer: 'Ampel' }] },
            {
              kind: 'mc',
              promptMd: 'Which one is polite (Sie)?',
              options: ['Gehen Sie links.', 'Geh links.', 'Gehen links.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"Is it far?"', answer: 'Ist es weit', alts: ['Ist es weit?', 'Ist das weit?'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'geradeaus', right: 'straight on' },
                { left: 'die Ecke', right: 'the corner' },
                { left: 'die Kreuzung', right: 'the junction' },
                { left: 'nah', right: 'near' },
              ],
            },
            { kind: 'tf', textDe: 'Gehen Sie geradeaus bis zur Ampel. Dann nehmen Sie die zweite Straße links.', statement: 'An der Ampel geht man rechts.', answer: false, explanation: 'die zweite Straße links.' },
            { kind: 'mc', promptMd: '🎧 Listen: which way?', audioText: 'Nehmen Sie die erste Straße rechts.', options: ['first street on the right', 'first street on the left', 'straight on'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Explain the way from your home to the nearest supermarket — once formally (Sie) and once to a friend (du).',
          modelPhrases: [
            'Gehen Sie geradeaus bis zur Kreuzung. = Go straight on to the crossroads.',
            'Nimm die erste Straße links. = Take the first street on the left.',
            'Der Supermarkt ist an der Ecke. = The supermarket is on the corner.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'How do I get to the …?', back: 'Wie komme ich zum / zur …?' },
            { front: 'Go straight on. (formal)', back: 'Gehen Sie geradeaus.' },
            { front: 'the traffic lights', back: 'die Ampel' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Wait for the green man',
          bodyMd:
            'In Austria and Germany pedestrians generally wait at a red light, even when the street is empty — crossing on red can be fined and is seen as a bad example for children. Cyclists often have their own lanes; don’t walk on the **Radweg** (cycle path).',
        },
        {
          type: 'task',
          instruction: 'Write directions (4–5 sentences) from a station to a place in your town, using Gehen Sie / Nehmen Sie.',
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
                { text: 'Gehen Sie links.', bucket: 0 },
                { text: 'Nehmen Sie den Bus.', bucket: 0 },
                { text: 'Fahren Sie geradeaus.', bucket: 0 },
                { text: 'Geh links.', bucket: 1 },
                { text: 'Nimm den Bus.', bucket: 1 },
                { text: 'Fahr geradeaus.', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'Polite directions.',
              sentence: 'Gehen du geradeaus.',
              wrongIndex: 1,
              fix: 'Sie',
              explanation: 'Polite: Gehen Sie geradeaus. (Informal: Geh geradeaus.)',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "Take the first street on the left."',
              sentence: 'Nehmen Sie die erste Straße rechts.',
              wrongIndex: 5,
              fix: 'links',
              explanation: 'left = links, right = rechts.',
            },
            {
              kind: 'spot',
              sentence: 'Wie komme ich zur Bahnhof?',
              wrongIndex: 3,
              fix: 'zum',
              explanation: 'der Bahnhof → zum Bahnhof.',
            },
            { kind: 'speak', text: 'Entschuldigung, wie komme ich zum Bahnhof?', tr: 'Excuse me, how do I get to the station?' },
            { kind: 'speak', text: 'Ist es weit?', tr: 'Is it far?', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m08-l3',
      order: 3,
      title: 'By Bus, Tram and Train',
      canDo: 'I can buy a ticket, ask when a train leaves and say how I travel.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Public transport',
          items: [
            { de: 'der Bus', tr: 'the bus', pron: 'dair BOOS', article: 'der', plural: 'die Busse' },
            { de: 'die Straßenbahn', tr: 'the tram', pron: 'dee SHTRAH-sen-bahn', article: 'die', plural: 'die Straßenbahnen' },
            { de: 'die U-Bahn', tr: 'the underground, subway', pron: 'dee OO-bahn', article: 'die', plural: 'die U-Bahnen' },
            { de: 'der Zug', tr: 'the train', pron: 'dair TSOOK', article: 'der', plural: 'die Züge' },
            { de: 'das Auto', tr: 'the car', pron: 'dass OW-toh', article: 'das', plural: 'die Autos' },
            { de: 'das Fahrrad', tr: 'the bicycle', pron: 'dass FAHR-raht', article: 'das', plural: 'die Fahrräder' },
            { de: 'zu Fuß', tr: 'on foot', pron: 'tsoo FOOSS' },
            { de: 'die Fahrkarte', tr: 'the ticket', pron: 'dee FAHR-kar-tuh', article: 'die', plural: 'die Fahrkarten' },
            { de: 'das Gleis', tr: 'the platform, track', pron: 'dass GLICE', article: 'das', plural: 'die Gleise' },
            { de: 'abfahren', tr: 'to depart, leave', pron: 'AP-fah-ren' },
            { de: 'ankommen', tr: 'to arrive', pron: 'AN-kom-men' },
            { de: 'umsteigen', tr: 'to change (trains / buses)', pron: 'OOM-shty-gen' },
            { de: 'die Verspätung', tr: 'the delay', pron: 'dee fer-SHPAY-toong', article: 'die', plural: 'die Verspätungen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "by bus" = mit dem Bus',
          explanationMd:
            'English says "**by** bus", with no article. German says **mit** + article in the dative: **mit dem Bus, mit dem Zug, mit dem Auto** (der / das → dem), **mit der U-Bahn, mit der Straßenbahn** (die → der). Only walking is different: **zu Fuß**. Travel verbs **abfahren, ankommen, umsteigen** are separable — the prefix goes to the end.',
          tables: [
            {
              headers: ['Noun', 'How?'],
              rows: [
                ['der Bus', 'mit dem Bus'],
                ['das Fahrrad', 'mit dem Fahrrad'],
                ['die U-Bahn', 'mit der U-Bahn'],
                ['die Straßenbahn', 'mit der Straßenbahn'],
                ['—', 'zu Fuß'],
              ],
            },
          ],
          examples: [
            { de: 'Ich fahre mit der U-Bahn zur Arbeit.', tr: 'I go to work by underground.' },
            { de: 'Der Zug fährt um 8:15 Uhr ab und kommt um 10:40 Uhr an.', tr: 'The train leaves at 8:15 and arrives at 10:40.' },
          ],
          pitfalls: [
            'Not "mit Bus" — always with the article: mit dem Bus.',
            'abfahren: Der Zug fährt um acht ab (the prefix ab goes to the end).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'At the ticket counter',
          register: 'formell',
          lines: [
            { speaker: 'Emma', de: 'Eine Fahrkarte nach Graz, bitte.', tr: 'A ticket to Graz, please.' },
            { speaker: 'Verkäufer', de: 'Einfach oder hin und zurück?', tr: 'Single or return?' },
            { speaker: 'Emma', de: 'Hin und zurück, bitte. Wann fährt der nächste Zug ab?', tr: 'Return, please. When does the next train leave?' },
            { speaker: 'Verkäufer', de: 'Um 9:20 Uhr von Gleis 4.', tr: 'At 9:20 from platform 4.' },
            { speaker: 'Emma', de: 'Muss ich umsteigen?', tr: 'Do I have to change?' },
            { speaker: 'Verkäufer', de: 'Nein, der Zug fährt direkt.', tr: 'No, the train goes direct.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: how Tom gets to work',
          textDe: 'Tom wohnt in Wien. Er fährt jeden Tag mit der U-Bahn zur Arbeit. Er muss einmal umsteigen. Bei schönem Wetter fährt er mit dem Fahrrad. Am Wochenende geht er viel zu Fuß.',
          textTr: 'Tom lives in Vienna. Every day he goes to work by underground. He has to change once. When the weather is nice he cycles. At the weekend he walks a lot.',
          questions: [
            { q: 'Wie fährt Tom zur Arbeit?', a: 'Mit der U-Bahn.' },
            { q: 'Wie oft muss er umsteigen?', a: 'Einmal.' },
            { q: 'Was macht er bei schönem Wetter?', a: 'Er fährt mit dem Fahrrad.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Ich fahre mit ___ Bus. (der)', blanks: [{ answer: 'dem' }] },
            { kind: 'fill', promptMd: 'Wir fahren mit ___ U-Bahn. (die)', blanks: [{ answer: 'der' }] },
            { kind: 'fill', promptMd: 'Der Zug fährt um acht ___. (abfahren)', blanks: [{ answer: 'ab' }] },
            { kind: 'fill', promptMd: 'Ich gehe zu ___. (on foot)', blanks: [{ answer: 'Fuß' }] },
            {
              kind: 'mc',
              promptMd: '"I go to work by car." — which one is correct?',
              options: ['Ich fahre mit dem Auto zur Arbeit.', 'Ich fahre mit Auto zur Arbeit.', 'Ich fahre bei dem Auto zur Arbeit.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"When does the next train leave?"', answer: 'Wann fährt der nächste Zug ab', alts: ['Wann fährt der nächste Zug ab?'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'das Gleis', right: 'the platform' },
                { left: 'umsteigen', right: 'to change' },
                { left: 'die Verspätung', right: 'the delay' },
                { left: 'hin und zurück', right: 'return (ticket)' },
              ],
            },
            { kind: 'tf', textDe: 'Tom fährt jeden Tag mit der U-Bahn zur Arbeit.', statement: 'Tom fährt mit dem Auto zur Arbeit.', answer: false, explanation: 'Mit der U-Bahn.' },
            { kind: 'mc', promptMd: '🎧 Listen: which platform?', audioText: 'Der Zug nach Graz fährt um neun Uhr zwanzig von Gleis vier ab.', options: ['platform 4', 'platform 9', 'platform 2'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Say how you get to work, school or the shops — and buy a return ticket to a city you like.',
          modelPhrases: [
            'Ich fahre mit dem Bus zur Arbeit. = I go to work by bus.',
            'Eine Fahrkarte nach Linz, hin und zurück, bitte. = A return ticket to Linz, please.',
            'Muss ich umsteigen? = Do I have to change?',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'by bus', back: 'mit dem Bus' },
            { front: 'on foot', back: 'zu Fuß' },
            { front: 'single or return?', back: 'einfach oder hin und zurück?' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Öffis and the Bim',
          bodyMd:
            'Austrians call public transport **die Öffis**. In Vienna the tram is affectionately called **die Bim**. Tickets are bought before you travel — from machines, counters or apps — and in some places paper tickets must be stamped (**entwerten**) before the journey; check the rules of the local transport company. Austria’s national railway is the **ÖBB**.',
        },
        {
          type: 'task',
          instruction: 'Look up a real train connection between two Austrian cities and write: when it leaves, when it arrives and whether you have to change.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'mit dem or mit der?',
              buckets: ['mit dem', 'mit der'],
              items: [
                { text: '___ Bus', bucket: 0 },
                { text: '___ Zug', bucket: 0 },
                { text: '___ Fahrrad', bucket: 0 },
                { text: '___ U-Bahn', bucket: 1 },
                { text: '___ Straßenbahn', bucket: 1 },
                { text: '___ Bahn', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Ich fahre mit die U-Bahn.',
              wrongIndex: 3,
              fix: 'der',
              explanation: 'mit + dative: die U-Bahn → mit der U-Bahn.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "The train arrives at ten."',
              sentence: 'Der Zug kommt um zehn ab.',
              wrongIndex: 5,
              fix: 'an',
              explanation: 'arrive = ankommen → kommt … an.',
            },
            {
              kind: 'spot',
              promptMd: 'You walk.',
              sentence: 'Ich gehe mit Fuß zur Arbeit.',
              wrongIndex: 2,
              fix: 'zu',
              explanation: 'on foot = zu Fuß.',
            },
            { kind: 'speak', text: 'Ich fahre mit der U-Bahn zur Arbeit.', tr: 'I go to work by underground.' },
            { kind: 'speak', text: 'Wann fährt der nächste Zug ab?', tr: 'When does the next train leave?', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m08-test',
    title: 'Module 8 Test',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Ich gehe ___ Supermarkt. (der)', blanks: [{ answer: 'zum' }] },
      { kind: 'fill', promptMd: 'Sie geht ___ Apotheke. (die)', blanks: [{ answer: 'zur' }] },
      { kind: 'mc', promptMd: 'Going home:', options: ['nach Hause', 'zu Hause', 'zum Hause'], correctIndex: 0 },
      { kind: 'order', promptMd: '"Take the first street on the left." (formal)', words: ['die', 'Nehmen', 'links.', 'erste', 'Sie', 'Straße'], answer: 'Nehmen Sie die erste Straße links.' },
      { kind: 'fill', promptMd: 'Ich fahre mit ___ Zug. (der)', blanks: [{ answer: 'dem' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"How do I get to the station?"', answer: 'Wie komme ich zum Bahnhof', alts: ['Wie komme ich zum Bahnhof?'] },
      { kind: 'fill', promptMd: 'Der Zug kommt um elf ___. (ankommen)', blanks: [{ answer: 'an' }] },
      { kind: 'mc', promptMd: '🎧 Listen: how does the speaker get to work?', audioText: 'Ich fahre jeden Tag mit dem Fahrrad zur Arbeit.', options: ['by bike', 'by bus', 'on foot'], correctIndex: 0 },
      { kind: 'tf', statement: 'In Vienna "die Bim" is the tram.', answer: true },
      {
        kind: 'match',
        promptMd: 'Match each word with its meaning.',
        pairs: [
          { left: 'geradeaus', right: 'straight on' },
          { left: 'die Fahrkarte', right: 'the ticket' },
          { left: 'die Haltestelle', right: 'the stop' },
          { left: 'weit', right: 'far' },
        ],
      },
    ],
  },
};
