# Sales readiness

Status 2026-12-25. Not legal advice.

**Owner decision (2026-12-25): no paid sale for now.** The app is internal; Eder Hotels may use it if they want to. Priority is a staff area (`/eder`) the hotel can start with, so price, payment, terms of sale and an offer page wait until the owner brings up selling.

## Before the hotel uses it (free of charge too)

1. The hotel agrees to the logo, and to how staff learning data is handled (docs/EDER_TEAM.md: teacher panel, works council).
2. The hotel confirms opening times and alcohol rules in the staff lessons.
3. One real staff member and one real teacher go from the link to the first test result on their own phones.
4. Songs: a free offer does not replace a licence. The staff link does not need them; `VITE_SONGS_AUDIO=off` removes them (owner decides).
5. Impressum address and the draft privacy page: the site is public, so this does not depend on selling.
6. Custom SMTP before a whole team signs up by e-mail.

## Done in the code

| Point | State |
|---|---|
| Every A1–C1, English and staff lesson opens and every step renders (390 px and 1440 px) | FIXTURE_PASSED (local build, no real account) |
| New devices start with one neutral profile; no real names or e-mail in the bundle | PLATFORM_BUILD_VERIFIED |
| Songs can be taken out of the product completely with `VITE_SONGS_AUDIO=off` | PLATFORM_BUILD_VERIFIED |
| App fonts served from our own domain (games still use Google Fonts, named in the privacy page) | PLATFORM_BUILD_VERIFIED |
| Las Eders logo in the staff area | PLATFORM_BUILD_VERIFIED |

## Only when it is sold (points 1, 2, 5, 6, 7 also matter for hotel use, see above)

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
