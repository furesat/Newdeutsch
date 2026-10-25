import type { Module } from '@/types/content';

// English-medium A1 — Module 12. Written for English speakers: weather with "es" like "it's
// raining", degrees Celsius, seasons and months with im, "wear" = tragen / anziehen (put on),
// and bei Regen / wenn es kalt ist (verb at the end after wenn).
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM12: Module = {
  id: 'en-m12',
  order: 12,
  title: 'Weather, Seasons and Clothes',
  titleDe: 'Wetter, Jahreszeiten & Kleidung',
  goal: 'I can talk about the weather, the seasons and months, and say what I wear in different weather.',
  icon: 'CloudSun',
  lessons: [
    {
      id: 'en-m12-l1',
      order: 1,
      title: 'What’s the Weather Like?',
      canDo: 'I can describe the weather and understand a simple forecast.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Weather',
          items: [
            { de: 'das Wetter', tr: 'the weather', pron: 'dass VET-ter', article: 'das' },
            { de: 'die Sonne', tr: 'the sun', pron: 'dee ZON-nuh', article: 'die' },
            { de: 'der Regen', tr: 'the rain', pron: 'dair RAY-gen', article: 'der' },
            { de: 'der Schnee', tr: 'the snow', pron: 'dair SHNAY', article: 'der' },
            { de: 'der Wind', tr: 'the wind', pron: 'dair VINT', article: 'der' },
            { de: 'die Wolke', tr: 'the cloud', pron: 'dee VOL-kuh', article: 'die', plural: 'die Wolken' },
            { de: 'es regnet', tr: 'it’s raining', pron: 'es RAYG-net' },
            { de: 'es schneit', tr: 'it’s snowing', pron: 'es SHNITE' },
            { de: 'die Sonne scheint', tr: 'the sun is shining', pron: 'dee ZON-nuh SHINE-t' },
            { de: 'warm', tr: 'warm', pron: 'varm' },
            { de: 'kalt', tr: 'cold', pron: 'kalt' },
            { de: 'heiß', tr: 'hot', pron: 'hice' },
            { de: 'bewölkt', tr: 'cloudy', pron: 'beh-VURLKT' },
            { de: 'der Grad', tr: 'the degree', pron: 'dair GRAHT', article: 'der', plural: 'die Grad' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Weather with "es" — just like "it"',
          explanationMd:
            'Like English "**it’s** raining", German uses **es**: **Es regnet. Es schneit. Es ist kalt. Es ist windig.** Ask: **Wie ist das Wetter?** Temperatures are in **Celsius**: *Es sind 20 Grad* (in Austria often *Es hat 20 Grad*). Below zero: **minus** — *Es sind minus fünf Grad.*',
          tables: [
            {
              headers: ['English', 'German'],
              rows: [
                ['It’s raining.', 'Es regnet.'],
                ['It’s sunny.', 'Die Sonne scheint. / Es ist sonnig.'],
                ['It’s 25 degrees.', 'Es sind 25 Grad.'],
                ['It’s minus three.', 'Es sind minus drei Grad.'],
              ],
            },
          ],
          examples: [
            { de: 'Heute ist es bewölkt, aber morgen scheint die Sonne.', tr: 'Today it’s cloudy, but tomorrow the sun will shine.' },
            { de: 'Wie ist das Wetter in Innsbruck? – Es schneit!', tr: 'What’s the weather like in Innsbruck? – It’s snowing!' },
          ],
          pitfalls: [
            '30 Grad is hot (≈ 86 °F); 0 Grad is freezing.',
            'Grad has no plural -e here: 20 Grad (not "20 Grade").',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Planning a hike',
          register: 'informell',
          lines: [
            { speaker: 'Lena', de: 'Wie ist das Wetter morgen?', tr: 'What’s the weather like tomorrow?' },
            { speaker: 'Jonas', de: 'Am Vormittag regnet es, aber am Nachmittag scheint die Sonne.', tr: 'In the morning it’s raining, but in the afternoon the sun will shine.' },
            { speaker: 'Lena', de: 'Und wie warm wird es?', tr: 'And how warm will it be?' },
            { speaker: 'Jonas', de: 'Ungefähr achtzehn Grad.', tr: 'About eighteen degrees.' },
            { speaker: 'Lena', de: 'Dann wandern wir am Nachmittag!', tr: 'Then we’ll hike in the afternoon!' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: the forecast',
          textDe: 'Wetter für Salzburg: Am Montag ist es sonnig und warm, bis 24 Grad. Am Dienstag kommen Wolken und am Abend regnet es. Am Mittwoch ist es windig und kühl, nur 15 Grad.',
          textTr: 'Weather for Salzburg: on Monday it’s sunny and warm, up to 24 degrees. On Tuesday clouds come and in the evening it rains. On Wednesday it’s windy and cool, only 15 degrees.',
          questions: [
            { q: 'Wie ist das Wetter am Montag?', a: 'Sonnig und warm.' },
            { q: 'Wann regnet es?', a: 'Am Dienstagabend.' },
            { q: 'Wie warm ist es am Mittwoch?', a: '15 Grad.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Es ___. (it’s raining — regnen)', blanks: [{ answer: 'regnet' }] },
            { kind: 'fill', promptMd: 'Die Sonne ___. (scheinen)', blanks: [{ answer: 'scheint' }] },
            { kind: 'fill', promptMd: 'Heute sind es zwanzig ___.', blanks: [{ answer: 'Grad' }] },
            {
              kind: 'mc',
              promptMd: '"What’s the weather like?"',
              options: ['Wie ist das Wetter?', 'Was ist das Wetter?', 'Wie geht das Wetter?'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"It’s snowing."', answer: 'Es schneit', alts: ['Es schneit.'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'bewölkt', right: 'cloudy' },
                { left: 'heiß', right: 'hot' },
                { left: 'der Wind', right: 'the wind' },
                { left: 'der Regen', right: 'the rain' },
              ],
            },
            { kind: 'tf', textDe: 'Am Mittwoch ist es windig und kühl, nur 15 Grad.', statement: 'Am Mittwoch ist es heiß.', answer: false, explanation: 'kühl, 15 Grad.' },
            { kind: 'mc', promptMd: '🎧 Listen: what’s the temperature?', audioText: 'Heute sind es minus drei Grad.', options: ['−3 °C', '3 °C', '13 °C'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Describe today’s weather where you are, and the weather forecast for tomorrow.',
          modelPhrases: [
            'Heute ist es kalt und bewölkt. = Today it’s cold and cloudy.',
            'Es sind zehn Grad. = It’s ten degrees.',
            'Morgen scheint die Sonne. = Tomorrow the sun will shine.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'It’s raining.', back: 'Es regnet.' },
            { front: 'What’s the weather like?', back: 'Wie ist das Wetter?' },
            { front: 'It’s 20 degrees.', back: 'Es sind 20 Grad.' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Föhn and Schnürlregen',
          bodyMd:
            'In the Alps a warm, dry wind called the **Föhn** can suddenly raise the temperature. Salzburg is known for long, steady rain — locals call it **Schnürlregen** ("string rain"). Weather in the mountains changes fast, so check the forecast before a hike.',
        },
        {
          type: 'task',
          instruction: 'Look at a weather app and write the forecast for the next three days in German.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Good weather or bad weather?',
              buckets: ['Nice weather', 'Bad weather'],
              items: [
                { text: 'Die Sonne scheint.', bucket: 0 },
                { text: 'Es ist warm.', bucket: 0 },
                { text: 'Es sind 24 Grad.', bucket: 0 },
                { text: 'Es regnet.', bucket: 1 },
                { text: 'Es ist windig und kalt.', bucket: 1 },
                { text: 'Es gibt ein Gewitter.', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "It’s raining."',
              sentence: 'Es schneit heute den ganzen Tag.',
              wrongIndex: 1,
              fix: 'regnet',
              explanation: 'rain = regnen → es regnet.',
            },
            {
              kind: 'spot',
              sentence: 'Was ist das Wetter heute?',
              wrongIndex: 0,
              fix: 'Wie',
              explanation: 'What’s the weather like? = Wie ist das Wetter?',
            },
            {
              kind: 'spot',
              sentence: 'Heute sind es zwanzig Grade.',
              wrongIndex: 4,
              fix: 'Grad',
              explanation: 'No plural ending: zwanzig Grad.',
            },
            { kind: 'speak', text: 'Heute ist es sonnig und warm.', tr: 'Today it’s sunny and warm.' },
            { kind: 'speak', text: 'Wie ist das Wetter?', tr: 'What’s the weather like?', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m12-l2',
      order: 2,
      title: 'Seasons and Months',
      canDo: 'I can name the seasons and months and say what I do at different times of year.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Seasons and months',
          items: [
            { de: 'die Jahreszeit', tr: 'the season', pron: 'dee YAH-res-tsite', article: 'die', plural: 'die Jahreszeiten' },
            { de: 'der Frühling', tr: 'spring', pron: 'dair FREW-ling', article: 'der' },
            { de: 'der Sommer', tr: 'summer', pron: 'dair ZOM-mer', article: 'der' },
            { de: 'der Herbst', tr: 'autumn, fall', pron: 'dair HAIRPST', article: 'der' },
            { de: 'der Winter', tr: 'winter', pron: 'dair VIN-ter', article: 'der' },
            { de: 'der Januar (AT: der Jänner)', tr: 'January', pron: 'dair YA-noo-ar', article: 'der' },
            { de: 'der Februar', tr: 'February', pron: 'dair FAY-broo-ar', article: 'der' },
            { de: 'der März', tr: 'March', pron: 'dair MAIRTS', article: 'der' },
            { de: 'der Juli', tr: 'July', pron: 'dair YOO-lee', article: 'der' },
            { de: 'der Oktober', tr: 'October', pron: 'dair ok-TOH-ber', article: 'der' },
            { de: 'der Dezember', tr: 'December', pron: 'dair deh-TSEM-ber', article: 'der' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 im Sommer, im Mai — but am Montag',
          explanationMd:
            'All seasons and months are **masculine (der)**. "In summer / in May" = **im** (in dem): *im Sommer, im Mai.* Compare the other time words you know: **am** + day or date (*am Montag, am 3. Mai*), **um** + clock time (*um acht Uhr*). Months are capitalised and look like English — careful with **März, Mai, Juni / Juli** pronunciation: *Juni* "YOO-nee", *Juli* "YOO-lee".',
          tables: [
            {
              headers: ['Time', 'Preposition', 'Example'],
              rows: [
                ['season', 'im', 'im Winter'],
                ['month', 'im', 'im Oktober'],
                ['day / date', 'am', 'am Freitag, am 1. Juli'],
                ['clock time', 'um', 'um halb acht'],
              ],
            },
          ],
          examples: [
            { de: 'Im Winter fahre ich Ski.', tr: 'In winter I go skiing.' },
            { de: 'Mein Urlaub ist im August.', tr: 'My holiday is in August.' },
          ],
          pitfalls: [
            'To avoid mixing up Juni and Juli on the phone, people often say "Juno" and "Julei".',
            'Not "in Sommer" — always im Sommer.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Favourite season',
          register: 'informell',
          lines: [
            { speaker: 'Anna', de: 'Welche Jahreszeit magst du am liebsten?', tr: 'Which season do you like best?' },
            { speaker: 'Tom', de: 'Den Herbst. Im Oktober sind die Farben so schön.', tr: 'Autumn. In October the colours are so beautiful.' },
            { speaker: 'Anna', de: 'Ich mag den Winter. Im Jänner fahre ich immer Ski.', tr: 'I like winter. In January I always go skiing.' },
            { speaker: 'Tom', de: 'Und wann hast du Geburtstag?', tr: 'And when is your birthday?' },
            { speaker: 'Anna', de: 'Im März, am zwölften.', tr: 'In March, on the twelfth.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: '___ Sommer gehe ich schwimmen.', blanks: [{ answer: 'Im' }] },
            { kind: 'fill', promptMd: 'Mein Geburtstag ist ___ Mai.', blanks: [{ answer: 'im' }] },
            { kind: 'fill', promptMd: 'Der Kurs beginnt ___ Montag.', blanks: [{ answer: 'am' }] },
            {
              kind: 'mc',
              promptMd: 'What is the article of every month and season?',
              options: ['der', 'die', 'das'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"In winter I go skiing."', answer: 'Im Winter fahre ich Ski', alts: ['Im Winter fahre ich Ski.', 'Ich fahre im Winter Ski', 'Ich fahre im Winter Ski.'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'der Herbst', right: 'autumn' },
                { left: 'der Frühling', right: 'spring' },
                { left: 'die Jahreszeit', right: 'the season' },
                { left: 'der Jänner', right: 'January (Austria)' },
              ],
            },
            { kind: 'tf', textDe: 'Im Jänner fährt Anna immer Ski.', statement: 'Anna fährt im Sommer Ski.', answer: false, explanation: 'Im Jänner (Winter).' },
            { kind: 'mc', promptMd: '🎧 Listen: when is the holiday?', audioText: 'Mein Urlaub ist im August.', options: ['in August', 'in April', 'in October'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Say what you like to do in each season, and in which month your birthday is.',
          modelPhrases: [
            'Im Sommer gehe ich gern schwimmen. = In summer I like going swimming.',
            'Im Herbst wandere ich. = In autumn I go hiking.',
            'Mein Geburtstag ist im Juni. = My birthday is in June.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'in summer', back: 'im Sommer' },
            { front: 'autumn', back: 'der Herbst' },
            { front: 'January (Austria)', back: 'der Jänner' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Jänner and Feber',
          bodyMd:
            'In Austria **January** is officially **Jänner**, and in speech you may also hear **Feber** for February. Both are standard Austrian German — you will see *Jänner* on calendars, forms and timetables.',
        },
        {
          type: 'task',
          instruction: 'Write one sentence for each season: what the weather is like and what you do.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'im, am or um?',
              buckets: ['im', 'am', 'um'],
              items: [
                { text: '___ Winter', bucket: 0 },
                { text: '___ Juli', bucket: 0 },
                { text: '___ Sonntag', bucket: 1 },
                { text: '___ 3. Mai', bucket: 1 },
                { text: '___ acht Uhr', bucket: 2 },
                { text: '___ halb neun', bucket: 2 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'In Sommer fahren wir ans Meer.',
              wrongIndex: 0,
              fix: 'Im',
              explanation: 'Seasons take im: im Sommer.',
            },
            {
              kind: 'spot',
              sentence: 'Mein Geburtstag ist am Oktober.',
              wrongIndex: 3,
              fix: 'im',
              explanation: 'Month alone → im Oktober; with a date → am 3. Oktober.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "In autumn the leaves are colourful."',
              sentence: 'Im Frühling sind die Blätter bunt.',
              wrongIndex: 1,
              fix: 'Herbst',
              explanation: 'autumn = der Herbst.',
            },
            { kind: 'speak', text: 'Im Winter fahre ich gern Ski.', tr: 'In winter I like skiing.' },
            { kind: 'speak', text: 'Welche Jahreszeit magst du am liebsten?', tr: 'Which season do you like best? (informal)', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m12-l3',
      order: 3,
      title: 'What to Wear: tragen, anziehen, wenn',
      canDo: 'I can say what I wear and what I put on in different weather.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Clothes for the weather',
          items: [
            { de: 'tragen', tr: 'to wear; to carry', pron: 'TRAH-gen' },
            { de: 'anziehen', tr: 'to put on (clothes)', pron: 'AN-tsee-en' },
            { de: 'ausziehen', tr: 'to take off (clothes)', pron: 'OWS-tsee-en' },
            { de: 'der Mantel', tr: 'the coat', pron: 'dair MAN-tel', article: 'der', plural: 'die Mäntel' },
            { de: 'der Schal', tr: 'the scarf', pron: 'dair SHAHL', article: 'der', plural: 'die Schals' },
            { de: 'die Mütze', tr: 'the woolly hat', pron: 'dee MEW-tsuh', article: 'die', plural: 'die Mützen' },
            { de: 'die Handschuhe', tr: 'the gloves (plural)', pron: 'dee HANT-shoo-uh', article: 'die' },
            { de: 'der Regenschirm', tr: 'the umbrella', pron: 'dair RAY-gen-sheerm', article: 'der', plural: 'die Regenschirme' },
            { de: 'die Sonnenbrille', tr: 'the sunglasses', pron: 'dee ZON-nen-bril-luh', article: 'die', plural: 'die Sonnenbrillen' },
            { de: 'das T-Shirt', tr: 'the T-shirt', pron: 'dass TEE-shirt', article: 'das', plural: 'die T-Shirts' },
            { de: 'kurz', tr: 'short', pron: 'koorts' },
            { de: 'warm', tr: 'warm', pron: 'varm' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 tragen, anziehen — and "wenn" sends the verb to the end',
          explanationMd:
            '**tragen** = to wear (state): *Sie trägt einen Mantel* (a → ä: du trägst, er trägt). **anziehen** = to put on (action), separable: *Ich ziehe eine Jacke an.* To say "when / if" use **wenn** — in the **wenn**-part the verb goes to the **end**: *Wenn es kalt **ist**, ziehe ich einen Schal an.* Short alternative with **bei** + noun: *Bei Regen nehme ich einen Regenschirm.*',
          tables: [
            {
              headers: ['wenn-part (verb last)', 'main part (verb first)'],
              rows: [
                ['Wenn es regnet,', 'nehme ich einen Schirm.'],
                ['Wenn die Sonne scheint,', 'trage ich eine Sonnenbrille.'],
                ['Wenn es kalt ist,', 'ziehe ich eine Mütze an.'],
              ],
            },
          ],
          examples: [
            { de: 'Im Sommer trage ich oft kurze Hosen.', tr: 'In summer I often wear shorts.' },
            { de: 'Bei Schnee ziehe ich warme Schuhe an.', tr: 'When there’s snow I put on warm shoes.' },
          ],
          pitfalls: [
            'After a wenn-part the main part starts with the verb: "…, ziehe ich …" (verb-comma-verb).',
            'tragen also means "to carry": Er trägt die Tasche.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Getting ready to go out',
          register: 'informell',
          lines: [
            { speaker: 'Emma', de: 'Es ist kalt draußen. Zieh deinen Mantel an!', tr: 'It’s cold outside. Put your coat on!' },
            { speaker: 'Lukas', de: 'Brauche ich auch eine Mütze?', tr: 'Do I need a hat too?' },
            { speaker: 'Emma', de: 'Ja, und Handschuhe. Es sind minus zwei Grad.', tr: 'Yes, and gloves. It’s minus two degrees.' },
            { speaker: 'Lukas', de: 'Und wenn es schneit?', tr: 'And if it snows?' },
            { speaker: 'Emma', de: 'Wenn es schneit, nehmen wir den Bus.', tr: 'If it snows, we’ll take the bus.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading',
          textDe: 'Lena packt für eine Woche in Tirol. Im Winter ist es dort sehr kalt. Sie nimmt einen warmen Mantel, eine Mütze, einen Schal und Handschuhe mit. Wenn die Sonne scheint, trägt sie auf der Piste eine Sonnenbrille.',
          textTr: 'Lena is packing for a week in Tyrol. In winter it’s very cold there. She takes a warm coat, a hat, a scarf and gloves. When the sun is shining, she wears sunglasses on the ski slope.',
          questions: [
            { q: 'Wohin fährt Lena?', a: 'Nach Tirol.' },
            { q: 'Was nimmt sie mit?', a: 'Einen Mantel, eine Mütze, einen Schal und Handschuhe.' },
            { q: 'Wann trägt sie eine Sonnenbrille?', a: 'Wenn die Sonne scheint.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Er ___ einen Mantel. (tragen)', blanks: [{ answer: 'trägt' }] },
            { kind: 'fill', promptMd: 'Ich ziehe eine Jacke ___. (anziehen)', blanks: [{ answer: 'an' }] },
            { kind: 'fill', promptMd: 'Wenn es regnet, ___ ich einen Schirm. (nehmen)', blanks: [{ answer: 'nehme' }] },
            { kind: 'order', promptMd: '"If it’s cold, I put on a scarf."', words: ['an.', 'Wenn', 'kalt', 'ich', 'es', 'ist,', 'ziehe', 'einen', 'Schal'], answer: 'Wenn es kalt ist, ziehe ich einen Schal an.' },
            {
              kind: 'mc',
              promptMd: 'Which sentence is correct?',
              options: ['Wenn die Sonne scheint, trage ich eine Sonnenbrille.', 'Wenn die Sonne scheint, ich trage eine Sonnenbrille.', 'Wenn scheint die Sonne, trage ich eine Sonnenbrille.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"When it rains I take an umbrella." (start with Bei Regen)', answer: 'Bei Regen nehme ich einen Regenschirm', alts: ['Bei Regen nehme ich einen Regenschirm.', 'Bei Regen nehme ich einen Schirm.', 'Bei Regen nehme ich einen Schirm'] },
            {
              kind: 'match',
              promptMd: 'Match each item with its meaning.',
              pairs: [
                { left: 'die Mütze', right: 'the woolly hat' },
                { left: 'der Schal', right: 'the scarf' },
                { left: 'der Regenschirm', right: 'the umbrella' },
                { left: 'die Handschuhe', right: 'the gloves' },
              ],
            },
            { kind: 'tf', textDe: 'Wenn die Sonne scheint, trägt Lena eine Sonnenbrille.', statement: 'Lena trägt bei Regen eine Sonnenbrille.', answer: false, explanation: 'Wenn die Sonne scheint.' },
            { kind: 'mc', promptMd: '🎧 Listen: what does the speaker put on?', audioText: 'Es ist kalt, ich ziehe meinen Mantel an.', options: ['a coat', 'a T-shirt', 'sunglasses'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Say what you wear in summer and in winter, and complete two wenn-sentences about the weather.',
          modelPhrases: [
            'Im Sommer trage ich T-Shirts. = In summer I wear T-shirts.',
            'Wenn es kalt ist, ziehe ich eine Mütze an. = When it’s cold, I put on a hat.',
            'Bei Regen nehme ich einen Schirm. = When it rains, I take an umbrella.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'to put on (clothes)', back: 'anziehen — ich ziehe … an' },
            { front: 'If it rains, I take an umbrella.', back: 'Wenn es regnet, nehme ich einen Schirm.' },
            { front: 'she wears', back: 'sie trägt' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Zwiebellook',
          bodyMd:
            'In the mountains people dress in layers — the **Zwiebellook** ("onion look") — because it can be cold in the morning and warm at noon. Many Austrians carry a light rain jacket all year round.',
        },
        {
          type: 'task',
          instruction: 'Write a packing list for a weekend trip and three wenn-sentences: what you will wear if it’s sunny, rainy or cold.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Summer or winter?',
              buckets: ['Summer', 'Winter'],
              items: [
                { text: 'das T-Shirt', bucket: 0 },
                { text: 'die Sonnenbrille', bucket: 0 },
                { text: 'kurze Hosen', bucket: 0 },
                { text: 'die Mütze', bucket: 1 },
                { text: 'die Handschuhe', bucket: 1 },
                { text: 'der Mantel', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'Talk about yourself (ich).',
              sentence: 'Wenn es regnet, nimmst ich einen Schirm.',
              wrongIndex: 3,
              fix: 'nehme',
              explanation: 'ich nehme — and after the wenn-part the verb comes first: …, nehme ich …'
            },
            {
              kind: 'spot',
              promptMd: 'Talk about Emma (sie).',
              sentence: 'Emma tragt heute einen Schal.',
              wrongIndex: 1,
              fix: 'trägt',
              explanation: 'tragen: sie trägt (a → ä).',
            },
            {
              kind: 'spot',
              sentence: 'Wenn es kalt ist, ziehe ich eine Mütze aus.',
              wrongIndex: 8,
              fix: 'an',
              explanation: 'put on = anziehen; ausziehen = take off.',
            },
            { kind: 'speak', text: 'Wenn es kalt ist, ziehe ich einen Mantel an.', tr: 'When it’s cold, I put on a coat.' },
            { kind: 'speak', text: 'Bei Regen nehme ich einen Schirm.', tr: 'When it rains, I take an umbrella.', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m12-test',
    title: 'Module 12 Test',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Es ___. (it’s snowing — schneien)', blanks: [{ answer: 'schneit' }] },
      { kind: 'mc', promptMd: '"What’s the weather like?"', options: ['Wie ist das Wetter?', 'Was ist das Wetter?', 'Wie macht das Wetter?'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Es sind fünfzehn ___.', blanks: [{ answer: 'Grad' }] },
      { kind: 'fill', promptMd: '___ Herbst ist es oft windig.', blanks: [{ answer: 'Im' }] },
      { kind: 'mc', promptMd: 'The article of "Sommer":', options: ['der', 'die', 'das'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Sie ___ einen Mantel. (tragen; she)', blanks: [{ answer: 'trägt' }] },
      { kind: 'order', promptMd: '"If it rains, I stay at home."', words: ['ich', 'Wenn', 'zu', 'bleibe', 'es', 'regnet,', 'Hause.'], answer: 'Wenn es regnet, bleibe ich zu Hause.' },
      { kind: 'mc', promptMd: '🎧 Listen: what’s the weather like?', audioText: 'Heute ist es bewölkt und windig.', options: ['cloudy and windy', 'sunny and warm', 'snowy and cold'], correctIndex: 0 },
      { kind: 'tf', statement: 'In Austria January is often called "Jänner".', answer: true },
      {
        kind: 'match',
        promptMd: 'Match each word with its meaning.',
        pairs: [
          { left: 'anziehen', right: 'to put on' },
          { left: 'der Frühling', right: 'spring' },
          { left: 'der Regenschirm', right: 'the umbrella' },
          { left: 'kalt', right: 'cold' },
        ],
      },
    ],
  },
};
