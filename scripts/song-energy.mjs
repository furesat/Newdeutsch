// Şarkı enerji zarfları: public/songs/<slug>.mp3 → public/songs/energy/<slug>.json
// Tarayıcıda (Chromium) OfflineAudioContext ile çözülür; 3 bant (bas/orta/tiz) RMS, 20 kare/sn, 0–255 → base64.
// Çalıştırma: npx vite preview --port 4173 açıkken `node scripts/song-energy.mjs` (playwright-core gerekir).
// Çalma sırasında ses analiz edilmez (iOS arka plan sesi korunur); görselleştirici bu dosyaları okur.
import { chromium } from 'playwright-core';
import fs from 'node:fs';

const FPS = 20;
const base = process.env.BASE_URL || 'http://localhost:4173';
const exe = process.env.CHROME || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const slugs = fs.readdirSync('public/songs').filter((f) => f.endsWith('.mp3')).map((f) => f.replace(/\.mp3$/, ''));
const b = await chromium.launch({ executablePath: exe, args: ['--no-sandbox'] });
const p = await b.newPage();
await p.goto(base + '/robots.txt');
for (const slug of slugs) {
  const out = await p.evaluate(
    async ({ slug, FPS }) => {
      const buf = await (await fetch(`/songs/${slug}.mp3`)).arrayBuffer();
      const tmp = new OfflineAudioContext(1, 1, 44100);
      const audio = await tmp.decodeAudioData(buf);
      const bands = [
        ['lowpass', 180],
        ['bandpass', 1200],
        ['highpass', 4000],
      ];
      const res = {};
      for (const [type, f] of bands) {
        const ctx = new OfflineAudioContext(1, audio.length, audio.sampleRate);
        const src = ctx.createBufferSource();
        src.buffer = audio;
        const bq = ctx.createBiquadFilter();
        bq.type = type;
        bq.frequency.value = f;
        src.connect(bq).connect(ctx.destination);
        src.start();
        const r = await ctx.startRendering();
        const d = r.getChannelData(0);
        const hop = Math.floor(r.sampleRate / FPS);
        const n = Math.floor(d.length / hop);
        const rms = new Float32Array(n);
        let max = 1e-6;
        for (let i = 0; i < n; i++) {
          let s = 0;
          for (let j = i * hop; j < (i + 1) * hop; j++) s += d[j] * d[j];
          rms[i] = Math.sqrt(s / hop);
          if (rms[i] > max) max = rms[i];
        }
        // 95. yüzdelik ile normalize (tek tük tepeler ölçeği bozmasın).
        const sorted = Array.from(rms).sort((a, b) => a - b);
        const ref = Math.max(sorted[Math.floor(sorted.length * 0.95)] || max, 1e-6);
        const bytes = new Uint8Array(n);
        for (let i = 0; i < n; i++) bytes[i] = Math.min(255, Math.round((rms[i] / ref) * 230));
        let bin = '';
        for (const x of bytes) bin += String.fromCharCode(x);
        res[type === 'lowpass' ? 'low' : type === 'bandpass' ? 'mid' : 'high'] = btoa(bin);
      }
      return { fps: FPS, duration: audio.duration, ...res };
    },
    { slug, FPS },
  );
  fs.writeFileSync(`public/songs/energy/${slug}.json`, JSON.stringify(out));
  console.log(slug, Math.round(out.duration) + 's', (JSON.stringify(out).length / 1024).toFixed(1) + 'KB');
}
await b.close();
