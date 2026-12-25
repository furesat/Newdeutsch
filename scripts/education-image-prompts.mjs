// Eksik eğitim görsellerinin istem listesi: docs/IMAGE_REQUESTS.md tabloları + A2/B1/personel sahneleri + docs/IMAGE_PHOTOGRAPHY_PROMPT.md.
// Çıktı: docs/image-prompts/education.json [{id, size, prompt}]. Kullanım: node scripts/education-image-prompts.mjs
import fs from 'node:fs';

const req = fs.readFileSync('docs/IMAGE_REQUESTS.md', 'utf8');
const photo = fs.readFileSync('docs/IMAGE_PHOTOGRAPHY_PROMPT.md', 'utf8');
const style = req.match(/```text\n([\s\S]*?)\n```/)[1];
const block = (h) => photo.split(`## ${h}`)[1].split('\n').slice(1).join('\n').split('\n## ')[0].trim();
const master = block('Master (verbatim)');
const negative = block('Negative (verbatim)');
const object = `${block('Lens A (verbatim; food and objects)')}\n${block('Exposure E (verbatim; food and objects)')}`;
const line = (re) => photo.match(re)[0].replace(/^[A-Z][).] /, '');
const scene = `${line(/^C\) Lens:.*$/m)}\nUse natural available light, documentary honesty and believable people in an unposed moment.`;

const MODULES = {
  'a2-m01': 'a grown-up looking through a shoebox of old printed family photographs at a wooden table by the window, remembering earlier years',
  'a2-m02': 'a family and friends celebrating a birthday around a table with a cake and candles, warm living room',
  'a2-m03': 'two people carrying moving boxes up the staircase of an old Austrian apartment house while a neighbour holds the door open',
  'a2-m04': 'a customer returning a sweater at the counter of a small clothing shop, talking calmly with the shop assistant',
  'a2-m05': 'an adult stretching before a run in a park by a river in the early morning, water bottle on the bench',
  'a2-m06': 'colleagues in a workshop office talking over a work plan at the start of the day',
  'a2-m07': 'adults in an evening language course working in pairs at a table with notebooks and blank cards',
  'a2-m08': 'a traveller at the window of a regional train with mountains outside, small suitcase beside the seat',
  'a2-m09': 'friends on a sofa choosing what to watch or read, headphones, books and a guitar around them, blank television',
  'a2-m10': 'a person at a bank counter handing over a blank form to the clerk, calm service situation',
  'a2-m11': 'hikers on a larch forest path after rain, one of them putting litter into a small bag',
  'a2-m12': 'hosts welcoming guests at the door of a flat, a set dinner table with bread and soup behind them',
  'a2-m13': 'two adults practising for an exam together at a kitchen table with notebooks and a small analogue clock, no readable text',
  'b1-m01': 'an older woman telling a younger adult about her life on a park bench in autumn, holding one old photograph',
  'b1-m02': 'a job interview in a bright small office, applicant and two interviewers, blank folder on the table',
  'b1-m03': 'flatmates cooking together in the kitchen of a shared flat, friendly everyday mess',
  'b1-m04': 'a doctor explaining something to a relaxed patient during a check-up in a calm practice',
  'b1-m05': 'a person at a kitchen table sorting receipts without readable text next to a jar of coins and a calculator with a blank display',
  'b1-m06': 'three adults at breakfast discussing something seen on a phone with a blank screen, folded newspaper without readable text',
  'b1-m07': 'travellers waiting beside a stopped long-distance train on an alpine platform, one checking a wristwatch',
  'b1-m08': 'an apprentice learning from an experienced carpenter at a workbench',
  'b1-m09': 'neighbours of different ages planting a small shared garden between city houses',
  'b1-m10': 'an adviser and a client going through a rental contract without readable text in a counselling office',
  'b1-m11': 'an audience in a small theatre foyer before the performance, coats and warm lamps',
  'b1-m12': 'two friends making up after an argument, sitting on the steps of a house entrance and talking openly',
  'b1-m13': 'an adult candidate giving a short presentation to two examiners at a table in a quiet room, blank sheets',
};

