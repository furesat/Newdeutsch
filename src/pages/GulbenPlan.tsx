import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/Layout';
import { ProgressBar } from '@/components/ui/primitives';
import { COURSE } from '@/content/course';
import { EXTRA_VIDEOS, WEEKS, planWords } from '@/features/gulben/plan';
import { useStore } from '@/store/useStore';
import { useLang } from '@/i18n';

const ui = {
  tr: { subtitle: '8 hafta · A1 temelini güçlendir', words: 'Kelime tekrarı', progress: 'İşaretlenen kelimeler', error: 'Bu cihazda kayıt yapılamadı; işaretler sayfa kapanınca kaybolabilir.', week: 'hafta', done: 'ders tamamlandı', lessons: 'Dersler ve konu testleri', hint: 'Modülü açıp dersleri sırayla çalış; sonundaki test eksiklerini görmene yardımcı olur.', video: 'Türkçe video dersi', watched: 'İzledim', external: 'YouTube’da açılır; bağlantı veya erişim zamanla değişebilir.', speaking: 'Konuşma görevi', weeklyWords: 'Bu haftanın kelimeleri', wordHint: 'Anlamı hatırladıktan ve kelimeyle bir cümle kurduktan sonra işaretle.' },
  de: { subtitle: '8 Wochen · A1-Grundlagen festigen', words: 'Wörter wiederholt', progress: 'Markierte Wörter', error: 'Speichern ist nicht möglich; die Markierungen können beim Schließen verloren gehen.', week: 'Woche', done: 'Lektionen abgeschlossen', lessons: 'Lektionen und Übungen', hint: 'Öffne das Modul und bearbeite die Lektionen; der Test zeigt dir, was du wiederholen kannst.', video: 'Videolektion auf Türkisch', watched: 'Angesehen', external: 'Öffnet YouTube; Verfügbarkeit und Links können sich ändern.', speaking: 'Sprechaufgabe', weeklyWords: 'Wörter dieser Woche', wordHint: 'Markiere das Wort, wenn du dich an die Bedeutung erinnerst und einen Satz bilden kannst.' },
  en: { subtitle: '8 weeks · strengthen your A1 foundations', words: 'Words reviewed', progress: 'Marked words', error: 'Could not save on this device; marks may be lost when the page closes.', week: 'Week', done: 'lessons completed', lessons: 'Lessons and practice tests', hint: 'Open the module and work through its lessons; the test helps identify what to revisit.', video: 'Video lesson in Turkish', watched: 'Watched', external: 'Opens YouTube; links and availability may change.', speaking: 'Speaking task', weeklyWords: 'Words for this week', wordHint: 'Mark each word after recalling its meaning and using it in a sentence.' },
} as const;

function readMarks(key: string): string[] {
  try { const data: unknown = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(data) ? data.filter((x): x is string => typeof x === 'string') : []; } catch { return []; }
}

