# Ticket 12 — Admissions

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
The Admissions page is four small ordered lists: application steps, key dates, fees and required documents. Each is its own typed table so the DB can validate it and the admin can build a clear form for it.

## What you will have at the end
Migration `0012_admissions.sql`: `admission_steps`, `admission_dates`, `fees`, `required_documents`, all with standard columns, section `admissions`.

## What this builds on
Tickets 04, 06.

## Key concepts
**Why four tables and not one `list_items` table.** One table with a `kind` column is fewer tables but loosely typed (every column nullable, no meaningful constraints). Four tables keep each shape honest and queries obvious. This was an open decision in `docs/schema.md`; the recommendation (separate tables) is what this ticket implements.

**Dates and fees are text on purpose.** "Applications open 1 Feb", "From $4,200 per year", "[to be confirmed]" must be free text. The school may not know exact amounts. Bracketed text is a placeholder the site shows as-is (design system §3.2).

## Affected files
- `backend/supabase/migrations/0012_admissions.sql`
- `backend/supabase/tests/database/0012_admissions.test.sql`

## References
- `docs/schema.md` §2.9
- `sunland-website-project/supabase/schema.sql` lines 298–338
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.6, §11.14, §3.2
- `sunland-website-project/content/sunland-seed.json` (`admissions`)
- `sunland-design-pdfs/01_public-site/06_admissions.pdf`
