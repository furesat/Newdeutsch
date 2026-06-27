import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const SRC = process.argv[2];
const OUT_DIR = process.argv[3];
const raw = readFileSync(SRC, 'utf8');
const lines = raw.split('\n');

const ICONS = ['Compass','Layers','Scale','BookOpen','Headphones','PenLine','Mic','Link','Quote','FileText','Building2','Cpu','Users','GraduationCap'];

// ── helpers ───────────────────────────────────────────────────────────
function clean(s) {
  return s
    .replace(/\*\*/g, '')
    .replace(/^>\s?/, '')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .trim();
}
function stripItalics(s) {
  return s.replace(/\*/g, '').trim();
}

// Split into module chunks
const moduleStarts = [];
lines.forEach((l, i) => {
  if (l.startsWith('# ') && /MODÜL\s+\d+/.test(l)) moduleStarts.push(i);
});

const modules = [];

function parseModule(chunk, order) {
  const header = chunk[0];
  // "# 🎓 MODÜL 1 — C1 Zihniyeti ve Kayıt Yönetimi (Register, Stil & Ausdrucksniveau)"
  const afterDash = header.split('—').slice(1).join('—').trim();
  let titleTr = afterDash;
  let titleDe = '';
  const paren = afterDash.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
  if (paren) {
    titleTr = paren[1].trim();
    titleDe = paren[2].trim();
  }
  let goal = '';
  const lessonStarts = [];
  let testStart = -1;
  chunk.forEach((l, i) => {
    if (l.includes('Modül hedefi')) goal = clean(l.replace(/.*Modül hedefi:?\*?\*?/, ''));
    if (l.startsWith('## ') && l.includes('Lektion')) lessonStarts.push(i);
    if (l.startsWith('## ') && l.includes('TEST')) testStart = i;
  });
  const lessons = [];
  for (let li = 0; li < lessonStarts.length; li++) {
    const s = lessonStarts[li];
    const e =
      li + 1 < lessonStarts.length
        ? lessonStarts[li + 1]
        : testStart !== -1
          ? testStart
          : chunk.length;
    lessons.push(parseLesson(chunk.slice(s, e), order, li + 1));
  }
  return {
    id: `c1m${String(order).padStart(2, '0')}`,
    order,
    title: titleTr,
    titleDe,
    goal,
    icon: ICONS[(order - 1) % ICONS.length],
    lessons,
  };
}

const MARKERS = [
  ['micro', 'Mikro-hedef'],
  ['vocab', 'REDEMITTEL'],
  ['grammar', 'DİL BİLGİSİ'],
  ['pitfalls', 'SIK HATALAR'],
  ['dialogue', 'DİYALOG'],
  ['reading', 'OKUMA METNİ'],
  ['exercises', 'ALIŞTIRMALAR'],
  ['speaking', 'KONUŞMA'],
  ['cards', 'KARTLAR'],
  ['culture', 'AVUSTURYA'],
  ['task', 'MİNİ GÖREV'],
];

