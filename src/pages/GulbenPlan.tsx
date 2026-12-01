import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Volume2 } from 'lucide-react';
import { PageHeader } from '@/components/Layout';
import { ProgressBar } from '@/components/ui/primitives';
import { COURSE } from '@/content/course';
import { A2_PREVIEW, BRIDGES, EXTRA_VIDEOS, GATE, WEEKS, WEEK_STEPS, planWords, type Bridge } from '@/features/gulben/plan';
import { GRAMMAR_BANK } from '@/content/grammarBank';
import { BridgeVisual } from '@/features/gulben/visuals';
import { speak } from '@/lib/tts';
import { useStore } from '@/store/useStore';
import { useLang } from '@/i18n';

const ui = {
  tr: { subtitle: '8 hafta · A1 temelini güçlendir', words: 'Kelime tekrarı', progress: 'İşaretlenen kelimeler', error: 'Bu cihazda kayıt yapılamadı; işaretler sayfa kapanınca kaybolabilir.', week: 'hafta', done: 'ders tamamlandı', lessons: 'Dersler ve konu testleri', hint: 'Modülü açıp dersleri sırayla çalış; sonundaki test eksiklerini görmene yardımcı olur.', video: 'Türkçe video dersi', watched: 'İzledim', external: 'YouTube’da açılır; bağlantı veya erişim zamanla değişebilir.', speaking: 'Konuşma görevi', weeklyWords: 'Bu haftanın kelimeleri', wordHint: 'Anlamı hatırladıktan ve kelimeyle bir cümle kurduktan sonra işaretle.', steps: 'Bu haftanın işleri', minutes: 'dk', total: 'Toplam yaklaşık', hours: 'saat', lessonStep: 'Ders', bridgeTitle: 'A2’ye köprü', bridgeIntro: 'Şubat’ta karşına çıkacak bir konuya sakin bir ön bakış (yaklaşık 15 dk). Ezber değil, tanışma.', rules: 'Kural', examples: 'Örnekler', check: 'Kendini dene', correct: 'Doğru', wrong: 'Tekrar dene', bridgeDone: 'Köprüyü bitirdim', grammarMore: 'Gramer bankasında aç', gateTitle: 'A2 kapı kontrolü', gateIntro: 'Şubat’ta A2’ye girmeden önce bunların çoğunu yapabiliyorsan hazırsın. Yapamadıkların sorun değil: A2 zaten bunları tekrar eder.', previewTitle: 'A2’yi önceden gör', previewHint: 'Gerçek A2 derslerinden ilk ikisi. Anlamadığın yer olursa not al; ilk haftada rahat edersin.', weekendNote: 'Haftada 5 gün, günde yaklaşık 25 dakika. 6. gün hafif tekrar, 7. gün dinlen.', idea: 'Önce fikir', mistakes: 'Sık yapılan hatalar', listen: 'Dinle' },
  de: { subtitle: '8 Wochen · A1-Grundlagen festigen', words: 'Wörter wiederholt', progress: 'Markierte Wörter', error: 'Speichern ist nicht möglich; die Markierungen können beim Schließen verloren gehen.', week: 'Woche', done: 'Lektionen abgeschlossen', lessons: 'Lektionen und Übungen', hint: 'Öffne das Modul und bearbeite die Lektionen; der Test zeigt dir, was du wiederholen kannst.', video: 'Videolektion auf Türkisch', watched: 'Angesehen', external: 'Öffnet YouTube; Verfügbarkeit und Links können sich ändern.', speaking: 'Sprechaufgabe', weeklyWords: 'Wörter dieser Woche', wordHint: 'Markiere das Wort, wenn du dich an die Bedeutung erinnerst und einen Satz bilden kannst.', steps: 'Aufgaben dieser Woche', minutes: 'Min.', total: 'Insgesamt etwa', hours: 'Std.', lessonStep: 'Lektion', bridgeTitle: 'Brücke zu A2', bridgeIntro: 'Ein ruhiger Vorblick auf ein Thema, das im Februar kommt (etwa 15 Min.). Nicht auswendig lernen, nur kennenlernen.', rules: 'Regel', examples: 'Beispiele', check: 'Teste dich', correct: 'Richtig', wrong: 'Nochmal versuchen', bridgeDone: 'Brücke abgeschlossen', grammarMore: 'In der Grammatikbank öffnen', gateTitle: 'A2-Startcheck', gateIntro: 'Wenn du das meiste davon kannst, bist du bereit für A2 im Februar. Was fehlt, wiederholt A2 ohnehin.', previewTitle: 'A2 vorab ansehen', previewHint: 'Die ersten zwei echten A2-Lektionen. Notiere Unklares; die erste Woche wird leichter.', weekendNote: '5 Tage pro Woche, etwa 25 Minuten am Tag. Tag 6 leichte Wiederholung, Tag 7 Pause.', idea: 'Zuerst die Idee', mistakes: 'Häufige Fehler', listen: 'Anhören' },
  en: { subtitle: '8 weeks · strengthen your A1 foundations', words: 'Words reviewed', progress: 'Marked words', error: 'Could not save on this device; marks may be lost when the page closes.', week: 'Week', done: 'lessons completed', lessons: 'Lessons and practice tests', hint: 'Open the module and work through its lessons; the test helps identify what to revisit.', video: 'Video lesson in Turkish', watched: 'Watched', external: 'Opens YouTube; links and availability may change.', speaking: 'Speaking task', weeklyWords: 'Words for this week', wordHint: 'Mark each word after recalling its meaning and using it in a sentence.', steps: 'This week’s tasks', minutes: 'min', total: 'About', hours: 'hours in total', lessonStep: 'Lesson', bridgeTitle: 'Bridge to A2', bridgeIntro: 'A calm first look at a topic you will meet in February (about 15 min). Not memorising, just meeting it.', rules: 'Rule', examples: 'Examples', check: 'Try it', correct: 'Correct', wrong: 'Try again', bridgeDone: 'Bridge finished', grammarMore: 'Open in grammar bank', gateTitle: 'A2 readiness check', gateIntro: 'If you can do most of these, you are ready to start A2 in February. Anything missing, A2 repeats anyway.', previewTitle: 'Preview A2', previewHint: 'The first two real A2 lessons. Note what is unclear; week one will feel easier.', weekendNote: '5 days a week, about 25 minutes a day. Day 6 light review, day 7 rest.', idea: 'The idea first', mistakes: 'Common mistakes', listen: 'Listen' },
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
        <p className="text-sm text-muted">1 Aralık 2026–25 Ocak 2027: 8 hafta. Her hafta: dersler, gramer kartları, video, kelimeler, konuşma görevi ve bir “A2’ye köprü”. {text.weekendNote}</p>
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
            <Steps week={i} lessons={lessons} marks={marks} progress={progress.completedLessons} toggle={toggle} text={text} />
            <div><h3 className="font-bold">{text.lessons}</h3><p className="mb-2 text-sm text-muted">{text.hint}</p><ul className="space-y-2">{modules.map((m) => <li key={m.id}><Link className="text-primary underline" to={`/module/${m.id}`}>{m.title} →</Link></li>)}</ul></div>
            <div><h3 className="font-bold">{text.video}</h3><a className="text-primary underline" href={`https://www.youtube.com/watch?v=${week.video[2]}`} target="_blank" rel="noreferrer">{week.video[0]} · {week.video[1]} ↗</a>{EXTRA_VIDEOS[i] && <p className="mt-2"><a className="text-primary underline" href={EXTRA_VIDEOS[i].url} target="_blank" rel="noreferrer">{EXTRA_VIDEOS[i].title} · {EXTRA_VIDEOS[i].channel} ↗</a></p>}<label className="mt-2 flex items-center gap-2 text-sm"><input type="checkbox" checked={marks.includes(videoKey)} onChange={() => toggle(videoKey)} /> {text.watched}</label><p className="mt-1 text-xs text-muted">{text.external}</p></div>
            <div><h3 className="font-bold">{text.speaking}</h3><p>{week.task}</p></div>
            <details><summary className="cursor-pointer font-bold">{text.weeklyWords} · {words[i].length}</summary><p className="my-2 text-sm text-muted">{text.wordHint}</p><ul className="divide-y divide-border">{words[i].map((w) => <li key={w.de}><label className="flex items-start gap-3 py-2"><input className="mt-1" type="checkbox" checked={marks.includes(`word:${w.de}`)} onChange={() => toggle(`word:${w.de}`)} /><span><strong>{w.de}</strong> — {w.tr}{w.example && <span className="block text-sm text-muted">{w.example.de} · {w.example.tr}</span>}</span></label></li>)}</ul></details>
            <BridgeCard bridge={BRIDGES[i]} bridgeKey={`bridge:${i}`} marks={marks} toggle={toggle} text={text} preview={i === 7} />
          </div>
        </details>;
      })}
      <section className="card space-y-3 p-4">
        <h2 className="text-lg font-bold">{text.gateTitle}</h2>
        <p className="text-sm text-muted">{text.gateIntro}</p>
        <ul className="space-y-2">{GATE.map((item, k) => <li key={item}><label className="flex items-start gap-3 text-sm"><input className="mt-1" type="checkbox" checked={marks.includes(`gate:${k}`)} onChange={() => toggle(`gate:${k}`)} /><span>{item}</span></label></li>)}</ul>
      </section>
    </div>
  </div>;
}

