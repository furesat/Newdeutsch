import type { CapacitorConfig } from '@capacitor/cli';

// iOS kabuğu (kişisel kullanım). Web içeriği canlı Vercel sitesinden yüklenir:
// /api/* aynı origin'de kalır (lab_access cookie SameSite=Strict çalışır) ve
// web güncellemeleri yeniden derleme gerektirmez. Ayrıntılar: docs/IOS_APP.md
const serverUrl = process.env.CAP_SERVER_URL || 'https://newdeutsch.vercel.app';

const config: CapacitorConfig = {
  // Apple hesabınızda çakışırsa değiştirin (Xcode → Signing & Capabilities).
  appId: 'com.deutschweg.app',
  appName: 'DeutschWeg',
  webDir: 'dist',
  // Uzak site yüklenirken beyaz flaş olmasın (uygulama koyu arka planı).
  backgroundColor: '#15151F',
  server: {
    url: serverUrl,
    cleartext: false,
  },
  ios: {
    contentInset: 'never',
    // Service worker (offline önbellek) WKWebView'da yalnızca App-Bound Domains ile çalışır;
    // Info.plist → WKAppBoundDomains ile birlikte açık.
    limitsNavigationsToAppBoundDomains: true,
  },
};

export default config;
