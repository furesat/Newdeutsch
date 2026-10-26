# Kurulum ve yayın

Kod `vercel.json` + `vite.config.ts` ile mevcut Vercel projesine birlikte yayınlanır (`estate-wars.html` ikinci giriş).
Sunucu için iki tek seferlik adım gerekir; yapılmazsa `/api/estate` `503 Oyun sunucusu henüz yapılandırılmadı` döner,
Deutsch da! etkilenmez.

1. **Supabase migration**: `supabase/migrations/0006_estate_wars.sql` dosyasını Supabase SQL Editor'da çalıştır
   (yalnızca yeni `estate_*` tabloları/fonksiyonları ekler).
2. **Sunucu sırrı**: en az 32 karakterlik rastgele bir değer üret (`openssl rand -base64 48`).
   - Vercel → Project → Settings → Environment Variables: `ESTATE_SERVER_SECRET="<değer>"` (Production + Preview).
   - Supabase SQL Editor:
     ```sql
     insert into public.estate_server_keys (key_hash)
     values (encode(sha256(convert_to('<değer>', 'UTF8')), 'hex'));
     ```
3. Yeniden yayınla (redeploy).

İsteğe bağlı ortam değişkenleri (yoksa Deutsch da!'nın değerleri kullanılır):

| Değişken | Varsayılan |
|---|---|
| `ESTATE_SUPABASE_URL="https://<proje>.supabase.co"` | `VITE_SUPABASE_URL` |
| `ESTATE_SUPABASE_PUBLISHABLE_KEY="sb_publishable_..."` | `VITE_SUPABASE_ANON_KEY` |

Supabase Realtime'da genel (public) kanallara izin verilmiş olmalıdır (varsayılan). Kapalıysa oyun yine çalışır,
yalnızca güncellemeler 2,5 sn'lik yoklama ile gelir.

Netlify alternatifi için `netlify.toml` aynı yönlendirmeyi içerir (fonksiyonlar Vercel'e özgüdür).