type Text = typeof ui[keyof typeof ui];
type Lesson = { id: string; title: string };

function Steps({ week, lessons, marks, progress, toggle, text }: { week: number; lessons: Lesson[]; marks: string[]; progress: Record<string, unknown>; toggle: (id: string) => void; text: Text }) {
  const extra = WEEK_STEPS[week];
  const minutes = lessons.length * 25 + extra.reduce((n, st) => n + st.min, 0) + 15 + 15 + 10;
  return <div>
    <h3 className="font-bold">{text.steps}</h3>
    <p className="mb-2 text-sm text-muted">{text.total} {Math.round(minutes / 60 * 2) / 2} {text.hours}</p>
    <ul className="space-y-2">
      {lessons.map((l) => <li key={l.id} className="flex items-start gap-3 text-sm"><input className="mt-1" type="checkbox" checked={Boolean(progress[l.id])} readOnly tabIndex={-1} aria-label={l.title} /><Link className="text-primary underline" to={`/lesson/${l.id}`}>{text.lessonStep}: {l.title} →</Link><span className="text-muted">25 {text.minutes}</span></li>)}
      {extra.map((st, k) => {
        const id = `step:${week}:${k}`;
        const topic = st.to.startsWith('/grammar?topic=') ? GRAMMAR_BANK.find((t) => t.id === st.to.split('=')[1]) : undefined;
        return <li key={id} className="flex items-start gap-3 text-sm"><input className="mt-1" type="checkbox" checked={marks.includes(id)} onChange={() => toggle(id)} aria-label={st.label} /><Link className="text-primary underline" to={st.to}>{topic ? `Gramer: ${st.label}` : st.label} →</Link><span className="text-muted">{st.min} {text.minutes}</span></li>;
      })}
    </ul>
  </div>;
}

