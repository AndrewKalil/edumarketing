# Ticket 14 — About

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
The About page has three ordered lists: reasons families choose the school, a history timeline and guiding principles.

## What you will have at the end
Migration `0014_about.sql`: `about_reasons`, `history_items`, `principles`, standard columns, section `about`.

## What this builds on
Tickets 04, 06.

## Key concepts
**`year_label` is text.** History years can be placeholders ("[year to confirm]"), and the design allows that (design system §6.4).

**Rich text is Markdown.** `body_md` follows the Markdown rules in `04_TECHNICAL_DESIGN.md` §9 (paragraphs, bold, italic, links, lists, `###`/`####`). The DB does not parse Markdown; rendering and sanitising happen in the apps.

## Affected files
- `backend/supabase/migrations/0014_about.sql`
- `backend/supabase/tests/database/0014_about.test.sql`

## References
- `docs/schema.md` §2.9
- `sunland-website-project/supabase/schema.sql` lines 368–398
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.4, §11.16
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §9
- `sunland-design-pdfs/01_public-site/04_about.pdf`, `02_public-states/03_about-partial.pdf`
