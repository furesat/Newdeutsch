// C1 ders gövdesini (markdown) anlamlı bölümlere ayırır: hedef, kelime,
// dil bilgisi, hatalar, diyalog, okuma, alıştırma, konuşma, kartlar, Avusturya
// notu, mini görev. Stepli (bölüm bölüm) interaktif ders akışı için kullanılır.

export type C1Kind =
  | 'goal'
  | 'vocab'
  | 'grammar'
  | 'pitfalls'
  | 'dialog'
  | 'reading'
  | 'exercises'
  | 'speaking'
  | 'cards'
  | 'austria'
  | 'task'
  | 'other';

export interface C1Section {
  kind: C1Kind;
  emoji: string;
  title: string;
  md: string;
}

const TITLES: Record<C1Kind, { title: string; emoji: string }> = {
  goal: { title: 'Hedef', emoji: '🎯' },
  vocab: { title: 'Kelime & Redemittel', emoji: '🟩' },
  grammar: { title: 'Dil Bilgisi & Strateji', emoji: '🟦' },
  pitfalls: { title: 'Sık Hatalar', emoji: '⚠️' },
  dialog: { title: 'Diyalog', emoji: '💬' },
  reading: { title: 'Okuma', emoji: '📖' },
  exercises: { title: 'Alıştırmalar', emoji: '✍️' },
  speaking: { title: 'Konuşma', emoji: '🗣️' },
  cards: { title: 'Kartlar', emoji: '🧠' },
  austria: { title: 'Avusturya Notu', emoji: '🇦🇹' },
  task: { title: 'Mini Görev', emoji: '🎯' },
  other: { title: 'Bölüm', emoji: '📌' },
};

// Türkçe harfleri ASCII'ye katlar (JS toLowerCase Türkçe I/İ'yi doğru çevirmez).
function norm(s: string): string {
  return s
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .toLowerCase()
    .replace(/ı/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ç/g, 'c')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u');
}

function classify(label: string): C1Kind | null {
  const l = norm(label);
  if (l.includes('mikro-hedef') || l.includes('mikro hedef')) return 'goal';
  if (l.includes('kelime') || l.includes('redemittel')) return 'vocab';
  if (l.includes('dil bilgisi') || l.includes('strateji')) return 'grammar';
  if (l.includes('hata')) return 'pitfalls';
  if (l.includes('diyalog') || l.includes('tartisma')) return 'dialog';
  if (l.includes('okuma')) return 'reading';
  if (l.includes('konusma')) return 'speaking'; // "KONUŞMA ALIŞTIRMASI" (alıştırmadan önce)
  if (l.includes('alistirma')) return 'exercises';
  if (l.includes('kartlar')) return 'cards';
  if (l.includes('avusturya')) return 'austria';
  if (l.includes('gorev')) return 'task';
  return null;
}

/** Bir etiket satırını algılar: "🟩 **C1 KELİME**: rest" → {kind, emoji, rest}. */
function detectLabel(line: string): { kind: C1Kind; emoji: string; rest: string } | null {
  const m = line.match(/^([^\p{L}\d]*)\*\*([^*]+?)\*\*:?\s*(.*)$/u);
  if (!m) return null;
  const kind = classify(m[2]);
  if (!kind) return null;
  return { kind, emoji: m[1].trim() || TITLES[kind].emoji, rest: m[3] };
}

export function parseLessonSections(body: string): C1Section[] {
  const lines = body.split('\n');
  const sections: C1Section[] = [];
  let cur: { kind: C1Kind; emoji: string; title: string; lines: string[] } | null = null;
  const flush = () => {
    if (cur) sections.push({ kind: cur.kind, emoji: cur.emoji, title: cur.title, md: cur.lines.join('\n').trim() });
    cur = null;
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === '---') continue;
    const label = detectLabel(trimmed);
    if (label) {
      flush();
      cur = { kind: label.kind, emoji: label.emoji, title: TITLES[label.kind].title, lines: label.rest ? [label.rest] : [] };
      continue;
    }
    if (!cur) {
      // İlk etiketten önce içerik → genel bölüm
      cur = { kind: 'other', emoji: TITLES.other.emoji, title: TITLES.other.title, lines: [] };
    }
    cur.lines.push(line);
  }
  flush();
  return sections.filter((s) => s.md.length > 0 || s.kind === 'goal');
}

/** Okuma/alıştırma bölümünü soru ve cevap-anahtarı olarak ikiye böler. */
export function splitAnswers(md: string): { question: string; answer?: string } {
  const markers = [/\*\*CEVAP ANAHTARI[^*\n]*\*\*/i, /\*\*Cevap:\*\*/, /\bCEVAP ANAHTARI\b/];
  for (const re of markers) {
    const m = md.match(re);
    if (m && m.index != null) {
      return { question: md.slice(0, m.index).trim(), answer: md.slice(m.index).replace(re, '').trim() };
    }
  }
  return { question: md };
}

/** "KARTLAR" bölümünü [ön] → arka çiftlerine ayırır. */
export function parseCards(md: string): { front: string; back: string }[] {
  return md
    .split(/·|\n/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => {
      const m = s.match(/\[([^\]]+)\]\s*(?:→|->)\s*(.+)/);
      return m ? { front: m[1].trim(), back: m[2].replace(/\*/g, '').trim() } : null;
    })
    .filter((x): x is { front: string; back: string } => x !== null);
}
