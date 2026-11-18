# Ticket 15 — Page sections

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
Fixed pages (Home, About, Academics, …) have editable text blocks: headings, paragraphs, a photo, buttons, small lists. The handoff used one `page_content` table with a free `data jsonb` column, so nothing was validated and the admin could not know which fields exist. Here the **set of sections is data** (`page_section_definitions`), content is typed columns, and small lists are typed child rows.

## What you will have at the end
Migration `0015_page_sections.sql`:
- `page_section_definitions` (seeded reference table): for each `(page_key, section_key)`, which fields exist, labels, item rules, required fields
- `page_sections` (one row per school per definition) with typed columns
- `page_section_items` (children: quick links, mosaic photos, quote, groups, payment methods)
- Triggers that reject values for fields a definition does not allow and enforce `max_items`

## What this builds on
Tickets 04, 06.

## Key concepts
**Definitions drive both sides.** The admin "Page text" screen renders its form from the definitions (so adding a new block is a data change, not a code change); the database validates against the same table.

**What replaced `data jsonb`.**
| Seed `data` key | Now |
|---|---|
| `lede_paragraphs`, `notes_md` | extra paragraphs go in `body_md` |
| `buttons`, `link` | `cta1_*`, `cta2_*` |
| `subline` | `subheading` |
| `_note`, `note`, `supplier_note`, `price_md`, `facebook_text` | `note_md` |
| `caption` | `caption` |
| `links`, `images`, `groups`, `methods`, `quote`+`quote_source` | `page_section_items` rows |
| `topics` | `school_profiles.contact_topics` (ticket 05) |
| `map_placeholder` | UI copy, lives in web constants, not data |

**Required blocks.** `required_fields` lists fields that must be non-empty for the block to count as complete (design system §6.1 "promised sections"). The admin shows "needs attention"; the DB does not block publishing an incomplete page block (the public site renders the empty-state copy), so this is a reported state, not a constraint.

## Affected files
- `backend/supabase/migrations/0015_page_sections.sql`
- `backend/supabase/tests/database/0015_page_sections.test.sql`

## References
- `docs/schema.md` §2.10
- `sunland-website-project/supabase/schema.sql` lines 400–416
- `sunland-website-project/content/sunland-seed.json` (`page_content`, 39 sections)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.1, §11.17, §13.1
- `sunland-design-pdfs/03_admin/` (Page text is described in design system §11.17; no dedicated PDF)
