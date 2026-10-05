// ── C1 referansı: kullanıcının yüklediği dokümandan çalışma zamanında ──
// Tam C1 dil bilgisi / kelime / sınav referansı `public/c1/reference.md`
// dosyasındadır (kaynak: kullanıcı). Burada o markdown, `## BÖLÜM …`
// başlıklarına göre katlanabilir bölümlere ayrıştırılır ve uygulamada
// okunabilir bir referans ekranına dönüştürülür.
// Yeni içerik: yalnızca `public/c1/reference.md` dosyasını güncelle.
import { useEffect, useState } from 'react';

export interface C1RefSection {
  id: string; // "ref-3"
  title: string; // "🟦 BÖLÜM 3 - EKSİKSİZ C1 DİL BİLGİSİ …"
  bodyMd: string;
}

export interface C1Reference {
  title: string; // doküman başlığı (# …)
  introMd: string; // ilk ## başlığından önceki içerik
  sections: C1RefSection[];
}

function clean(lines: string[]): string {
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

export function parseC1Reference(md: string): C1Reference {
  const lines = md.split(/\r?\n/);
  let title = '';
  const intro: string[] = [];
  const sections: C1RefSection[] = [];
  let cur: { title: string; lines: string[] } | null = null;
  let seenSection = false;
  let idx = 0;

  const flush = () => {
    if (cur) {
      sections.push({ id: `ref-${idx++}`, title: cur.title.trim(), bodyMd: clean(cur.lines) });
    }
    cur = null;
  };

  for (const line of lines) {
    // Üst doküman başlığı (#) — yalnız ilki başlık olarak alınır.
    const h1 = line.match(/^#\s+(.+)$/);
    if (h1 && !line.startsWith('##')) {
      if (!title) title = h1[1].trim();
      else if (cur) cur.lines.push(line);
      else intro.push(line);
      continue;
    }
    // Bölüm başlığı (##) — yeni katlanabilir bölüm.
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2 && !line.startsWith('###')) {
      flush();
      seenSection = true;
      cur = { title: h2[1].trim(), lines: [] };
      continue;
    }
    if (cur) cur.lines.push(line);
    else if (seenSection) {
      // ## görülmeden buraya düşmez; güvenlik için yok say.
    } else intro.push(line);
  }
  flush();

  return { title: title || 'C1 Referansı', introMd: clean(intro), sections };
}

/** Dokümanın uygulama sahibi / yapay zekâ için yazılmış bölümleri (kullanım kılavuzu, üretim şablonları) öğrenciye gösterilmez. */
export function isAuthorOnlySection(title: string): boolean {
  return /yapay\s+zek[aâ]\s+[iİı][çÇc][iİı]n/i.test(title);
}

// ── Tek seferlik yükleme + önbellek ───────────────────────────────────
let _cache: C1Reference | null = null;
let _pending: Promise<C1Reference> | null = null;

export async function loadC1Reference(): Promise<C1Reference> {
  if (_cache) return _cache;
  if (_pending) return _pending;
  _pending = (async () => {
    try {
      const res = await fetch('/c1/reference.md');
      const text = res.ok ? await res.text() : '';
      _cache = parseC1Reference(text);
    } catch {
      _cache = { title: 'C1 Referansı', introMd: '', sections: [] };
    }
    return _cache;
  })();
  return _pending;
}

export function useC1Reference(enabled = true): { reference: C1Reference | null; loading: boolean } {
  const [reference, setReference] = useState<C1Reference | null>(_cache);
  const [loading, setLoading] = useState(enabled && !_cache);
  useEffect(() => {
    let alive = true;
    if (!enabled) return;
    if (_cache) {
      setReference(_cache);
      setLoading(false);
      return;
    }
    void loadC1Reference().then((r) => {
      if (!alive) return;
      setReference(r);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [enabled]);
  return { reference, loading };
}
