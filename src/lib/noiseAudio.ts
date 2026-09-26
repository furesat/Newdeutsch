// Lobby Noise tarayıcı ses katmanı: Azure TTS konuşmasını tampon olarak indirir,
// gürültüyle kontrollü SNR'de karıştırıp çalar. Web Speech burada kullanılamaz
// (speechSynthesis Web Audio'ya yönlendirilemez → SNR ölçülemez).
import { mixBabble, noiseGainForSnr, pinkNoise, rms } from './noise';

/** Babble ve misafir sesleri için Azure nöral sesleri (güncel liste Azure dokümanından to verify). */
export const LOBBY_VOICES = ['de-AT-IngridNeural', 'de-AT-JonasNeural', 'de-DE-KatjaNeural', 'de-DE-ConradNeural'];

const SPEECH_TARGET_RMS = 0.08;
const NOISE_LEAD_S = 0.8;
const NOISE_TAIL_S = 0.6;
const NOISE_SECONDS = 8;

function ttsUrl(text: string, voice: string): string {
  const params = new URLSearchParams({ text, voice, rate: '1' });
  return `/api/tts?${params.toString()}`;
}

export class LobbyAudio {
  private ctx: AudioContext;
  private noise: Float32Array | null = null;
  private sources: AudioScheduledSourceNode[] = [];

  constructor() {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new Ctor();
  }

  /** Kullanıcı dokunuşu içinde çağrılmalı (iOS ses kilidi). */
  async resume(): Promise<void> {
    if (this.ctx.state === 'suspended') await this.ctx.resume();
  }

  async loadSpeech(text: string, voice: string): Promise<AudioBuffer> {
    const res = await fetch(ttsUrl(text, voice));
    if (!res.ok) throw new Error(`tts ${res.status}`);
    return this.ctx.decodeAudioData(await res.arrayBuffer());
  }

  /** Kalabalık uğultusu: 4 farklı sesten ilgisiz cümleler + biraz pembe gürültü. Başarısızsa yalnızca pembe gürültü. */
  async prepareNoise(babbleTexts: string[]): Promise<'babble' | 'pink'> {
    const length = Math.round(this.ctx.sampleRate * NOISE_SECONDS);
    const pink = pinkNoise(length);
    try {
      const voices = await Promise.all(
        babbleTexts.slice(0, LOBBY_VOICES.length).map((t, i) => this.loadSpeech(t, LOBBY_VOICES[i]).then((b) => b.getChannelData(0))),
      );
      const offsets = voices.map((v) => Math.floor(Math.random() * Math.max(1, v.length)));
      const babble = mixBabble(voices, length, offsets);
      for (let i = 0; i < length; i++) babble[i] += pink[i] * 0.3;
      this.noise = babble;
      return 'babble';
    } catch {
      this.noise = pink;
      return 'pink';
    }
  }

  /** Konuşmayı istenen SNR'de gürültüyle çalar; bitince onEnd. */
  play(speech: AudioBuffer, snrDb: number, onEnd: () => void): void {
    this.stop();
    const noiseData = this.noise ?? pinkNoise(Math.round(this.ctx.sampleRate * NOISE_SECONDS));
    const speechRms = rms(speech.getChannelData(0)) || 1e-6;
    const noiseRms = rms(noiseData) || 1e-6;
    const speechGain = SPEECH_TARGET_RMS / speechRms;
    const noiseGain = noiseGainForSnr(SPEECH_TARGET_RMS, noiseRms, snrDb);

    const noiseBuf = this.ctx.createBuffer(1, noiseData.length, this.ctx.sampleRate);
    noiseBuf.getChannelData(0).set(noiseData);

    const comp = this.ctx.createDynamicsCompressor(); // kırpmayı önler
    comp.connect(this.ctx.destination);

    const n = this.ctx.createBufferSource();
    n.buffer = noiseBuf;
    n.loop = true;
    const ng = this.ctx.createGain();
    ng.gain.value = noiseGain;
    n.connect(ng).connect(comp);

    const s = this.ctx.createBufferSource();
    s.buffer = speech;
    const sg = this.ctx.createGain();
    sg.gain.value = speechGain;
    s.connect(sg).connect(comp);

    const t = this.ctx.currentTime + 0.05;
    n.start(t);
    s.start(t + NOISE_LEAD_S);
    const end = t + NOISE_LEAD_S + speech.duration + NOISE_TAIL_S;
    n.stop(end);
    n.onended = () => onEnd();
    this.sources = [n, s];
  }

  stop(): void {
    for (const src of this.sources) {
      src.onended = null;
      try {
        src.stop();
      } catch {
        // zaten durmuş
      }
    }
    this.sources = [];
  }

  close(): void {
    this.stop();
    void this.ctx.close().catch(() => {});
  }
}

export function webAudioSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof (window.AudioContext ?? (window as unknown as { webkitAudioContext?: unknown }).webkitAudioContext) === 'function'
  );
}
