# Sales readiness

Status 2026-12-25. What stands between the app and a paid offer. Not legal advice.

## Done in the code

| Point | State |
|---|---|
| Every A1–C1, English and staff lesson opens and every step renders (390 px and 1440 px) | FIXTURE_PASSED (local build, no real account) |
| New devices start with one neutral profile; no real names or e-mail in the bundle | PLATFORM_BUILD_VERIFIED |
| Songs can be taken out of the product completely with `VITE_SONGS_AUDIO=off` | PLATFORM_BUILD_VERIFIED |
| App fonts served from our own domain (games still use Google Fonts, named in the privacy page) | PLATFORM_BUILD_VERIFIED |
| Las Eders logo in the staff area | PLATFORM_BUILD_VERIFIED |

## Blocks a paid offer: needs the owner

1. **Songs**: 8 commercial recordings with full lyrics, no licence documented. Set `VITE_SONGS_AUDIO=off` in Vercel, or get licences (docs/CONTENT_RIGHTS.md).
2. **Impressum**: postal address missing (`src/pages/Impressum.tsx`); company data once there is a company.
3. **Terms, right of withdrawal, privacy**: no terms exist, the privacy page is marked as a draft. Needs a lawyer.
4. **Price and payment**: neither exists. Decide who pays (hotel or learner), price, period and invoice.
5. **Permissions**: Eder Hotels for the logo; every person in the portrait photos (docs/CONTENT_RIGHTS.md).
6. **Staff data**: data processing agreement with the hotel; works council / employment-law check for the teacher panel (docs/EDER_TEAM.md).
7. **Accounts for a whole team**: custom SMTP; Supabase plan that does not pause; leaked-password protection in Supabase Auth.

## Open in the code

- Colour contrast: axe finds 14 places (24 pages, light and dark) where the accent "Gül" with white or soft backgrounds is below WCAG AA. Fix = a darker accent in `src/lib/theme.ts`; the owner recently asked for a softer one, so this is a design decision.

## Should be checked by people

- German teacher: B1/C1 texts and mock exams. Native speakers: Spanish staff lessons, Pinzgau dialect.
- A real staff member and a real teacher on real phones, from the link to the first test result.
- `npm audit`: `@vercel/blob` needs a major update (3.x) for the remaining `zod` advisory; test the voice archive with it.
