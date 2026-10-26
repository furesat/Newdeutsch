# Veritabanı

Migration: `supabase/migrations/0006_estate_wars.sql` — yalnızca yeni tablolar/fonksiyonlar ekler; Deutsch da! tablolarına dokunmaz.

| Tablo | Amaç |
|---|---|
| `estate_server_keys` | Sunucu sırrının SHA-256 özeti (sır repoda değil) |
| `estate_games` | Oda: `id`, `version` (CAS), `status`, `state jsonb` (tek doğruluk kaynağı), `invite_hash`, `channel` |
| `estate_players` | Koltuk: `seat`, `token_hash` (benzersiz), `name`, `last_seen` |
| `estate_game_events` | Denetlenebilir olay geçmişi (`seq`, `version`, `kind`, `payload`) |
| `estate_game_commands` | İşlenen komut kimlikleri (idempotency), sonuç sürümü |

Tüm tablolarda RLS açık, politika yok, `anon`/`authenticated` yetkileri geri alınmış: doğrudan okuma/yazma yok.

## Fonksiyonlar (SECURITY DEFINER, `search_path` sabit)

Hepsi ilk iş `estate_check_secret(p_secret)` çağırır (sır özetiyle karşılaştırma; yanlışsa `42501`).

| Fonksiyon | Ne yapar |
|---|---|
| `estate_create` | Oda + 0. koltuk; 60 günden eski odaları temizler |
| `estate_load` | Oda + koltuklar (token özetleri sunucuya) |
| `estate_join` | `for update` kilidi; davet özeti eşleşmeli, koltuk boş, sürüm aynı; daveti siler (tek kullanım) |
| `estate_commit` | `for update` kilidi; komut kimliği daha önce işlendiyse `duplicate`; sürüm farklıysa `conflict`; aksi hâlde durum + sürüm + olaylar + komut tek işlemde |
| `estate_rotate_invite` | Lobide ve masa doluyken değilse yeni davet özeti |
| `estate_touch` | `last_seen` (çevrim içi göstergesi) |

Neden tek JSON snapshot? Bir hamle onlarca alanı (para, mülk, faz, deste, log) birlikte değiştirir; tek satır + sürüm CAS'ı
bunu atomik ve yarış koşullarına karşı güvenli kılar. Normalize ayrıntı tabloları (mülk, takas, açık artırma) gerekmez;
olay tablosu geçmişi denetlenebilir tutar.

SQL, yerel PGlite (gömülü Postgres 17) üzerinde doğrulandı: sır kontrolü, tek kullanımlık davet, CAS, tekrar komut, anon erişim engeli.
