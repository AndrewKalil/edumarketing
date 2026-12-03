# Backend 49 — Payment methods

## Parent

`tickets/51-payment-methods`

## Why

The payment rows need a home in the database so staff can edit them through the draft engine and the public site can read them.

## End state

- `payment_methods` table with the standard content columns, policies under section `admissions`, registered in `editable_tables` with archive support.
- `public_api.payment_methods` view, readable by anon, archived rows and inactive schools excluded.
- A local `pnpm db:reset` gives Sunland the three payment rows and the four admissions lists.
- `database.types.ts` regenerated; `docs/schema.md` lists the table.

## Builds on

Backend 12, 41 and 47.

## References

- `backend/supabase/migrations/20260101004100_admissions_tables.sql` to `…004300…`
- `backend/supabase/migrations/20260101005500_public_api_pages.sql`
- `backend/seed-assets/about/about.sql` (seed shape)
- `sunland-website-project/content/sunland-seed.json` (`admissions`, `page_content`)
- `docs/schema.md` §2.9