function parseLesson(chunk, mOrder, lOrder) {
  const header = chunk[0]; // "## 📗 Lektion 1.1 — C1 Ne Demektir? ..."
  const title = header.split('—').slice(1).join('—').trim();
  // locate marker line indices
  const found = {};
  chunk.forEach((l, i) => {
    for (const [key, tok] of MARKERS) {
      if (found[key] !== undefined) continue;
      if (l.includes(tok)) {
        // exercises token 'ALIŞTIRMALAR' must not match 'KONUŞMA ALIŞTIRMASI'
        if (key === 'exercises' && l.includes('KONUŞMA')) continue;
        found[key] = i;
      }
    }
  });
  const order = Object.entries(found).sort((a, b) => a[1] - b[1]);
  function sliceFor(key) {
    const idx = found[key];
    if (idx === undefined) return [];
    const next = order.find(([, v]) => v > idx);
    const end = next ? next[1] : chunk.length;
    return chunk.slice(idx, end);
  }

  const microLine = found.micro !== undefined ? chunk[found.micro] : '';
  const canDo = clean(microLine.replace(/.*Mikro-hedef:?\*?\*?/, ''));

  const blocks = [];

  // VOCAB
  const vocabItems = parseVocab(sliceFor('vocab'));
  if (vocabItems.length) {
    blocks.push({ type: 'vocab', title: 'C1 Kelime / Redemittel', items: vocabItems });
  }

  // GRAMMAR
  const gLines = sliceFor('grammar').slice(1).map((l) => l).filter((l) => l.trim() !== '');
  const explanation = gLines.map((l) => clean(l)).join(' ').trim();
  const pitfalls = parseBullets(sliceFor('pitfalls'));
  if (explanation) {
    blocks.push({
      type: 'grammar',
      title: 'Dilbilgisi / Strateji',
      explanationMd: explanation,
      examples: [],
      ...(pitfalls.length ? { pitfalls } : {}),
    });
  }

  // READING
  const reading = parseReading(sliceFor('reading'));
  if (reading) blocks.push(reading);

  // SPEAKING (use vocab examples as model phrases)
  const speakLine = found.speaking !== undefined ? chunk[found.speaking] : '';
  const speakPrompt = clean(speakLine.replace(/.*KONUŞMA ALIŞTIRMASI:?\*?\*?/, ''));
  const modelPhrases = vocabItems
    .map((v) => v.example?.de)
    .filter((x) => x && /[a-zäöüß]/i.test(x))
    .slice(0, 4);
  if (speakPrompt && modelPhrases.length) {
    blocks.push({ type: 'speaking', prompt: speakPrompt, modelPhrases });
  }

  // CARDS (KARTLAR)
  const cards = parseCards(found.cards !== undefined ? chunk[found.cards] : '');
  if (cards.length) blocks.push({ type: 'flashcards', cards });

  // EXERCISES -> flashcards (front = task, back = answer)
  const exCards = parseExercises(sliceFor('exercises'));
  if (exCards.length) blocks.push({ type: 'flashcards', cards: exCards });

  // CULTURE
  const cultureText = clean(sliceFor('culture').map((l) => l).join(' ').replace(/.*AVUSTURYA NOTU:?\*?\*?/, ''));
  if (cultureText) {
    blocks.push({ type: 'culture', title: 'C1', bodyMd: cultureText, austria: true });
  }

  // TASK
  const taskText = clean((found.task !== undefined ? chunk[found.task] : '').replace(/.*MİNİ GÖREV:?\*?\*?/, ''));
  if (taskText) blocks.push({ type: 'task', instruction: taskText });

  return {
    id: `c1m${String(mOrder).padStart(2, '0')}-l${lOrder}`,
    order: lOrder,
    title,
    canDo,
    estMinutes: 14,
    blocks,
  };
}

function parseVocab(slice) {
  const items = [];
  for (const l of slice) {
    if (!l.trim().startsWith('|')) continue;
    if (l.includes('Almanca') || l.includes('---')) continue;
    const cells = l.split('|').map((c) => c.trim()).filter((c, i, arr) => i !== 0 && i !== arr.length - 1);
    if (cells.length < 2) continue;
    const de = clean(cells[0]);
    const tr = clean(cells[1]);
    const ornek = cells[2] ? clean(cells[2]) : '';
    if (!de) continue;
    const item = { de, tr };
    const am = de.match(/^(der|die|das)\s/);
    if (am) item.article = am[1];
    if (ornek) {
      const eq = ornek.split(/\s=\s/);
      if (eq.length >= 2) {
        item.example = { de: stripItalics(eq[0]), tr: eq.slice(1).join(' = ').trim() };
      } else {
        item.example = { de: stripItalics(ornek), tr };
      }
    }
    items.push(item);
  }
  return items;
}

function parseBullets(slice) {
  return slice
    .filter((l) => l.trim().startsWith('- '))
    .map((l) => clean(l.replace(/^\s*-\s/, '')));
}

function parseReading(slice) {
  if (!slice.length) return null;
  const quote = slice.filter((l) => l.trim().startsWith('>')).map((l) => clean(l)).join(' ').trim();
  // questions
  const qs = [];
  const sorIdx = slice.findIndex((l) => l.includes('Sorular:'));
  const cevIdx = slice.findIndex((l) => l.includes('Cevap:') && !l.includes('ANAHTAR'));
  const questions = [];
  const answers = [];
  if (sorIdx !== -1) {
    for (let i = sorIdx + 1; i < (cevIdx === -1 ? slice.length : cevIdx); i++) {
      const m = slice[i].match(/^\s*\d+[.)]\s*(.+)$/);
      if (m) questions.push(clean(m[1].replace(/→.*$/, '').replace(/_+/g, '').trim()));
    }
  }
  if (cevIdx !== -1) {
    for (let i = cevIdx + 1; i < slice.length; i++) {
      const m = slice[i].match(/^\s*\d+[.)]\s*(.+)$/);
      if (m) answers.push(clean(m[1]));
    }
  }
  for (let i = 0; i < questions.length; i++) {
    qs.push({ q: questions[i], a: answers[i] ?? '' });
  }
  if (!quote) return null;
  return { type: 'reading', title: 'Okuma Metni', textDe: stripItalics(quote), questions: qs };
}

