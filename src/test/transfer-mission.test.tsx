import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { defaultLearnerModel } from '@/lib/labModel';
import { PRACTICE_COPY as copy } from '@/content/speaking/practiceCopy';

const state = vi.hoisted(() => ({ settings: { activeProfileId: 'furkan' }, saves: [] as { profileId: string; transfer: unknown }[] }));
vi.mock('@/store/useStore', () => ({ useStore: (select: (s: typeof state) => unknown) => select(state) }));
vi.mock('@/lib/db', () => ({
  loadLabModel: vi.fn(async (profileId: string) => ({
    ...defaultLearnerModel(), ...(profileId === 'furkan' ? { transfer: { taskId: 'real-wifi', plannedAt: 1 } } : {}),
  })),
  saveLabTransfer: vi.fn(async (transfer: unknown, profileId: string) => { state.saves.push({ profileId, transfer }); }),
}));
import { saveLabTransfer } from '@/lib/db';
import { TransferMission } from '@/features/speaking/TransferMission';

beforeEach(() => { state.settings.activeProfileId = 'furkan'; state.saves.length = 0; vi.clearAllMocks(); });
describe('Voluntary real-life transfer', () => {
  it('keeps self-reports in the initiating profile and clears the previous profile from the screen', async () => {
    const { rerender } = render(<TransferMission />);
    fireEvent.click(await screen.findByRole('button', { name: copy.used.tr }));
    await waitFor(() => expect(state.saves).toEqual([{ profileId: 'furkan', transfer: { taskId: 'real-wifi', plannedAt: 1, outcome: 'used' } }]));
    expect(await screen.findByText(copy.success.tr)).toBeInTheDocument();
    state.settings.activeProfileId = 'gulben';
    rerender(<TransferMission />);
    expect(screen.queryByText(copy.success.tr)).not.toBeInTheDocument();
    expect(screen.queryByText(copy.plan.tr)).not.toBeInTheDocument();
  });

  it('does not report a failed save as completed, and allows a retry', async () => {
    vi.mocked(saveLabTransfer).mockRejectedValueOnce(new Error('storage unavailable'));
    render(<TransferMission taskId="real-nature" />);
    const save = await screen.findByRole('button', { name: copy.save.tr });
    fireEvent.click(save);
    expect(await screen.findByRole('alert')).toHaveTextContent(copy.saveError.tr);
    expect(screen.queryByText(copy.success.tr)).not.toBeInTheDocument();
    fireEvent.click(save);
    expect(await screen.findByText(copy.saved.tr)).toBeInTheDocument();
    expect(state.saves[0].profileId).toBe('furkan');
  });
});
