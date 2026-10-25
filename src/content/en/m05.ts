import type { Module } from '@/types/content';

// English-medium A1 — Module 5. Written for English speakers: the accusative shows up first in
// ordering (ein Kaffee → einen Kaffee, like he → him), polite "Ich hätte gern" instead of "I want",
// and "like to" expressed with gern after the verb.
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM05: Module = {
  id: 'en-m05',
  order: 5,
  title: 'Food and Restaurant',
  titleDe: 'Essen & Restaurant',
  goal: 'I can name food and drinks, order politely in a café or restaurant, pay, and say what I like.',
  icon: 'UtensilsCrossed',
  lessons: [
    {
      id: 'en-m05-l1',
      order: 1,
      title: 'Food, Drinks and "einen"',
      canDo: 'I can name everyday food and drinks and say what I take or want with the right article.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Food and drinks',
          items: [
            { de: 'der Kaffee', tr: 'the coffee', pron: 'dair KAF-fay', article: 'der' },
            { de: 'der Tee', tr: 'the tea', pron: 'dair TAY', article: 'der' },
            { de: 'der Saft', tr: 'the juice', pron: 'dair ZAFT', article: 'der', plural: 'die Säfte' },
            { de: 'das Mineralwasser', tr: 'the mineral water', pron: 'dass mi-neh-RAHL-vas-ser', article: 'das' },
            { de: 'das Bier', tr: 'the beer', pron: 'dass BEER', article: 'das' },
            { de: 'der Wein', tr: 'the wine', pron: 'dair VINE', article: 'der' },
            { de: 'das Brot', tr: 'the bread', pron: 'dass BROHT', article: 'das', plural: 'die Brote' },
            { de: 'das Brötchen', tr: 'the bread roll', pron: 'dass BRURT-khen', article: 'das', plural: 'die Brötchen' },
            { de: 'der Käse', tr: 'the cheese', pron: 'dair KAY-zuh', article: 'der' },
            { de: 'das Ei', tr: 'the egg', pron: 'dass EYE', article: 'das', plural: 'die Eier' },
            { de: 'die Suppe', tr: 'the soup', pron: 'dee ZOOP-puh', article: 'die', plural: 'die Suppen' },
            { de: 'der Salat', tr: 'the salad; the lettuce', pron: 'dair za-LAHT', article: 'der', plural: 'die Salate' },
            { de: 'das Obst', tr: 'fruit (uncountable)', pron: 'dass OHPST', article: 'das' },
            { de: 'das Gemüse', tr: 'vegetables (uncountable)', pron: 'dass geh-MEW-zuh', article: 'das' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Ordering: ein Kaffee → einen Kaffee',
          explanationMd:
            'English changes some pronouns when they are the object: *he → him*. German does this with **articles**. The thing you take, want or have is the object (**accusative**), and **only masculine** words change: **der → den, ein → einen, kein → keinen**. Feminine, neuter and plural stay the same.',
          tables: [
            {
              headers: ['', 'Subject', 'After nehmen / möchten / haben'],
              rows: [
                ['der (m)', 'Der Kaffee ist heiß.', 'Ich nehme einen Kaffee.'],
                ['die (f)', 'Die Suppe ist gut.', 'Ich nehme eine Suppe.'],
                ['das (n)', 'Das Bier ist kalt.', 'Ich nehme ein Bier.'],
                ['plural', 'Die Eier sind frisch.', 'Ich nehme zwei Eier.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich möchte einen Tee, bitte.', tr: 'I’d like a tea, please.' },
            { de: 'Wir nehmen den Salat und eine Suppe.', tr: 'We’ll have the salad and a soup.' },
          ],
          pitfalls: [
            'Only masculine nouns change: einen Kaffee, but eine Suppe and ein Bier.',
            'nehmen changes its vowel: ich nehme, but du nimmst, er nimmt.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Breakfast at home',
          register: 'informell',
          lines: [
            { speaker: 'Lena', de: 'Möchtest du einen Kaffee?', tr: 'Would you like a coffee?' },
            { speaker: 'Jonas', de: 'Nein danke, ich nehme einen Tee.', tr: 'No thanks, I’ll have a tea.' },
            { speaker: 'Lena', de: 'Und ein Ei?', tr: 'And an egg?' },
            { speaker: 'Jonas', de: 'Ja, gern. Haben wir noch Brot?', tr: 'Yes, please. Do we still have bread?' },
            { speaker: 'Lena', de: 'Nein, aber wir haben Brötchen.', tr: 'No, but we have rolls.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Ich nehme ___ Kaffee. (a)', blanks: [{ answer: 'einen' }] },
            { kind: 'fill', promptMd: 'Ich nehme ___ Suppe. (a)', blanks: [{ answer: 'eine' }] },
            { kind: 'fill', promptMd: 'Ich möchte ___ Bier. (a)', blanks: [{ answer: 'ein' }] },
            { kind: 'fill', promptMd: 'Du ___ einen Saft. (nehmen)', blanks: [{ answer: 'nimmst' }] },
            {
              kind: 'mc',
              promptMd: 'Which one is correct?',
              options: ['Ich möchte einen Salat.', 'Ich möchte ein Salat.', 'Ich möchte einer Salat.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"I’d like a tea, please."', answer: 'Ich möchte einen Tee, bitte', alts: ['Ich möchte einen Tee, bitte.', 'Ich möchte bitte einen Tee.', 'Einen Tee, bitte.'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'das Brötchen', right: 'the bread roll' },
                { left: 'der Saft', right: 'the juice' },
                { left: 'das Gemüse', right: 'vegetables' },
                { left: 'der Käse', right: 'the cheese' },
              ],
            },
            { kind: 'tf', textDe: 'Jonas nimmt einen Tee und ein Ei.', statement: 'Jonas trinkt Kaffee.', answer: false, explanation: 'Er nimmt einen Tee.' },
            { kind: 'mc', promptMd: '🎧 Listen: what does the person order?', audioText: 'Ich nehme eine Suppe und ein Mineralwasser.', options: ['soup and mineral water', 'salad and juice', 'soup and beer'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Say what you usually have for breakfast, lunch and dinner — with ein / eine / einen.',
          modelPhrases: [
            'Zum Frühstück nehme ich einen Kaffee und ein Brötchen. = For breakfast I have a coffee and a roll.',
            'Mittags esse ich eine Suppe. = At lunchtime I eat a soup.',
            'Am Abend trinke ich einen Tee. = In the evening I drink a tea.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'I’ll have a coffee.', back: 'Ich nehme einen Kaffee.' },
            { front: 'the bread roll', back: 'das Brötchen' },
            { front: 'vegetables', back: 'das Gemüse' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Semmel, Paradeiser, Erdäpfel',
          bodyMd:
            'Austria has its own food words: a bread roll is a **Semmel**, tomatoes are **Paradeiser**, potatoes are **Erdäpfel** and apricots are **Marillen**. Cream for coffee is **Obers**. Menus in Austria use these words, so it helps to recognise them.',
        },
        {
          type: 'task',
          instruction: 'Write your shopping list for breakfast for two people with the article of every word.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'After "Ich nehme …": einen, eine or ein?',
              buckets: ['einen', 'eine', 'ein'],
              items: [
                { text: 'Kaffee', bucket: 0 },
                { text: 'Salat', bucket: 0 },
                { text: 'Suppe', bucket: 1 },
                { text: 'Limonade', bucket: 1 },
                { text: 'Bier', bucket: 2 },
                { text: 'Brötchen', bucket: 2 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Ich nehme ein Kaffee, bitte.',
              wrongIndex: 2,
              fix: 'einen',
              explanation: 'der Kaffee → Ich nehme einen Kaffee.',
            },
            {
              kind: 'spot',
              sentence: 'Ich möchte einen Suppe.',
              wrongIndex: 2,
              fix: 'eine',
              explanation: 'die Suppe is feminine — it does not change: eine Suppe.',
            },
            {
              kind: 'spot',
              promptMd: 'Ask a friend.',
              sentence: 'Nehmst du einen Tee?',
              wrongIndex: 0,
              fix: 'Nimmst',
              explanation: 'nehmen changes its vowel: du nimmst.',
            },
            { kind: 'speak', text: 'Ich nehme einen Kaffee und ein Brötchen.', tr: 'I’ll have a coffee and a roll.' },
            { kind: 'speak', text: 'Möchtest du einen Tee?', tr: 'Would you like a tea? (informal)', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m05-l2',
      order: 2,
      title: 'In the Café and Restaurant',
      canDo: 'I can order politely, ask for the menu and pay the bill.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Ordering and paying',
          items: [
            { de: 'die Speisekarte', tr: 'the menu', pron: 'dee SHPY-zuh-kar-tuh', article: 'die', plural: 'die Speisekarten' },
            { de: 'Ich hätte gern …', tr: 'I’d like … (very polite)', pron: 'ikh HET-tuh gairn' },
            { de: 'Ich möchte …', tr: 'I’d like …', pron: 'ikh MURKH-tuh' },
            { de: 'Für mich …, bitte.', tr: '… for me, please.', pron: 'fewr mikh … BIT-tuh' },
            { de: 'die Rechnung', tr: 'the bill', pron: 'dee REKH-noong', article: 'die', plural: 'die Rechnungen' },
            { de: 'Zahlen, bitte!', tr: 'The bill, please! (lit. "to pay, please")', pron: 'TSAH-len BIT-tuh' },
            { de: 'zusammen', tr: 'together (one bill)', pron: 'tsoo-ZAM-men' },
            { de: 'getrennt', tr: 'separately (split bill)', pron: 'geh-TRENNT' },
            { de: 'Stimmt so.', tr: 'Keep the change.', pron: 'shtimt ZOH' },
            { de: 'das Trinkgeld', tr: 'the tip', pron: 'dass TRINK-gelt', article: 'das' },
            { de: 'der Kellner', tr: 'the waiter', pron: 'dair KEL-ner', article: 'der', plural: 'die Kellner' },
            { de: 'die Kellnerin', tr: 'the waitress', pron: 'dee KEL-ner-in', article: 'die', plural: 'die Kellnerinnen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Polite, not "I want"',
          explanationMd:
            '**Ich will** sounds like "I want" — too direct for ordering. Use **Ich möchte …** (I would like) or the extra-polite **Ich hätte gern …**. To ask: **Was möchten Sie?** / **Was darf es sein?** (What can I get you?). The thing you order is still accusative: *Ich hätte gern **einen** Apfelsaft.*',
          tables: [
            {
              headers: ['Waiter says', 'You answer'],
              rows: [
                ['Was darf es sein?', 'Ich hätte gern einen Kaffee.'],
                ['Und zu essen?', 'Für mich die Suppe, bitte.'],
                ['Zusammen oder getrennt?', 'Getrennt, bitte.'],
                ['Das macht 14,80 Euro.', '15, bitte. Stimmt so.'],
              ],
            },
          ],
          examples: [
            { de: 'Entschuldigung, die Speisekarte, bitte.', tr: 'Excuse me, the menu, please.' },
            { de: 'Ich hätte gern ein Glas Wasser.', tr: 'I’d like a glass of water.' },
          ],
          pitfalls: [
            '"Ich bekomme einen Kaffee" is also common and polite — bekommen means "to get", not "to become".',
            'To get the waiter’s attention say "Entschuldigung!" or "Zahlen, bitte!" — no snapping or whistling.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'In a café',
          register: 'formell',
          lines: [
            { speaker: 'Kellner', de: 'Grüß Gott! Was darf es sein?', tr: 'Hello! What can I get you?' },
            { speaker: 'Emma', de: 'Ich hätte gern einen Cappuccino und ein Stück Apfelstrudel.', tr: 'I’d like a cappuccino and a piece of apple strudel.' },
            { speaker: 'Kellner', de: 'Gern. Und für Sie?', tr: 'Certainly. And for you?' },
            { speaker: 'Tom', de: 'Für mich einen Tee, bitte.', tr: 'A tea for me, please.' },
            { speaker: 'Tom', de: 'Zahlen, bitte!', tr: 'The bill, please!' },
            { speaker: 'Kellner', de: 'Zusammen oder getrennt?', tr: 'Together or separately?' },
            { speaker: 'Emma', de: 'Zusammen, bitte. Stimmt so.', tr: 'Together, please. Keep the change.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: Speisekarte',
          textDe: 'Café am Markt — Frühstück: Brötchen mit Butter und Marmelade 4,50 € · Ei 1,80 € · Kaffee 3,40 € · Tee 3,20 €. Mittag: Tagessuppe 5,90 € · Salat mit Käse 8,50 €.',
          textTr: 'Café am Markt — Breakfast: roll with butter and jam €4.50 · egg €1.80 · coffee €3.40 · tea €3.20. Lunch: soup of the day €5.90 · salad with cheese €8.50.',
          questions: [
            { q: 'Was kostet ein Tee?', a: '3,20 Euro.' },
            { q: 'Was kostet die Tagessuppe?', a: '5,90 Euro.' },
            { q: 'Was ist teurer: Kaffee oder Tee?', a: 'Kaffee (3,40 €).' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            {
              kind: 'mc',
              promptMd: 'Which one is the most polite way to order?',
              options: ['Ich hätte gern einen Kaffee.', 'Ich will einen Kaffee.', 'Kaffee!'],
              correctIndex: 0,
            },
            {
              kind: 'mc',
              promptMd: 'The waiter asks "Zusammen oder getrennt?" — what does it mean?',
              options: ['One bill or separate bills?', 'Here or to take away?', 'Small or large?'],
              correctIndex: 0,
            },
            { kind: 'fill', promptMd: 'Ich ___ gern einen Apfelsaft. (very polite)', blanks: [{ answer: 'hätte' }] },
            { kind: 'fill', promptMd: '___, bitte! (you want to pay)', blanks: [{ answer: 'Zahlen' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"The menu, please."', answer: 'Die Speisekarte, bitte', alts: ['Die Speisekarte, bitte.', 'Die Speisekarte bitte'] },
            {
              kind: 'match',
              promptMd: 'Match each phrase with its meaning.',
              pairs: [
                { left: 'Stimmt so.', right: 'Keep the change.' },
                { left: 'getrennt', right: 'separately' },
                { left: 'die Rechnung', right: 'the bill' },
                { left: 'das Trinkgeld', right: 'the tip' },
              ],
            },
            { kind: 'order', promptMd: '"A tea for me, please."', words: ['bitte.', 'mich', 'Für', 'einen', 'Tee,'], answer: 'Für mich einen Tee, bitte.' },
            { kind: 'tf', textDe: 'Tagessuppe 5,90 € · Salat mit Käse 8,50 €.', statement: 'Der Salat kostet 5,90 Euro.', answer: false, explanation: 'Der Salat kostet 8,50 Euro.' },
            { kind: 'mc', promptMd: '🎧 Listen: how much is the bill?', audioText: 'Das macht vierzehn Euro achtzig.', options: ['€14.80', '€40.80', '€14.18'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Role-play: order a drink and something to eat in a café, then ask for the bill and pay together.',
          modelPhrases: [
            'Ich hätte gern einen Kaffee, bitte. = I’d like a coffee, please.',
            'Für mich ein Stück Kuchen. = A piece of cake for me.',
            'Zahlen, bitte! Zusammen. = The bill, please! Together.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'I’d like … (very polite)', back: 'Ich hätte gern …' },
            { front: 'The bill, please!', back: 'Zahlen, bitte!' },
            { front: 'Keep the change.', back: 'Stimmt so.' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Kaffeehaus and Trinkgeld',
          bodyMd:
            'In a Viennese **Kaffeehaus** your coffee often comes with a small glass of water, and nobody minds if you stay a long time. Tipping is customary but not compulsory: many people simply **round up** and tell the waiter the total, e.g. *„15, bitte“* or *„Stimmt so.“* You pay at the table, not at the counter.',
        },
        {
          type: 'task',
          instruction: 'Look at a real café menu (online or on paper) and write down what you would order — with "Ich hätte gern …".',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Who says it?',
              buckets: ['Waiter', 'Guest'],
              items: [
                { text: 'Was darf es sein?', bucket: 0 },
                { text: 'Zusammen oder getrennt?', bucket: 0 },
                { text: 'Das macht zwölf Euro.', bucket: 0 },
                { text: 'Ich hätte gern einen Tee.', bucket: 1 },
                { text: 'Die Speisekarte, bitte.', bucket: 1 },
                { text: 'Stimmt so.', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Ich hätte gern ein Cappuccino.',
              wrongIndex: 3,
              fix: 'einen',
              explanation: 'der Cappuccino → einen Cappuccino.',
            },
            {
              kind: 'spot',
              promptMd: 'You want to pay.',
              sentence: 'Entschuldigung, die Speisekarte, bitte!',
              wrongIndex: 2,
              fix: 'Rechnung',
              explanation: 'To pay: die Rechnung, bitte! (the menu is die Speisekarte).',
            },
            {
              kind: 'spot',
              promptMd: 'One bill for both of you.',
              sentence: 'Getrennt, bitte. Stimmt so.',
              wrongIndex: 0,
              fix: 'Zusammen',
              explanation: 'One bill = zusammen; getrennt = separate bills.',
            },
            { kind: 'speak', text: 'Ich hätte gern einen Kaffee, bitte.', tr: 'I’d like a coffee, please.' },
            { kind: 'speak', text: 'Zahlen, bitte!', tr: 'The bill, please!', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m05-l3',
      order: 3,
      title: 'Likes and Dislikes: gern and mögen',
      canDo: 'I can say what I like, prefer and like best — and what I don’t like.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Taste and preferences',
          items: [
            { de: 'gern', tr: 'gladly — with a verb: "like to"', pron: 'gairn' },
            { de: 'lieber', tr: 'rather, prefer to', pron: 'LEE-ber' },
            { de: 'am liebsten', tr: 'most of all, like best', pron: 'am LEEP-sten' },
            { de: 'mögen', tr: 'to like (+ noun)', pron: 'MUR-gen' },
            { de: 'schmecken', tr: 'to taste (good)', pron: 'SHMEK-en' },
            { de: 'lecker', tr: 'tasty, delicious', pron: 'LEK-er' },
            { de: 'süß', tr: 'sweet', pron: 'zewss' },
            { de: 'scharf', tr: 'spicy, hot', pron: 'sharf' },
            { de: 'vegetarisch', tr: 'vegetarian', pron: 'veh-geh-TAH-rish' },
            { de: 'das Fleisch', tr: 'meat', pron: 'dass FLYSH', article: 'das' },
            { de: 'der Fisch', tr: 'the fish', pron: 'dair FISH', article: 'der', plural: 'die Fische' },
            { de: 'der Kuchen', tr: 'the cake', pron: 'dair KOO-khen', article: 'der', plural: 'die Kuchen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "I like to …" = verb + gern',
          explanationMd:
            'German has no "like to + verb". Instead you use the normal verb and add **gern** after it: *Ich trinke gern Tee* = I like (drinking) tea. Stronger: **lieber** (prefer) and **am liebsten** (like best). Negative: **nicht gern**. With a noun alone use **mögen**: *Ich mag Käse.* And for food: **Das schmeckt gut!**',
          tables: [
            {
              headers: ['', 'Example'],
              rows: [
                ['gern', 'Ich esse gern Fisch.'],
                ['lieber', 'Ich trinke lieber Tee.'],
                ['am liebsten', 'Am liebsten esse ich Kuchen.'],
                ['nicht gern', 'Ich esse nicht gern Fleisch.'],
                ['mögen', 'Ich mag Käse. / Magst du Fisch?'],
              ],
            },
          ],
          examples: [
            { de: 'Ich koche gern, aber ich esse lieber im Restaurant.', tr: 'I like cooking, but I prefer eating in a restaurant.' },
            { de: 'Schmeckt’s? – Ja, sehr lecker!', tr: 'Is it good? – Yes, very tasty!' },
          ],
          pitfalls: [
            'Not "Ich mag trinken Tee" — say "Ich trinke gern Tee".',
            'mögen is irregular: ich mag, du magst, er mag.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Choosing a restaurant',
          register: 'informell',
          lines: [
            { speaker: 'Anna', de: 'Isst du gern scharf?', tr: 'Do you like spicy food?' },
            { speaker: 'Lukas', de: 'Nicht so gern. Ich esse lieber italienisch.', tr: 'Not really. I prefer Italian food.' },
            { speaker: 'Anna', de: 'Magst du Fisch?', tr: 'Do you like fish?' },
            { speaker: 'Lukas', de: 'Ja, aber am liebsten esse ich Pizza.', tr: 'Yes, but I like pizza best.' },
            { speaker: 'Anna', de: 'Gut, dann gehen wir in die Pizzeria!', tr: 'Good, then let’s go to the pizzeria!' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading',
          textDe: 'Emma ist Vegetarierin. Sie isst kein Fleisch, aber sie isst gern Käse und Gemüse. Am liebsten isst sie Kuchen. Kaffee trinkt sie nicht gern, sie trinkt lieber Tee.',
          textTr: 'Emma is a vegetarian. She doesn’t eat meat, but she likes cheese and vegetables. She likes cake best. She doesn’t like coffee, she prefers tea.',
          questions: [
            { q: 'Isst Emma Fleisch?', a: 'Nein, sie ist Vegetarierin.' },
            { q: 'Was isst sie am liebsten?', a: 'Kuchen.' },
            { q: 'Was trinkt sie lieber: Kaffee oder Tee?', a: 'Tee.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'order', promptMd: '"I like drinking tea."', words: ['Tee.', 'gern', 'Ich', 'trinke'], answer: 'Ich trinke gern Tee.' },
            { kind: 'fill', promptMd: 'Ich esse ___ Fisch. (like to)', blanks: [{ answer: 'gern' }] },
            { kind: 'fill', promptMd: 'Ich trinke ___ Tee als Kaffee. (prefer)', blanks: [{ answer: 'lieber' }] },
            { kind: 'fill', promptMd: '___ du Käse? (mögen)', blanks: [{ answer: 'Magst' }] },
            {
              kind: 'mc',
              promptMd: '"I like cooking." — which one is correct?',
              options: ['Ich koche gern.', 'Ich mag kochen gern.', 'Ich gern koche.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"I don’t like eating meat."', answer: 'Ich esse nicht gern Fleisch', alts: ['Ich esse nicht gern Fleisch.'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'lecker', right: 'tasty' },
                { left: 'scharf', right: 'spicy' },
                { left: 'süß', right: 'sweet' },
                { left: 'am liebsten', right: 'like best' },
              ],
            },
            { kind: 'tf', textDe: 'Emma isst kein Fleisch, aber sie isst gern Käse.', statement: 'Emma mag Käse.', answer: true },
            { kind: 'mc', promptMd: '🎧 Listen: what does the speaker like best?', audioText: 'Am liebsten esse ich Pizza.', options: ['pizza', 'fish', 'soup'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Tell a partner three things you like eating or drinking, one thing you prefer and one thing you don’t like.',
          modelPhrases: [
            'Ich esse gern Gemüse. = I like eating vegetables.',
            'Ich trinke lieber Wasser als Saft. = I prefer water to juice.',
            'Ich esse nicht gern scharf. = I don’t like spicy food.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'I like drinking tea.', back: 'Ich trinke gern Tee.' },
            { front: 'Is it good? (food)', back: 'Schmeckt’s?' },
            { front: 'like best', back: 'am liebsten' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Mahlzeit and Guten Appetit',
          bodyMd:
            'Before eating people say **Guten Appetit!** (or **Mahlzeit!** in Austria and southern Germany). The answer is *Danke, gleichfalls!* (Thanks, you too!). When you toast, say **Prost!** and look the other person in the eye.',
        },
        {
          type: 'task',
          instruction: 'Write a short text about your food habits: what you eat gern, lieber and am liebsten, and what you don’t like.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'How much?',
              buckets: ['Positive', 'Negative'],
              items: [
                { text: 'Ich esse gern Fisch.', bucket: 0 },
                { text: 'Am liebsten esse ich Kuchen.', bucket: 0 },
                { text: 'Das schmeckt lecker.', bucket: 0 },
                { text: 'Ich esse nicht gern scharf.', bucket: 1 },
                { text: 'Ich mag keinen Käse.', bucket: 1 },
                { text: 'Das schmeckt nicht gut.', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Ich trinke lieb Tee als Kaffee.',
              wrongIndex: 2,
              fix: 'lieber',
              explanation: 'prefer = lieber.',
            },
            {
              kind: 'spot',
              promptMd: 'Ask a friend.',
              sentence: 'Mögst du Fisch?',
              wrongIndex: 0,
              fix: 'Magst',
              explanation: 'mögen is irregular: du magst.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "I like this cake best."',
              sentence: 'Am lieber esse ich diesen Kuchen.',
              wrongIndex: 1,
              fix: 'liebsten',
              explanation: 'like best = am liebsten.',
            },
            { kind: 'speak', text: 'Ich trinke gern Tee, aber lieber Kaffee.', tr: 'I like tea, but I prefer coffee.' },
            { kind: 'speak', text: 'Magst du Fisch?', tr: 'Do you like fish? (informal)', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m05-test',
    title: 'Module 5 Test',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Ich nehme ___ Salat. (a)', blanks: [{ answer: 'einen' }] },
      { kind: 'fill', promptMd: 'Ich möchte ___ Wasser. (a)', blanks: [{ answer: 'ein' }] },
      { kind: 'mc', promptMd: 'Which is the most polite?', options: ['Ich hätte gern eine Suppe.', 'Ich will eine Suppe.', 'Eine Suppe!'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Er ___ einen Tee. (nehmen)', blanks: [{ answer: 'nimmt' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"The bill, please!"', answer: 'Zahlen, bitte', alts: ['Zahlen, bitte!', 'Die Rechnung, bitte', 'Die Rechnung, bitte!'] },
      { kind: 'mc', promptMd: 'What does "Stimmt so." mean?', options: ['Keep the change.', 'That’s wrong.', 'Together, please.'], correctIndex: 0 },
      { kind: 'order', promptMd: '"I like eating fish."', words: ['gern', 'esse', 'Fisch.', 'Ich'], answer: 'Ich esse gern Fisch.' },
      { kind: 'mc', promptMd: '🎧 Listen: what does the guest want?', audioText: 'Ich hätte gern einen Apfelsaft.', options: ['apple juice', 'apple strudel', 'tea'], correctIndex: 0 },
      { kind: 'tf', statement: 'In Austria you usually pay at the table in a café.', answer: true },
      {
        kind: 'match',
        promptMd: 'Match each word with its meaning.',
        pairs: [
          { left: 'die Speisekarte', right: 'the menu' },
          { left: 'lieber', right: 'rather' },
          { left: 'das Fleisch', right: 'meat' },
          { left: 'die Rechnung', right: 'the bill' },
        ],
      },
    ],
  },
};
