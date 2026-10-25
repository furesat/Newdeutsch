import type { Module } from '@/types/content';

// English-medium A1 — Module 11. Written for English speakers: "I have a headache" =
// Ich habe Kopfschmerzen (plural), "it hurts" with tut / tun weh, ill = krank, "Rezept" means
// prescription as well as recipe, Apotheke ≠ Drogerie, and advice with sollte (should).
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM11: Module = {
  id: 'en-m11',
  order: 11,
  title: 'Body, Health and the Doctor',
  titleDe: 'Körper, Gesundheit & Arzt',
  goal: 'I can say what hurts, make a doctor’s appointment, describe simple symptoms and understand advice.',
  icon: 'Stethoscope',
  lessons: [
    {
      id: 'en-m11-l1',
      order: 1,
      title: 'The Body and "It Hurts"',
      canDo: 'I can name parts of the body and say what hurts.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'The body',
          items: [
            { de: 'der Körper', tr: 'the body', pron: 'dair KUR-per', article: 'der', plural: 'die Körper' },
            { de: 'der Kopf', tr: 'the head', pron: 'dair KOPF', article: 'der', plural: 'die Köpfe' },
            { de: 'der Hals', tr: 'the throat; the neck', pron: 'dair HALS', article: 'der', plural: 'die Hälse' },
            { de: 'der Bauch', tr: 'the stomach, belly', pron: 'dair BOWKH', article: 'der', plural: 'die Bäuche' },
            { de: 'der Rücken', tr: 'the back', pron: 'dair REW-ken', article: 'der', plural: 'die Rücken' },
            { de: 'der Arm', tr: 'the arm', pron: 'dair ARM', article: 'der', plural: 'die Arme' },
            { de: 'das Bein', tr: 'the leg', pron: 'dass BINE', article: 'das', plural: 'die Beine' },
            { de: 'der Fuß', tr: 'the foot', pron: 'dair FOOSS', article: 'der', plural: 'die Füße' },
            { de: 'das Auge', tr: 'the eye', pron: 'dass OW-guh', article: 'das', plural: 'die Augen' },
            { de: 'das Ohr', tr: 'the ear', pron: 'dass OHR', article: 'das', plural: 'die Ohren' },
            { de: 'der Zahn', tr: 'the tooth', pron: 'dair TSAHN', article: 'der', plural: 'die Zähne' },
            { de: 'wehtun', tr: 'to hurt', pron: 'VAY-toon' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "My … hurts" and "I have a headache"',
          explanationMd:
            '**wehtun** is separable: *Mein Kopf **tut weh*** (my head hurts) — with plural body parts **tun weh**: *Meine Füße tun weh.* Pain words are built with **-schmerzen** and are **plural** in German: English "I have **a** headache" = **Ich habe Kopfschmerzen** (no "ein"). The same pattern: *Halsschmerzen, Bauchschmerzen, Rückenschmerzen, Zahnschmerzen.*',
          tables: [
            {
              headers: ['English', 'German'],
              rows: [
                ['My head hurts.', 'Mein Kopf tut weh.'],
                ['My feet hurt.', 'Meine Füße tun weh.'],
                ['I have a headache.', 'Ich habe Kopfschmerzen.'],
                ['I have a sore throat.', 'Ich habe Halsschmerzen.'],
                ['Where does it hurt?', 'Wo tut es weh?'],
              ],
            },
          ],
          examples: [
            { de: 'Seit gestern tut mein Rücken weh.', tr: 'My back has been hurting since yesterday.' },
            { de: 'Ich habe Bauchschmerzen.', tr: 'I have a stomach ache.' },
          ],
          pitfalls: [
            'Not "Ich habe einen Kopfschmerz" — say "Ich habe Kopfschmerzen".',
            'der Hals is both "throat" and "neck": Halsschmerzen = a sore throat.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'A friend looks unwell',
          register: 'informell',
          lines: [
            { speaker: 'Anna', de: 'Was ist los? Du siehst müde aus.', tr: 'What’s wrong? You look tired.' },
            { speaker: 'Tom', de: 'Mir geht es nicht gut. Ich habe Kopfschmerzen.', tr: 'I don’t feel well. I have a headache.' },
            { speaker: 'Anna', de: 'Tut dir auch der Hals weh?', tr: 'Does your throat hurt too?' },
            { speaker: 'Tom', de: 'Ja, ein bisschen. Und mein Rücken tut weh.', tr: 'Yes, a bit. And my back hurts.' },
            { speaker: 'Anna', de: 'Geh nach Hause und schlaf!', tr: 'Go home and sleep!' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Mein Kopf ___ weh.', blanks: [{ answer: 'tut' }] },
            { kind: 'fill', promptMd: 'Meine Füße ___ weh.', blanks: [{ answer: 'tun' }] },
            { kind: 'fill', promptMd: 'Ich habe ___. (a headache)', blanks: [{ answer: 'Kopfschmerzen' }] },
            {
              kind: 'mc',
              promptMd: '"I have a sore throat." — which one is correct?',
              options: ['Ich habe Halsschmerzen.', 'Ich habe einen Halsschmerz.', 'Mein Hals hat Schmerzen weh.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"Where does it hurt?"', answer: 'Wo tut es weh', alts: ['Wo tut es weh?', 'Wo tut’s weh?'] },
            {
              kind: 'match',
              promptMd: 'Match each body part with its meaning.',
              pairs: [
                { left: 'der Rücken', right: 'the back' },
                { left: 'der Bauch', right: 'the stomach' },
                { left: 'das Bein', right: 'the leg' },
                { left: 'der Zahn', right: 'the tooth' },
              ],
            },
            { kind: 'tf', textDe: 'Tom hat Kopfschmerzen und sein Rücken tut weh.', statement: 'Toms Bein tut weh.', answer: false, explanation: 'Der Kopf und der Rücken tun weh.' },
            { kind: 'mc', promptMd: '🎧 Listen: what hurts?', audioText: 'Mein Zahn tut seit Montag weh.', options: ['a tooth', 'the back', 'an eye'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Point to five parts of your body and name them with the article; then say what hurts (or what hurt last time you were ill).',
          modelPhrases: [
            'Das ist der Arm, und das ist das Bein. = This is the arm, and this is the leg.',
            'Mein Rücken tut weh. = My back hurts.',
            'Ich habe Halsschmerzen. = I have a sore throat.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'My head hurts.', back: 'Mein Kopf tut weh.' },
            { front: 'I have a headache.', back: 'Ich habe Kopfschmerzen.' },
            { front: 'the throat / neck', back: 'der Hals' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Wie geht’s? — Mir geht’s nicht gut',
          bodyMd:
            'When you are unwell, the usual phrase is **Mir geht es nicht gut** (lit. "to me it goes not well"). Friends will answer **Gute Besserung!** (Get well soon!). Careful: **Mir ist schlecht** means "I feel sick" in the sense of nauseous.',
        },
        {
          type: 'task',
          instruction: 'Write a message to a friend saying you can’t come today: how you feel and what hurts.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'tut weh or tun weh?',
              buckets: ['tut weh (one)', 'tun weh (several)'],
              items: [
                { text: 'Mein Kopf …', bucket: 0 },
                { text: 'Mein Bauch …', bucket: 0 },
                { text: 'Der Rücken …', bucket: 0 },
                { text: 'Meine Füße …', bucket: 1 },
                { text: 'Die Augen …', bucket: 1 },
                { text: 'Meine Zähne …', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Meine Beine tut weh.',
              wrongIndex: 2,
              fix: 'tun',
              explanation: 'Plural → tun weh.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "I have a headache."',
              sentence: 'Ich habe Bauchschmerzen.',
              wrongIndex: 2,
              fix: 'Kopfschmerzen',
              explanation: 'head = der Kopf → Kopfschmerzen.',
            },
            {
              kind: 'spot',
              sentence: 'Mein Kopf tut wehen.',
              wrongIndex: 3,
              fix: 'weh',
              explanation: 'wehtun → tut … weh.',
            },
            { kind: 'speak', text: 'Ich habe Kopfschmerzen und Halsschmerzen.', tr: 'I have a headache and a sore throat.' },
            { kind: 'speak', text: 'Wo tut es weh?', tr: 'Where does it hurt?', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m11-l2',
      order: 2,
      title: 'At the Doctor’s',
      canDo: 'I can make an appointment, describe symptoms and understand simple instructions.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Doctor and symptoms',
          items: [
            { de: 'krank', tr: 'ill, sick', pron: 'krank' },
            { de: 'gesund', tr: 'healthy, well', pron: 'geh-ZOONT' },
            { de: 'der Termin', tr: 'the appointment', pron: 'dair tair-MEEN', article: 'der', plural: 'die Termine' },
            { de: 'die Praxis', tr: 'the (doctor’s) practice, surgery', pron: 'dee PRAK-sis', article: 'die', plural: 'die Praxen' },
            { de: 'das Fieber', tr: 'fever, temperature', pron: 'dass FEE-ber', article: 'das' },
            { de: 'der Husten', tr: 'the cough', pron: 'dair HOOS-ten', article: 'der' },
            { de: 'der Schnupfen', tr: 'a cold, runny nose', pron: 'dair SHNOOP-fen', article: 'der' },
            { de: 'die Grippe', tr: 'the flu', pron: 'dee GRIP-puh', article: 'die' },
            { de: 'erkältet sein', tr: 'to have a cold', pron: 'er-KEL-tet zine' },
            { de: 'die Krankmeldung', tr: 'the sick note', pron: 'dee KRANK-mel-doong', article: 'die', plural: 'die Krankmeldungen' },
            { de: 'Gute Besserung!', tr: 'Get well soon!', pron: 'GOO-tuh BES-seh-roong' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Saying how you are — and the doctor’s instructions',
          explanationMd:
            '"I’m ill" = **Ich bin krank** (not "Ich bin schlecht" — that means "I’m bad"). Symptoms with **haben**: *Ich habe Fieber / Husten / Schnupfen* (no article). A cold: **Ich bin erkältet.** Doctors give instructions with the **Sie imperative**: *Nehmen Sie … · Trinken Sie viel · Bleiben Sie im Bett.* "How long?" = **seit** + dative: *seit zwei Tagen* (for two days).',
          tables: [
            {
              headers: ['You say', 'Doctor says'],
              rows: [
                ['Ich habe seit drei Tagen Fieber.', 'Machen Sie bitte den Mund auf.'],
                ['Ich habe Husten und Schnupfen.', 'Nehmen Sie dreimal täglich eine Tablette.'],
                ['Ich brauche eine Krankmeldung.', 'Bleiben Sie zwei Tage zu Hause.'],
              ],
            },
          ],
          examples: [
            { de: 'Ich möchte einen Termin, bitte. Es ist dringend.', tr: 'I’d like an appointment, please. It’s urgent.' },
            { de: 'Seit wann haben Sie Fieber? – Seit gestern.', tr: 'How long have you had a temperature? – Since yesterday.' },
          ],
          pitfalls: [
            'German uses the present tense with seit: Ich habe seit zwei Tagen Husten (I have HAD a cough for two days).',
            'Fieber is any raised temperature; you don’t say "eine Temperatur haben".',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Calling the practice',
          register: 'formell',
          lines: [
            { speaker: 'Frau Berger', de: 'Praxis Dr. Huber, guten Morgen.', tr: 'Dr Huber’s practice, good morning.' },
            { speaker: 'Lukas', de: 'Guten Morgen. Ich bin krank und brauche einen Termin.', tr: 'Good morning. I’m ill and need an appointment.' },
            { speaker: 'Frau Berger', de: 'Was fehlt Ihnen denn?', tr: 'What’s the matter?' },
            { speaker: 'Lukas', de: 'Ich habe seit gestern Fieber und Husten.', tr: 'I’ve had a temperature and a cough since yesterday.' },
            { speaker: 'Frau Berger', de: 'Können Sie heute um elf Uhr kommen?', tr: 'Can you come today at eleven?' },
            { speaker: 'Lukas', de: 'Ja, das passt. Vielen Dank!', tr: 'Yes, that works. Thank you very much!' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: the doctor’s advice',
          textDe: 'Sie haben eine Grippe. Bleiben Sie drei Tage im Bett und trinken Sie viel Tee. Nehmen Sie morgens und abends eine Tablette. Sie bekommen eine Krankmeldung bis Freitag. Gute Besserung!',
          textTr: 'You have the flu. Stay in bed for three days and drink a lot of tea. Take a tablet in the morning and in the evening. You’ll get a sick note until Friday. Get well soon!',
          questions: [
            { q: 'Was hat der Patient?', a: 'Eine Grippe.' },
            { q: 'Wie oft soll er eine Tablette nehmen?', a: 'Zweimal am Tag (morgens und abends).' },
            { q: 'Bis wann hat er eine Krankmeldung?', a: 'Bis Freitag.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            {
              kind: 'mc',
              promptMd: '"I’m ill." — which one is correct?',
              options: ['Ich bin krank.', 'Ich bin schlecht.', 'Ich habe krank.'],
              correctIndex: 0,
            },
            { kind: 'fill', promptMd: 'Ich habe ___ zwei Tagen Fieber. (for)', blanks: [{ answer: 'seit' }] },
            { kind: 'fill', promptMd: '___ Sie viel Wasser! (trinken)', blanks: [{ answer: 'Trinken' }] },
            { kind: 'fill', promptMd: 'Ich bin ___. (have a cold)', blanks: [{ answer: 'erkältet' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"I need an appointment."', answer: 'Ich brauche einen Termin', alts: ['Ich brauche einen Termin.', 'Ich brauche bitte einen Termin.'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'der Husten', right: 'the cough' },
                { left: 'der Schnupfen', right: 'a runny nose' },
                { left: 'die Grippe', right: 'the flu' },
                { left: 'Gute Besserung!', right: 'Get well soon!' },
              ],
            },
            { kind: 'tf', textDe: 'Bleiben Sie drei Tage im Bett. Nehmen Sie morgens und abends eine Tablette.', statement: 'Der Patient soll dreimal am Tag eine Tablette nehmen.', answer: false, explanation: 'Morgens und abends = zweimal.' },
            { kind: 'mc', promptMd: '🎧 Listen: when is the appointment?', audioText: 'Kommen Sie bitte morgen um halb zehn.', options: ['tomorrow at 9:30', 'tomorrow at 10:30', 'today at 9:30'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Role-play a call to a doctor’s practice: ask for an appointment, give two symptoms and say since when.',
          modelPhrases: [
            'Ich brauche bitte einen Termin. = I need an appointment, please.',
            'Ich habe seit gestern Fieber. = I’ve had a temperature since yesterday.',
            'Passt es morgen um neun? = Does tomorrow at nine work?',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'I’m ill.', back: 'Ich bin krank.' },
            { front: 'I have a cold.', back: 'Ich bin erkältet.' },
            { front: 'for two days (so far)', back: 'seit zwei Tagen' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'e-card, 1450 and emergencies',
          bodyMd:
            'In Austria you show your **e-card** (health insurance card) at the doctor’s. For health advice by phone there is the number **1450**; in an emergency call **144** (ambulance) or **112**. Many employers need a sick note (**Krankmeldung** / *Krankenstandsbestätigung*) — check your contract for when. This is language information, not medical advice.',
        },
        {
          type: 'task',
          instruction: 'Write the three sentences you would need on the phone to get a doctor’s appointment for tomorrow.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Patient or doctor?',
              buckets: ['Patient', 'Doctor'],
              items: [
                { text: 'Ich habe Fieber.', bucket: 0 },
                { text: 'Ich brauche einen Termin.', bucket: 0 },
                { text: 'Mein Hals tut weh.', bucket: 0 },
                { text: 'Nehmen Sie diese Tabletten.', bucket: 1 },
                { text: 'Bleiben Sie im Bett.', bucket: 1 },
                { text: 'Was fehlt Ihnen?', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "I’m ill."',
              sentence: 'Ich bin schlecht.',
              wrongIndex: 2,
              fix: 'krank',
              explanation: 'ill = krank; schlecht = bad.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "I’ve had a cough for three days."',
              sentence: 'Ich habe vor drei Tagen Husten.',
              wrongIndex: 2,
              fix: 'seit',
              explanation: 'Still going on → seit (for / since); vor = ago.',
            },
            {
              kind: 'spot',
              promptMd: 'The doctor speaks formally.',
              sentence: 'Trink Sie viel Tee.',
              wrongIndex: 0,
              fix: 'Trinken',
              explanation: 'Sie imperative: Trinken Sie …',
            },
            { kind: 'speak', text: 'Ich habe seit gestern Fieber und Husten.', tr: 'I’ve had a temperature and a cough since yesterday.' },
            { kind: 'speak', text: 'Gute Besserung!', tr: 'Get well soon!', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m11-l3',
      order: 3,
      title: 'Pharmacy and Advice: sollte',
      canDo: 'I can buy medicine at the pharmacy and give and understand simple health advice.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'At the pharmacy',
          items: [
            { de: 'die Apotheke', tr: 'the pharmacy, chemist’s', pron: 'dee a-po-TAY-kuh', article: 'die', plural: 'die Apotheken' },
            { de: 'die Drogerie', tr: 'the drugstore (toiletries, no prescription medicine)', pron: 'dee dro-geh-REE', article: 'die', plural: 'die Drogerien' },
            { de: 'das Medikament', tr: 'the medicine, drug', pron: 'dass meh-dee-ka-MENT', article: 'das', plural: 'die Medikamente' },
            { de: 'die Tablette', tr: 'the tablet, pill', pron: 'dee ta-BLET-tuh', article: 'die', plural: 'die Tabletten' },
            { de: 'das Rezept', tr: 'the prescription; also: the recipe', pron: 'dass reh-TSEPT', article: 'das', plural: 'die Rezepte' },
            { de: 'rezeptfrei', tr: 'over the counter, without prescription', pron: 'reh-TSEPT-fry' },
            { de: 'die Salbe', tr: 'the ointment, cream', pron: 'dee ZAL-buh', article: 'die', plural: 'die Salben' },
            { de: 'täglich', tr: 'daily', pron: 'TAYK-likh' },
            { de: 'nach dem Essen', tr: 'after meals', pron: 'nakh daym ES-sen' },
            { de: 'sich ausruhen', tr: 'to rest', pron: 'zikh OWS-roo-en' },
            { de: 'spazieren gehen', tr: 'to go for a walk', pron: 'shpa-TSEE-ren GAY-en' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 Advice: "should" = sollte',
          explanationMd:
            'For advice use **sollte** (should) + infinitive at the end: *Du **solltest** mehr **schlafen**.* Forms: *ich sollte, du solltest, er/sie sollte, wir sollten, Sie sollten.* A friendly alternative: **Am besten …** (*Am besten trinkst du viel Tee* — the best thing is to drink lots of tea).',
          tables: [
            {
              headers: ['', 'sollte'],
              rows: [
                ['ich', 'sollte'],
                ['du', 'solltest'],
                ['er / sie', 'sollte'],
                ['wir', 'sollten'],
                ['Sie', 'sollten'],
              ],
            },
          ],
          examples: [
            { de: 'Du solltest zum Arzt gehen.', tr: 'You should go to the doctor.' },
            { de: 'Sie sollten nicht rauchen.', tr: 'You shouldn’t smoke.' },
          ],
          pitfalls: [
            'das Rezept is the prescription from the doctor — and also a cooking recipe.',
            'Prescription medicine is sold only in the Apotheke, not in the Drogerie.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'At the pharmacy',
          register: 'formell',
          lines: [
            { speaker: 'Emma', de: 'Guten Tag. Ich habe Halsschmerzen. Haben Sie etwas dagegen?', tr: 'Hello. I have a sore throat. Do you have something for it?' },
            { speaker: 'Apotheker', de: 'Ja, diese Tabletten sind rezeptfrei. Nehmen Sie dreimal täglich eine.', tr: 'Yes, these tablets are available without prescription. Take one three times a day.' },
            { speaker: 'Emma', de: 'Vor oder nach dem Essen?', tr: 'Before or after meals?' },
            { speaker: 'Apotheker', de: 'Nach dem Essen. Und Sie sollten viel Tee trinken.', tr: 'After meals. And you should drink lots of tea.' },
            { speaker: 'Emma', de: 'Danke. Was kostet das?', tr: 'Thank you. How much is that?' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: five tips for a cold',
          textDe: 'Bei einer Erkältung sollten Sie viel trinken, zum Beispiel Tee oder Wasser. Sie sollten viel schlafen und sich ausruhen. Am besten bleiben Sie ein paar Tage zu Hause. Sie sollten nicht rauchen. Wenn das Fieber hoch ist, gehen Sie zum Arzt.',
          textTr: 'With a cold you should drink a lot, for example tea or water. You should sleep a lot and rest. It’s best to stay at home for a few days. You shouldn’t smoke. If the fever is high, go to the doctor.',
          questions: [
            { q: 'Was sollte man bei einer Erkältung trinken?', a: 'Tee oder Wasser.' },
            { q: 'Sollte man rauchen?', a: 'Nein.' },
            { q: 'Wann sollte man zum Arzt gehen?', a: 'Wenn das Fieber hoch ist.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Du ___ mehr schlafen. (should)', blanks: [{ answer: 'solltest' }] },
            { kind: 'fill', promptMd: 'Sie ___ zum Arzt gehen. (should, formal)', blanks: [{ answer: 'sollten' }] },
            { kind: 'order', promptMd: '"You should drink a lot of water."', words: ['Wasser', 'solltest', 'Du', 'trinken.', 'viel'], answer: 'Du solltest viel Wasser trinken.' },
            {
              kind: 'mc',
              promptMd: 'Where do you get prescription medicine?',
              options: ['in der Apotheke', 'in der Drogerie', 'im Supermarkt'],
              correctIndex: 0,
            },
            {
              kind: 'mc',
              promptMd: 'What can "das Rezept" mean?',
              options: ['a prescription or a recipe', 'a receipt', 'a reception desk'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"You should go to the doctor." (informal)', answer: 'Du solltest zum Arzt gehen', alts: ['Du solltest zum Arzt gehen.'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'rezeptfrei', right: 'over the counter' },
                { left: 'die Salbe', right: 'the ointment' },
                { left: 'täglich', right: 'daily' },
                { left: 'sich ausruhen', right: 'to rest' },
              ],
            },
            { kind: 'tf', textDe: 'Bei einer Erkältung sollten Sie nicht rauchen.', statement: 'Rauchen ist bei einer Erkältung gut.', answer: false },
            { kind: 'mc', promptMd: '🎧 Listen: when should you take the tablet?', audioText: 'Nehmen Sie die Tablette nach dem Essen.', options: ['after meals', 'before meals', 'at night'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'A friend has a cold. Give three pieces of advice with "Du solltest …" and one with "Am besten …".',
          modelPhrases: [
            'Du solltest viel Tee trinken. = You should drink a lot of tea.',
            'Du solltest nicht arbeiten gehen. = You shouldn’t go to work.',
            'Am besten bleibst du im Bett. = It’s best to stay in bed.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'You should rest. (informal)', back: 'Du solltest dich ausruhen.' },
            { front: 'the prescription', back: 'das Rezept' },
            { front: 'over the counter', back: 'rezeptfrei' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Apotheke and Notdienst',
          bodyMd:
            'Look for the word **Apotheke** on the sign. At night and at weekends one pharmacy in the area is on duty (**Apotheken-Notdienst** / *Bereitschaftsdienst*); a sign on every pharmacy door shows which one. Pharmacists in Austria often give advice for small problems — you can simply describe your symptoms.',
        },
        {
          type: 'task',
          instruction: 'Write a short list of advice for someone with a cold: three things they should do and two they shouldn’t.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Apotheke or Drogerie?',
              buckets: ['Apotheke', 'Drogerie'],
              items: [
                { text: 'Medikamente mit Rezept', bucket: 0 },
                { text: 'Tabletten gegen Fieber', bucket: 0 },
                { text: 'Beratung bei Husten', bucket: 0 },
                { text: 'Shampoo', bucket: 1 },
                { text: 'Zahnpasta', bucket: 1 },
                { text: 'Seife', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              sentence: 'Du solltet mehr schlafen.',
              wrongIndex: 1,
              fix: 'solltest',
              explanation: 'du solltest (ihr solltet).',
            },
            {
              kind: 'spot',
              promptMd: 'Talk to a friend.',
              sentence: 'Du solltest zum Arzt gehst.',
              wrongIndex: 4,
              fix: 'gehen',
              explanation: 'After sollte: infinitive at the end — gehen.',
            },
            {
              kind: 'spot',
              promptMd: 'You need prescription medicine.',
              sentence: 'Ich gehe in die Drogerie.',
              wrongIndex: 4,
              fix: 'Apotheke',
              explanation: 'Prescription medicine → die Apotheke.',
            },
            { kind: 'speak', text: 'Du solltest viel Tee trinken.', tr: 'You should drink a lot of tea.' },
            { kind: 'speak', text: 'Haben Sie etwas gegen Halsschmerzen?', tr: 'Do you have something for a sore throat?', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m11-test',
    title: 'Module 11 Test',
    passScore: 60,
    items: [
      { kind: 'fill', promptMd: 'Mein Rücken ___ weh.', blanks: [{ answer: 'tut' }] },
      { kind: 'mc', promptMd: '"I have a toothache."', options: ['Ich habe Zahnschmerzen.', 'Ich habe einen Zahnschmerz.', 'Mein Zahn hat weh.'], correctIndex: 0 },
      { kind: 'mc', promptMd: '"I’m ill."', options: ['Ich bin krank.', 'Ich bin schlecht.', 'Ich habe krank.'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Ich habe ___ Montag Husten. (since)', blanks: [{ answer: 'seit' }] },
      { kind: 'fill', promptMd: '___ Sie dreimal täglich eine Tablette. (nehmen)', blanks: [{ answer: 'Nehmen' }] },
      { kind: 'fill', promptMd: 'Du ___ dich ausruhen. (should)', blanks: [{ answer: 'solltest' }] },
      { kind: 'translate', direction: 'tr-de', prompt: '"Get well soon!"', answer: 'Gute Besserung', alts: ['Gute Besserung!'] },
      { kind: 'mc', promptMd: '🎧 Listen: what does the patient have?', audioText: 'Ich habe Fieber und Schnupfen.', options: ['a temperature and a runny nose', 'a cough and a headache', 'a sore throat'], correctIndex: 0 },
      { kind: 'tf', statement: 'In a Drogerie you can buy prescription medicine.', answer: false, explanation: 'Prescription medicine → Apotheke.' },
      {
        kind: 'match',
        promptMd: 'Match each word with its meaning.',
        pairs: [
          { left: 'der Termin', right: 'the appointment' },
          { left: 'das Rezept', right: 'the prescription' },
          { left: 'der Bauch', right: 'the stomach' },
          { left: 'gesund', right: 'healthy' },
        ],
      },
    ],
  },
};
