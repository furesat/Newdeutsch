import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Volume2 } from 'lucide-react';
import { PageHeader } from '@/components/Layout';
import { ProgressBar } from '@/components/ui/primitives';
import { COURSE } from '@/content/course';
import { A2_PREVIEW, BONUS, BRIDGES, EXTRA_VIDEOS, GATE, INTRO, WEEKS, WEEK_VIDEOS, planDay, STARTERS, WEEK_STEPS, planWords, type Bridge, type BridgeCheck, type Video } from '@/features/gulben/plan';
import { BridgeVisual } from '@/features/gulben/visuals';
import { speak } from '@/lib/tts';
import { useStore } from '@/store/useStore';

const ui = {
  tr: { subtitle: '8 hafta · A1 temelini güçlendir', words: 'Kelime tekrarı', progress: 'İşaretlenen kelimeler', error: 'Bu cihazda kayıt yapılamadı; işaretler sayfa kapanınca kaybolabilir.', week: 'hafta', done: 'ders tamamlandı', lessons: 'Dersler ve konu testleri', hint: 'Modülü açıp dersleri sırayla çalış; sonundaki test eksiklerini görmene yardımcı olur.', video: 'Türkçe video dersi', watched: 'İzledim', external: 'YouTube’da açılır; bağlantı veya erişim zamanla değişebilir.', speaking: 'Konuşma görevi', weeklyWords: 'Bu haftanın kelimeleri', wordHint: 'Anlamı hatırladıktan ve kelimeyle bir cümle kurduktan sonra işaretle.', steps: 'Bu haftanın işleri', minutes: 'dk', total: 'Toplam yaklaşık', hours: 'saat', lessonStep: 'Ders', bridgeTitle: 'A2’ye köprü', bridgeIntro: 'Şubat’ta karşına çıkacak bir konuya sakin bir ön bakış (yaklaşık 15 dk). Ezber değil, tanışma.', rules: 'Kural', examples: 'Örnekler', check: 'Kendini dene', correct: 'Doğru', wrong: 'Tekrar dene', bridgeDone: 'Köprüyü bitirdim', grammarMore: 'Gramer bankasında aç', gateTitle: 'A2 kapı kontrolü', gateIntro: 'Şubat’ta A2’ye girmeden önce bunların çoğunu yapabiliyorsan hazırsın. Yapamadıkların sorun değil: A2 zaten bunları tekrar eder.', previewTitle: 'A2’yi önceden gör', previewHint: 'Gerçek A2 derslerinden ilk ikisi. Anlamadığın yer olursa not al; ilk haftada rahat edersin.', weekendNote: 'Haftada 5 çalışma günü, günde yaklaşık 45 dakika (iki parçaya bölebilirsin: sabah 20, akşam 25). 6. gün hafif tekrar, 7. gün dinlen.', perDay: 'günde', idea: 'Önce fikir', mistakes: 'Sık yapılan hatalar', listen: 'Dinle', today: 'Bugün', dayWord: 'gün', before: 'Plan 1 Aralık’ta başlıyor; istersen şimdiden 1. haftayla ısın.', after: 'Plan bitti. A2 kapı kontrolüne bak ve eksiklerine dön.', restDay: 'Bugün dinlen. Sadece dilersen birkaç kelimeye göz at.', lightDay: 'Hafif gün: bu haftanın işaretlenmemiş kelimelerine ve kartlarına bak.', nextLesson: 'Sıradaki ders', allLessons: 'Bu haftanın dersleri bitti. Konu testini çöz.', todayWords: 'Günün 10 kelimesi', nextSteps: 'Sıradaki adımlar', recap: 'Geçen haftaların tekrarı', recapHint: 'Aralıklı tekrar: eski konuları kısa sorularla taze tut (3 dk).', starters: 'Cümle kalıpları (sesli söyle, sonra kendi bilgilerinle değiştir)', introTitle: 'Başlangıç: 5 temel taş', introHint: 'am / is / are = sein, haben, fiil ekleri ve fiilin yeri burada. İlk iki günde sakin sakin oku; dersler bunun üstüne kurulu.', introLabel: 'Giriş · temel taş', introLead: 'Her şeyin temeli. Ezber değil, anlama: örneklere dokun, dinle, sonra kendini dene.', introDone: 'Anladım', introToday: 'Önce “Başlangıç: 5 temel taş” bölümünü oku (yaklaşık 15 dk her biri).', moreVideos: 'Ek videolar (YouTube)', moreVideosNote: 'Farklı anlatımlar; başlıklar listelendiği gibidir, içeriği izleyip beğendiğini seç.' },
  de: { subtitle: '8 Wochen · A1-Grundlagen festigen', words: 'Wörter wiederholt', progress: 'Markierte Wörter', error: 'Speichern ist nicht möglich; die Markierungen können beim Schließen verloren gehen.', week: 'Woche', done: 'Lektionen abgeschlossen', lessons: 'Lektionen und Übungen', hint: 'Öffne das Modul und bearbeite die Lektionen; der Test zeigt dir, was du wiederholen kannst.', video: 'Videolektion auf Türkisch', watched: 'Angesehen', external: 'Öffnet YouTube; Verfügbarkeit und Links können sich ändern.', speaking: 'Sprechaufgabe', weeklyWords: 'Wörter dieser Woche', wordHint: 'Markiere das Wort, wenn du dich an die Bedeutung erinnerst und einen Satz bilden kannst.', steps: 'Aufgaben dieser Woche', minutes: 'Min.', total: 'Insgesamt etwa', hours: 'Std.', lessonStep: 'Lektion', bridgeTitle: 'Brücke zu A2', bridgeIntro: 'Ein ruhiger Vorblick auf ein Thema, das im Februar kommt (etwa 15 Min.). Nicht auswendig lernen, nur kennenlernen.', rules: 'Regel', examples: 'Beispiele', check: 'Teste dich', correct: 'Richtig', wrong: 'Nochmal versuchen', bridgeDone: 'Brücke abgeschlossen', grammarMore: 'In der Grammatikbank öffnen', gateTitle: 'A2-Startcheck', gateIntro: 'Wenn du das meiste davon kannst, bist du bereit für A2 im Februar. Was fehlt, wiederholt A2 ohnehin.', previewTitle: 'A2 vorab ansehen', previewHint: 'Die ersten zwei echten A2-Lektionen. Notiere Unklares; die erste Woche wird leichter.', weekendNote: '5 Tage pro Woche, etwa 25 Minuten am Tag. Tag 6 leichte Wiederholung, Tag 7 Pause.', idea: 'Zuerst die Idee', mistakes: 'Häufige Fehler', listen: 'Anhören', today: 'Heute', dayWord: 'Tag', before: 'Der Plan startet am 1. Dezember; du kannst schon mit Woche 1 warmlaufen.', after: 'Der Plan ist zu Ende. Schau den A2-Startcheck an und wiederhole Lücken.', restDay: 'Heute Pause. Nur wenn du magst: ein paar Wörter ansehen.', lightDay: 'Leichter Tag: nicht markierte Wörter und Karten dieser Woche ansehen.', nextLesson: 'Nächste Lektion', allLessons: 'Alle Lektionen der Woche fertig. Mach den Modultest.', todayWords: '10 Wörter für heute', nextSteps: 'Nächste Schritte', recap: 'Wiederholung der letzten Wochen', recapHint: 'Verteiltes Wiederholen: alte Themen mit kurzen Fragen auffrischen (3 Min.).', starters: 'Satzanfänge (laut sprechen, dann mit eigenen Angaben ändern)', introTitle: 'Start: 5 Grundbausteine', introHint: 'am / is / are = sein, haben, Verbendungen und die Verbposition stehen hier. Lies in Ruhe in den ersten zwei Tagen.', introLabel: 'Einstieg · Baustein', introLead: 'Das Fundament von allem. Nicht auswendig lernen, sondern verstehen: Beispiele antippen, anhören, selbst testen.', introDone: 'Verstanden', introToday: 'Lies zuerst „Start: 5 Grundbausteine“ (je etwa 15 Min.).', moreVideos: 'Weitere Videos (YouTube)', moreVideosNote: 'Verschiedene Erklärungen; Titel wie gelistet, wähle, was dir gefällt.' },
  en: { subtitle: '8 weeks · strengthen your A1 foundations', words: 'Words reviewed', progress: 'Marked words', error: 'Could not save on this device; marks may be lost when the page closes.', week: 'Week', done: 'lessons completed', lessons: 'Lessons and practice tests', hint: 'Open the module and work through its lessons; the test helps identify what to revisit.', video: 'Video lesson in Turkish', watched: 'Watched', external: 'Opens YouTube; links and availability may change.', speaking: 'Speaking task', weeklyWords: 'Words for this week', wordHint: 'Mark each word after recalling its meaning and using it in a sentence.', steps: 'This week’s tasks', minutes: 'min', total: 'About', hours: 'hours in total', lessonStep: 'Lesson', bridgeTitle: 'Bridge to A2', bridgeIntro: 'A calm first look at a topic you will meet in February (about 15 min). Not memorising, just meeting it.', rules: 'Rule', examples: 'Examples', check: 'Try it', correct: 'Correct', wrong: 'Try again', bridgeDone: 'Bridge finished', grammarMore: 'Open in grammar bank', gateTitle: 'A2 readiness check', gateIntro: 'If you can do most of these, you are ready to start A2 in February. Anything missing, A2 repeats anyway.', previewTitle: 'Preview A2', previewHint: 'The first two real A2 lessons. Note what is unclear; week one will feel easier.', weekendNote: '5 days a week, about 25 minutes a day. Day 6 light review, day 7 rest.', idea: 'The idea first', mistakes: 'Common mistakes', listen: 'Listen', today: 'Today', dayWord: 'day', before: 'The plan starts on 1 December; you can warm up with week 1 now.', after: 'The plan is over. Check the A2 readiness list and revisit gaps.', restDay: 'Rest today. Only glance at a few words if you like.', lightDay: 'Light day: look at this week’s unmarked words and review cards.', nextLesson: 'Next lesson', allLessons: 'All lessons this week are done. Take the module test.', todayWords: '10 words for today', nextSteps: 'Next steps', recap: 'Recap of earlier weeks', recapHint: 'Spaced review: refresh older topics with short questions (3 min).', starters: 'Sentence frames (say aloud, then swap in your own details)', introTitle: 'Start here: 5 building blocks', introHint: 'am / is / are = sein, haben, verb endings and verb position are explained here. Read calmly in the first two days.', introLabel: 'Foundation · building block', introLead: 'The base of everything. Understand rather than memorise: tap examples, listen, then test yourself.', introDone: 'Got it', introToday: 'First read “Start here: 5 building blocks” (about 15 min each).', moreVideos: 'More videos (YouTube)', moreVideosNote: 'Different explanations; titles as listed, pick the one you like.' },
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
  const text = ui.tr; // içerik Türkçe: etiketler de Türkçe kalsın (karışık dil olmasın)
  const words = useMemo(planWords, []);
  const key = `deutschweg:gulben-plan:v1:${profile}`;
  const [marks, setMarks] = useState(() => readMarks(key));
  const [storageError, setStorageError] = useState(false);
  const toggle = (id: string) => {
    const next = marks.includes(id) ? marks.filter((v) => v !== id) : [...marks, id];
    setMarks(next);
    try { localStorage.setItem(key, JSON.stringify(next)); setStorageError(false); } catch { setStorageError(true); }
  };
  const today = useMemo(() => planDay(), []);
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
      <details className="card overflow-hidden" open={today.phase !== 'active' || today.week === 0 || undefined}>
        <summary className="cursor-pointer p-4"><span className="chip bg-primary text-primary-fg">1–2. {text.dayWord}</span><h2 className="mt-1 text-lg font-bold">{text.introTitle}</h2><span className="mt-1 block text-sm text-muted">{INTRO.filter((_, k) => marks.includes(`intro:${k}`)).length} / {INTRO.length} · {text.introHint}</span></summary>
        <div className="space-y-4 border-t border-border p-4">{INTRO.map((b, k) => <BridgeCard key={b.title} bridge={b} bridgeKey={`intro:${k}`} marks={marks} toggle={toggle} text={text} preview={false} intro />)}</div>
      </details>
      <TodayCard today={today} words={words} marks={marks} progress={progress.completedLessons} toggle={toggle} text={text} />
      {WEEKS.map((week, i) => {
        const modules = week.modules.map((id) => COURSE.modules.find((m) => m.id === id)!);
        const lessons = modules.flatMap((m) => m.lessons);
        const done = lessons.filter((l) => progress.completedLessons[l.id]).length;
        const videoKey = `video:${i}`;
        return <details key={week.title} className="card overflow-hidden" open={i === today.week || undefined}>
          <summary className="cursor-pointer p-4"><span className="chip bg-primary text-primary-fg">{i + 1}. {text.week}</span><h2 className="mt-1 inline text-lg font-bold"> · {week.title}</h2><span className="mt-1 block text-sm text-muted">{done} / {lessons.length} {text.done}</span></summary>
          <div className="space-y-4 border-t border-border p-4">
            <p>{week.focus}</p><ProgressBar value={lessons.length ? done / lessons.length * 100 : 0} label={`${i + 1}. ${text.week}`} />
            <Steps week={i} lessons={lessons} marks={marks} progress={progress.completedLessons} toggle={toggle} text={text} />
            <div><h3 className="font-bold">{text.lessons}</h3><p className="mb-2 text-sm text-muted">{text.hint}</p><ul className="flex flex-wrap gap-2">{modules.map((m) => <li key={m.id}><Link className="inline-flex rounded-full border border-border bg-surface-2/60 px-3 py-1.5 text-sm font-semibold text-text transition-colors hover:border-primary/60 hover:text-primary" to={`/module/${m.id}`}>{m.title} →</Link></li>)}</ul></div>
            <div><h3 className="font-bold">{text.video}</h3><a className="inline-flex rounded-xl border border-border bg-surface-2/60 px-3 py-2 text-sm font-semibold text-text transition-colors hover:border-primary/60 hover:text-primary" href={`https://www.youtube.com/watch?v=${week.video[2]}`} target="_blank" rel="noreferrer">{week.video[0]} · {week.video[1]} ↗</a>{EXTRA_VIDEOS[i] && <p className="mt-2"><a className="inline-flex rounded-xl border border-border bg-surface-2/60 px-3 py-2 text-sm font-semibold text-text transition-colors hover:border-primary/60 hover:text-primary" href={EXTRA_VIDEOS[i].url} target="_blank" rel="noreferrer">{EXTRA_VIDEOS[i].title} · {EXTRA_VIDEOS[i].channel} ↗</a></p>}<label className="mt-2 flex items-center gap-2 text-sm"><input className="check" type="checkbox" checked={marks.includes(videoKey)} onChange={() => toggle(videoKey)} /> {text.watched}</label><p className="mt-1 text-xs text-muted">{text.external}</p>{WEEK_VIDEOS[i] && <div className="mt-3"><VideoLinks videos={WEEK_VIDEOS[i]} text={text} /></div>}</div>
            <div><h3 className="font-bold">{text.speaking}</h3><p>{week.task}</p><h4 className="mt-2 text-sm font-bold">{text.starters}</h4><ul className="space-y-1 text-sm">{STARTERS[i].map(([de, tr]) => <li key={de} className="flex items-start gap-2"><button type="button" aria-label={`${text.listen}: ${de}`} className="mt-0.5 text-primary" onClick={() => speak(de)}><Volume2 size={14} aria-hidden /></button><span><strong>{de}</strong> <span className="text-muted">· {tr}</span></span></li>)}</ul></div>
            <details><summary className="cursor-pointer font-bold">{text.weeklyWords} · {words[i].length}</summary><p className="my-2 text-sm text-muted">{text.wordHint}</p><ul className="divide-y divide-border">{words[i].map((w) => <li key={w.de}><label className="flex items-start gap-3 py-2"><input className="check" type="checkbox" checked={marks.includes(`word:${w.de}`)} onChange={() => toggle(`word:${w.de}`)} /><span><strong>{w.de}</strong> — {w.tr}{w.example && <span className="block text-sm text-muted">{w.example.de} · {w.example.tr}</span>}</span></label></li>)}</ul></details>
            <Recap week={i} text={text} />
            <BridgeCard bridge={BRIDGES[i]} bridgeKey={`bridge:${i}`} marks={marks} toggle={toggle} text={text} preview={i === 7} />
            {BONUS[i] && <BridgeCard bridge={BONUS[i]} bridgeKey={`bonus:${i}`} marks={marks} toggle={toggle} text={text} preview={false} />}
          </div>
        </details>;
      })}
      <section className="card space-y-3 p-4">
        <h2 className="text-lg font-bold">{text.gateTitle}</h2>
        <p className="text-sm text-muted">{text.gateIntro}</p>
        <ul className="space-y-2">{GATE.map((item, k) => <li key={item}><label className="flex items-start gap-3 text-sm"><input className="check" type="checkbox" checked={marks.includes(`gate:${k}`)} onChange={() => toggle(`gate:${k}`)} /><span>{item}</span></label></li>)}</ul>
      </section>
    </div>
  </div>;
}