export default function GulbenPlan() {
  const profile = useStore((s) => s.settings.activeProfileId);
  return <Plan key={profile} profile={profile} />;
}
function Plan({ profile }: { profile: string }) {
  const progress = useStore((s) => s.progress);
  const text = ui[useLang()];
  const words = useMemo(planWords, []);
  const key = `deutschweg:gulben-plan:v1:${profile}`;
  const [marks, setMarks] = useState(() => readMarks(key));
  const [storageError, setStorageError] = useState(false);
  const toggle = (id: string) => {
    const next = marks.includes(id) ? marks.filter((v) => v !== id) : [...marks, id];
    setMarks(next);
    try { localStorage.setItem(key, JSON.stringify(next)); setStorageError(false); } catch { setStorageError(true); }
  };
  const totalWords = words.reduce((n, batch) => n + batch.length, 0);
  const reviewed = words.flat().filter((w) => marks.includes(`word:${w.de}`)).length;
  return <div className="pb-8">
    <PageHeader title="Gülben’in A2’ye hazırlık yolu" subtitle={text.subtitle} />
    <div className="space-y-4 px-4">
      <section className="card space-y-3 p-4">
        <p>Amaç A2 kursunda karşılaşacağın konulara aşina olmak. Önce temel cümleleri kur, sonra kursunda geliştir. Bu bir sınav hazırlığı değil.</p>
        <p className="text-sm text-muted">1 Aralık 2026–25 Ocak 2027: 8 hafta. Her hafta dersleri çalış, videoyu izle, kelimeleri küçük gruplarla tekrarla ve konuşma görevini dene. Kalan günleri eksiklerine ayır.</p>
        <p className="text-sm font-semibold">{text.words}: {reviewed} / {totalWords}</p>
        <ProgressBar value={totalWords ? reviewed / totalWords * 100 : 0} label={text.progress} />
        <p className="text-xs text-muted">Kelime ve video işaretleri bu cihazda, seçili profile göre saklanır; hesapla eşitlenmez. Derslerin ve modül testlerin mevcut ilerleme sistemini kullanır.</p>
        {storageError && <p role="alert" className="text-sm text-danger">{text.error}</p>}
      </section>
      {WEEKS.map((week, i) => {
        const modules = week.modules.map((id) => COURSE.modules.find((m) => m.id === id)!);
        const lessons = modules.flatMap((m) => m.lessons);
        const done = lessons.filter((l) => progress.completedLessons[l.id]).length;
        const videoKey = `video:${i}`;
        return <details key={week.title} className="card overflow-hidden" open={i === 0 || undefined}>
          <summary className="cursor-pointer p-4"><span className="text-xs font-bold uppercase text-primary">{i + 1}. {text.week}</span><h2 className="mt-1 inline text-lg font-bold"> · {week.title}</h2><span className="mt-1 block text-sm text-muted">{done} / {lessons.length} {text.done}</span></summary>
          <div className="space-y-4 border-t border-border p-4">
            <p>{week.focus}</p><ProgressBar value={lessons.length ? done / lessons.length * 100 : 0} label={`${i + 1}. ${text.week}`} />
            <div><h3 className="font-bold">{text.lessons}</h3><p className="mb-2 text-sm text-muted">{text.hint}</p><ul className="space-y-2">{modules.map((m) => <li key={m.id}><Link className="text-primary underline" to={`/module/${m.id}`}>{m.title} →</Link></li>)}</ul>{i === 7 && <p className="mt-2"><Link className="text-primary underline" to="/lesson/m14-l1">A1 genel tekrar dersi →</Link></p>}</div>
            <div><h3 className="font-bold">{text.video}</h3><a className="text-primary underline" href={`https://www.youtube.com/watch?v=${week.video[2]}`} target="_blank" rel="noreferrer">{week.video[0]} · {week.video[1]} ↗</a>{EXTRA_VIDEOS[i] && <p className="mt-2"><a className="text-primary underline" href={EXTRA_VIDEOS[i].url} target="_blank" rel="noreferrer">{EXTRA_VIDEOS[i].title} · {EXTRA_VIDEOS[i].channel} ↗</a></p>}<label className="mt-2 flex items-center gap-2 text-sm"><input type="checkbox" checked={marks.includes(videoKey)} onChange={() => toggle(videoKey)} /> {text.watched}</label><p className="mt-1 text-xs text-muted">{text.external}</p></div>
            <div><h3 className="font-bold">{text.speaking}</h3><p>{week.task}</p></div>
            <details><summary className="cursor-pointer font-bold">{text.weeklyWords} · {words[i].length}</summary><p className="my-2 text-sm text-muted">{text.wordHint}</p><ul className="divide-y divide-border">{words[i].map((w) => <li key={w.de}><label className="flex items-start gap-3 py-2"><input className="mt-1" type="checkbox" checked={marks.includes(`word:${w.de}`)} onChange={() => toggle(`word:${w.de}`)} /><span><strong>{w.de}</strong> — {w.tr}{w.example && <span className="block text-sm text-muted">{w.example.de} · {w.example.tr}</span>}</span></label></li>)}</ul></details>
          </div>
        </details>;
      })}
    </div>
  </div>;
}
