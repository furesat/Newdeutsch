import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defaultProgress, defaultSettings } from '@/types/progress';
import { setLang } from '@/i18n';

// Codex #259: submitting the speaking module during a recording must keep that recording.
const rec = { status: 'idle' as 'idle' | 'recording', stop: vi.fn(), start: vi.fn(), release: vi.fn() };
vi.mock('@/features/speaking/useTimedRecording', () => ({
  useTimedRecording: () => ({ ...rec, micError: false, voicedNow: false, hasMic: true, startedAt: 0 }),
}));
vi.mock('@/lib/db', () => ({
  saveProgress: vi.fn(async () => {}),
  saveSettings: vi.fn(async () => {}),
  saveProfileLearningSettings: vi.fn(async () => {}),
  pickProfileLearningSettings: vi.fn(),
  loadProgress: vi.fn(),
  loadSettings: vi.fn(),
  loadProfileLearningSettings: vi.fn(),
  resetAll: vi.fn(),
  setActiveProfileId: vi.fn(),
  deleteProfileData: vi.fn(),
  updateMistakes: vi.fn(async () => ({ items: [] })),
}));
vi.mock('@/lib/sync', () => ({
  triggerSync: vi.fn(),
  reconcileOnStartup: vi.fn(),
}));
vi.mock('@/features/music/MusicPlayer', () => ({
  useMusicPlayer: () => ({ controls: { pause: vi.fn() } }),
}));
vi.mock('@/lib/tts', () => ({ stopSpeaking: vi.fn() }));
vi.mock('@/features/goethe/audio', () => ({
  playGoethe: vi.fn(async (_text, _azure, _signal, onStart) => {
    onStart?.();
  }),
}));
vi.mock('@/features/mistakes/mistakeSource', () => ({
  recordMistake: vi.fn(),
}));
import { useStore } from '@/store/useStore';
import GoetheB1 from '@/features/goethe/GoetheB1';

afterEach(cleanup);
beforeEach(async () => {
  await setLang('tr');
  vi.spyOn(window, 'confirm').mockReturnValue(true);
  URL.createObjectURL = vi.fn(() => 'blob:clip');
  URL.revokeObjectURL = vi.fn();
  rec.status = 'idle';
  rec.release.mockClear();
  rec.stop.mockClear();
  rec.start.mockImplementation(async () => { rec.status = 'recording'; });
  rec.stop.mockImplementation(async () => {
    rec.status = 'idle';
    return { startedAt: 0, durationMs: 1000, metrics: null, blob: new Blob(['voice']) };
  });
  useStore.setState({
    progress: structuredClone(defaultProgress),
    settings: { ...defaultSettings, activeProfileId: 'p_default', useAzureVoice: false },
    hydrated: true,
    celebrations: [],
  });
});

describe('B1 speaking recording on submission', () => {
  it('keeps the answer that is still being recorded when the module is submitted', async () => {
    const view = render(
      <MemoryRouter>
        <GoetheB1 profileId="p_default" />
      </MemoryRouter>,
    );
    fireEvent.click(within(screen.getByRole('group', { name: 'Deneme 1' })).getByRole('button', { name: 'Süresiz pratik başlat' }));
    fireEvent.click(screen.getByRole('tab', { name: /Sprechen/ }));
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Sesimi kaydet' }));
    });
    view.rerender(
      <MemoryRouter>
        <GoetheB1 profileId="p_default" />
      </MemoryRouter>,
    );
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Modülü teslim et' }));
    });
    expect(rec.stop).toHaveBeenCalled();
    expect(screen.getByLabelText('Sesimi kaydet · 1')).toBeTruthy();
    // The microphone is released once the last recording is kept.
    expect(rec.release).toHaveBeenCalled();
    expect(rec.release.mock.invocationCallOrder[0]).toBeGreaterThan(rec.stop.mock.invocationCallOrder[0]);
  });
});
