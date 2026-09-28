// Vercel Serverless Function — zamanlı şarkı sözü (LRC) arama vekili: lrclib.net (açık, ücretsiz, anahtarsız).
// İstemci /api/lyrics-sync?artist=...&track=... çağırır; en fazla 5 aday { duration, synced } döner.
// Vekil: iOS uygulamasında (App-Bound Domains) ve CORS'ta sorun çıkmasın, sonuç CDN'de önbelleklensin.

/* eslint-disable @typescript-eslint/no-explicit-any */

const UA = 'DeutschWeg (https://newdeutsch.vercel.app)';

export default async function handler(req: any, res: any): Promise<void> {
  const q = req.query ?? {};
  const artist = String(q.artist ?? '').trim().slice(0, 100);
  const track = String(q.track ?? '').trim().slice(0, 120);
  if (!artist || !track) {
    res.status(400).json({ error: 'artist and track required' });
    return;
  }
  try {
    const url = `https://lrclib.net/api/search?artist_name=${encodeURIComponent(artist)}&track_name=${encodeURIComponent(track)}`;
    const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
    if (!r.ok) {
      res.status(502).json({ error: 'upstream' });
      return;
    }
    const data: unknown = await r.json();
    const list = Array.isArray(data) ? data : [];
    const out = list
      .filter((x: any) => x && typeof x.syncedLyrics === 'string' && x.syncedLyrics.length > 20)
      .slice(0, 5)
      .map((x: any) => ({ duration: typeof x.duration === 'number' ? x.duration : null, synced: String(x.syncedLyrics).slice(0, 60_000) }));
    res.setHeader('Cache-Control', 'public, s-maxage=604800, stale-while-revalidate=86400');
    res.status(200).json(out);
  } catch {
    res.status(502).json({ error: 'upstream' });
  }
}
