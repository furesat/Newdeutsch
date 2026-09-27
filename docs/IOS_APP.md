# iOS uygulaması (kişisel kullanım)

Web sürümü aynen kalır. iOS uygulaması, canlı siteyi (`https://newdeutsch.vercel.app`) yükleyen
bir Capacitor kabuğudur. Böylece:

- Vercel'e her deploy, uygulamaya da anında gelir (yeniden derleme gerekmez).
- `/api/*` (TTS, Gemini, erişim kodu cookie'si) aynı origin'de çalışır; kod değişikliği yok.
- Veriler (Dexie/IndexedDB) uygulamanın kendi alanında tutulur, Safari/PWA verisinden ayrıdır.
  Geçişte: Ayarlar → yedek dışa aktar (Safari) → uygulamada içe aktar.

Uygulamayı yeniden derlemek yalnızca `ios/` veya `capacitor.config.ts` değişince gerekir.

Native eklenti eklenince (ör. `@capacitor/local-notifications`) Mac'te `npm install && npm run ios:sync`
sonra Xcode'da yeniden ▶ Run gerekir. Web tarafı (ör. Ayarlar → Bildirimler) ise ancak main'e merge +
Vercel deploy sonrası uygulamada görünür.

## ✅ Yapılacaklar listesi (kullanıcı)

Evde, sırayla:

1. **PR + merge:** `claude/iphone-app-conversion-kjr5d9` → main (Claude'a "PR aç" de). Vercel deploy'u
   bitince web tarafı (Bildirimler, Apple Speech, kilit ekranı, çentik düzeltmesi) uygulamaya da gelir.
2. **Mac hazırlığı:** Xcode (App Store) kur, bir kez aç. Xcode → Settings → Accounts → Apple ID ekle.
3. **Derle:** `git clone` (ya da `git pull`) → `npm install` → `npm run ios:sync` → `npm run ios:open`.
4. **Xcode:** App target → Signing & Capabilities → Team = Apple ID'n. Bundle ID hata verirse
   `com.<adın>.deutschweg` yap.
5. **iPhone:** kabloyla bağla → Ayarlar → Gizlilik ve Güvenlik → Geliştirici Modu aç (yeniden başlar) →
   Xcode'da cihazı seç → ▶ Run → iPhone'da Ayarlar → Genel → VPN ve Cihaz Yönetimi → güven.
6. **Veri taşı:** Safari'deki DeutschWeg → Ayarlar → yedek dışa aktar → uygulamada içe aktar.
7. **Dene ve Claude'a söyle:**
   - [ ] Üstte içerik saat/pil yazısının altına girmiyor mu? Koyu/açık temada saat yazısı okunuyor mu?
   - [ ] Mikrofon izni: bir kez mi soruluyor, her açılışta mı?
   - [ ] Ders telaffuz puanı (Apple tanıma) çalışıyor mu?
   - [ ] Tanımadan sonra ses hoparlörden normal seviyede mi?
   - [ ] Ayarlar → Bildirimler aç, saati 2 dk sonraya kur, uygulamayı kapat → bildirim geliyor mu,
         dokununca Tekrar ekranı açılıyor mu?
   - [ ] Şarkı çalarken ekranı kilitle → ses sürüyor mu, kilit ekranında kontroller var mı?
   - [ ] Sessiz tuşu açıkken ses çıkıyor mu?
   - [ ] Sprechen: kayıt (Explain It), Gespräch Live çalışıyor mu?
   - [ ] Sekmeye dokununca / doğru-yanlış cevapta titreşim var mı? Kenardan kaydırınca geri gidiyor mu?
   - [ ] Açılışta beyaz flaş yerine koyu ekran + logo mu?
   - [ ] Cam görünüm akıcı mı (kaydırırken takılma var mı)? Halkalar tekrar/ders/konuşmadan sonra doluyor mu?
   - [ ] Uçak modunda uygulama açılıyor mu?
8. **Her 7 günde bir** (ücretsiz hesap): telefonu bağla → Xcode ▶ Run.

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
- Arka plan sesi: `UIBackgroundModes: audio` + `AVAudioSession` `.playback` (AppDelegate). Sessiz tuşu
  açıkken de ses çalar; ekran kilitlenince medya sesinin sürmesi cihazda doğrulanmalı (to verify).
- Günlük hatırlatma (yalnız uygulamada): Ayarlar → Bildirimler. Yerel bildirim, sunucu yok; uygulama
  arka plana geçerken önümüzdeki 3 gün için o saatteki vadesi gelen kart sayısıyla yeniden planlanır.
  Web sürümünde bu bölüm görünmez. Tercih cihazda: localStorage `deutschweg:ios-reminder`.
- Konuşma tanıma (yalnız uygulamada): `@capgo/capacitor-speech-recognition` (Apple SFSpeechRecognizer,
  de-AT/de-DE). `listenOnce`/`recognitionSupported` (src/lib/tts.ts) uygulamada otomatik bunu kullanır →
  derslerdeki telaffuz puanı, Sprechen mikrofon kontrolü, şarkı/sınav konuşma adımları. 1,5 sn sessizlik
  veya 10 sn sonra biter. Cihaz üstü mü sunucu mu Apple'a bağlı (varsayılan yol; to verify).
- Eklenti kontrolü: web deploy'u eski iOS derlemesine de ulaşır; native özellikler yalnız eklenti o
  derlemede varsa (`hasNativePlugin`) görünür/çalışır, yoksa web davranışına düşer.

## Bilinen sınırlar (bu faz)

- İnternet olmadan ilk açılış çalışmaz; service worker önbelleği iOS cihazda doğrulanmalı (to verify).
- Arka planda mikrofon kaydı hedeflenmiyor (yalnız oynatma).
- Mikrofon: iOS sistem izni bir kez sorulur; web görünümü düzeyindeki istek Capacitor tarafından otomatik verilir
  (`WebViewDelegationHandler` → `.grant`). Cihazda yine de bak.
- App Store'a gönderim hedeflenmiyor (uzak URL kabukları genelde reddedilir).

## Sonraki fazlar

1. ✅ Arka plan sesi + yerel bildirimler (SRS hatırlatma); bildirime dokununca `/review`; şarkılarda kilit ekranı/Denetim Merkezi kontrolleri (Media Session, web'de de çalışır).
2. ✅ Apple Speech ile Almanca tanıma (telaffuz). Uzun kayıtların transkripti (Explain It) henüz yok.
3. ✅ Çentik/durum çubuğu: `env(safe-area-inset-top)` (body, sticky başlıklar, üst şerit; tarayıcıda 0).
4. ✅ Durum çubuğu yazı rengi uygulama temasını izler (`@capacitor/status-bar`, `src/lib/nativeStatusBar.ts`).
5. ✅ Premium his (faz A): `html.native` katmanı — SF Pro sistem fontu, dokunsal titreşim (sekme, doğru/yanlış,
   SRS puanı, başarı), kartlarda basma efekti, uzun basışta sistem menüsü yok, kenardan kaydırarak geri
   (`AppViewController`), marka açılış ekranı + beyaz flaş yok, uygulamada "çevrimdışı hazır" toast'u yok.
6. ✅ Cam tasarımı faz 1 (koyu tema): renkli bulanık zemin, cam kartlar, 5 sekmeli yüzen çubuk, "Bugün" ekranı
   Fitness halkaları (Tekrar / Ders / Sprechen 5 dk). Tasarım: https://claude.ai/artifact/T8pEu9jz4CD1BhzBenrCU8
   ✅ Cam faz 2: Sprechen — büyük cam mikrofon, süre çipleri, modül ızgarası.
   ✅ Cam faz 3: Tekrar (büyük cam kart, renkli puan hapları), Müfredat satırları, beyaz birincil düğmeler.
   ✅ Cam faz 4: alttan açılan sayfalar (kelime menüsü, profil), cam yapışkan başlıklar/şarkı oynatıcı, açık tema
   Cam varyantı (pastel zemin, beyaz cam, koyu hap düğme).
   Açık: büyük başlığın kaydırınca küçülmesi, sayfa geçiş animasyonu (cihaz testinden sonra).
   Premium görünüm (eski plan): büyük başlık → kaydırınca küçülen iOS başlığı, sayfa geçiş animasyonu,
   alttan açılan sayfa (sheet) modallar, sekme çubuğu sadeleştirme (7 → 5, kullanıcı kararı).
7. Widget + Kısayollar/Siri (faz C, açık): Swift hedefleri + App Groups (ücretli hesap).
8. Paylaş menüsünden "Bugün takıldım" (App Groups gerekebilir → ücretli hesap).