function parseCards(line) {
  if (!line) return [];
  const body = line.replace(/.*KARTLAR:?\*?\*?/, '').trim();
  const parts = body.split('·');
  const cards = [];
  for (const p of parts) {
    const m = p.match(/\[(.+?)\]\s*→\s*(.+)/);
    if (m) {
      cards.push({ front: clean(m[1]), back: stripItalics(clean(m[2])) });
    }
  }
  return cards;
}

function parseExercises(slice) {
  const tasks = [];
  const answers = [];
  const ansIdx = slice.findIndex((l) => l.includes('CEVAP ANAHTAR'));
  const top = ansIdx === -1 ? slice.length : ansIdx;
  for (let i = 0; i < top; i++) {
    const m = slice[i].match(/^\s*\d+[.)]\s*(.+)$/);
    if (m) tasks.push(clean(m[1]));
  }
  if (ansIdx !== -1) {
    for (let i = ansIdx + 1; i < slice.length; i++) {
      const m = slice[i].match(/^\s*\d+[.)]\s*(.+)$/);
      if (m) answers.push(clean(m[1]));
    }
  }
  const cards = [];
  for (let i = 0; i < tasks.length; i++) {
    if (!answers[i]) continue;
    cards.push({ front: `✍️ ${stripItalics(tasks[i])}`, back: stripItalics(answers[i]) });
  }
  return cards;
}

// ── build module test (MC from vocab) ─────────────────────────────────
function buildTest(mod) {
  const pool = [];
  for (const les of mod.lessons) {
    for (const b of les.blocks) {
      if (b.type === 'vocab') for (const it of b.items) pool.push(it);
    }
  }
  // dedupe by de
  const seen = new Set();
  const uniq = pool.filter((it) => {
    const k = it.de.toLowerCase();
    if (seen.has(k) || !it.tr) return false;
    seen.add(k);
    return true;
  });
  const allTr = uniq.map((it) => it.tr);
  const picks = uniq.slice(0, 8);
  const items = picks.map((it) => {
    const distractors = allTr.filter((t) => t !== it.tr);
    shuffle(distractors);
    const opts = [it.tr, ...distractors.slice(0, 3)];
    shuffle(opts);
    return {
      kind: 'mc',
      promptMd: `**${it.de}** — Türkçe karşılığı nedir?`,
      options: opts,
      correctIndex: opts.indexOf(it.tr),
    };
  });
  return {
    id: `${mod.id}-test`,
    title: `${mod.title} — Modül Testi`,
    items,
    passScore: 60,
  };
}
// deterministic shuffle (seeded by content) for stable output
let seed = 12345;
function rng() {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed / 0x7fffffff;
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
}

// build modules (after all declarations to avoid TDZ)
for (let mi = 0; mi < moduleStarts.length; mi++) {
  const start = moduleStarts[mi];
  const end = mi + 1 < moduleStarts.length ? moduleStarts[mi + 1] : lines.length;
  const chunk = lines.slice(start, end);
  modules.push(parseModule(chunk, mi + 1));
}

// attach tests
for (const m of modules) m.test = buildTest(m);

// ── emit TS ───────────────────────────────────────────────────────────
mkdirSync(OUT_DIR, { recursive: true });

function ser(obj) {
  return JSON.stringify(obj, null, 2);
}

const fileHeader = `// ⚠️ Otomatik üretildi — C1_Almanca_Modul_Derinlestirilmis.md kaynağından.\n// Elle düzenleme yerine üreticiyi güncelleyin.\nimport type { Module } from '@/types/content';\n\n`;

const ids = [];
for (const m of modules) {
  const varName = m.id;
  ids.push(varName);
  const body = `${fileHeader}export const ${varName}: Module = ${ser(m)};\n`;
  writeFileSync(`${OUT_DIR}/${m.id}.ts`, body);
}

// index
const imports = ids.map((id) => `import { ${id} } from './${id}';`).join('\n');
const arr = ids.join(', ');
const index = `// ⚠️ Otomatik üretildi.\nimport type { Module } from '@/types/content';\n${imports}\n\nexport const C1_MODULES: Module[] = [${arr}];\n`;
writeFileSync(`${OUT_DIR}/index.ts`, index);

// stats
let lessonCount = 0;
let blockCount = 0;
for (const m of modules) for (const l of m.lessons) { lessonCount++; blockCount += l.blocks.length; }
console.log(`Modules: ${modules.length}, Lessons: ${lessonCount}, Blocks: ${blockCount}`);
for (const m of modules) {
  console.log(`  ${m.id} "${m.title}" (${m.titleDe}) — ${m.lessons.length} ders, test ${m.test.items.length} soru`);
}
