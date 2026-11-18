# Ticket 14 — Technical implementation

- **Audit table** (checked into the ticket during implementation): rows = pages/sections from §6 of the design system, columns = empty / partial / expired / loading / error, each cell linked to the test that proves it.
- **Seeded state fixtures** for Playwright: `e2e/fixtures/states/{empty-school,partial-about,expired-announcement,...}.sql` loaded into the local stack per test (transaction + reset), so each state is checked against the real views.
- **Playwright checks:** for each fixture visit the relevant page and assert the headings/Empty notes present or absent, no console errors, and an axe pass.
- **`DevStatesPage`** (`/__states`, dev only) renders each shared component in each state for visual review next to the PDFs.

## Tests
Unit tests per shared component; Playwright state suite; copy keys all exist (a test imports `copy.ts` and asserts every key referenced in `src` is defined).
