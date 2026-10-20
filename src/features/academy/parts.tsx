import { useMemo, useState, type ReactNode } from 'react';
import { ArrowLeft, Check, RotateCcw, TriangleAlert, X } from 'lucide-react';
import { BackLink } from '@/components/ui/BackLink';
import { Button } from '@/components/ui/primitives';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { PronunciationPractice } from '@/components/ui/PronunciationPractice';
import { cn } from '@/lib/utils';
import { shuffled } from '@/academy/engine';
import type { AcademyTerm, TestQuestion } from '@/academy/types';
import type { AcademyError } from '@/academy/client';
import { useAcademyText, type AcademyCopyKey } from './copy';

/** Topic tags → German display names (course content). */
export const TOPIC_LABELS: Record<string, string> = {
  drivers: 'Treiber & Geräte-Manager',
  eventlog: 'Ereignisanzeige',
  performance: 'Leistung & Task-Manager',
  services: 'Windows-Dienste',
  credentials: 'Anmeldeinformationen',
  powershell: 'PowerShell',
  ip: 'IP-Adressen & Subnetze',
  dhcp: 'DHCP',
  dns: 'DNS',
  'network-diag': 'Netzwerkdiagnose',
  vpn: 'VPN',
  'ad-vs-entra': 'AD DS vs. Entra ID',
  groups: 'Gruppen',
  signin: 'Anmeldeprotokolle',
  mfa: 'MFA',
  roles: 'Rollen',
  apps: 'Unternehmensanwendungen & SSO',
  licenses: 'Lizenzen & Admin Center',
  exchange: 'Exchange Online',
  outlook: 'Outlook',
  onedrive: 'OneDrive',
  sharepoint: 'SharePoint',
  teams: 'Teams',
  intune: 'Intune',
  ad: 'Active Directory',
  gpo: 'Gruppenrichtlinien',
  'dns-server': 'DNS-Server',
  'dhcp-server': 'DHCP-Server',
  tickets: 'Tickets & Dokumentation',
  remote: 'Fernwartung & Sicherheit',
  software: 'Softwareinstallation',
  hardware: 'Hardwarediagnose',
  boot: 'Startprobleme & BitLocker',
};

export function topicLabel(t: string): string {
  return TOPIC_LABELS[t] ?? t;
}

export function AcademyHeader({ title, subtitle, back = '/akademie', right }: { title: string; subtitle?: string; back?: string | null; right?: ReactNode }) {
  const tx = useAcademyText();
  return (
    <header className="px-4 pb-3 pt-6">
      {back && (
        <BackLink to={back} className="mb-2 inline-flex items-center gap-1 text-sm font-semibold text-primary">
          <ArrowLeft size={16} aria-hidden /> {tx('back')}
        </BackLink>
      )}
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h1 className="page-title text-2xl font-extrabold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
        </div>
        {right}
      </div>
    </header>
  );
}

export function ErrorNote({ error }: { error: AcademyError }) {
  const tx = useAcademyText();
  return (
    <p role="alert" className="rounded-lg border border-danger/25 bg-danger/10 px-3 py-2 text-sm text-danger">
      {tx(`err_${error}` as AcademyCopyKey)}
    </p>
  );
}

export function Mono({ children }: { children: string }) {
  return <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-xl bg-surface-2 p-3 font-mono text-[12.5px] leading-relaxed">{children}</pre>;
}

export function TermCard({ term, open, onToggle }: { term: AcademyTerm; open: boolean; onToggle: () => void }) {
  const tx = useAcademyText();
  return (
    <li className="card space-y-2 p-4">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <p lang="de" className="text-[17px] font-bold">{term.de}</p>
          <p lang="de" className="mt-1 text-sm">{term.example}</p>
        </div>
        <SpeakButton text={term.de} label={`${tx('listen')}: ${term.de}`} />
        <SpeakButton text={term.example} label={`${tx('listen')}: ${term.example}`} size={16} />
      </div>
      {open ? (
        <div lang="tr" className="rounded-lg bg-surface-2 px-3 py-2 text-sm">
          <p className="font-semibold">{term.tr}</p>
          <p className="text-muted">{term.exampleTr}</p>
        </div>
      ) : (
        <button type="button" onClick={onToggle} className="text-sm font-semibold text-primary">
          {tx('showMeaning')}
        </button>
      )}
      <PronunciationPractice text={term.example} size={18} />
    </li>
  );
}

