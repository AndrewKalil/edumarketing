# Ticket 08 — Announcements and documents

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
Documents (PDFs: book lists, forms, menus) and announcements (news with optional attachment and expiry). Announcements gain the owner's expiry rule: **optional expiry, defaulting to 30 days after publish when left empty.**

## What you will have at the end
Migration `0008_announcements_documents.sql`:
- `documents` (type, grade, school year, file via media)
- `announcements` (slug, body, `publish_at`, `expires_at`, pinned, image, link, attached document)
- Trigger `set_default_announcement_expiry` and the constant `announcement_default_expiry_days()`
- Slug uniqueness per school
- Section resolution for documents by type (via `document_type_sections`, ticket 06)

## What this builds on
Tickets 04–07.

## Key concepts
**Default expiry.** `expires_at` is optional in the form. If it is null on insert or when `publish_at` changes, the trigger sets `publish_at + 30 days`. The 30 lives in one SQL function; `packages/domain` exports the same constant and a test asserts they are equal. The admin shows the computed date after save with help text: "Optional. If left empty, this announcement expires 30 days after it's published."

**The draft shows the default before publish.** The draft engine (ticket 18) applies the same default when recording an announcement's `publish_at`, so the form shows the date immediately; the trigger here is the safety net for any other writer.

**Documents have two owners.** The `documents` section may create any type; a section editor for `athletics` may create `athletics_form` documents only. That is decided by `document_type_sections` in the draft engine, not by a policy here (live tables have no client write policies).

**Pinned.** Many announcements may be pinned; ordering is pinned first, then newest `publish_at` (view in ticket 19).

## Affected files
- `backend/supabase/migrations/0008_announcements_documents.sql`
- `backend/supabase/tests/database/0008_announcements_documents.test.sql`

## References
- `docs/schema.md` §2.6 (and the expiry note after it)
- `sunland-website-project/supabase/schema.sql` lines 137–175
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.11, §11.4–11.5, §11.10, §9.2
- `sunland-design-pdfs/03_admin/08_announcements-list.pdf`, `09_announcement-edit.pdf`, `14_documents.pdf`
- `sunland-design-pdfs/02_public-states/08`–`12` (announcement states)
