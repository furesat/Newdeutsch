// Kullanıcının yüklediği tam söz dosyasını (public/songs/lyrics.txt) çalışma
// zamanında okuyup ayrıştırır. Sözler kaynak koda gömülmez; uygulamanın kendi
// statik varlığı olarak yüklenir. Genius dışa aktarımındaki bölüm başlıkları
// korunur, site artıkları (öneriler, "Embed", bilet bağlantıları) ayıklanır.
import { useEffect, useState } from 'react';

export interface LyricItem {
  text: string;
  section: boolean; // [Refrain], [Strophe 1] gibi yapı başlıkları
}

export type LyricTranslations = Record<string, string[]>;

function normTitle(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // birleşik aksanları at
    .replace(/[^a-z0-9]/g, '');
}

export function parseLyrics(raw: string): Map<string, LyricItem[]> {
  const lines = raw.split(/\r?\n/);
  const map = new Map<string, LyricItem[]>();
  let curTitle: string | null = null;
  let cur: LyricItem[] = [];
  let skipRecs = false;

  const flush = () => {
    if (curTitle) map.set(normTitle(curTitle), cur);
  };

  for (const original of lines) {
    const header = original.match(/^\[Songtext zu\s+[„"](.+?)[""“”]/);
    if (header) {
      flush();
      curTitle = header[1];
      cur = [];
      skipRecs = false;
      continue;
    }
    if (curTitle === null) continue;

    // Satır sonundaki "123Embed" / "Embed" artığını temizle.
    const line = original.replace(/\d*Embed\s*$/i, '').trim();
    if (!line) continue;

    // "You might also like" → bir sonraki [bölüm] başlığına kadar öneriler.
    if (/^you might also like/i.test(line)) {
      skipRecs = true;
      continue;
    }
    if (/^\[/.test(line)) {
      skipRecs = false;
      const label = line.replace(/^\[|\].*$/g, '').trim();
      cur.push({ text: label, section: true });
      continue;
    }
    if (skipRecs) continue;
    if (/^see .+ live$/i.test(line)) continue;
    if (/^get tickets/i.test(line)) continue;
    if (/^\d+\s+contributors?/i.test(line)) continue;
    if (/^translations?$/i.test(line)) continue;

    cur.push({ text: line, section: false });
  }
  flush();
  return map;
}

export function lyricsForTitle(map: Map<string, LyricItem[]>, title: string): LyricItem[] {
  return map.get(normTitle(title)) ?? [];
}

// ── Tek seferlik yükleme + önbellek ───────────────────────────────────
let _cache: Map<string, LyricItem[]> | null = null;
let _pending: Promise<Map<string, LyricItem[]>> | null = null;

export async function loadLyrics(): Promise<Map<string, LyricItem[]>> {
  if (_cache) return _cache;
  if (_pending) return _pending;
  _pending = (async () => {
    try {
      const res = await fetch('/songs/lyrics.txt');
      const text = res.ok ? await res.text() : '';
      _cache = parseLyrics(text);
    } catch {
      _cache = new Map();
    }
    return _cache;
  })();
  return _pending;
}

/** Bir şarkının tam sözlerini (yapı başlıklarıyla) yükler. */
export function useLyrics(title: string): { items: LyricItem[]; loading: boolean } {
  const [items, setItems] = useState<LyricItem[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let alive = true;
    setLoading(true);
    void loadLyrics().then((m) => {
      if (!alive) return;
      setItems(lyricsForTitle(m, title));
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [title]);
  return { items, loading };
}


// ── Satır satır Türkçe çeviriler ──────────────────────────────────────
// public/songs/translate dosyası eski moddan gelen sade bir obje gövdesi
// biçimindedir: 'slug': ['çeviri', ...]. Kaynak sözlerle aynı satır
// sırasını kullanır; bölüm başlıkları çeviri dizisine dahil değildir.
function readQuotedStrings(body: string): string[] {
  const out: string[] = [];

  for (let i = 0; i < body.length; i++) {
    const quote = body[i];
    if (quote !== "'" && quote !== '"') continue;

    let value = '';
    i++;
    for (; i < body.length; i++) {
      const ch = body[i];
      if (ch === '\\' && i + 1 < body.length) {
        value += body[i + 1];
        i++;
        continue;
      }
      if (ch === quote) break;
      value += ch;
    }
    out.push(value);
  }

  return out;
}

export function parseLyricTranslations(raw: string): LyricTranslations {
  const out: LyricTranslations = {};
  const songRe = /(?:['"]([^'"]+)['"]|([A-Za-z0-9_-]+))\s*:\s*\[([\s\S]*?)\]\s*,?/g;
  let songMatch: RegExpExecArray | null;

  while ((songMatch = songRe.exec(raw)) !== null) {
    const slug = songMatch[1] ?? songMatch[2];
    const body = songMatch[3];
    out[slug] = readQuotedStrings(body);
  }

  return out;
}

let _translationCache: LyricTranslations | null = null;
let _translationPending: Promise<LyricTranslations> | null = null;

export async function loadLyricTranslations(): Promise<LyricTranslations> {
  if (_translationCache) return _translationCache;
  if (_translationPending) return _translationPending;
  _translationPending = (async () => {
    try {
      const res = await fetch('/songs/translate');
      const text = res.ok ? await res.text() : '';
      _translationCache = parseLyricTranslations(text);
    } catch {
      _translationCache = {};
    }
    return _translationCache;
  })();
  return _translationPending;
}

/** Bir şarkının satır satır Türkçe çevirilerini yükler. */
export function useLyricTranslations(slug: string): { translations: string[]; loading: boolean } {
  const [translations, setTranslations] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    void loadLyricTranslations().then((m) => {
      if (!alive) return;
      setTranslations(m[slug] ?? []);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [slug]);

  return { translations, loading };
}
