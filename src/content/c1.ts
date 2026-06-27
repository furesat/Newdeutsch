// ── C1 modülleri: kullanıcının yüklediği dokümandan çalışma zamanında ──
// Tam C1 müfredatı `public/c1/modules.md` dosyasındadır (kaynak: kullanıcı).
// Burada o markdown, Modül → Lektion → ders gövdesi (+ modül testi) olacak
// şekilde ayrıştırılır ve uygulamada okunabilir derslere dönüştürülür.
// Yeni içerik: `public/c1/modules.md` dosyasını güncelle — uygulama otomatik
// olarak yeni modül/dersleri gösterir.
import { useEffect, useState } from 'react';

export interface C1Lesson {
  id: string; // "c1-1-1"
  moduleId: string; // "c1-m1"
  moduleNum: number;
  code: string; // "1.1"
  title: string;
  bodyMd: string;
}

export interface C1Module {
  id: string; // "c1-m1"
  num: number;
  title: string;
  goal: string; // TR modül hedefi (varsa)
  introMd: string;
  lessons: C1Lesson[];
  testId: string; // "c1-m1-test"
  testMd: string;
}

function clean(lines: string[]): string {
  return lines.join('\n').replace(/^(?:\s*---\s*\n?)+/, '').replace(/\n{3,}/g, '\n\n').trim();
}

export function parseC1(md: string): C1Module[] {
  const lines = md.split(/\r?\n/);
  const modules: C1Module[] = [];

  let mod: { num: number; title: string; intro: string[]; lessons: C1Lesson[]; test: string[] } | null = null;
  let lesson: C1Lesson | null = null;
  let lessonBody: string[] = [];
  let inTest = false;

  const flushLesson = () => {
    if (lesson) {
      lesson.bodyMd = clean(lessonBody);
      lessonBody = [];
    }
    lesson = null;
  };
  const flushModule = () => {
    flushLesson();
    if (mod) {
      const goalMatch = mod.intro.join('\n').match(/\*\*Modül hedefi:\*\*\s*(.+)/);
      modules.push({
        id: `c1-m${mod.num}`,
        num: mod.num,
        title: mod.title.trim(),
        goal: goalMatch ? goalMatch[1].trim() : '',
        introMd: clean(mod.intro),
        lessons: mod.lessons,
        testId: `c1-m${mod.num}-test`,
        testMd: clean(mod.test),
      });
    }
    mod = null;
    inTest = false;
  };

  for (const line of lines) {
    const modHeading = line.match(/^#\s+(?:[^\w\s]*\s*)?MODÜL\s+(\d+)\s*[—–-]\s*(.+)$/);
    if (modHeading) {
      flushModule();
      mod = { num: Number(modHeading[1]), title: modHeading[2], intro: [], lessons: [], test: [] };
      continue;
    }
    // Başka bir üst başlık (# EK, # GÜNLÜK SİSTEM, doküman başlığı) → modülü kapat.
    if (/^#\s+/.test(line) && !/^##/.test(line)) {
      flushModule();
      continue;
    }
    if (!mod) continue;

    const lessonHeading = line.match(/^##\s+(?:[^\w\s]*\s*)?Lektion\s+([\d.]+)\s*[—–-]\s*(.+)$/);
    if (lessonHeading) {
      flushLesson();
      const code = lessonHeading[1];
      lesson = {
        id: `c1-${mod.num}-${code.replace(/\./g, '-')}`,
        moduleId: `c1-m${mod.num}`,
        moduleNum: mod.num,
        code,
        title: lessonHeading[2].trim(),
        bodyMd: '',
      };
      mod.lessons.push(lesson);
      inTest = false;
      continue;
    }
    if (/^##\s+.*MODÜL\s+\d+\s+TEST/.test(line)) {
      flushLesson();
      inTest = true;
      continue;
    }

    if (inTest) mod.test.push(line);
    else if (lesson) lessonBody.push(line);
    else mod.intro.push(line);
  }
  flushModule();

  return modules;
}

// ── Tek seferlik yükleme + önbellek ───────────────────────────────────
let _cache: C1Module[] | null = null;
let _pending: Promise<C1Module[]> | null = null;

export async function loadC1(): Promise<C1Module[]> {
  if (_cache) return _cache;
  if (_pending) return _pending;
  _pending = (async () => {
    try {
      const res = await fetch('/c1/modules.md');
      const text = res.ok ? await res.text() : '';
      _cache = parseC1(text);
    } catch {
      _cache = [];
    }
    return _cache;
  })();
  return _pending;
}

export function useC1(enabled = true): { modules: C1Module[]; loading: boolean } {
  const [modules, setModules] = useState<C1Module[]>(_cache ?? []);
  const [loading, setLoading] = useState(enabled && !_cache);
  useEffect(() => {
    let alive = true;
    if (!enabled) return;
    if (_cache) {
      setModules(_cache);
      setLoading(false);
      return;
    }
    void loadC1().then((m) => {
      if (!alive) return;
      setModules(m);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [enabled]);
  return { modules, loading };
}

export function findC1Module(modules: C1Module[], id: string): C1Module | undefined {
  return modules.find((m) => m.id === id);
}

export function findC1Lesson(modules: C1Module[], lessonId: string): { module: C1Module; lesson: C1Lesson } | undefined {
  for (const m of modules) {
    const lesson = m.lessons.find((l) => l.id === lessonId);
    if (lesson) return { module: m, lesson };
  }
  return undefined;
}
