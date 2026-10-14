// Interactive IT-support simulator: the learner asks in German, the customer answers from hidden facts
// (AI role-play when available, deterministic matcher otherwise), then diagnosis + actions are assessed.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Lightbulb, Mic, Send, Sparkles, Volume2, X } from 'lucide-react';
import { Button, Card } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { listenOnce, recognitionSupported, speak } from '@/lib/tts';
import { isAiDisabled } from '@/lib/labAi';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';
import { addErrors, assessLanguage, assessTech, customerReply, recordScenario, type LangCheck, type TechAssessment } from '@/academy/engine';
import { askCustomerAi, requestAcademyFeedback, type AcademyError } from '@/academy/client';
import type { AcademyFeedback, ChatLine } from '@/academy/ai';
import type { Scenario } from '@/academy/types';
import { useAcademy } from './AcademyContext';
import { useAcademyText, type AcademyCopyKey } from './copy';
import { ErrorNote, RiskBadge } from './parts';

export interface SimResult {
  tech: TechAssessment;
  lang: { checks: LangCheck[]; score: number; usedTerms: string[] };
}

export function Simulator({ scenario: sc, terms, onFinished }: { scenario: Scenario; terms: string[]; onFinished?: (r: SimResult) => void }) {
  const tx = useAcademyText();
  const { update, aiConfigured } = useAcademy();
  const ttsRate = useStore((s) => s.settings.ttsRate);
  const [lines, setLines] = useState<ChatLine[]>([{ role: 'customer', text: sc.opening }]);
  const [revealed, setRevealed] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [hints, setHints] = useState(0);
  const [phase, setPhase] = useState<'chat' | 'diagnose' | 'result'>('chat');
  const [diagnosis, setDiagnosis] = useState('');
  const [actions, setActions] = useState<string[]>([]);
  const [result, setResult] = useState<SimResult | null>(null);
  const [aiNote, setAiNote] = useState<AcademyError | null>(null);
  const [listening, setListening] = useState(false);
  const aiAllowed = aiConfigured && !isAiDisabled();
  const [useAi, setUseAi] = useState(aiAllowed);
  const endRef = useRef<HTMLDivElement>(null);
  const stopListen = useRef<(() => void) | null>(null);

  const say = (text: string) => speak(text, { gender: sc.customer.gender, accent: 'de-AT', rate: ttsRate });

  useEffect(() => {
    say(sc.opening);
    return () => stopListen.current?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sc.id]);

  useEffect(() => {
    endRef.current?.scrollIntoView?.({ block: 'nearest' });
  }, [lines.length]);

  const send = async (raw: string) => {
    const q = raw.trim();
    if (!q || busy) return;
    setInput('');
    const history = lines;
    setLines((l) => [...l, { role: 'tech', text: q }]);
    setBusy(true);
    const turn = history.filter((l) => l.role === 'tech').length;
    let reply = '';
    let ids: string[] = [];
    if (useAi) {
      const r = await askCustomerAi(sc, q, revealed, history);
      if (typeof r === 'string') {
        setAiNote(r);
        setUseAi(false);
      } else {
        reply = r.reply;
        ids = r.factIds;
      }
    }
    if (!reply) {
      const d = customerReply(sc, q, new Set(revealed), turn);
      reply = d.reply;
      ids = d.factIds;
    }
    setRevealed((rv) => [...rv, ...ids.filter((id) => !rv.includes(id))]);
    setLines((l) => [...l, { role: 'customer', text: reply }]);
    setBusy(false);
    say(reply);
  };

  const mic = () => {
    if (listening) {
      stopListen.current?.();
      setListening(false);
      return;
    }
    setListening(true);
    stopListen.current = listenOnce(
      (text) => {
        setListening(false);
        setInput((v) => (v ? `${v} ${text}` : text));
      },
      () => setListening(false),
    );
  };

  const evaluate = () => {
    const tech = assessTech(sc, new Set(revealed), diagnosis, actions);
    const techLines = lines.filter((l) => l.role === 'tech').map((l) => l.text);
    const lang = assessLanguage(techLines, terms);
    const r = { tech, lang };
    setResult(r);
    setPhase('result');
    update((p) => {
      let next = recordScenario(p, sc.id, tech.score, lang.score);
      next = addErrors(next, [
        ...tech.missedRequired.map((id) => ({ area: 'tech' as const, topic: sc.id, note: `${sc.title}: nicht erfragt – ${sc.facts.find((f) => f.id === id)?.answer.slice(0, 120) ?? id}` })),
        ...(tech.diagnosisCorrect ? [] : [{ area: 'tech' as const, topic: sc.id, note: `${sc.title}: falsche Diagnose` }]),
        ...sc.actions.filter((a) => tech.risky.includes(a.id)).map((a) => ({ area: 'tech' as const, topic: sc.id, note: `Riskant: ${a.text}` })),
        ...lang.checks.filter((c) => !c.ok).map((c) => ({ area: 'lang' as const, topic: sc.id, note: `${sc.title}: ${c.id}` })),
      ]);
      return next;
    });
    onFinished?.(r);
  };

  const restart = () => {
    setLines([{ role: 'customer', text: sc.opening }]);
    setRevealed([]);
    setHints(0);
    setPhase('chat');
    setDiagnosis('');
    setActions([]);
    setResult(null);
    say(sc.opening);
  };

  const techCount = lines.filter((l) => l.role === 'tech').length;

  return (
    <div className="space-y-3">
      <Card className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{sc.customer.name} · {sc.customer.role}</p>
        <p className="font-bold" lang="de">{sc.title}</p>
        <p className="text-sm text-muted">{tx('simIntro')}</p>
        {aiAllowed && phase === 'chat' && (
          <label className="mt-2 flex items-center gap-2 text-sm">
            <input type="checkbox" checked={useAi} onChange={(e) => setUseAi(e.target.checked)} className="h-4 w-4 accent-[rgb(var(--primary))]" />
            <Sparkles size={14} aria-hidden /> {tx('aiCustomer')}
          </label>
        )}
        {(!aiAllowed || aiNote) && <p className="text-xs text-muted">{tx('aiOffline')}</p>}
      </Card>

      <div className="space-y-2" aria-live="polite">
        {lines.map((l, i) => (
          <div key={i} className={cn('flex', l.role === 'tech' ? 'justify-end' : 'justify-start')}>
            <div className={cn('max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[15px] leading-snug', l.role === 'tech' ? 'bg-primary text-primary-fg' : 'border border-border bg-surface')} lang="de">
              {l.text}
              {l.role === 'customer' && <SpeakButton text={l.text} gender={sc.customer.gender} className="ml-1 align-middle" size={15} label={tx('listen')} />}
            </div>
          </div>
        ))}
        {busy && <p className="text-sm text-muted">…</p>}
        <div ref={endRef} />
      </div>

      {phase === 'chat' && (
        <>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
            className="flex items-end gap-2"
          >
            <label className="sr-only" htmlFor={`sim-${sc.id}`}>{tx('yourQuestion')}</label>
            <textarea
              id={`sim-${sc.id}`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void send(input);
                }
              }}
              rows={2}
              placeholder={tx('yourQuestion')}
              lang="de"
              className="min-h-[3rem] flex-1 resize-none rounded-xl border border-border bg-surface px-3 py-2 text-[15px] focus:border-primary focus:outline-none"
            />
            {recognitionSupported() && (
              <button type="button" onClick={mic} aria-label={listening ? tx('listening') : tx('speak')} aria-pressed={listening} className={cn('grid h-11 w-11 place-items-center rounded-full border', listening ? 'border-danger bg-danger text-white' : 'border-border bg-surface text-primary')}>
                <Mic size={18} aria-hidden />
              </button>
            )}
            <button type="submit" disabled={!input.trim() || busy} aria-label={tx('send')} className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-fg disabled:opacity-40">
              <Send size={18} aria-hidden />
            </button>
          </form>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={() => setHints((h) => h + 1)} disabled={hints > sc.hints.length}>
              <Lightbulb size={14} aria-hidden /> {tx('hint')}
            </Button>
            <Button size="sm" onClick={() => setPhase('diagnose')} disabled={techCount < 1}>
              {tx('toDiagnosis')}
            </Button>
          </div>
          {hints > 0 && (
            <ul className="space-y-1 rounded-xl bg-warn/10 px-3 py-2 text-sm" lang="de">
              {sc.hints.slice(0, hints).map((h) => (
                <li key={h}>• {h}</li>
              ))}
              {hints > sc.hints.length && <li className="text-muted">{tx('noMoreHints')}</li>}
            </ul>
          )}
        </>
      )}

      {phase === 'diagnose' && (
        <Card className="space-y-4">
          <fieldset className="space-y-2">
            <legend className="mb-1 font-bold">{tx('diagnosis')}</legend>
            {sc.diagnoses.map((d) => (
              <label key={d.id} className={cn('flex cursor-pointer gap-2 rounded-xl border px-3 py-2 text-sm', diagnosis === d.id ? 'border-primary bg-primary-soft' : 'border-border')} lang="de">
                <input type="radio" name={`diag-${sc.id}`} checked={diagnosis === d.id} onChange={() => setDiagnosis(d.id)} className="mt-0.5" />
                {d.text}
              </label>
            ))}
          </fieldset>
          <fieldset className="space-y-2">
            <legend className="mb-1 font-bold">{tx('actions')}</legend>
            {sc.actions.map((a) => (
              <label key={a.id} className={cn('flex cursor-pointer gap-2 rounded-xl border px-3 py-2 text-sm', actions.includes(a.id) ? 'border-primary bg-primary-soft' : 'border-border')} lang="de">
                <input type="checkbox" checked={actions.includes(a.id)} onChange={(e) => setActions((s) => (e.target.checked ? [...s, a.id] : s.filter((x) => x !== a.id)))} className="mt-0.5" />
                {a.text}
              </label>
            ))}
          </fieldset>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setPhase('chat')}>{tx('back')}</Button>
            <Button className="flex-1" onClick={evaluate} disabled={!diagnosis || !actions.length}>{tx('evaluate')}</Button>
          </div>
        </Card>
      )}

      {phase === 'result' && result && <SimResultView sc={sc} result={result} lines={lines} diagnosis={diagnosis} actions={actions} onAgain={restart} />}
    </div>
  );
}

