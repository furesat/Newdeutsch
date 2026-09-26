// Gespräch Live tarayıcı katmanı: kısıtlı ephemeral token ile Gemini Live WebSocket'e
// doğrudan bağlanır, mikrofonu 16 kHz PCM16 olarak akıtır, gelen 24 kHz sesi sırayla çalar.
// Model söz kesmeyi (interrupted) bildirince çalan ses hemen durur.
import {
  INPUT_RATE,
  OUTPUT_RATE,
  base64ToPcm16,
  downsample,
  floatToPcm16,
  parseServerMessage,
  pcm16ToBase64,
  pcm16ToFloat,
  type LiveEvent,
} from './liveAudio';

const WS_URL = 'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContentConstrained';

// Mikrofon örneklerini ana iş parçacığına aktaran küçük AudioWorklet (satır içi, ek dosya yok).
const WORKLET = `class P extends AudioWorkletProcessor{process(i){const c=i[0]&&i[0][0];if(c)this.port.postMessage(c.slice(0));return true}}registerProcessor('lab-pcm',P);`;

export interface LiveHandlers {
  onReady: () => void;
  onEvent: (ev: LiveEvent) => void;
  onClose: (reason: 'ended' | 'error') => void;
}

export class LiveConversation {
  private ws: WebSocket | null = null;
  private ctx: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private node: AudioNode | null = null;
  private playing: AudioBufferSourceNode[] = [];
  private playhead = 0;
  private ready = false;
  private closed = false;

  constructor(private handlers: LiveHandlers) {}

  /** Kullanıcı dokunuşu içinde çağrılmalı (iOS ses kilidi). */
  async start(token: string, model: string): Promise<void> {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new Ctor();
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 },
    });

    // SDK ile aynı biçim: token (auth_tokens/…) olduğu gibi eklenir.
    this.ws = new WebSocket(`${WS_URL}?access_token=${token}`);
    this.ws.onopen = () => this.ws?.send(JSON.stringify({ setup: { model } }));
    this.ws.onmessage = (e) => void this.onMessage(e.data);
    this.ws.onerror = () => this.finish('error');
    this.ws.onclose = () => this.finish(this.ready ? 'ended' : 'error');

    await this.startMic();
  }

  private async startMic(): Promise<void> {
    if (!this.ctx || !this.stream) return;
    const source = this.ctx.createMediaStreamSource(this.stream);
    const rate = this.ctx.sampleRate;
    const send = (samples: Float32Array) => {
      if (!this.ready || this.ws?.readyState !== WebSocket.OPEN) return;
      const pcm = floatToPcm16(downsample(samples, rate, INPUT_RATE));
      this.ws.send(JSON.stringify({ realtimeInput: { audio: { mimeType: `audio/pcm;rate=${INPUT_RATE}`, data: pcm16ToBase64(pcm) } } }));
    };
    try {
      const url = URL.createObjectURL(new Blob([WORKLET], { type: 'application/javascript' }));
      await this.ctx.audioWorklet.addModule(url);
      URL.revokeObjectURL(url);
      const node = new AudioWorkletNode(this.ctx, 'lab-pcm');
      // ~128 örneklik çerçeveleri ~100 ms'lik paketlerde topla (ağ yükünü azaltır).
      let buf: Float32Array[] = [];
      let n = 0;
      node.port.onmessage = (e: MessageEvent<Float32Array>) => {
        buf.push(e.data);
        n += e.data.length;
        if (n >= rate / 10) {
          const all = new Float32Array(n);
          let o = 0;
          for (const b of buf) {
            all.set(b, o);
            o += b.length;
          }
          buf = [];
          n = 0;
          send(all);
        }
      };
      source.connect(node);
      this.node = node;
    } catch {
      // Eski tarayıcı: ScriptProcessor yedeği.
      const sp = this.ctx.createScriptProcessor(4096, 1, 1);
      sp.onaudioprocess = (e) => send(new Float32Array(e.inputBuffer.getChannelData(0)));
      source.connect(sp);
      sp.connect(this.ctx.destination);
      this.node = sp;
    }
  }

  private async onMessage(data: unknown): Promise<void> {
    const text = typeof data === 'string' ? data : data instanceof Blob ? await data.text() : '';
    let raw: unknown = null;
    try {
      raw = JSON.parse(text);
    } catch {
      return;
    }
    const ev = parseServerMessage(raw);
    if (ev.setupComplete && !this.ready) {
      this.ready = true;
      this.handlers.onReady();
    }
    if (ev.interrupted) this.stopPlayback();
    for (const a of ev.audio ?? []) this.play(a);
    if (ev.goAway) this.stop();
    this.handlers.onEvent(ev);
  }

  private play(b64: string): void {
    if (!this.ctx) return;
    const samples = pcm16ToFloat(base64ToPcm16(b64));
    if (!samples.length) return;
    const buffer = this.ctx.createBuffer(1, samples.length, OUTPUT_RATE);
    buffer.getChannelData(0).set(samples);
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(this.ctx.destination);
    const at = Math.max(this.ctx.currentTime + 0.02, this.playhead);
    src.start(at);
    this.playhead = at + buffer.duration;
    src.onended = () => {
      this.playing = this.playing.filter((s) => s !== src);
    };
    this.playing.push(src);
  }

  private stopPlayback(): void {
    for (const s of this.playing) {
      try {
        s.stop();
      } catch {
        // zaten durmuş
      }
    }
    this.playing = [];
    this.playhead = 0;
  }

  /** Model konuşurken çalıyor mu (arayüz göstergesi). */
  isSpeaking(): boolean {
    return !!this.ctx && this.playhead > this.ctx.currentTime;
  }

  stop(): void {
    this.finish('ended');
  }

  private finish(reason: 'ended' | 'error'): void {
    if (this.closed) return;
    this.closed = true;
    this.stopPlayback();
    this.node?.disconnect();
    this.stream?.getTracks().forEach((t) => t.stop());
    if (this.ws && this.ws.readyState <= WebSocket.OPEN) this.ws.close();
    void this.ctx?.close().catch(() => {});
    this.handlers.onClose(reason);
  }
}

export function liveSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof WebSocket === 'function' &&
    !!navigator.mediaDevices?.getUserMedia &&
    typeof (window.AudioContext ?? (window as unknown as { webkitAudioContext?: unknown }).webkitAudioContext) === 'function'
  );
}