type Text = typeof ui.tr;
type Lesson = { id: string; title: string };

function Steps({ week, lessons, marks, progress, toggle, text }: { week: number; lessons: Lesson[]; marks: string[]; progress: Record<string, unknown>; toggle: (id: string) => void; text: Text }) {
  const extra = WEEK_STEPS[week];
  // ders 25 + adımlar + video 15 + köprü 15 + konuşma 10 (+ 1. haftada 5 temel taş, + varsa ek köprü)
  const minutes = lessons.length * 25 + extra.reduce((n, st) => n + st.min, 0) + 15 + 15 + 10 + (week === 0 ? INTRO.length * 15 : 0) + (BONUS[week] ? 15 : 0);
  return <div>
    <h3 className="font-bold">{text.steps}</h3>
    <p className="mb-2 text-sm text-muted">{text.total} {Math.round(minutes / 60 * 2) / 2} {text.hours} · {text.perDay} ≈ {Math.round(minutes / 5 / 5) * 5} {text.minutes}</p>
    <ul className="space-y-2">
      {lessons.map((l) => { const ok = Boolean(progress[l.id]); return <li key={l.id}><Link to={`/lesson/${l.id}`} className="flex items-center gap-3 rounded-xl border border-border bg-surface-2/50 px-3 py-2.5 text-sm transition-colors hover:border-primary/60"><span aria-hidden className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${ok ? 'bg-primary text-primary-fg' : 'border-2 border-muted/60'}`}>{ok && <Check size={14} strokeWidth={3} />}</span><span className="min-w-0 flex-1"><span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">{text.lessonStep}{ok ? ' ✓' : ''}</span><span className={`block font-semibold ${ok ? 'text-muted line-through' : 'text-text'}`}>{l.title}</span></span><span className="chip bg-surface-2 text-muted">25 {text.minutes}</span></Link></li>; })}
      {extra.map((st, k) => {
        const id = `step:${week}:${k}`;
        const topic = st.to.startsWith('/grammar?topic=');
        return <li key={id} className="flex items-center gap-3 rounded-xl border border-border bg-surface-2/50 px-3 py-2.5 text-sm"><input className="check" type="checkbox" checked={marks.includes(id)} onChange={() => toggle(id)} aria-label={st.label} /><Link className="min-w-0 flex-1 font-semibold text-text hover:text-primary" to={st.to}>{topic && <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">Gramer</span>}{st.label} →</Link><span className="chip bg-surface-2 text-muted">{st.min} {text.minutes}</span></li>;
      })}
    </ul>
  </div>;
}

function BridgeCard({ bridge, bridgeKey, marks, toggle, text, preview, intro = false }: { bridge: Bridge; bridgeKey: string; marks: string[]; toggle: (id: string) => void; text: Text; preview: boolean; intro?: boolean }) {
  return <div className="space-y-3 rounded-xl border border-primary/30 bg-primary/5 p-4">
    <div><span className="text-xs font-bold uppercase text-primary">{intro ? text.introLabel : `${text.bridgeTitle} · ${bridge.a2}`}</span><h3 className="mt-1 text-base font-bold">{bridge.title}</h3><p className="text-sm text-muted">{bridge.why}</p>{!intro && <p className="text-xs text-muted">{text.bridgeIntro}</p>}</div>
    <div className="rounded-lg bg-surface p-3"><h4 className="text-sm font-bold">{text.idea}</h4><p className="text-sm">{bridge.story}</p></div>
    <BridgeVisual visual={bridge.visual} />
    <div><h4 className="text-sm font-bold">{text.rules}</h4><ul className="list-disc space-y-1 pl-5 text-sm">{bridge.rules.map((r) => <li key={r}>{r}</li>)}</ul></div>
    <div><h4 className="text-sm font-bold">{text.examples}</h4><ul className="space-y-1 text-sm">{bridge.examples.map(([de, tr]) => <li key={de} className="flex items-start gap-2"><button type="button" aria-label={`${text.listen}: ${de}`} className="mt-0.5 text-primary" onClick={() => speak(de)}><Volume2 size={14} aria-hidden /></button><span><strong>{de}</strong> <span className="text-muted">· {tr}</span></span></li>)}</ul></div>
    {bridge.videos && <VideoLinks videos={bridge.videos} text={text} />}
    <div><h4 className="text-sm font-bold">{text.mistakes}</h4><ul className="list-disc space-y-1 pl-5 text-sm">{bridge.mistakes.map((m) => <li key={m}>{m}</li>)}</ul></div>
    <div><h4 className="text-sm font-bold">{text.check}</h4><CheckList checks={bridge.checks} text={text} /></div>
    <p className="text-sm"><Link className="font-semibold text-text hover:text-primary" to={`/grammar?topic=${bridge.grammar[0]}`}>{text.grammarMore} →</Link></p>
    {preview && <div><h4 className="text-sm font-bold">{text.previewTitle}</h4><p className="text-xs text-muted">{text.previewHint}</p><ul className="mt-1 space-y-1 text-sm">{A2_PREVIEW.map((p) => <li key={p.to}><Link className="font-semibold text-text hover:text-primary" to={p.to}>{p.label} →</Link></li>)}</ul></div>}
    <label className="flex items-center gap-2 text-sm font-semibold"><input className="check" type="checkbox" checked={marks.includes(bridgeKey)} onChange={() => toggle(bridgeKey)} /> {intro ? text.introDone : text.bridgeDone}</label>
  </div>;
}

function TodayCard({ today, words, marks, progress, toggle, text }: { today: ReturnType<typeof planDay>; words: ReturnType<typeof planWords>; marks: string[]; progress: Record<string, unknown>; toggle: (id: string) => void; text: Text }) {
  const week = WEEKS[today.week];
  const lessons = week.modules.flatMap((id) => COURSE.modules.find((m) => m.id === id)!.lessons);
  const perDay = Math.max(1, Math.ceil(lessons.length / 5));
  const nextLessons = lessons.filter((l) => !progress[l.id]).slice(0, perDay);
  const studyDay = today.phase === 'active' && today.day < 5 || today.phase === 'before';
  const dayWords = studyDay ? words[today.week].slice(today.day * 10, today.day * 10 + 10) : [];
  const steps = WEEK_STEPS[today.week].map((st, k) => ({ st, id: `step:${today.week}:${k}` })).filter(({ id }) => !marks.includes(id)).slice(0, 2);
  const note = today.phase === 'before' ? text.before : today.phase === 'after' ? text.after : today.day === 6 ? text.restDay : today.day === 5 ? text.lightDay : '';
  return <section className="card space-y-3 border-primary/40 p-4" aria-labelledby="gulben-today">
    <h2 id="gulben-today" className="text-lg font-bold">{text.today} · {today.week + 1}. {text.week} · {today.day + 1}. {text.dayWord}</h2>
    {note && <p className="text-sm text-muted">{note}</p>}
    {today.phase === 'active' && today.week === 0 && today.day < 2 && <p className="rounded-xl bg-primary-soft p-3 text-sm font-semibold">{text.introToday}</p>}
    {today.phase !== 'after' && today.day < 5 && (nextLessons.length ? <div><h3 className="font-bold">{text.nextLesson}</h3><ul className="mt-1 space-y-1 text-sm">{nextLessons.map((l) => <li key={l.id}><Link className="font-semibold text-text hover:text-primary" to={`/lesson/${l.id}`}>{l.title} →</Link></li>)}</ul></div> : <p className="text-sm">{text.allLessons}</p>)}
    {dayWords.length > 0 && <div><h3 className="font-bold">{text.todayWords}</h3><ul className="divide-y divide-border">{dayWords.map((w) => <li key={w.de} className="flex items-center gap-3 py-1.5 text-sm"><input className="check" type="checkbox" checked={marks.includes(`word:${w.de}`)} onChange={() => toggle(`word:${w.de}`)} aria-label={w.de} /><button type="button" aria-label={`${text.listen}: ${w.de}`} className="text-primary" onClick={() => speak(w.de)}><Volume2 size={14} aria-hidden /></button><span><strong>{w.de}</strong> — {w.tr}</span></li>)}</ul></div>}
    {today.day < 6 && steps.length > 0 && <div><h3 className="font-bold">{text.nextSteps}</h3><ul className="space-y-1 text-sm">{steps.map(({ st, id }) => <li key={id}><Link className="font-semibold text-text hover:text-primary" to={st.to}>{st.label} →</Link></li>)}</ul></div>}
  </section>;
}

function CheckList({ checks, text }: { checks: BridgeCheck[]; text: Text }) {
  const [picked, setPicked] = useState<Record<number, string>>({});
  return <ol className="space-y-3 text-sm">{checks.map((c, q) => <li key={c.q}><p className="font-semibold">{q + 1}. {c.q}</p><div className="mt-1 flex flex-wrap gap-2">{c.options.map((o) => <button key={o} type="button" aria-pressed={picked[q] === o} onClick={() => setPicked({ ...picked, [q]: o })} className={`rounded-lg border px-3 py-1 ${picked[q] === o ? (o === c.answer ? 'border-success bg-success/10' : 'border-danger bg-danger/10') : 'border-border'}`}>{o}</button>)}</div>{picked[q] && <p role="status" className="mt-1 text-xs">{picked[q] === c.answer ? `✓ ${text.correct}. ${c.why}` : `✗ ${text.wrong}`}</p>}</li>)}</ol>;
}

function Recap({ week, text }: { week: number; text: Text }) {
  // Geçen haftanın köprüsünden 2., 3. soru; iki hafta öncesinden 1. soru: aynı soru art arda tekrar etmesin.
  const checks = [...(week >= 1 ? BRIDGES[week - 1].checks.slice(1, 3) : []), ...(week >= 2 ? BRIDGES[week - 2].checks.slice(0, 1) : [])];
  if (!checks.length) return null;
  return <div><h3 className="font-bold">{text.recap}</h3><p className="mb-2 text-sm text-muted">{text.recapHint}</p><CheckList checks={checks} text={text} /></div>;
}

function VideoLinks({ videos, text }: { videos: Video[]; text: Text }) {
  return <div><h4 className="text-sm font-bold">{text.moreVideos}</h4><p className="mb-1 text-xs text-muted">{text.moreVideosNote}</p><ul className="space-y-1.5">{videos.map((v) => <li key={v.id}><a className="inline-flex rounded-xl border border-border bg-surface-2/60 px-3 py-1.5 text-sm font-semibold text-text transition-colors hover:border-primary/60 hover:text-primary" href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer">▶ {v.title} ↗</a></li>)}</ul></div>;
}
