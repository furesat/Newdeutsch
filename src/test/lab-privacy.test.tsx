import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

const rec = vi.hoisted(() => ({ count: 3, bytes: 2 * 1024 * 1024 }));
vi.mock('@/lib/db', () => ({
  getRecordingStats: vi.fn(async () => ({ ...rec })),
  deleteAllRecordings: vi.fn(async () => {
    const n = rec.count;
    rec.count = 0;
    rec.bytes = 0;
    return n;
  }),
}));

import { LabPrivacyCard, formatBytes } from '@/features/speaking/LabPrivacyCard';
import { getAccessStatus, isAiDisabled, setAiDisabled } from '@/lib/labAi';

afterEach(() => {
  setAiDisabled(false);
  vi.unstubAllGlobals();
});

describe('Speaking Lab gizlilik', () => {
  it('AI anahtarı cihazda kapanır; erişim durumu AI yüzeylerini gizler ama yetkiyi korur', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(JSON.stringify({ configured: true, aiConfigured: true, liveConfigured: true, authorized: true }))),
    );
    const onAiChange = vi.fn();
    render(<LabPrivacyCard onAiChange={onAiChange} />);
    const sw = screen.getByRole('switch', { name: 'AI özellikleri' });
    expect(sw).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(sw);
    expect(sw).toHaveAttribute('aria-checked', 'false');
    expect(isAiDisabled()).toBe(true);
    expect(onAiChange).toHaveBeenCalledWith(true);
    expect(await getAccessStatus()).toEqual({ configured: true, open: false, aiConfigured: false, liveConfigured: false, speechConfigured: false, authorized: true, disabled: true });
  });

  it('kayıt özetini gösterir; iki adımlı onayla hepsini siler', async () => {
    render(<LabPrivacyCard />);
    expect(await screen.findByText(/3 kayıt, 2,0 MB/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Tüm kayıtları sil' }));
    fireEvent.click(screen.getByRole('button', { name: 'Evet, hepsini sil' }));
    await waitFor(() => expect(screen.getByText('3 kayıt silindi.')).toBeInTheDocument());
    expect(screen.getByRole('button', { name: 'Tüm kayıtları sil' })).toBeDisabled();
  });

  it('boyut biçimi', () => {
    expect(formatBytes(512 * 1024)).toBe('512 KB');
    expect(formatBytes(1.5 * 1024 * 1024)).toBe('1,5 MB');
  });
});