function SimResultView({ sc, result, lines, diagnosis, actions, onAgain }: { sc: Scenario; result: SimResult; lines: ChatLine[]; diagnosis: string; actions: string[]; onAgain: () => void }) {
  const tx = useAcademyText();
  const { aiConfigured, update } = useAcademy();
  const [ai, setAi] = useState<AcademyFeedback | AcademyError | null>(null);
  const [loading, setLoading] = useState(false);
  const { tech, lang } = result;
  const diag = sc.diagnoses.find((d) => d.id === diagnosis);
  const right = sc.diagnoses.find((d) => d.correct);
  const chosen = useMemo(() => sc.actions.filter((a) => actions.includes(a.id)), [sc, actions]);

  const askAi = async () => {
    setLoading(true);
    const r = await requestAcademyFeedback(sc, lines, diagnosis, actions);
    setLoading(false);
    setAi(r);
    if (typeof r !== 'string')
      update((p) => addErrors(p, r.language.corrections.map((c) => ({ area: 'lang' as const, topic: sc.id, note: `${c.original} → ${c.corrected}` }))));
  };

  return (
    <div className="space-y-3">
      <Card className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-bold">{tx('techComp')}</h3>
          <span className="text-xl font-extrabold">{tech.score} %</span>
        </div>
        <p className="text-sm">{tx('foundFacts', { a: tech.foundRequired.length, b: sc.required.length })}</p>
        {tech.missedRequired.length > 0 && (
          <div className="text-sm">
            <p className="font-semibold">{tx('missed')}:</p>
            <ul className="list-disc pl-5 text-muted" lang="de">
              {tech.missedRequired.map((id) => (
                <li key={id}>{sc.facts.find((f) => f.id === id)?.answer}</li>
              ))}
            </ul>
          </div>
        )}
        <div className={cn('rounded-xl px-3 py-2 text-sm', tech.diagnosisCorrect ? 'bg-success/10' : 'bg-danger/10')} lang="de">
          <p className="font-bold">{tx(tech.diagnosisCorrect ? 'diagnosisRight' : 'diagnosisWrong')}</p>
          <p>{diag?.explanation}</p>
          {!tech.diagnosisCorrect && right && <p className="mt-1 font-semibold">→ {right.text}</p>}
        </div>
        <ul className="space-y-1.5 text-sm" lang="de">
          {sc.actions.map((a) => {
            const picked = chosen.includes(a);
            if (!picked && a.kind !== 'good') return null;
            return (
              <li key={a.id} className="flex gap-2">
                {picked ? (a.kind === 'risky' ? <X size={16} className="mt-0.5 shrink-0 text-danger" aria-hidden /> : <Check size={16} className="mt-0.5 shrink-0 text-success" aria-hidden />) : <span className="mt-0.5 h-4 w-4 shrink-0 rounded border border-border" aria-hidden />}
                <span>
                  {a.text}
                  {a.kind === 'risky' && <RiskBadge />}
                  <span className="block text-muted">{a.explanation}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </Card>

      <Card className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-bold">{tx('langComp')}</h3>
          <span className="text-xl font-extrabold">{lang.score} %</span>
        </div>
        <ul className="space-y-1 text-sm">
          {lang.checks.map((c) => (
            <li key={c.id} className="flex items-center gap-2">
              {c.ok ? <Check size={16} className="text-success" aria-hidden /> : <X size={16} className="text-danger" aria-hidden />}
              {tx(`check_${c.id}` as AcademyCopyKey)}
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted">{tx('langNote')}</p>
        {aiConfigured && !isAiDisabled() && ai === null && (
          <Button variant="secondary" size="sm" onClick={askAi} disabled={loading}>
            <Sparkles size={14} aria-hidden /> {loading ? tx('aiLoading') : tx('aiFeedback')}
          </Button>
        )}
        {typeof ai === 'string' && <ErrorNote error={ai} />}
        {ai && typeof ai !== 'string' && <AiFeedbackView fb={ai} />}
      </Card>

      <Card className="space-y-2">
        <h3 className="font-bold">{tx('phrases')}</h3>
        <ul className="space-y-1.5 text-sm">
          {sc.phrases.map((p) => (
            <li key={p.de} className="flex items-start gap-1">
              <span className="flex-1">
                <span lang="de" className="font-medium">{p.de}</span>
                <span lang="tr" className="block text-muted">{p.tr}</span>
              </span>
              <SpeakButton text={p.de} size={15} />
            </li>
          ))}
        </ul>
        <p className="pt-1 text-sm font-semibold">{tx('closing')}</p>
        <p lang="de" className="flex items-start gap-1 text-sm">
          <span className="flex-1">{sc.closing}</span>
          <SpeakButton text={sc.closing} size={15} />
        </p>
      </Card>
      <Button variant="secondary" full onClick={onAgain}>
        <Volume2 size={16} aria-hidden /> {tx('again')}
      </Button>
    </div>
  );
}

export function AiFeedbackView({ fb }: { fb: AcademyFeedback }) {
  const tx = useAcademyText();
  return (
    <div className="space-y-3 rounded-xl border border-border p-3 text-sm">
      <p className="text-xs text-muted">{tx('aiFeedbackNote')}</p>
      <div>
        <p className="font-bold">{tx('techComp')} · {tx('rating', { n: fb.technical.rating })}</p>
        <p lang="de">{fb.technical.summary}</p>
        {fb.technical.strengths.length > 0 && <p className="mt-1"><span className="font-semibold">{tx('strengths')}:</span> <span lang="de">{fb.technical.strengths.join(' · ')}</span></p>}
        {fb.technical.improve.length > 0 && <p><span className="font-semibold">{tx('improve')}:</span> <span lang="de">{fb.technical.improve.join(' · ')}</span></p>}
      </div>
      <div>
        <p className="font-bold">
          {tx('langComp')} · {tx('rating', { n: fb.language.rating })}
          {fb.language.level && <span className="ml-2 font-normal text-muted">{tx('levelEstimate', { l: fb.language.level })}</span>}
        </p>
        <p lang="de">{fb.language.summary}</p>
      </div>
      {fb.language.corrections.length > 0 && (
        <div>
          <p className="font-semibold">{tx('corrections')}</p>
          <ul className="space-y-1.5">
            {fb.language.corrections.map((c, i) => (
              <li key={i}>
                <span lang="de" className="text-danger line-through">{c.original}</span>
                <span lang="de" className="block font-medium text-success">{c.corrected}</span>
                <span lang="de" className="block text-muted">{c.why}</span>
                {c.whyTr && <span lang="tr" className="block text-muted">{c.whyTr}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
      {fb.language.professional.length > 0 && (
        <div>
          <p className="font-semibold">{tx('better')}</p>
          <ul className="space-y-1.5">
            {fb.language.professional.map((c, i) => (
              <li key={i} lang="de">
                <span className="text-muted">{c.simple}</span>
                <span className="flex items-start gap-1 font-medium">
                  <span className="flex-1">→ {c.better}</span>
                  <SpeakButton text={c.better} size={15} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
