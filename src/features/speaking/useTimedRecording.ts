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
  const operation = useRef(0);
  const starting = useRef(false);
  const pendingStop = useRef<Promise<TimedResult> | null>(null);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const release = useCallback(() => {
    operation.current += 1;
    starting.current = false;
    clearTimers();
    onAuto.current = null;
    onFrame.current = () => {};
    const active = recording.current;
    recording.current = null;
    if (active) void active.stop().catch(() => {});
    meter.current?.stop();
    meter.current = null;
  }, []);

  useEffect(() => release, [release]);

  async function ensureMic(op: number): Promise<boolean> {
    if (meter.current) return true;
    if (!micSupported()) { setMicError(true); return false; }
    const m = new MicLevelMeter();
    try {
      await m.start((db) => onFrame.current(db));
      // Permission may resolve after navigation/unmount. Never leave that mic open.
      if (op !== operation.current) { m.stop(); return false; }
      meter.current = m;
      setHasMic(true);
      return true;
    } catch {
      m.stop();
      if (op === operation.current) setMicError(true);
      return false;
    }
  }

  const stop = useCallback((): Promise<TimedResult> => {
    if (pendingStop.current) return pendingStop.current;
    const op = operation.current;
    stopping.current = true;
    clearTimers();
    onFrame.current = () => {};
    setVoicedNow(false);
    const durationMs = Date.now() - startedAt.current;
    const metrics = meter.current ? fluencyFromFrames(frames.current, threshold.current) : null;
    const active = recording.current;
    recording.current = null;
    const startTime = startedAt.current;
    pendingStop.current = (async () => {
      const blob = active ? await active.stop().catch(() => null) : null;
      if (op === operation.current) setStatus('idle');
      return { startedAt: startTime, durationMs, metrics, blob: blob?.size ? blob : null };
    })();
    return pendingStop.current;
  }, []);

  function begin(limitS: number, record: boolean) {
    const op = operation.current;
    pendingStop.current = null;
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
        if (op !== operation.current || stopping.current) return;
        void stop().then((r) => { if (op === operation.current) onAuto.current?.(r); });
      }, limitS * 1000),
    );
  }

  /** Kaydı başlatır; süre dolunca onAutoStop sonuçla çağrılır. `record=false` yalnızca ölçer. */
  async function start(limitS: number, onAutoStop: (r: TimedResult) => void, record = true): Promise<void> {
    if (starting.current || status === 'recording' || status === 'calibrating') return;
    starting.current = true;
    const op = ++operation.current;
    setStatus('calibrating');
    onAuto.current = onAutoStop;
    const mic = await ensureMic(op);
    if (op !== operation.current) return;
    starting.current = false;
    if (!mic) {
      begin(limitS, false);
      return;
    }
    setStatus('calibrating');
    const noise: number[] = [];
    onFrame.current = (db) => noise.push(db);
    timers.current.push(
      window.setTimeout(() => {
        if (op !== operation.current) return;
        threshold.current = calibrateThreshold(noise);
        begin(limitS, record);
      }, CALIBRATION_MS),
    );
  }

  return { status, voicedNow, micError, hasMic, start, stop, release, startedAt };
}
