import type { Module } from '@/types/content';

// English-medium A1 — Module 10. Written for English speakers: jobs without "a" and with a
// female form (-in), "bei" for the employer, "study" split into studieren / lernen, war / hatte
// that match "was / had", and the future said in the present tense with a time word.
// In this course the `tr` fields carry the English meaning (Course.lang = 'en').
export const enM10: Module = {
  id: 'en-m10',
  order: 10,
  title: 'Work and Study',
  titleDe: 'Arbeit, Bildung & Universität',
  goal: 'I can talk about my job and studies, say what I did before and what I plan to do next.',
  icon: 'GraduationCap',
  lessons: [
    {
      id: 'en-m10-l1',
      order: 1,
      title: 'Jobs and Workplaces',
      canDo: 'I can say what I do, where I work and what my working hours are.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Jobs',
          items: [
            { de: 'der Beruf', tr: 'the job, occupation', pron: 'dair beh-ROOF', article: 'der', plural: 'die Berufe' },
            { de: 'der Lehrer / die Lehrerin', tr: 'the teacher (m / f)', pron: 'dair LAY-rer / dee LAY-reh-rin', article: 'der' },
            { de: 'der Arzt / die Ärztin', tr: 'the doctor (m / f)', pron: 'dair ARTST / dee AIRTS-tin', article: 'der' },
            { de: 'der Koch / die Köchin', tr: 'the cook, chef (m / f)', pron: 'dair KOKH / dee KUR-khin', article: 'der' },
            { de: 'der Ingenieur / die Ingenieurin', tr: 'the engineer (m / f)', pron: 'dair in-zheh-NYUR', article: 'der' },
            { de: 'der Verkäufer / die Verkäuferin', tr: 'the shop assistant (m / f)', pron: 'dair fer-KOY-fer', article: 'der' },
            { de: 'der Krankenpfleger / die Krankenpflegerin', tr: 'the nurse (m / f)', pron: 'dair KRAN-ken-pflay-ger', article: 'der' },
            { de: 'die Firma', tr: 'the company', pron: 'dee FEER-mah', article: 'die', plural: 'die Firmen' },
            { de: 'das Büro', tr: 'the office', pron: 'dass bew-ROH', article: 'das', plural: 'die Büros' },
            { de: 'der Kollege / die Kollegin', tr: 'the colleague (m / f)', pron: 'dair ko-LAY-guh', article: 'der' },
            { de: 'Vollzeit / Teilzeit', tr: 'full-time / part-time', pron: 'FOL-tsite / TILE-tsite' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 No "a" before a job — and "bei" for the employer',
          explanationMd:
            'English: *I am **a** teacher.* German drops the article: **Ich bin Lehrer / Lehrerin.** Most jobs have a female form with **-in** (sometimes with an umlaut: *Arzt → Ärztin, Koch → Köchin*). For where you work: **bei** + company (dative) — *Ich arbeite **bei einer** Bank* — and **in** + place — *Ich arbeite **im** Krankenhaus / **in einem** Hotel.* Ask: **Was sind Sie von Beruf?** / **Was machst du beruflich?**',
          tables: [
            {
              headers: ['English', 'German'],
              rows: [
                ['I’m a nurse. (woman)', 'Ich bin Krankenpflegerin.'],
                ['I work for a bank.', 'Ich arbeite bei einer Bank.'],
                ['I work in a hospital.', 'Ich arbeite in einem Krankenhaus.'],
                ['I work part-time.', 'Ich arbeite Teilzeit.'],
              ],
            },
          ],
          examples: [
            { de: 'Was machst du beruflich? – Ich arbeite im Büro.', tr: 'What do you do for a living? – I work in an office.' },
            { de: 'Meine Arbeit beginnt um acht und endet um vier.', tr: 'My work starts at eight and ends at four.' },
          ],
          pitfalls: [
            'Only with an adjective does the article come back: Er ist ein guter Koch (He is a good cook).',
            'bei is followed by the dative: bei einer Firma, beim (bei dem) Bäcker.',
          ],
        },
        {
          type: 'dialogue',
          situation: 'Small talk at a party',
          register: 'informell',
          lines: [
            { speaker: 'Lukas', de: 'Was machst du beruflich, Emma?', tr: 'What do you do for a living, Emma?' },
            { speaker: 'Emma', de: 'Ich bin Ingenieurin. Ich arbeite bei einer Firma in Linz.', tr: 'I’m an engineer. I work for a company in Linz.' },
            { speaker: 'Lukas', de: 'Arbeitest du Vollzeit?', tr: 'Do you work full-time?' },
            { speaker: 'Emma', de: 'Nein, Teilzeit, dreißig Stunden pro Woche. Und du?', tr: 'No, part-time, thirty hours a week. And you?' },
            { speaker: 'Lukas', de: 'Ich bin Koch in einem Hotel.', tr: 'I’m a cook in a hotel.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading',
          textDe: 'Anna ist Krankenpflegerin. Sie arbeitet im Krankenhaus in Graz. Manchmal arbeitet sie in der Nacht. Ihre Kolleginnen und Kollegen sind sehr nett. Anna mag ihren Beruf, aber die Arbeit ist anstrengend.',
          textTr: 'Anna is a nurse. She works in the hospital in Graz. Sometimes she works at night. Her colleagues are very nice. Anna likes her job, but the work is tiring.',
          questions: [
            { q: 'Was ist Anna von Beruf?', a: 'Krankenpflegerin.' },
            { q: 'Wo arbeitet sie?', a: 'Im Krankenhaus in Graz.' },
            { q: 'Wie ist die Arbeit?', a: 'Anstrengend.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            {
              kind: 'mc',
              promptMd: '"I’m a teacher." (a man) — which one is correct?',
              options: ['Ich bin Lehrer.', 'Ich bin ein Lehrer.', 'Ich bin Lehrerin.'],
              correctIndex: 0,
            },
            { kind: 'fill', promptMd: 'der Arzt → die ___', blanks: [{ answer: 'Ärztin' }] },
            { kind: 'fill', promptMd: 'Ich arbeite ___ einer Bank. (for)', blanks: [{ answer: 'bei' }] },
            { kind: 'fill', promptMd: 'Er arbeitet ___ Krankenhaus. (in dem)', blanks: [{ answer: 'im' }] },
            { kind: 'translate', direction: 'tr-de', prompt: '"What do you do for a living?" (formal)', answer: 'Was sind Sie von Beruf', alts: ['Was sind Sie von Beruf?', 'Was machen Sie beruflich', 'Was machen Sie beruflich?'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'die Firma', right: 'the company' },
                { left: 'Teilzeit', right: 'part-time' },
                { left: 'das Büro', right: 'the office' },
                { left: 'die Köchin', right: 'the (female) cook' },
              ],
            },
            { kind: 'tf', textDe: 'Anna ist Krankenpflegerin. Sie arbeitet im Krankenhaus.', statement: 'Anna arbeitet in einem Büro.', answer: false, explanation: 'Sie arbeitet im Krankenhaus.' },
            { kind: 'mc', promptMd: '🎧 Listen: what is the speaker’s job?', audioText: 'Ich bin Verkäuferin in einem Supermarkt.', options: ['shop assistant', 'nurse', 'teacher'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Introduce your job (or the job you want): what you are, where you work and your working hours.',
          modelPhrases: [
            'Ich bin Ingenieurin. = I’m an engineer.',
            'Ich arbeite bei einer Firma in Wien. = I work for a company in Vienna.',
            'Ich arbeite Vollzeit, von neun bis fünf. = I work full-time, from nine to five.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'What do you do for a living? (informal)', back: 'Was machst du beruflich?' },
            { front: 'I work for a company.', back: 'Ich arbeite bei einer Firma.' },
            { front: 'the (female) doctor', back: 'die Ärztin' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Hackeln and Mahlzeit',
          bodyMd:
            'In colloquial Austrian German work is sometimes **die Hackn** and to work is **hackeln** — you will hear it among friends, not in a job interview. At work colleagues usually use **du** with each other in many companies, but with customers and managers start with **Sie** until you are offered *du*.',
        },
        {
          type: 'task',
          instruction: 'Write a short profile for a networking site: job, company or workplace, working hours and one thing you like about your work.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Male or female form?',
              buckets: ['Male', 'Female'],
              items: [
                { text: 'der Arzt', bucket: 0 },
                { text: 'der Koch', bucket: 0 },
                { text: 'der Lehrer', bucket: 0 },
                { text: 'die Ärztin', bucket: 1 },
                { text: 'die Köchin', bucket: 1 },
                { text: 'die Lehrerin', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'Emma talks about herself.',
              sentence: 'Ich arbeite als Ingenieur bei einer Firma.',
              wrongIndex: 3,
              fix: 'Ingenieurin',
              explanation: 'A woman: Ingenieurin.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "I work for a bank."',
              sentence: 'Ich arbeite von einer Bank.',
              wrongIndex: 2,
              fix: 'bei',
              explanation: 'Employer → bei: bei einer Bank.',
            },
            {
              kind: 'spot',
              sentence: 'Er arbeitet in Krankenhaus.',
              wrongIndex: 2,
              fix: 'im',
              explanation: 'in dem Krankenhaus → im Krankenhaus.',
            },
            { kind: 'speak', text: 'Ich arbeite bei einer Firma in Wien.', tr: 'I work for a company in Vienna.' },
            { kind: 'speak', text: 'Was machst du beruflich?', tr: 'What do you do for a living? (informal)', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m10-l2',
      order: 2,
      title: 'School and University: studieren or lernen?',
      canDo: 'I can talk about my studies, courses and exams.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Studying',
          items: [
            { de: 'studieren', tr: 'to study (at university), to major in', pron: 'shtoo-DEE-ren' },
            { de: 'lernen', tr: 'to learn; to study (for a test)', pron: 'LAIR-nen' },
            { de: 'die Universität (die Uni)', tr: 'the university', pron: 'dee oo-nee-vair-zee-TAIT', article: 'die', plural: 'die Universitäten' },
            { de: 'der Kurs', tr: 'the course, class', pron: 'dair KOORS', article: 'der', plural: 'die Kurse' },
            { de: 'die Prüfung', tr: 'the exam', pron: 'dee PREW-foong', article: 'die', plural: 'die Prüfungen' },
            { de: 'die Hausaufgabe', tr: 'the homework (one task)', pron: 'dee HOWS-owf-gah-buh', article: 'die', plural: 'die Hausaufgaben' },
            { de: 'die Vorlesung', tr: 'the lecture', pron: 'dee FOR-lay-zoong', article: 'die', plural: 'die Vorlesungen' },
            { de: 'das Fach', tr: 'the subject', pron: 'dass FAKH', article: 'das', plural: 'die Fächer' },
            { de: 'die Note', tr: 'the grade, mark', pron: 'dee NOH-tuh', article: 'die', plural: 'die Noten' },
            { de: 'bestehen', tr: 'to pass (an exam)', pron: 'beh-SHTAY-en' },
            { de: 'die Schule', tr: 'the school', pron: 'dee SHOO-luh', article: 'die', plural: 'die Schulen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 "study" = studieren or lernen',
          explanationMd:
            'English "study" has two German translations. **studieren** = to be a student at university or to major in a subject: *Ich studiere Informatik.* **lernen** = to learn, or to revise/study for something: *Ich lerne Deutsch. Ich lerne für die Prüfung.* A schoolchild never "studiert" — they **lernen** and go to **die Schule**.',
          tables: [
            {
              headers: ['English', 'German'],
              rows: [
                ['I study medicine (at university).', 'Ich studiere Medizin.'],
                ['I’m studying for the exam.', 'Ich lerne für die Prüfung.'],
                ['I’m learning German.', 'Ich lerne Deutsch.'],
                ['Where do you study? (uni)', 'Wo studierst du?'],
              ],
            },
          ],
          examples: [
            { de: 'Lukas studiert in Wien und lernt jeden Abend für seine Prüfungen.', tr: 'Lukas studies in Vienna and revises for his exams every evening.' },
            { de: 'Hast du die Prüfung bestanden?', tr: 'Did you pass the exam?' },
          ],
          pitfalls: [
            '"eine Prüfung machen" = to take an exam; "bestehen" = to pass it. Don’t say "eine Prüfung passen".',
            'die Hausaufgabe is countable: Wir haben drei Hausaufgaben (three homework tasks).',
          ],
        },
        {
          type: 'dialogue',
          situation: 'In the university canteen',
          register: 'informell',
          lines: [
            { speaker: 'Tom', de: 'Was studierst du?', tr: 'What are you studying?' },
            { speaker: 'Lena', de: 'Ich studiere Biologie, im dritten Semester. Und du?', tr: 'I’m studying biology, in my third semester. And you?' },
            { speaker: 'Tom', de: 'Ich mache einen Deutschkurs. Nächste Woche habe ich eine Prüfung.', tr: 'I’m doing a German course. Next week I have an exam.' },
            { speaker: 'Lena', de: 'Lernst du viel?', tr: 'Are you studying a lot?' },
            { speaker: 'Tom', de: 'Jeden Tag eine Stunde. Ich hoffe, ich bestehe!', tr: 'An hour every day. I hope I’ll pass!' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading',
          textDe: 'Emma studiert Wirtschaft an der Universität Salzburg. Montags und donnerstags hat sie Vorlesungen. Am Abend lernt sie oft in der Bibliothek. Im Juni hat sie zwei Prüfungen. Ihr Lieblingsfach ist Statistik.',
          textTr: 'Emma studies economics at the University of Salzburg. On Mondays and Thursdays she has lectures. In the evening she often studies in the library. In June she has two exams. Her favourite subject is statistics.',
          questions: [
            { q: 'Was studiert Emma?', a: 'Wirtschaft.' },
            { q: 'Wann hat sie Vorlesungen?', a: 'Montags und donnerstags.' },
            { q: 'Was ist ihr Lieblingsfach?', a: 'Statistik.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Ich ___ Medizin an der Uni Wien. (study at university)', blanks: [{ answer: 'studiere' }] },
            { kind: 'fill', promptMd: 'Heute Abend ___ ich für die Prüfung. (study / revise)', blanks: [{ answer: 'lerne' }] },
            { kind: 'fill', promptMd: 'Die Kinder ___ in der Schule Englisch. (learn)', blanks: [{ answer: 'lernen' }] },
            {
              kind: 'mc',
              promptMd: '"I passed the exam." — which verb?',
              options: ['bestehen', 'passen', 'studieren'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"What are you studying?" (uni, informal)', answer: 'Was studierst du', alts: ['Was studierst du?'] },
            {
              kind: 'match',
              promptMd: 'Match each word with its meaning.',
              pairs: [
                { left: 'die Vorlesung', right: 'the lecture' },
                { left: 'das Fach', right: 'the subject' },
                { left: 'die Note', right: 'the grade' },
                { left: 'die Prüfung', right: 'the exam' },
              ],
            },
            { kind: 'tf', textDe: 'Emma studiert Wirtschaft. Im Juni hat sie zwei Prüfungen.', statement: 'Emma hat im Juni eine Prüfung.', answer: false, explanation: 'Sie hat zwei Prüfungen.' },
            { kind: 'mc', promptMd: '🎧 Listen: what does the speaker study?', audioText: 'Ich studiere Informatik in Innsbruck.', options: ['computer science', 'medicine', 'biology'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Say what you studied or are studying (or learning), and how you prepare for exams.',
          modelPhrases: [
            'Ich habe Wirtschaft studiert. = I studied economics.',
            'Jetzt lerne ich Deutsch. = Now I’m learning German.',
            'Vor einer Prüfung lerne ich jeden Tag. = Before an exam I study every day.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'I study biology (at university).', back: 'Ich studiere Biologie.' },
            { front: 'I’m studying for the exam.', back: 'Ich lerne für die Prüfung.' },
            { front: 'to pass (an exam)', back: 'bestehen' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Matura and Lehre',
          bodyMd:
            'In Austria the school-leaving exam is the **Matura** (in Germany the *Abitur*). Many young people do a **Lehre** — an apprenticeship that combines work in a company with vocational school. Austrian school grades go from **1 (Sehr gut)** to **5 (Nicht genügend)** — so a 1 is the best mark.',
        },
        {
          type: 'task',
          instruction: 'Write about your education: schools, university or courses, and one subject you liked or did not like.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'studieren or lernen?',
              buckets: ['studieren', 'lernen'],
              items: [
                { text: 'Medizin an der Uni', bucket: 0 },
                { text: 'Informatik in Graz', bucket: 0 },
                { text: 'im dritten Semester', bucket: 0 },
                { text: 'für die Prüfung', bucket: 1 },
                { text: 'Deutsch im Kurs', bucket: 1 },
                { text: 'Vokabeln', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "I’m studying for the exam."',
              sentence: 'Ich studiere für die Prüfung.',
              wrongIndex: 1,
              fix: 'lerne',
              explanation: 'Revising for an exam = lernen.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "Did you pass?"',
              sentence: 'Hast du die Prüfung gelernt?',
              wrongIndex: 4,
              fix: 'bestanden',
              explanation: 'to pass = bestehen → Hast du die Prüfung bestanden?',
            },
            {
              kind: 'spot',
              promptMd: 'A child in school.',
              sentence: 'Meine Tochter studiert in der Schule Englisch.',
              wrongIndex: 2,
              fix: 'lernt',
              explanation: 'Schoolchildren lernen; studieren is only for university.',
            },
            { kind: 'speak', text: 'Ich lerne jeden Tag für die Prüfung.', tr: 'I study for the exam every day.' },
            { kind: 'speak', text: 'Was studierst du?', tr: 'What are you studying? (informal)', fromMemory: true },
          ],
        },
      ],
    },
    {
      id: 'en-m10-l3',
      order: 3,
      title: 'Before and Next: war, hatte and Plans',
      canDo: 'I can say what I was and had before, and talk about my plans.',
      estMinutes: 10,
      blocks: [
        {
          type: 'vocab',
          title: 'Past and future',
          items: [
            { de: 'war', tr: 'was (sein)', pron: 'var' },
            { de: 'hatte', tr: 'had (haben)', pron: 'HAT-tuh' },
            { de: 'früher', tr: 'before, in the past', pron: 'FREW-er' },
            { de: 'letztes Jahr', tr: 'last year', pron: 'LETS-tes YAHR' },
            { de: 'vor zwei Jahren', tr: 'two years ago', pron: 'for TSVY YAH-ren' },
            { de: 'jetzt', tr: 'now', pron: 'yetst' },
            { de: 'nächstes Jahr', tr: 'next year', pron: 'NEKHS-tes YAHR' },
            { de: 'bald', tr: 'soon', pron: 'balt' },
            { de: 'der Plan', tr: 'the plan', pron: 'dair PLAHN', article: 'der', plural: 'die Pläne' },
            { de: 'die Stelle', tr: 'the job, position', pron: 'dee SHTEL-luh', article: 'die', plural: 'die Stellen' },
            { de: 'die Ausbildung', tr: 'the training, vocational education', pron: 'dee OWS-bil-doong', article: 'die', plural: 'die Ausbildungen' },
          ],
        },
        {
          type: 'grammar',
          title: '🟦 war / hatte — and the future in the present',
          explanationMd:
            'Good news: the past of **sein** and **haben** works almost like English *was / had*: **ich war, du warst, er war, wir waren** · **ich hatte, du hattest, er hatte, wir hatten**. For the future German usually uses the **present tense + a time word** — no "will" needed: *Nächstes Jahr **mache** ich eine Ausbildung* (Next year I’m going to do training). Note **vor** = "ago", placed before the time: *vor zwei Jahren* (two years ago).',
          tables: [
            {
              headers: ['', 'sein → past', 'haben → past'],
              rows: [
                ['ich', 'war', 'hatte'],
                ['du', 'warst', 'hattest'],
                ['er / sie', 'war', 'hatte'],
                ['wir / Sie', 'waren', 'hatten'],
              ],
            },
          ],
          examples: [
            { de: 'Vor zwei Jahren war ich Kellnerin in London.', tr: 'Two years ago I was a waitress in London.' },
            { de: 'Bald suche ich eine neue Stelle.', tr: 'Soon I’ll look for a new job.' },
          ],
          pitfalls: [
            '"vor" comes before the time: vor drei Jahren (three years ago) — not "drei Jahre vor".',
            'Don’t use "will" for the future: "Ich will arbeiten" means "I want to work".',
          ],
        },
        {
          type: 'dialogue',
          situation: 'A job interview (part)',
          register: 'formell',
          lines: [
            { speaker: 'Herr Huber', de: 'Was haben Sie früher gemacht?', tr: 'What did you do before?' },
            { speaker: 'Tom', de: 'Ich war drei Jahre Koch in einem Hotel in Dublin.', tr: 'I was a cook in a hotel in Dublin for three years.' },
            { speaker: 'Herr Huber', de: 'Und warum wollen Sie jetzt in Österreich arbeiten?', tr: 'And why do you want to work in Austria now?' },
            { speaker: 'Tom', de: 'Meine Partnerin lebt hier, und ich hatte schon immer Interesse an der österreichischen Küche.', tr: 'My partner lives here, and I’ve always been interested in Austrian cuisine.' },
            { speaker: 'Herr Huber', de: 'Was sind Ihre Pläne?', tr: 'What are your plans?' },
            { speaker: 'Tom', de: 'Nächstes Jahr mache ich einen Deutschkurs auf B1.', tr: 'Next year I’m going to do a German course at B1.' },
          ],
        },
        {
          type: 'reading',
          title: 'Reading: a short CV',
          textDe: 'Lena Berger. 2015–2019: Studium (Biologie) in Graz. 2019–2022: Laborassistentin bei einer Firma in Wien. Seit 2023: Lehrerin an einer Schule in Linz. Pläne: nächstes Jahr ein Masterstudium.',
          textTr: 'Lena Berger. 2015–2019: degree (biology) in Graz. 2019–2022: lab assistant at a company in Vienna. Since 2023: teacher at a school in Linz. Plans: a master’s degree next year.',
          questions: [
            { q: 'Was hat Lena studiert?', a: 'Biologie.' },
            { q: 'Was war sie von 2019 bis 2022?', a: 'Laborassistentin.' },
            { q: 'Was sind ihre Pläne?', a: 'Nächstes Jahr ein Masterstudium.' },
          ],
        },
        {
          type: 'exercise',
          title: 'Practice',
          items: [
            { kind: 'fill', promptMd: 'Früher ___ ich Kellner. (sein, past)', blanks: [{ answer: 'war' }] },
            { kind: 'fill', promptMd: 'Letztes Jahr ___ wir keine Zeit. (haben, past)', blanks: [{ answer: 'hatten' }] },
            { kind: 'fill', promptMd: '___ du gestern im Büro? (sein, past)', blanks: [{ answer: 'Warst' }] },
            { kind: 'fill', promptMd: '___ zwei Jahren war ich in London. (ago)', blanks: [{ answer: 'Vor' }] },
            {
              kind: 'mc',
              promptMd: '"Next year I’m going to study in Vienna." — which one is natural?',
              options: ['Nächstes Jahr studiere ich in Wien.', 'Nächstes Jahr ich will studieren in Wien.', 'Nächstes Jahr ich studiere in Wien.'],
              correctIndex: 0,
            },
            { kind: 'translate', direction: 'tr-de', prompt: '"Two years ago I was in London."', answer: 'Vor zwei Jahren war ich in London', alts: ['Vor zwei Jahren war ich in London.', 'Ich war vor zwei Jahren in London', 'Ich war vor zwei Jahren in London.'] },
            {
              kind: 'match',
              promptMd: 'Match each phrase with its meaning.',
              pairs: [
                { left: 'früher', right: 'in the past' },
                { left: 'bald', right: 'soon' },
                { left: 'letztes Jahr', right: 'last year' },
                { left: 'die Stelle', right: 'the position' },
              ],
            },
            { kind: 'tf', textDe: 'Seit 2023: Lehrerin an einer Schule in Linz.', statement: 'Lena ist jetzt Laborassistentin.', answer: false, explanation: 'Seit 2023 ist sie Lehrerin.' },
            { kind: 'mc', promptMd: '🎧 Listen: what was the speaker before?', audioText: 'Früher war ich Verkäufer, jetzt bin ich Lehrer.', options: ['a shop assistant', 'a teacher', 'a cook'], correctIndex: 0 },
          ],
        },
        {
          type: 'speaking',
          prompt: 'Tell your short life story in four sentences: where you were before, what you had, what you do now and your plan for next year.',
          modelPhrases: [
            'Vor drei Jahren war ich in Manchester. = Three years ago I was in Manchester.',
            'Ich hatte eine Stelle in einem Büro. = I had a job in an office.',
            'Nächstes Jahr mache ich eine Ausbildung. = Next year I’m going to do vocational training.',
          ],
        },
        {
          type: 'flashcards',
          cards: [
            { front: 'I was / I had', back: 'ich war / ich hatte' },
            { front: 'two years ago', back: 'vor zwei Jahren' },
            { front: 'next year', back: 'nächstes Jahr' },
          ],
        },
        {
          type: 'culture',
          austria: true,
          title: 'Lebenslauf and recognition of qualifications',
          bodyMd:
            'A German-language CV (**Lebenslauf**) is usually short and in table form, often with a photo. If you have a degree or vocational qualification from abroad, you may need to have it recognised (**Anerkennung**) for some jobs — check the official pages for your profession.',
        },
        {
          type: 'task',
          instruction: 'Write your own short CV in German in table form, then add one sentence about your plans.',
        },
        {
          type: 'exercise',
          title: 'Practice: spot, sort, say',
          items: [
            {
              kind: 'sort',
              promptMd: 'Past or future?',
              buckets: ['Past', 'Future'],
              items: [
                { text: 'vor zwei Jahren', bucket: 0 },
                { text: 'letztes Jahr', bucket: 0 },
                { text: 'früher', bucket: 0 },
                { text: 'nächstes Jahr', bucket: 1 },
                { text: 'bald', bucket: 1 },
                { text: 'nächste Woche', bucket: 1 },
              ],
            },
            {
              kind: 'spot',
              promptMd: 'Talk about yourself (ich), in the past.',
              sentence: 'Früher warst ich Kellner.',
              wrongIndex: 1,
              fix: 'war',
              explanation: 'ich war.',
            },
            {
              kind: 'spot',
              sentence: 'Letztes Jahr hattet wir keine Zeit.',
              wrongIndex: 2,
              fix: 'hatten',
              explanation: 'wir hatten.',
            },
            {
              kind: 'spot',
              promptMd: 'Meaning: "Next year I’m going to do a course."',
              sentence: 'Letztes Jahr mache ich einen Kurs.',
              wrongIndex: 0,
              fix: 'Nächstes',
              explanation: 'next year = nächstes Jahr; last year = letztes Jahr.',
            },
            { kind: 'speak', text: 'Vor zwei Jahren war ich in London.', tr: 'Two years ago I was in London.' },
            { kind: 'speak', text: 'Was sind Ihre Pläne?', tr: 'What are your plans? (formal)', fromMemory: true },
          ],
        },
      ],
    },
  ],
  test: {
    id: 'en-m10-test',
    title: 'Module 10 Test',
    passScore: 60,
    items: [
      { kind: 'mc', promptMd: '"She is a doctor."', options: ['Sie ist Ärztin.', 'Sie ist eine Ärztin von Beruf.', 'Sie ist Arzt.'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Ich arbeite ___ einer Firma. (for)', blanks: [{ answer: 'bei' }] },
      { kind: 'fill', promptMd: 'Er ___ Informatik an der Uni. (studieren)', blanks: [{ answer: 'studiert' }] },
      { kind: 'fill', promptMd: 'Ich ___ für die Prüfung. (revise)', blanks: [{ answer: 'lerne' }] },
      { kind: 'mc', promptMd: '"Did you pass the exam?"', options: ['Hast du die Prüfung bestanden?', 'Hast du die Prüfung gepasst?', 'Hast du die Prüfung studiert?'], correctIndex: 0 },
      { kind: 'fill', promptMd: 'Früher ___ wir in Berlin. (sein, past)', blanks: [{ answer: 'waren' }] },
      { kind: 'order', promptMd: '"Next year I’m going to work in Graz."', words: ['ich', 'Nächstes', 'Graz.', 'arbeite', 'in', 'Jahr'], answer: 'Nächstes Jahr arbeite ich in Graz.' },
      { kind: 'mc', promptMd: '🎧 Listen: when was the speaker in Dublin?', audioText: 'Vor drei Jahren war ich in Dublin.', options: ['three years ago', 'in three years', 'for three years'], correctIndex: 0 },
      { kind: 'tf', statement: 'In Austria the school grade 1 is the best mark.', answer: true },
      {
        kind: 'match',
        promptMd: 'Match each word with its meaning.',
        pairs: [
          { left: 'die Vorlesung', right: 'the lecture' },
          { left: 'Teilzeit', right: 'part-time' },
          { left: 'hatte', right: 'had' },
          { left: 'die Ausbildung', right: 'vocational training' },
        ],
      },
    ],
  },
};
