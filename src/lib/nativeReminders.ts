// iOS kabuğunda (Capacitor) günlük tekrar hatırlatması — yerel bildirim, sunucu yok.
// Web'de hiçbir şey yapmaz; eklenti yalnızca native'de dinamik yüklenir.
import { countDue } from '@/lib/db';
import { hasNativePlugin } from '@/lib/pwa';

const PREF_KEY = 'deutschweg:ios-reminder';
/** Önümüzdeki günler için planlanan bildirim kimlikleri (uygulama açılmasa da birkaç gün hatırlatır). */
const IDS = [9001, 9002, 9003];

/** Bu derlemede yerel bildirim eklentisi var mı? (Ayarlar bölümü buna göre görünür.) */
export function remindersAvailable(): boolean {
  return hasNativePlugin('LocalNotifications');
}

export interface ReminderPref {
  enabled: boolean;
  hour: number;
  minute: number;
}

const DEFAULT_PREF: ReminderPref = { enabled: false, hour: 19, minute: 0 };

export function loadReminderPref(): ReminderPref {
  try {
    const raw = localStorage.getItem(PREF_KEY);
    if (!raw) return DEFAULT_PREF;
    const p = JSON.parse(raw) as Partial<ReminderPref>;
    const hour = Number.isInteger(p.hour) && p.hour! >= 0 && p.hour! <= 23 ? p.hour! : DEFAULT_PREF.hour;
    const minute = Number.isInteger(p.minute) && p.minute! >= 0 && p.minute! <= 59 ? p.minute! : DEFAULT_PREF.minute;
    return { enabled: p.enabled === true, hour, minute };
  } catch {
    return DEFAULT_PREF;
  }
}

function saveReminderPref(p: ReminderPref) {
  try {
    localStorage.setItem(PREF_KEY, JSON.stringify(p));
  } catch {
    /* yoksay */
  }
}

/** Şu andan sonraki `count` günlük hatırlatma zamanı (yerel saat). */
export function nextReminderTimes(now: Date, hour: number, minute: number, count = IDS.length): Date[] {
  const first = new Date(now);
  first.setHours(hour, minute, 0, 0);
  if (first.getTime() <= now.getTime()) first.setDate(first.getDate() + 1);
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(first);
    d.setDate(first.getDate() + i);
    return d;
  });
}

export function reminderBody(due: number): string {
  return due > 0 ? `${due} kartın tekrar bekliyor. 5 dakika yeter.` : 'Kısa bir Almanca turu? 5 dakika yeter.';
}

async function plugin() {
  const { LocalNotifications } = await import('@capacitor/local-notifications');
  return LocalNotifications;
}

/** Tercihe göre bildirimleri yeniden planlar. Uygulama arka plana geçerken çağrılır. */
export async function syncReminders(): Promise<void> {
  if (!remindersAvailable()) return;
  try {
    const ln = await plugin();
    await ln.cancel({ notifications: IDS.map((id) => ({ id })) });
    const pref = loadReminderPref();
    if (!pref.enabled) return;
    if ((await ln.checkPermissions()).display !== 'granted') return;
    const times = nextReminderTimes(new Date(), pref.hour, pref.minute);
    const notifications = await Promise.all(
      times.map(async (at, i) => ({
        id: IDS[i],
        title: 'DeutschWeg',
        body: reminderBody(await countDue(at.getTime())),
        schedule: { at },
      })),
    );
    await ln.schedule({ notifications });
  } catch {
    /* eklenti yok/izin reddi: sessizce geç */
  }
}

/** Ayarlardan aç/kapat/saat değiştir. İzin reddedilirse false döner (tercih kapalı kalır). */
export async function updateReminderPref(next: ReminderPref): Promise<boolean> {
  if (!remindersAvailable()) return false;
  if (next.enabled) {
    try {
      const ln = await plugin();
      const perm = await ln.requestPermissions();
      if (perm.display !== 'granted') {
        saveReminderPref({ ...next, enabled: false });
        return false;
      }
    } catch {
      return false;
    }
  }
  saveReminderPref(next);
  await syncReminders();
  return true;
}
