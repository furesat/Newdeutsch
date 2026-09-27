import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';

const mic = vi.hoisted(() => ({ start: vi.fn(async () => {}), stop: vi.fn() }));
const recorder = vi.hoisted(() => ({ stop: vi.fn(async () => new Blob(['audio'])), created: vi.fn() }));
vi.mock('@/lib/vad', async (original) => ({
  ...(await original<typeof import('@/lib/vad')>()),
  micSupported: () => true,
  MicLevelMeter: class { start = mic.start; stop = mic.stop; getStream() { return {}; } },
}));
vi.mock('@/lib/recorder', () => ({
  recorderSupported: () => true,
  Recording: class { constructor() { recorder.created(); } stop = recorder.stop; },
}));
import { CALIBRATION_MS, useTimedRecording } from '@/features/speaking/useTimedRecording';

beforeEach(() => { vi.useFakeTimers(); vi.clearAllMocks(); });
afterEach(() => vi.useRealTimers());

describe('Recording lifecycle', () => {
  it('releases permission that resolves after leaving the exercise', async () => {
    let grant!: () => void;
    mic.start.mockImplementationOnce(() => new Promise<void>((resolve) => { grant = resolve; }));
    const { result, unmount } = renderHook(() => useTimedRecording());
    let pending!: Promise<void>;
    act(() => { pending = result.current.start(120, vi.fn()); });
    unmount();
    await act(async () => { grant(); await pending; });
    expect(mic.stop).toHaveBeenCalledTimes(1);
    expect(recorder.created).not.toHaveBeenCalled();
  });

  it('stops an active recorder and microphone on navigation; does not auto-complete later', async () => {
    const done = vi.fn();
    const { result, unmount } = renderHook(() => useTimedRecording());
    await act(async () => { await result.current.start(120, done); });
    act(() => vi.advanceTimersByTime(CALIBRATION_MS));
    expect(result.current.status).toBe('recording');
    unmount();
    await act(async () => { vi.advanceTimersByTime(120000); });
    expect(mic.stop).toHaveBeenCalledTimes(1);
    expect(recorder.stop).toHaveBeenCalledTimes(1);
    expect(done).not.toHaveBeenCalled();
  });

  it('shares the stop result for simultaneous manual and timed stop requests', async () => {
    const { result } = renderHook(() => useTimedRecording());
    await act(async () => { await result.current.start(120, vi.fn()); });
    act(() => vi.advanceTimersByTime(CALIBRATION_MS));
    await act(async () => {
      const first = result.current.stop();
      const second = result.current.stop();
      expect(first).toBe(second);
      expect((await first).blob?.size).toBeGreaterThan(0);
    });
    expect(recorder.stop).toHaveBeenCalledTimes(1);
  });
});
