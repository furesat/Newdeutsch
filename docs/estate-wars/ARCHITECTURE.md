# Mimari

```
estate-wars.html ─► src/estate-main.tsx ─► EstateWarsApp (kendi giriş noktası, kendi CSS'i)
                      (vercel.json: /private/estate-wars/* → estate-wars.html)
src/App.tsx: aynı yollar uygulama kabuğundan açılırsa (geliştirme sunucusu, eski service worker)
             oturum/profil/düzen olmadan EstateWarsApp'i lazy yükler.

src/features/estate-wars/
  engine/      saf TypeScript kurallar (I/O yok) — istemci ve sunucu ortak
    types.ts     durum, faz, eylem, log tipleri
    board.ts     40 kare, ekonomi, ipotek hesapları
    cards.ts     32 özgün kart
    rules.ts     kira, inşaat/satış/ipotek kontrolleri, servet, tasfiye değeri
    engine.ts    applyAction(state, seat, action, rng, now) → yeni durum (RuleError fırlatır)
    view.ts      oyuncuya gösterilen görünüm (deste sırası gizli)
  server/      sunucu servisi (Vercel'den bağımsız): create/join/peek/state/command/invite/react
    service.ts   kimlik, CAS döngüsü, idempotency, ping
    store.ts     depolama sözleşmesi + MemoryStore (yerel/test)
    supabaseStore.ts  Supabase RPC + Realtime yayın
  realtime/    tarayıcı: api.ts (fetch + cihaz oturumları), useRoom.ts (senkron kancası)
  animations/  useAnimations.ts — log girdilerinden zar/piyon/para/kart zaman çizelgesi
  audio/       sound.ts — sentezlenmiş efektler (dosya/lisans yok)
  ui/          Board, Dice, Deed, ActionPanel, Manage (mülk/portföy), Trade, Sheet, Screens, Game, estate.css
  tests/       motor, ekonomi, servis, kabuk testleri
api/estate.ts  Vercel fonksiyonu: ortamı okur, servisi SupabaseStore ile çalıştırır
scripts/estate-local-server.mjs  dist + bellek içi API (yalnız yerel)
scripts/estate-e2e.mjs           iki tarayıcılı uçtan uca maç
```

## Durum makinesi (`GameState.phase`)

| Faz | Kim ne yapabilir |
|---|---|
| `lobby` | SET_READY, START (iki oyuncu hazırken) |
| `awaitRoll` | Sıradaki: ROLL; hapisteyse PAY_JAIL / USE_JAIL_CARD / ROLL. Herkes: BUILD, SELL, MORTGAGE, UNMORTGAGE, takas |
| `buy` | Sıradaki: BUY / DECLINE. Herkes: SELL / MORTGAGE (para bulmak için) |
| `auction` | Çekilmemiş herkes: BID / PASS_AUCTION. Herkes: SELL / MORTGAGE |
| `debt` | Borçlu: PAY_DEBT, (gerçekten ödeyemiyorsa) BANKRUPT. Herkes: SELL / MORTGAGE, takas kabulü |
| `postRoll` | Sıradaki: çiftse ROLL, değilse END_TURN. Herkes: yönetim + takas |
| `over` | Hiçbir eylem |

Her zaman: PROPOSE/ACCEPT/REJECT/CANCEL_TRADE (kabul `awaitRoll|postRoll|debt`), RESIGN, MORTGAGE_CHOICE.
`debt.then` (afterMove / jailMove / resume) borç ödendikten sonra oyunun nereden süreceğini taşır.

## Bir komutun yolu

1. Telefon `POST /api/estate {action:'command', roomId, token, baseVersion, commandId, move}` gönderir.
2. Sunucu token hash'iyle koltuğu bulur, snapshot'ı yükler, `applyAction` ile kuralı uygular.
3. `estate_commit` (satır kilidi + `version` CAS + komut kimliği tekilliği) tek işlemde yazar, olayları kaydeder.
4. Çakışma olursa güncel durum üzerine yeniden uygulanır (en fazla 4 kez); kural artık geçmiyorsa 422.
5. Realtime kanalına `{v}` pingi gider; iki telefon da `state` çekip animasyonları log'dan oynatır.

Animasyonlar durumu etkilemez: kuyruk bitince ekran her zaman sunucu durumuna oturur; 30+ girdilik birikim (uzun kopukluk)
adım adım oynatılmaz.
