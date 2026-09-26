// Süreli konuşma kaydı: mikrofon izni (bir kez) → 600 ms ortam kalibrasyonu → kayıt +
// VAD çerçeveleri → süre dolunca ya da stop() ile yerel akıcılık metrikleri + ses blob'u.
// Explain It ve Shadow & Rebuild ortak kullanır; ses cihazdan çıkmaz.
import { useCallback, useEffect, useRef, useState } from 'react';
import { fluencyFromFrames, type FluencyMetrics } from '@/lib/fluency';
import { Recording, recorderSupported } from '@/lib/recorder';
import { MicLevelMeter, calibrateThreshold, micSupported } from '@/lib/vad';

export const CALIBRATION_MS = 600;

export interface TimedResult {
  startedAt: number;
  durationMs: number;
  metrics: FluencyMetrics | null;
  blob: Blob | null;
}

export type RecStatus = 'idle' | 'calibrating' | 'recording';

export function useTimedRecording() {
  const [status, setStatus] = useState<RecStatus>('idle');
  const [voicedNow, setVoicedNow] = useState(false);
  const [micError, setMicError] = useState(false);
  const [hasMic, setHasMic] = useState(false);

  const meter = useRef<MicLevelMeter | null>(null);
  const recording = useRef<Recording | null>(null);
  const frames = useRef<number[]>([]);
  const threshold = useRef(-50);
  const onFrame = useRef<(db: number) => void>(() => {});
  const startedAt = useRef(0);
  const timers = useRef<number[]>([]);
  const onAuto = useRef<((r: TimedResult) => void) | null>(null);
  const stopping = useRef(false);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const release = useCallback(() => {
    clearTimers();
    onFrame.current = () => {};
    meter.current?.stop();
    meter.current = null;
  }, []);

  useEffect(() => release, [release]);

  async function ensureMic(): Promise<boolean> {
    if (meter.current) return true;
    if (!micSupported()) return false;
    try {
      const m = new MicLevelMeter();
      await m.start((db) => onFrame.current(db));
      meter.current = m;
      setHasMic(true);
      return true;
    } catch {
      setMicError(true);
      return false;
    }
  }

  const stop = useCallback(async (): Promise<TimedResult> => {
    stopping.current = true;
    clearTimers();
    onFrame.current = () => {};
    setVoicedNow(false);
    setStatus('idle');
    const durationMs = Date.now() - startedAt.current;
    const metrics = meter.current ? fluencyFromFrames(frames.current, threshold.current) : null;
    let blob: Blob | null = null;
    if (recording.current) {
      blob = await recording.current.stop();
      recording.current = null;
      if (!blob.size) blob = null;
    }
    return { startedAt: startedAt.current, durationMs, metrics, blob };
  }, []);

  function begin(limitS: number, record: boolean) {
    const stream = meter.current?.getStream();
    recording.current = null;
    if (record && stream && recorderSupported()) {
      try {
        recording.current = new Recording(stream);
      } catch {
        recording.current = null;
      }
    }
    frames.current = [];
    onFrame.current = (db) => {
      frames.current.push(db);
      setVoicedNow(db >= threshold.current);
    };
    startedAt.current = Date.now();
    stopping.current = false;
    setStatus('recording');
    timers.current.push(
      window.setTimeout(() => {
        void stop().then((r) => onAuto.current?.(r));
      }, limitS * 1000),
    );
  }

  /** Kaydı başlatır; süre dolunca onAutoStop sonuçla çağrılır. `record=false` yalnızca ölçer. */
  async function start(limitS: number, onAutoStop: (r: TimedResult) => void, record = true): Promise<void> {
    onAuto.current = onAutoStop;
    const mic = await ensureMic();
    if (!mic) {
      begin(limitS, false);
      return;
    }
    setStatus('calibrating');
    const noise: number[] = [];
    onFrame.current = (db) => noise.push(db);
    timers.current.push(
      window.setTimeout(() => {
        threshold.current = calibrateThreshold(noise);
        begin(limitS, record);
      }, CALIBRATION_MS),
    );
  }

  return { status, voicedNow, micError, hasMic, start, stop, release, startedAt };
}