function BridgeCard({ bridge, bridgeKey, marks, toggle, text, preview }: { bridge: Bridge; bridgeKey: string; marks: string[]; toggle: (id: string) => void; text: Text; preview: boolean }) {
  const [picked, setPicked] = useState<Record<number, string>>({});
  return <div className="space-y-3 rounded-xl border border-primary/30 bg-primary/5 p-4">
    <div><span className="text-xs font-bold uppercase text-primary">{text.bridgeTitle} · {bridge.a2}</span><h3 className="mt-1 text-base font-bold">{bridge.title}</h3><p className="text-sm text-muted">{bridge.why}</p><p className="text-xs text-muted">{text.bridgeIntro}</p></div>
    <div className="rounded-lg bg-surface p-3"><h4 className="text-sm font-bold">{text.idea}</h4><p className="text-sm">{bridge.story}</p></div>
    <BridgeVisual visual={bridge.visual} />
    <div><h4 className="text-sm font-bold">{text.rules}</h4><ul className="list-disc space-y-1 pl-5 text-sm">{bridge.rules.map((r) => <li key={r}>{r}</li>)}</ul></div>
    <div><h4 className="text-sm font-bold">{text.examples}</h4><ul className="space-y-1 text-sm">{bridge.examples.map(([de, tr]) => <li key={de} className="flex items-start gap-2"><button type="button" aria-label={`${text.listen}: ${de}`} className="mt-0.5 text-primary" onClick={() => speak(de)}><Volume2 size={14} aria-hidden /></button><span><strong>{de}</strong> <span className="text-muted">· {tr}</span></span></li>)}</ul></div>
    <div><h4 className="text-sm font-bold">{text.mistakes}</h4><ul className="list-disc space-y-1 pl-5 text-sm">{bridge.mistakes.map((m) => <li key={m}>{m}</li>)}</ul></div>
    <div><h4 className="text-sm font-bold">{text.check}</h4><ol className="space-y-3 text-sm">{bridge.checks.map((c, q) => <li key={c.q}><p className="font-semibold">{q + 1}. {c.q}</p><div className="mt-1 flex flex-wrap gap-2">{c.options.map((o) => <button key={o} type="button" aria-pressed={picked[q] === o} onClick={() => setPicked({ ...picked, [q]: o })} className={`rounded-lg border px-3 py-1 ${picked[q] === o ? (o === c.answer ? 'border-success bg-success/10' : 'border-danger bg-danger/10') : 'border-border'}`}>{o}</button>)}</div>{picked[q] && <p role="status" className="mt-1 text-xs">{picked[q] === c.answer ? `✓ ${text.correct}. ${c.why}` : `✗ ${text.wrong}`}</p>}</li>)}</ol></div>
    <p className="text-sm"><Link className="text-primary underline" to={`/grammar?topic=${bridge.grammar[0]}`}>{text.grammarMore} →</Link></p>
    {preview && <div><h4 className="text-sm font-bold">{text.previewTitle}</h4><p className="text-xs text-muted">{text.previewHint}</p><ul className="mt-1 space-y-1 text-sm">{A2_PREVIEW.map((p) => <li key={p.to}><Link className="text-primary underline" to={p.to}>{p.label} →</Link></li>)}</ul></div>}
    <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={marks.includes(bridgeKey)} onChange={() => toggle(bridgeKey)} /> {text.bridgeDone}</label>
  </div>;
}
