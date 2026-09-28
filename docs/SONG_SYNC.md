# Şarkı sözü zamanlaması (karaoke senkronu)

Öncelik (src/features/music/useSongTimes.ts):

1. **Elle senkron (cihaz):** Sözler → "Senkronize et", her satır başında dokun. localStorage `songSync:<id>`.
2. **Ortak dosya (repo):** `public/songs/sync/<slug>.lrc` — bir kez hazırlanır, herkese gelir.
3. **Otomatik (lrclib.net):** ortak dosya yoksa `/api/lyrics-sync?artist=&track=` (sunucu vekili) açık lrclib veritabanında
   zamanlı sözleri arar; mp3 süresine en yakın ve satırlarımıza hizalanan aday seçilir, cihazda önbelleklenir
   (`songLrcAuto:<id>`). İstek yalnız sanatçı + şarkı adını gönderir.
4. **Tahmini:** süre / satır sayısı.

Hizalama (src/features/music/lrc.ts): satırlar sıra korunarak benzerlikle eşleştirilir (nakarat tekrarları ayrı),
eşleşmeyen satırlar komşu zamanlardan doldurulur; satırların yarısından azı eşleşirse kaynak kullanılmaz.

İnce ayar: Sözler sekmesinde **−0,5 / +0,5 sn** (cihazda `songSyncOffset:<id>`).

## Bir şarkıyı herkes için kalıcı senkronlamak

1. Şarkıyı aç → otomatik ya da elle senkron doğru görünene kadar ayarla.
2. **LRC kopyala** → metni `public/songs/sync/<slug>.lrc` olarak kaydet (slug: `src/content/songs.ts`).
3. Commit + deploy → tüm cihazlarda "hazır senkron" olarak kullanılır.
