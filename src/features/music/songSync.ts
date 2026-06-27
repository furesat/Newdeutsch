// "Gerçek" karaoke zaman damgaları: kullanıcı şarkıyı dinlerken her satırın
// başında dokunur, biz o anki ses saniyesini kaydederiz. Cihaz başına
// localStorage'da saklanır (sözleri dinleyemediğimiz için tahmine gerek kalmaz).

const KEY = (songId: string) => `songSync:${songId}`;

export function loadSync(songId: string): number[] | null {
  try {
    const raw = localStorage.getItem(KEY(songId));
    if (!raw) return null;
    const arr = JSON.parse(raw);
    return Array.isArray(arr) && arr.every((n) => typeof n === 'number') ? arr : null;
  } catch {
    return null;
  }
}

export function saveSync(songId: string, times: number[]): void {
  try {
    localStorage.setItem(KEY(songId), JSON.stringify(times));
  } catch {
    // kota dolabilir / özel mod — sessizce yoksay.
  }
}

export function clearSync(songId: string): void {
  try {
    localStorage.removeItem(KEY(songId));
  } catch {
    // yoksay
  }
}

/** Kayıtlı zaman damgalarına göre o an aktif olan söz satırının indeksi. */
export function activeFromTimes(times: number[], currentTime: number): number {
  let idx = 0;
  for (let i = 0; i < times.length; i++) if (times[i] <= currentTime + 0.05) idx = i;
  return idx;
}
