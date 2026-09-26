// Tarayıcı ses kaydı (MediaRecorder). Kayıtlar yalnızca cihazda (IndexedDB) tutulur.

export function recorderSupported(): boolean {
  return typeof window !== 'undefined' && typeof (window as unknown as { MediaRecorder?: unknown }).MediaRecorder === 'function';
}

/** Cihazın desteklediği sıkıştırılmış biçim (iOS Safari: mp4, diğerleri: webm/opus). */
export function pickMimeType(): string | undefined {
  if (!recorderSupported()) return undefined;
  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
  return candidates.find((t) => MediaRecorder.isTypeSupported?.(t));
}

export class Recording {
  private rec: MediaRecorder;
  private chunks: Blob[] = [];
  readonly mimeType: string;

  constructor(stream: MediaStream) {
    const mimeType = pickMimeType();
    this.rec = mimeType ? new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 32_000 }) : new MediaRecorder(stream);
    this.mimeType = this.rec.mimeType || mimeType || 'audio/webm';
    this.rec.ondataavailable = (e) => {
      if (e.data?.size) this.chunks.push(e.data);
    };
    this.rec.start();
  }

  stop(): Promise<Blob> {
    return new Promise((resolve) => {
      if (this.rec.state === 'inactive') return resolve(new Blob(this.chunks, { type: this.mimeType }));
      this.rec.onstop = () => resolve(new Blob(this.chunks, { type: this.mimeType }));
      this.rec.stop();
    });
  }
}
