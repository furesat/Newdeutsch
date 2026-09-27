# iOS uygulaması (kişisel kullanım)

Web sürümü aynen kalır. iOS uygulaması, canlı siteyi (`https://newdeutsch.vercel.app`) yükleyen
bir Capacitor kabuğudur. Böylece:

- Vercel'e her deploy, uygulamaya da anında gelir (yeniden derleme gerekmez).
- `/api/*` (TTS, Gemini, erişim kodu cookie'si) aynı origin'de çalışır; kod değişikliği yok.
- Veriler (Dexie/IndexedDB) uygulamanın kendi alanında tutulur, Safari/PWA verisinden ayrıdır.
  Geçişte: Ayarlar → yedek dışa aktar (Safari) → uygulamada içe aktar.

Uygulamayı yeniden derlemek yalnızca `ios/` veya `capacitor.config.ts` değişince gerekir.

## İlk kurulum (Mac)

1. Xcode'u kur (App Store), bir kez açıp ek bileşenleri yükle.
2. Repo'yu klonla, `npm install`.
3. `npm run ios:sync` (web build + `cap sync ios`).
4. `npm run ios:open` → Xcode açılır.
5. Xcode → **App** target → **Signing & Capabilities**:
   - Team: Apple ID'n (Xcode → Settings → Accounts'tan ekle; ücretsiz hesap yeter).
   - Bundle Identifier çakışırsa değiştir (ör. `com.<adın>.deutschweg`); `capacitor.config.ts`
     içindeki `appId` ile aynı tutman önerilir.
6. iPhone'u kabloyla bağla, üstten cihazı seç, ▶ Run.
7. iPhone'da ilk sefer: Ayarlar → Genel → VPN ve Cihaz Yönetimi → geliştiriciye güven.
   iOS 16+ için ayrıca Ayarlar → Gizlilik ve Güvenlik → **Geliştirici Modu** açık olmalı.

## Ücretsiz Apple ID sınırları

- İmza 7 gün geçerli: haftada bir telefonu bağlayıp tekrar ▶ Run (veriler silinmez).
- Aynı anda en fazla 3 kendi uygulaman.
- TestFlight/App Store yok. 99 $/yıl Apple Developer Program ile TestFlight dahili test
  (inceleme yok, build 90 gün) kullanılabilir.

## Ayarlar

- `CAP_SERVER_URL` (isteğe bağlı): kabuğun açacağı site. Varsayılan `https://newdeutsch.vercel.app`.
  Örn. önizleme: `CAP_SERVER_URL="https://example.vercel.app" npx cap sync ios`.
  Başka alan adı kullanırsan `ios/App/App/Info.plist` → `WKAppBoundDomains` listesine de ekle
  (App-Bound Domains service worker/offline önbellek için gerekli).
- Info.plist izin metinleri: mikrofon, konuşma tanıma. Yalnızca dikey yön.

## Bilinen sınırlar (bu faz)

- İnternet olmadan ilk açılış çalışmaz; service worker önbelleği iOS cihazda doğrulanmalı (to verify).
- Ekran kilitlenince ses/kayıt durur (arka plan sesi sonraki faz).
- Mikrofon izninin her açılışta sorulup sorulmadığı cihazda doğrulanmalı (to verify).
- App Store'a gönderim hedeflenmiyor (uzak URL kabukları genelde reddedilir).

## Sonraki fazlar

1. Arka plan sesi + kilit ekranı kontrolleri, yerel bildirimler (SRS hatırlatma).
2. Apple Speech ile cihaz üstü Almanca tanıma (telaffuz, transkript).
3. Paylaş menüsünden "Bugün takıldım" (App Groups gerekebilir → ücretli hesap).
