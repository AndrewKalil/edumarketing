# Technical implementation

Built as three migrations (`9000` optional text, `9100` auto slug, `9200` alt guard). Latest before this ticket was `...8900`. One concern per file. Never edit after merge.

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

## `20260101009100_announcement_auto_slug.sql` (as built)
`before insert` trigger `announcement_auto_slug` (function `set_default_announcement_slug`): blank or null slug becomes the slugified title, else `post-YYYYMMDD` from `publish_at` (UTC); on collision within the school `-2`, `-3`. `slug` stays `not null`: the draft engine's `apply_change` inserts only the keys present and the before-insert trigger runs before the not-null check. The admin still sends its own slug today; this is the backstop and the path for photo-only posts.
No slugify helper existed in SQL, so the function inlines `regexp_replace(lower(title), '[^a-z0-9]+', '-', 'g')`.

## `20260101009200_announcement_alt_guard.sql` (as built)
Deferred constraint trigger `announcements_alt_complete` (same pattern as `gallery_photos_alt_complete`): "Add a description to the photo before publishing" when a live, unarchived announcement has an `alt_pending` image.

## `public_api.announcements`: no migration
The view selects the columns directly, so `title` and `body_md` become nullable on their own. The alt guard already keeps an undescribed photo from going live, so the view needs no extra filter (the earlier plan to add one was dropped).

## Seed (`seed.dev.sql`)
All existing seed posts are text-only. Added one photo-only post (`post-20261201`, no title or text) that reuses a seeded lunch image by path; it is skipped when that image is not in the database.
