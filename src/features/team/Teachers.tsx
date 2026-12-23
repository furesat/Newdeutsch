// Öğretmen yetkileri: yalnız yöneticide görünür; kuralı veritabanı uygular (team_grant_set / team_grant_remove).
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/primitives';
import { HOTEL_NAMES, HOTELS, TEACHER_PATH } from '@/lib/teamAccess';
import { cn } from '@/lib/utils';
import { fillCopy } from './copy';
import { Pick } from './Pick';
import { loadGrants, removeGrant, setGrant, type Grant, type Scope } from './teacher';
import { useTeacherCopy } from './teacherCopy';

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function Teachers() {
  const c = useTeacherCopy();
  const [list, setList] = useState<Grant[] | null>();
  const [email, setEmail] = useState('');
  const [hotel, setHotel] = useState<Scope | ''>('');
  const [busy, setBusy] = useState(false);
  const [asking, setAsking] = useState('');
  const [msg, setMsg] = useState<{ at: 'form' | 'list'; ok: boolean; text: string }>();
  const hotels: [string, string][] = [...HOTELS.map((h) => [h, HOTEL_NAMES[h]] as [string, string]), ['all', c.allHotels]];
  const link = `${window.location.origin}${TEACHER_PATH}`;

  const load = useCallback(async () => setList(await loadGrants()), []);
  useEffect(() => void load(), [load]);

  async function run(at: 'form' | 'list', work: Promise<boolean>, done: string): Promise<boolean> {
    setBusy(true);
    setMsg(undefined);
    const ok = await work;
    if (ok) await load();
    setMsg({ at, ok, text: ok ? done : c.saveFailed });
    setBusy(false);
    return ok;
  }

  async function add(e: FormEvent) {
    e.preventDefault();
    const mail = email.trim().toLowerCase();
    if (!EMAIL.test(mail)) return setMsg({ at: 'form', ok: false, text: c.badEmail });
    if (!hotel || busy) return;
    if (await run('form', setGrant(mail, hotel), fillCopy(c.granted, { email: mail }))) {
      setEmail('');
      setHotel('');
    }
  }

  return (
    <div className="space-y-5">
      <form onSubmit={(e) => void add(e)} noValidate className="card space-y-4 p-4">
        <h2 className="text-lg font-bold">{c.addTeacher}</h2>
        <label className="block space-y-1">
          <span className="text-sm font-semibold">{c.email}</span>
          <input type="email" inputMode="email" autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
        </label>
        <Pick label={c.sees} value={hotel} onChange={(v) => setHotel(v as Scope | '')} options={[['', c.choose], ...hotels]} />
        <Button full type="submit" disabled={busy || !email.trim() || !hotel}>{c.give}</Button>
        <Status msg={msg?.at === 'form' ? msg : undefined} />
      </form>

      <section aria-labelledby="teachers-list" className="space-y-3">
        <h2 id="teachers-list" className="text-lg font-bold">{c.teachers}</h2>
        <Status msg={msg?.at === 'list' ? msg : undefined} />
        {list === undefined ? (
          <p className="text-muted">{c.loading}</p>
        ) : list === null ? (
          <div className="space-y-3"><p>{c.listFailed}</p><Button variant="secondary" onClick={() => void load()}>{c.retry}</Button></div>
        ) : !list.length ? (
          <p className="text-muted">{c.noTeachers}</p>
        ) : (
          <ul className="space-y-3">
            {list.map((g) => (
              <li key={g.email} className="card space-y-3 p-4">
                <div>
                  <h3 className="break-all font-bold">{g.email}</h3>
                  <p className="text-sm text-muted">{g.joined ? c.joined : c.notJoined}</p>
                </div>
                <Pick label={c.sees} value={g.hotel} onChange={(v) => void run('list', setGrant(g.email, v as Scope), fillCopy(c.changed, { email: g.email }))} options={hotels} />
                {asking === g.email ? (
                  <div className="space-y-2">
                    <p className="font-semibold">{c.removeAsk}</p>
                    <div className="flex flex-wrap gap-2">
                      <Button variant="danger" disabled={busy} onClick={() => void run('list', removeGrant(g.email), fillCopy(c.removed, { email: g.email })).then(() => setAsking(''))}>{c.removeYes}</Button>
                      <Button variant="secondary" onClick={() => setAsking('')}>{c.cancel}</Button>
                    </div>
                  </div>
                ) : (
                  <Button variant="secondary" onClick={() => setAsking(g.email)}>{c.remove}</Button>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="text-sm text-muted">{c.teacherHow} <span className="break-all font-semibold text-text">{link}</span></p>
    </div>
  );
}

const Status = ({ msg }: { msg?: { ok: boolean; text: string } }) => (
  <p role="status" className={msg ? cn('break-words', msg.ok ? 'text-teal' : 'text-danger') : 'sr-only'}>{msg?.text}</p>
);
