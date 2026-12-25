// Eksik eğitim görsellerinin istem listesi: docs/IMAGE_REQUESTS.md tabloları + A2/B1 modül sahneleri + docs/IMAGE_PHOTOGRAPHY_PROMPT.md.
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

const out = [];
const add = (id, size, kind, text) => out.push({ id, size, prompt: [style, text, master, kind, negative].join('\n\n') });
for (const m of req.matchAll(/^\|\s*\d+\s*\|\s*`((?:vocab|lessons|c1-lessons)\/[^`]+)\.png`\s*\|(.*)\|\s*$/gm)) {
  const what = m[2].split('|').at(-1).trim();
  if (m[1].startsWith('vocab/')) add(m[1], '1024x1024', /person|holiday|reception/.test(what) ? scene : object, `Square 1:1. Single clear subject for a vocabulary flashcard: ${what}. Plain softly blurred background.`);
  else add(m[1], '1536x1024', scene, `Landscape 3:2 lesson cover${m[1].startsWith('c1') ? ', advanced (C1), academic and professional mood' : ''}. ${what}.`);
}
for (const [id, what] of Object.entries(MODULES)) add(`modules/${id}`, '1536x1024', scene, `Landscape 3:2 module cover. ${what}.`);

const missing = out.filter(({ id }) => !fs.existsSync(`public/images/${id}.webp`));
fs.writeFileSync('docs/image-prompts/education.json', JSON.stringify(missing, null, 1) + '\n');
console.log(`${missing.length} eksik / ${out.length}`);
