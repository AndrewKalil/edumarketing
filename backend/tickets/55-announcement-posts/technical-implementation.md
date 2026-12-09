# Technical implementation

Latest migration today is `20260101008900_effective_value_sees_created_rows.sql`. New files start at `...9000`. One concern per file. Never edit after merge.

## `20260101009000_announcements_optional_text.sql`
```sql
alter table announcements alter column title drop not null;
alter table announcements alter column body_md drop not null;
alter table announcements drop constraint announcements_title_check;
alter table announcements drop constraint announcements_body_md_check;
alter table announcements add constraint announcements_title_not_blank
  check (title is null or trim(title) <> '');
alter table announcements add constraint announcements_body_not_blank
  check (body_md is null or trim(body_md) <> '');
alter table announcements add constraint announcements_has_content
  check (title is not null or body_md is not null or image_media_id is not null);
```
Check the real constraint names first (`\d announcements`); Postgres names unnamed column checks `<table>_<column>_check`.

## `20260101009100_announcement_auto_slug.sql`
`before insert` trigger `announcement_auto_slug` (own function `set_default_announcement_slug`): when `new.slug` is null or blank, set it to `slugified(title)` if a title exists, else `'post-' || to_char(new.publish_at at time zone 'UTC','YYYYMMDD') || '-' || left(new.id::text, 6)`. On collision within the school append `-2`, `-3`. Make `slug` accept null on insert by dropping `not null` only if the draft engine cannot send a value (verify `apply_change` first); otherwise keep `not null` since a before-insert trigger runs before the check.
Reuse an existing slugify helper if one exists (`grep -rn slug backend/supabase/migrations`); do not add a second.

## `20260101009200_public_api_announcement_posts.sql`
`create or replace view public_api.announcements` with the same columns as `20260101005300_public_api_core.sql` (title and body_md now nullable), plus nothing else. Keep the filters (`archived_at is null`, `publish_at <= now()`, not expired). Also change the `image_alt` join so a photo-only post with an `alt_pending` image is hidden: add `and not (a.title is null and a.body_md is null and m.alt_pending)`.
Order is the site's job (`is_pinned desc, publish_at desc`).

## Publish guard for photo-only posts
A deferred constraint trigger `announcements_alt_complete` (same pattern as `gallery_photos_alt_complete`): raise "Add a description to the photo before publishing" when a live, unarchived announcement has an `alt_pending` image. Deferred so alt text set in the same publish counts.

## Seed
`backend/supabase/seed.sql`: add one photo-only announcement (with a seed photo and alt text) and one text-only announcement so the feed shows all three post kinds. Text in `[square brackets]` stays a placeholder the school confirms.
