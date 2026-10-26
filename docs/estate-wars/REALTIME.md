# Gerçek zamanlı senkron

- **Doğruluk kaynağı**: PostgreSQL'deki snapshot + `version`. Realtime yalnızca “yeni sürüm var” der.
- **Yayın**: her başarılı komuttan sonra sunucu Supabase Realtime REST yayınıyla `estate-<channel>` konusuna
  `{event:'v', payload:{v}}` gönderir. Kanal adı odaya özel 18 baytlık rastgele değerdir; yük oyun verisi taşımaz.
- **İstemci** (`useRoom`): kanala abone olur (ayrı, oturumsuz Supabase istemcisi; Deutsch da! girişine dokunmaz);
  ping gelince `state` çeker. Abonelik varken 15 sn, yokken 2,5 sn'de bir yoklar; görünür olma / `online` / `focus`
  olaylarında hemen çeker. Sürümü düşük (geç gelen) yanıtlar yok sayılır.
- **Yeniden bağlanma**: telefon kilidi, sekme kapanması, Wi‑Fi ↔ mobil geçişi sonrası son snapshot yüklenir; kaçan log
  girdileri animasyona eklenir (çok uzunsa doğrudan son duruma atlar). Abonelik oda değişince/ayrılınca kaldırılır (çoğalmaz).
- **Komut tekrarları**: ağ hatasında aynı `commandId` ile en fazla 3 deneme; sunucu bir kez uygular.
- **Eski ekran**: `baseVersion` eskiyse komut güncel durumda yeniden doğrulanır (takas kabulü teklif kimliği + revizyonu,
  teklifler en yüksek tekliften büyük olmak zorunda). Gelecekteki sürüm reddedilir.
- **Kopan oyuncu**: süre sınırı yoktur, sıra kaybedilmez; rakibin ekranında “bağlantı yok” işareti (45 sn sessizlik).
- **Tepkiler**: emoji/hazır mesajlar sunucuda doğrulanır, `react` olayıyla yayınlanır; kalıcı saklanmaz.
