// P1-08: a privacy notice that names every data flow found in the code, marked as a draft
// pending legal review, plus a self-service delete of the learner's cloud backup.
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { setLang } from '@/i18n';
import { getPageMeta as pageMetaFor } from '@/lib/pageMeta';

const del = vi.hoisted(() => ({ calls: [] as unknown[][] }));
vi.mock('@/lib/supabase', () => ({
  supabaseEnabled: true,
  getSupabase: async () => ({
    from: (t: string) => ({
      delete: () => ({ eq: async (col: string, val: string) => (del.calls.push([t, col, val]), { error: null }) }),
    }),
  }),
}));

import Privacy from '@/pages/Privacy';
import { deleteAccountCloud } from '@/lib/accountSync';

afterEach(cleanup);

describe('privacy page', () => {
  it('one h1, draft notice and every processor in TR/DE/EN', async () => {
    for (const [lang, h1, draft] of [
      ['tr', 'Gizlilik bildirimi', /taslak/i],
      ['de', 'Datenschutzerklärung', /Entwurf/],
      ['en', 'Privacy notice', /draft/i],
    ] as const) {
      await setLang(lang);
      render(
        <MemoryRouter>
          <Privacy />
        </MemoryRouter>,
      );
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(h1);
      expect(screen.getAllByText(draft).length).toBeGreaterThan(0);
      for (const name of ['Supabase', 'Microsoft Azure', 'Google Gemini', 'Vercel', 'Google Fonts', 'lrclib.net']) expect(document.body.textContent).toContain(name);
      expect(document.body.textContent).toContain('office@fures.tech');
      cleanup();
    }
    await setLang('tr');
  });

  it('route metadata exists and is indexable', () => {
    expect(pageMetaFor('/datenschutz', 'de').title).toMatch(/Datenschutz/);
    expect(pageMetaFor('/datenschutz', 'de').noindex).toBeFalsy();
  });
});

describe('delete my cloud backup', () => {
  it('deletes only the signed-in user’s rows', async () => {
    await expect(deleteAccountCloud('11111111-2222-3333-4444-555555555555')).resolves.toBe(true);
    expect(del.calls).toEqual([['user_profile_state', 'user_id', '11111111-2222-3333-4444-555555555555']]);
  });
});
