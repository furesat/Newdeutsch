import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/db', async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  saveSettings: vi.fn(async () => {}),
  saveProgress: vi.fn(async () => {}),
  saveProfileLearningSettings: vi.fn(async () => {}),
}));
vi.mock('@/lib/sync', () => ({ triggerSync: vi.fn() }));
import { act, render, screen, waitFor } from '@testing-library/react';
import { __setAuthState } from '@/lib/auth';
import { useStore } from '@/store/useStore';
import { AccountProfileGate, LinkLocalProfiles } from '@/features/auth/AccountProfileGate';


// jsdom has no IndexedDB: switch profiles in memory only.
useStore.setState({
  switchProfile: async (id: string) => {
    useStore.setState((st) => ({ settings: { ...st.settings, activeProfileId: id } }));
  },
});

describe('account profile gate', () => {
  afterEach(() => __setAuthState({ status: 'disabled' }));

  it('a new account gets its own new profile without a choice screen, old local profiles stay unlinked', async () => {
    const before = useStore.getState().settings.profiles.filter((p) => !p.ownerId).map((p) => p.id);
    expect(before.length).toBeGreaterThan(0);
    act(() => __setAuthState({ status: 'signedIn', userId: 'u-new', email: 'neu@example.com' }));
    render(
      <AccountProfileGate>
        <p>app</p>
      </AccountProfileGate>,
    );
    expect(await screen.findByText('app')).toBeTruthy();
    const s = useStore.getState().settings;
    const active = s.profiles.find((p) => p.id === s.activeProfileId);
    expect(active?.ownerId).toBe('u-new');
    expect(before.every((id) => !s.profiles.find((p) => p.id === id)?.ownerId)).toBe(true);
  });

  it('settings card links an old local profile only when asked', async () => {
    act(() => __setAuthState({ status: 'signedIn', userId: 'u-link', email: 'l@example.com' }));
    const local = useStore.getState().settings.profiles.find((p) => !p.ownerId)!;
    render(<LinkLocalProfiles />);
    const btn = (await screen.findAllByRole('button', { name: /Hesabıma bağla/ }))[0];
    act(() => btn.click());
    await waitFor(() => expect(useStore.getState().settings.profiles.find((p) => p.id === local.id)?.ownerId).toBe('u-link'));
    expect(screen.getByText('Bağlandı')).toBeTruthy();
  });
});
