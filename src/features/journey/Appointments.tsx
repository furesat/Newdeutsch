// Dein Weg: yaklaşan randevular (yalnız tür + tarih, cihazda). Günlük plan son 7 günde uygun dersi prova ettirir (src/lib/brain/scenes.ts).
import { useState } from 'react';
import { CalendarClock, Trash2 } from 'lucide-react';
import { useT, type MessageKey } from '@/i18n';
import { Button, Card } from '@/components/ui/primitives';
import { saveJourney } from '@/lib/db';
import { APPOINTMENT_KINDS, MAX_APPOINTMENTS, normalizeJourney } from '@/lib/journey';
import type { AppointmentKind, JourneyProfile } from '@/types/journey';

const todayIso = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function Appointments({ journey, profileId }: { journey: JourneyProfile; profileId: string }) {
  const { t, locale } = useT();
  const [kind, setKind] = useState<AppointmentKind>('doctor');
  const [date, setDate] = useState('');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const today = todayIso();
  // Geçmiş randevular gösterilmez ve bir sonraki kayıtta düşer.
  const list = (journey.appointments ?? []).filter((a) => a.date >= today);
  const full = list.length >= MAX_APPOINTMENTS;

  async function save(appointments: JourneyProfile['appointments']) {
    setBusy(true);
    setFailed(false);
    try {
      const next = normalizeJourney({ ...journey, appointments }, profileId);
      if (next) await saveJourney(next, profileId);
      return true;
    } catch {
      setFailed(true);
      return false;
    } finally {
      setBusy(false);
    }
  }
  const fmt = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(locale, { weekday: 'short', day: 'numeric', month: 'short' });
  };

  return (
    <Card className="space-y-3">
      <h2 className="flex items-center gap-2 font-bold">
        <CalendarClock size={18} aria-hidden /> {t('appt.title')}
      </h2>
      <p className="text-sm text-muted">{t('appt.text')}</p>
      {list.length ? (
        <ul className="space-y-2">
          {list.map((a) => {
            const label = t(`appt.kind.${a.kind}` as MessageKey);
            return (
              <li key={`${a.kind}-${a.date}`} className="flex min-h-11 items-center gap-3 rounded-xl border border-border px-3 py-1.5 text-sm">
                <span className="min-w-0 flex-1 font-semibold">{label}</span>
                <span className="shrink-0 text-muted">{fmt(a.date)}</span>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void save(list.filter((x) => x !== a))}
                  aria-label={t('appt.remove', { kind: label, date: fmt(a.date) })}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-muted hover:text-text focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Trash2 size={16} aria-hidden />
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-sm text-muted">{t('appt.empty')}</p>
      )}
      {failed && (
        <p className="text-sm text-danger" role="alert">
          {t('appt.error')}
        </p>
      )}
      {full ? (
        <p className="text-sm text-muted">{t('appt.max')}</p>
      ) : (
        <form
          className="grid items-end gap-2 sm:grid-cols-[1fr_1fr_auto]"
          onSubmit={(e) => {
            e.preventDefault();
            if (!date || date < today) return;
            void save([...list, { kind, date }]).then((ok) => ok && setDate(''));
          }}
        >
          <label className="flex min-w-0 flex-col gap-1 text-xs text-muted">
            {t('appt.kind')}
            <select
              value={kind}
              onChange={(e) => setKind(e.target.value as AppointmentKind)}
              className="h-11 rounded-xl border border-border bg-surface px-3 text-base text-text"
            >
              {APPOINTMENT_KINDS.map((k) => (
                <option key={k} value={k}>
                  {t(`appt.kind.${k}` as MessageKey)}
                </option>
              ))}
            </select>
          </label>
          <label className="flex min-w-0 flex-col gap-1 text-xs text-muted">
            {t('appt.date')}
            <input
              type="date"
              required
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-11 min-w-0 rounded-xl border border-border bg-surface px-3 text-base text-text"
            />
          </label>
          <Button type="submit" variant="secondary" disabled={busy || !date} className="h-11">
            {t('appt.add')}
          </Button>
        </form>
      )}
    </Card>
  );
}
