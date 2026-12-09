# Backend 54 — Gallery tables, alt-pending media, public views

## Parent
`tickets/61-gallery/context.md`

## Why
There is no place to store gallery photos or categories, and `media` requires alt text at insert time, which blocks bulk upload.

## End state
- `section_key` has `gallery`.
- `media.alt_pending` exists. An image needs alt text, or `is_decorative`, or `alt_pending`.
- `gallery_categories` and `gallery_photos` exist as draft-managed content tables (`apply_content_policies`, `editable_tables`).
- At most `GALLERY_HOME_PIN_LIMIT` (5) photos per school are pinned (`home_sort_order` not null), checked at publish.
- `publish_changes` refuses a `gallery_photos` row whose media is still `alt_pending`.
- `public_api.gallery_photos` and `public_api.gallery_categories` expose only live, unarchived, alt-complete photos from the current school year or evergreen.
- `start_school_year_to_draft` accepts `p_options.gallery` (`keep` and `evergreen` photo ids).
- `backend/types/database.types.ts` regenerated.

## Builds on
- `backend/supabase/migrations/20260101000500_media.sql`, `20260101000600_school_identity.sql`, `20260101000800_drafts.sql`
- Payment-methods pattern: `20260101005600` to `20260101005900`
- `20260101002900_publish_skip_discarded_rows.sql` (media check on publish)
- `20260101005300_public_api_core.sql` (media join in views)
- `20260101007000_year_rollover.sql`

## References
- `docs/schema.md` §2.5, §2.11

## Follow-up fix
`20260101008900_effective_value_sees_created_rows.sql`: `effective_value` ignored a row created in the same draft, so setting one of its fields to null was dropped as a no-op (a bulk-uploaded photo could not go back to "Every year" or "No category"). Found while testing admin 89.