// A2/B1 ve personel dersleri (eder-*): genel sahneler, gerçek otel ya da kişi değildir.
const LESSONS = `
a2-m01-l1|a person telling a colleague about the weekend over coffee, hiking shoes and a small backpack beside the chair
a2-m01-l2|an old bicycle and a worn leather school bag in the yard of an old farmhouse, soft light of a childhood memory
a2-m01-l3|a person arranging school, training and work photographs in a row on a table to tell a life story
a2-m02-l1|two adult sisters visiting their parents, everybody talking at a kitchen table
a2-m02-l2|a person handing a bunch of flowers and a wrapped present to their mother at the door
a2-m02-l3|a festively set table at home with a decorated fir branch, candles and homemade biscuits, relatives arriving
a2-m03-l1|a person hanging a framed landscape picture on the wall above a shelf with books and a plant
a2-m03-l2|an empty flat with moving boxes, a rolled carpet and a couple measuring the wall
a2-m03-l3|two neighbours talking politely in the stairwell of an apartment house, one in slippers
a2-m04-l1|a customer comparing a red and a blue sweater in front of a shop mirror
a2-m04-l2|a customer paying for a warm coat at the counter of a small shop, card terminal with a blank display
a2-m04-l3|a person at home unpacking a parcel and discovering a cracked ceramic cup
a2-m05-l1|a person at a desk holding their aching lower back, tired expression
a2-m05-l2|a doctor giving friendly advice to a seated patient in a consulting room
a2-m05-l3|two adults jogging side by side on a lakeside path, one encouraging the other
a2-m06-l1|a baker proudly working at the table of a small bakery, flour on the hands
a2-m06-l2|an applicant shaking hands with an employer in a small company office
a2-m06-l3|an employee phoning from bed with a blanket and tea because they are ill
a2-m07-l1|an old classroom with wooden desks and a clean green chalkboard, one adult looking around remembering
a2-m07-l2|an adult registering for a course at the desk of an adult education centre
a2-m07-l3|a person learning with blank flashcards at a small desk late in the evening, desk lamp
a2-m08-l1|a traveller standing at a junction of a lakeside promenade and a mountain path, holding a folded map without text
a2-m08-l2|a traveller with a bag who has just missed a train, looking after it on an almost empty platform
a2-m08-l3|a guest opening the balcony door of a simple guesthouse room with a mountain view, suitcase on the floor
a2-m09-l1|two friends deciding between a bicycle tour and an afternoon with a book, bicycle and book both visible
a2-m09-l2|a person choosing a film on the sofa, popcorn bowl, blank dark television
a2-m09-l3|visitors standing in front of an abstract painting in an art gallery, talking about it
a2-m10-l1|a customer asking a bank clerk a question at a modern service desk
a2-m10-l2|a person handing documents without readable text across the counter of a municipal office
a2-m10-l3|a worried person on the phone emptying a bag because their wallet is missing
a2-m11-l1|a sudden summer thunderstorm over a lake, two people running for shelter with a jacket over their heads
a2-m11-l2|hikers resting on a wooden bench by a mountain stream with sandwiches
a2-m11-l3|a person sorting glass, paper and plastic into differently coloured bins without text in a courtyard
a2-m12-l1|a guest asking the waiter for a recommendation at a table in a cosy restaurant
a2-m12-l2|a person cooking from memory, chopped vegetables, eggs and a bowl on the worktop
a2-m12-l3|a guest arriving for dinner with a homemade cake, hosts at the open door
a2-m13-l1|an adult reading a printed page closely with a highlighter at a library table, no readable text
a2-m13-l2|an adult listening with headphones and taking short notes at a desk by the window
a2-m13-l3|two learners planning something together with a blank weekly planner and pens
b1-m01-l1|two children building a small dam in a village stream while a grandparent watches, summer memory
b1-m01-l2|a person arriving with one suitcase at a railway station hall in a new city, hopeful and unsure
b1-m01-l3|an elderly craftsman telling his life story to a listener in his workshop
b1-m02-l1|a person searching for a job on a laptop with a blank screen at the kitchen table, notebook beside it
b1-m02-l2|hands putting an application folder without readable text into a large envelope
b1-m02-l3|a new employee being shown around the workplace by a colleague on the first day
b1-m03-l1|a young adult viewing a free room in a shared flat, flatmate explaining
b1-m03-l2|flatmates sitting around the kitchen table agreeing on shared cleaning tasks
b1-m03-l3|a tenant pointing at a dripping pipe under the sink while phoning
b1-m04-l1|a patient having their blood pressure measured by a nurse
b1-m04-l2|a visitor sitting beside a patient with a leg in plaster in a hospital room
b1-m04-l3|a pharmacist explaining a medicine box without readable text to a customer
b1-m05-l1|a household planning the monthly budget with small stacks of coins, envelopes without text and a calculator with a blank display
b1-m05-l2|a person waiting at the window for a delivery, phone in hand, rain outside
b1-m05-l3|people repairing a toaster and a lamp together at a community repair cafe table
b1-m06-l1|a person comparing a folded newspaper without readable text with a tablet with a blank screen
b1-m06-l2|friends at a cafe table with their phones stacked face down, talking to each other
b1-m06-l3|adults discussing in a circle of chairs, one listening, one explaining with open hands
b1-m07-l1|a car with an open bonnet at the edge of a country road, driver phoning in a safety vest
b1-m07-l2|stranded passengers sitting on their luggage in an airport hall by a large window
b1-m07-l3|commuters in the morning: a cyclist waiting at a crossing next to a red-white tram
b1-m08-l1|a course adviser and an interested adult comparing two blank brochures at a table
b1-m08-l2|an apprentice electrician working on a training wall while an instructor watches
b1-m08-l3|a student taking a short walk break outside a library with notes under the arm
b1-m09-l1|solar panels being installed on the roof of a house with mountains behind
b1-m09-l2|a neighbour carrying shopping bags up the stairs for an elderly woman
b1-m09-l3|a town hall meeting, a citizen standing and speaking, others listening
b1-m10-l1|a translator at a desk with stamped documents without readable text and a customer waiting
b1-m10-l2|a person writing a formal letter by hand at a table, an envelope and a parking ticket without readable text beside it
b1-m10-l3|a tenant and an adviser reading a contract without readable text together, pointing at one line
b1-m11-l1|a street festival at dusk with food stalls, string lights and a small brass band
b1-m11-l2|an actor on a small theatre stage in warm light seen from the audience
b1-m11-l3|a visitor in a museum of old crafts looking at a restored wooden loom
b1-m12-l1|a person laughing with relief while reading a letter without readable text on a balcony
b1-m12-l2|two siblings sitting back to back on a sofa after an argument, one turning round to apologise
b1-m12-l3|a person on a video call waving at a laptop, screen seen from behind, evening
b1-m13-l1|a learner studying long printed pages without readable text at a big library table with coloured markers
b1-m13-l2|a learner with headphones writing a draft by hand, crossed-out scribbles without readable words
b1-m13-l3|two learners giving a practice presentation to each other in an empty seminar room
eder-m00-l1|a new hotel employee greeting a colleague with a smile in the entrance of an alpine hotel
eder-m00-l2|a hand holding a hotel room key with a plain wooden tag without number, corridor behind
eder-m00-l3|a small hotel team in work clothes introducing themselves to a new colleague
eder-m00-l4|a key, a cup and a folded towel standing side by side on a wooden table
eder-m01-l1|a modern alpine hotel facade in larch wood in a village, evening windows, no sign
eder-m01-l2|an old wooden inn room with a tiled stove and a wall clock without numerals, an old family photograph on the wall
eder-m01-l3|a wooden alpine hut terrace with set tables in the sun beside a gondola top station, guests arriving
eder-m02-l1|an Austrian mountain village with a slender church tower in a green valley, morning mist
eder-m02-l2|a hotel employee pointing the way to a guest in front of the hotel entrance, mountains behind
eder-m02-l3|a family walking to a small mountain lake in a larch forest, one child pointing at a deer behind a fence
eder-m03-l1|a wide groomed ski slope with skiers and a gondola lift in the morning sun
eder-m03-l2|skis, helmets and boots neatly placed in a heated hotel ski room
eder-m04-l1|hikers on an alpine meadow path with flowers and a wooden hut
eder-m04-l2|dark thunderclouds gathering over a mountain ridge while hikers turn back
eder-m05-l1|a receptionist welcoming a couple with suitcases at a wooden reception desk
eder-m05-l2|a receptionist listening attentively on the phone and taking a note without readable text
eder-m05-l3|a guest with a small dog on a leash talking to the receptionist
eder-m06-l1|a housekeeper making a bed with fresh white linen in a bright hotel room
eder-m06-l2|a housekeeper with a trolley knocking politely at a hotel room door
eder-m06-l3|folded towels and bed linen on shelves in a hotel laundry, one person checking them
eder-m07-l1|a hotel breakfast buffet with bread, eggs, fruit and cheese, an employee refilling a basket
eder-m07-l2|a waiter carefully noting an order at a dinner table, listening to the guest
eder-m07-l3|a waiter bringing a tray with water, apple juice and coffee to a table
eder-m08-l1|a cook handing a pan to a kitchen helper in a professional kitchen
eder-m08-l2|a kitchen worker washing hands at a steel sink, tidy cold store shelves behind
eder-m08-l3|a kitchen helper loading plates into a professional dishwasher, prepared vegetables in steel containers
eder-m09-l1|parents and a child looking at a playroom with wooden toys in a family hotel
eder-m09-l2|a hotel technician checking a heating valve in a plant room, toolbox open
eder-m09-l3|a childcare worker kneeling to comfort a small child, a parent standing beside them
eder-m09-l4|a hotel caretaker clearing snow in front of the entrance with a shovel, early morning
eder-m10-l1|two hotel employees swapping shifts in front of a blank wall planner in the staff room
eder-m10-l2|an employee calmly phoning for help beside a first aid kit in a hotel corridor
eder-m11-l1|two villagers greeting each other with a raised hand on a snowy village street
eder-m11-l2|two hotel colleagues joking during a short break in the kitchen doorway
eder-m12-l1|a mountain farm with a wooden fence, hay barn and cows, two farmers talking
eder-m12-l2|a festive wooden table with dumpling soup, cheese noodles in a pan and bread, people in traditional dress seated
eder-m13-l1|a newcomer handing a passport and a blank form to a friendly clerk at the counter of a small town office
eder-m13-l2|a hotel manager and a new employee going through a contract without readable text at a table, pen still lying down
eder-m13-l3|a doctor listening to a coughing patient in a small village practice, blank card on the desk
eder-m13-l4|a person returning empty plastic bottles to a machine in a small supermarket, cloth bag over the shoulder
`;

