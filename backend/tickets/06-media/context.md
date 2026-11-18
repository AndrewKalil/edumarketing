# Ticket 06 — Media

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
The handoff repeated `image_path / image_alt / image_position` on a dozen tables. One `media` table replaces them: alt text, focal point, size and owner live in one place, every content table just points at it (`*_media_id`), and "storage used" is one `sum()`.

## What you will have at the end
Migration **`0005_media.sql`** (runs before identity):
- `media` table with image/document rules and the alt-text constraint
- `document_type_sections` lookup (which section owns which document type)
- RLS: members read; uploaders insert; changes to alt/focal point go through drafts
- A `school_storage_usage(school)` function for the dashboard bar

## What this builds on
Tickets 02–04.

## Key concepts
**Uploads bypass drafts; meaning does not.** A file upload and its `media` row are created immediately (the file must exist before the draft can reference it). The row is invisible to visitors until a published row points to it, because `public_api` joins media through content, never lists it directly. Orphaned media is cleaned by a job (ticket 28).

**Alt text is enforced here.** An image row must have `alt_text` or `is_decorative = true`. The admin asks for the alt text in the same step as the upload (ticket `apps/admin/14-image-field-upload`), so an image never exists without it.

**Editing alt text of a live image is content**, so `alt_text`, `is_decorative` and `focal_point` are registered in `editable_fields` (ticket 17) and change through drafts. Inserting a new media row is not.

**Who may insert.** Any member who can edit at least one section (`can_edit_any`). Path must start with the school id.

## Affected files
- `backend/supabase/migrations/0005_media.sql`
- `backend/supabase/tests/database/0005_media.test.sql`

## References
- `docs/schema.md` §2.5, §2.12 (image upload flow)
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.5
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §8.7–8.8 (image and file fields), §12.4 (storage limits), §9.2 (document types by section)
- `sunland-design-pdfs/03_admin/15_file-and-image-field-states.pdf`
