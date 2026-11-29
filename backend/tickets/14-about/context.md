# Ticket 14 — About

## Parent
`tickets/46-about-redesign`

> Rewritten. The earlier plan (parent `tickets/02-content-schema`) is superseded by the parent ticket and the mockup artifact. Migrations use the timestamped naming of the rest of the repo; tests are paused.

## Why this ticket exists
The About page has three ordered lists: reasons families choose the school, a history timeline and guiding principles. The admin board (admin 25) edits them as drafts.

## What you will have at the end
- Migrations `20260101004900_about_tables.sql` and `20260101005000_about_policies.sql`: `about_reasons`, `history_items`, `principles` with the standard parent columns, policies for section `about`.
- `backend/seed-assets/about/about.sql`: the Sunland rows.

## What this builds on
Backend 12 and 13 (same table shape and policy calls), backend 41 and 42 for the registration step that follows in backend 44.

## Key concepts
**`year_label` is text.** History years can be placeholders (`[Year]`), and the design allows that (design system §6.4). The seed keeps `[Year]` as is.

**Rich text is Markdown.** `body_md` follows the Markdown rules in `04_TECHNICAL_DESIGN.md` §9. The DB does not parse Markdown; rendering and sanitising happen in the apps.

**Blank text is rejected by the live tables, not the draft.** The admin creates empty rows in the draft; the `check (trim(...) <> '')` constraints fire at publish, as for admissions.

## Affected files
- `backend/supabase/migrations/20260101004900_about_tables.sql`
- `backend/supabase/migrations/20260101005000_about_policies.sql`
- `backend/seed-assets/about/about.sql`

## References
- `docs/schema.md` §2.9
- `backend/supabase/migrations/20260101004100_admissions_tables.sql`, `20260101004400_academics_tables.sql` (shape), `backend/seed-assets/academics/academics.sql` (seed shape)
- `sunland-website-project/content/sunland-seed.json` (`about.reasons`, `about.history`, `about.principles`)
- `sunland-design-pdfs/01_public-site/04_about.pdf`, `02_public-states/03_about-partial.pdf`