// Bu derslerde ışık sahneden gelir (sabah, öğle, kar…): ortak akşam paleti yerine doğal renkler.
const dayStyle = style
  .replace('a German learning app for Turkish speakers living in Austria', 'a German learning app for adults of many different origins living and working in Austria')
  .replace(/Harmonious subdued dusk palette:[^.]*\./, 'Natural true-to-life colours; time of day, weather and light follow the scene, varied from picture to picture, no pink or sunset grading.');

const out = [];
const add = (id, size, kind, text, look = style) => out.push({ id, size, prompt: [look, text, master, kind, negative].join('\n\n') });
for (const m of req.matchAll(/^\|\s*\d+\s*\|\s*`((?:vocab|lessons|c1-lessons)\/[^`]+)\.png`\s*\|(.*)\|\s*$/gm)) {
  const what = m[2].split('|').at(-1).trim();
  if (m[1].startsWith('vocab/')) add(m[1], '1024x1024', /person|holiday|reception/.test(what) ? scene : object, `Square 1:1. Single clear subject for a vocabulary flashcard: ${what}. Plain softly blurred background.`);
  else add(m[1], '1536x1024', scene, `Landscape 3:2 lesson cover${m[1].startsWith('c1') ? ', advanced (C1), academic and professional mood' : ''}. ${what}.`);
}
for (const [id, what] of Object.entries(MODULES)) add(`modules/${id}`, '1536x1024', scene, `Landscape 3:2 module cover. ${what}.`);
for (const row of LESSONS.trim().split('\n')) {
  const [id, what] = row.split('|');
  add(`lessons/${id}`, '1536x1024', scene, `Landscape 3:2 lesson cover. ${what}.`, dayStyle);
}

const missing = out.filter(({ id }) => !fs.existsSync(`public/images/${id}.webp`));
fs.writeFileSync('docs/image-prompts/education.json', JSON.stringify(missing, null, 1) + '\n');
console.log(`${missing.length} eksik / ${out.length}`);
