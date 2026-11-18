# Ticket 11 — Uniforms

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
The Parent resources page shows uniform guidance by grade group (for example "Pre-K to Grade 3") with a few captioned photos per group. Two small tables: a group and its options.

## What you will have at the end
Migration `0011_uniforms.sql`: `uniform_groups` (parent, standard columns) and `uniform_options` (child, caption + image).

## What this builds on
Tickets 04, 06.

## Key concepts
**Option images need alt text**: guaranteed because the image is a `media` row (ticket 06). A caption is mandatory; an option may exist without an image.

**Ordering.** `sort_order` controls display; reordering is a drag-and-drop "confirm" change in the admin (batch of `sort_order` updates).

## Affected files
- `backend/supabase/migrations/0011_uniforms.sql`
- `backend/supabase/tests/database/0011_uniforms.test.sql`

## References
- `docs/schema.md` §2.9
- `sunland-website-project/supabase/schema.sql` lines 275–296
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.13, §10.3 (uniform publish rule)
- `sunland-design-pdfs/03_admin/18_uniforms.pdf`; `sunland-design-pdfs/01_public-site/09_parent-resources.pdf`
