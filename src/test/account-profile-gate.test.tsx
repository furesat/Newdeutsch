import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { defaultProgress, defaultProfileLearningSettings, defaultSettings, type Profile } from '@/types/progress';

const pull = vi.fn();
vi.mock('@/lib/db', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  saveSettings: vi.fn(async () => {}),
  saveProgress: vi.fn(async () => {}),
  saveProfileLearningSettings: vi.fn(async () => {}),
  loadProgress: vi.fn(async () => ({ ...defaultProgress })),
  loadProfileLearningSettings: vi.fn(async () => ({ ...defaultProfileLearningSettings })),
  getLocalUpdatedAt: vi.fn(async () => 0),
  importProfileSnapshot: vi.fn(async () => {}),
  exportProfileSnapshot: vi.fn(async (profile: Profile) => ({ profile, progress: { ...defaultProgress }, learning: defaultProfileLearningSettings, cards: [] })),
}));
vi.mock('@/lib/sync', () => ({ triggerSync: vi.fn() }));
vi.mock('@/lib/accountSync', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  pullAccountProfiles: (...a: unknown[]) => pull(...a),
}));

const { __setAuthState } = await import('@/lib/auth');
const { useStore } = await import('@/store/useStore');
const { AccountProfileGate } = await import('@/features/auth/AccountProfileGate');

function renderGate() {
  return render(
    <AccountProfileGate>
      <p>app</p>
    </AccountProfileGate>,
  );
}

function active() {
  const s = useStore.getState().settings;
  return s.profiles.find((p) => p.id === s.activeProfileId);
}

describe('account profile gate', () => {
  beforeEach(() => {
    pull.mockReset();
    useStore.setState({ settings: { ...defaultSettings } });
  });
  afterEach(() => __setAuthState({ status: 'disabled' }));

  it('restores the account profile from the cloud (same e-mail on a new device)', async () => {
    const cloud: Profile = { id: 'p_cloud', name: 'Ayla', email: 'a@example.com', accent: 'teal', createdAt: 1 };
    pull.mockResolvedValue([{ snapshot: { profile: cloud, progress: defaultProgress, learning: defaultProfileLearningSettings, cards: [] }, updatedAt: 5 }]);
    act(() => __setAuthState({ status: 'signedIn', userId: 'u1', email: 'a@example.com' }));
    renderGate();
    expect(await screen.findByText('app')).toBeTruthy();
    expect(active()?.id).toBe('p_cloud');
    expect(active()?.ownerId).toBe('u1');
  });

  it('restoring a profile with answered onboarding skips the onboarding on the new device', async () => {
    const cloud: Profile = { id: 'p_done', name: 'Mert', email: 'm@example.com', accent: 'teal', createdAt: 1 };
    useStore.setState({ settings: { ...defaultSettings, onboarded: false } });
    pull.mockResolvedValue([{ snapshot: { profile: cloud, progress: { ...defaultProgress, xp: 40 }, learning: defaultProfileLearningSettings, cards: [] }, updatedAt: 9 }]);
    act(() => __setAuthState({ status: 'signedIn', userId: 'u4', email: 'm@example.com' }));
    renderGate();
    expect(await screen.findByText('app')).toBeTruthy();
    await waitFor(() => expect(useStore.getState().settings.onboarded).toBe(true));
  });

  it('does not open an empty profile when the cloud cannot be read; retry brings the old one back', async () => {
    const cloud: Profile = { id: 'p_far', name: 'Carmen', email: 'c@example.com', accent: 'teal', createdAt: 1 };
    pull.mockResolvedValueOnce('error').mockResolvedValueOnce('error');
    pull.mockResolvedValue([{ snapshot: { profile: cloud, progress: defaultProgress, learning: defaultProfileLearningSettings, cards: [] }, updatedAt: 5 }]);
    act(() => __setAuthState({ status: 'signedIn', userId: 'u9', email: 'c@example.com' }));
    renderGate();
    expect(await screen.findByRole('alert')).toBeTruthy();
    expect(useStore.getState().settings.profiles.some((p) => p.ownerId === 'u9')).toBe(false);
    fireEvent.click(screen.getByRole('button'));
    expect(await screen.findByText('app')).toBeTruthy();
    expect(active()?.id).toBe('p_far');
  });

  it('links the profile already used on this device instead of creating a second one', async () => {
    pull.mockResolvedValue([]);
    const mine: Profile = { id: 'p_mine', name: 'Deniz', email: '', accent: 'blue', createdAt: 2 };
    useStore.setState({ settings: { ...defaultSettings, profiles: [...defaultSettings.profiles, mine], activeProfileId: 'p_mine' } });
    act(() => __setAuthState({ status: 'signedIn', userId: 'u2', email: 'd@example.com' }));
    renderGate();
    expect(await screen.findByText('app')).toBeTruthy();
    expect(active()?.id).toBe('p_mine');
    expect(active()?.ownerId).toBe('u2');
    expect(useStore.getState().settings.profiles).toHaveLength(defaultSettings.profiles.length + 1);
  });

  it('a brand-new account gets its own profile; unused sample profiles are never linked', async () => {
    pull.mockResolvedValue([]);
    act(() => __setAuthState({ status: 'signedIn', userId: 'u3', email: 'neu.mensch@example.com' }));
    renderGate();
    expect(await screen.findByText('app')).toBeTruthy();
    const p = active();
    expect(p?.ownerId).toBe('u3');
    expect(defaultSettings.profiles.some((d) => d.id === p?.id)).toBe(false);
    await waitFor(() => expect(useStore.getState().settings.profiles.filter((x) => x.ownerId === 'u3')).toHaveLength(1));
  });
});