/**
 * One problem-solving question (choice / spot / order). Calls onAnswer once with correctness.
 */
export function QuestionView({ q, onAnswer, onNext, last }: { q: TestQuestion; onAnswer: (correct: boolean) => void; onNext: () => void; last?: boolean }) {
  const tx = useAcademyText();
  const [picked, setPicked] = useState<number | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  const [checked, setChecked] = useState<boolean | null>(null);
  const display = useMemo(() => (q.kind === 'order' ? shuffled(q.options.map((_, i) => i), q.id) : q.options.map((_, i) => i)), [q]);

  const check = () => {
    const ok = q.kind === 'order' ? order.every((v, i) => v === i) && order.length === q.options.length : picked === q.answer;
    setChecked(ok);
    onAnswer(ok);
  };

  return (
    <div className="space-y-3">
      <p className="font-semibold leading-snug" lang="de">{q.prompt}</p>
      {q.context && <Mono>{q.context}</Mono>}
      {q.kind === 'order' ? (
        <>
          <p className="text-xs text-muted">{tx('orderHint')}</p>
          <ol className="space-y-1.5">
            {order.map((idx, pos) => (
              <li key={idx} className={cn('rounded-xl border px-3 py-2 text-sm', checked === null ? 'border-primary/40 bg-primary-soft' : idx === pos ? 'border-success/50 bg-success/10' : 'border-danger/40 bg-danger/10')} lang="de">
                <span className="mr-2 font-bold">{pos + 1}.</span>
                {q.options[idx]}
              </li>
            ))}
          </ol>
          {checked === null && (
            <div className="flex flex-wrap gap-2">
              {display
                .filter((i) => !order.includes(i))
                .map((i) => (
                  <button key={i} type="button" onClick={() => setOrder((o) => [...o, i])} className="rounded-xl border border-border bg-surface px-3 py-2 text-left text-sm hover:border-primary" lang="de">
                    {q.options[i]}
                  </button>
                ))}
              {order.length > 0 && (
                <Button variant="ghost" size="sm" onClick={() => setOrder([])}>
                  <RotateCcw size={14} aria-hidden /> {tx('reset')}
                </Button>
              )}
            </div>
          )}
        </>
      ) : (
        <div role="radiogroup" className="space-y-2">
          {display.map((i) => {
            const isAnswer = checked !== null && i === q.answer;
            const isWrongPick = checked === false && i === picked;
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={picked === i}
                disabled={checked !== null}
                onClick={() => setPicked(i)}
                className={cn(
                  'w-full rounded-xl border px-3 py-2.5 text-left text-sm transition-colors',
                  q.kind === 'spot' && 'font-mono text-[12.5px]',
                  isAnswer ? 'border-success/60 bg-success/10' : isWrongPick ? 'border-danger/50 bg-danger/10' : picked === i ? 'border-primary bg-primary-soft' : 'border-border bg-surface hover:border-primary/60',
                )}
                lang="de"
              >
                {q.options[i]}
              </button>
            );
          })}
        </div>
      )}
      {checked === null ? (
        <Button full onClick={check} disabled={q.kind === 'order' ? order.length !== q.options.length : picked === null}>
          {tx('check')}
        </Button>
      ) : (
        <div className="space-y-3">
          <div className={cn('rounded-xl px-3 py-2.5 text-sm', checked ? 'bg-success/10' : 'bg-danger/10')}>
            <p className="mb-1 flex items-center gap-1.5 font-bold">
              {checked ? <Check size={16} aria-hidden /> : <X size={16} aria-hidden />} {tx(checked ? 'correct' : 'wrong')}
            </p>
            <p lang="de">{q.explanation}</p>
            {q.explanationTr && <p lang="tr" className="mt-1 text-muted">{q.explanationTr}</p>}
          </div>
          <Button full onClick={onNext}>{tx(last ? 'done' : 'next')}</Button>
        </div>
      )}
    </div>
  );
}

export function RiskBadge() {
  const tx = useAcademyText();
  return (
    <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-danger/10 px-2 py-0.5 text-[11px] font-bold text-danger">
      <TriangleAlert size={12} aria-hidden /> {tx('risky')}
    </span>
  );
}
