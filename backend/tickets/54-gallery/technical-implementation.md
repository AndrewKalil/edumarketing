# Technical implementation

Latest migration today is `20260101007800_drop_person_division.sql`. New files start at `...7900`. One concern per file. Never edit after merge.

## `20260101007900_gallery_section_key.sql`
`alter type section_key add value if not exists 'gallery';`
Own file: a new enum value cannot be used in the same transaction.

## `20260101008000_media_alt_pending.sql`
1. `alter table media add column alt_pending boolean not null default false;`
2. Replace `media_alt_required` with: bucket is not `images`, or `alt_text is not null`, or `is_decorative`, or `alt_pending`.
3. When alt text or `is_decorative` is set through a draft, publish must also set `alt_pending = false`. A `before update` trigger on `media` clears `alt_pending` when alt text or `is_decorative` is set (draft edits apply as single-field updates through `apply_change`).

## `20260101008100_gallery_categories_table.sql`
Columns: `id uuid pk default gen_random_uuid()`, `school_id uuid not null references schools(id)`, `name text not null` (trimmed, non-empty check), `sort_order int not null default 0`, `archived_at`, `published_at`, plus the standard created/updated audit columns used by `payment_methods`. Unique `(school_id, lower(name))` where `archived_at is null`.

## `20260101008200_gallery_categories_policies.sql`
`select apply_content_policies('gallery_categories','gallery');`

## `20260101008300_gallery_categories_editable.sql`
`insert into editable_tables values ('gallery_categories','section','gallery','id',false,true);`

## `20260101008400_gallery_photos_table.sql`
Columns: `id`, `school_id`, `image_media_id uuid not null references media(id)`, `category_id uuid references gallery_categories(id) on delete set null`, `school_year_id uuid references school_years(id) on delete set null` (null = evergreen), `title text`, `caption text`, `taken_on date`, `home_sort_order int` (null = not pinned; unique per school where not null, as a deferred exclusion constraint so pins can be reordered during one publish), `sort_order`, `archived_at`, `published_at`, audit columns.
- Trigger `gallery_photos_media_school before insert or update ... execute function assert_same_school_media('image_media_id')`.
- Trigger the same way for `category_id` and `school_year_id` if a same-school guard exists for them; if not, add `assert_same_school_gallery_refs()` (own function, same file).
- Deferred constraint trigger `gallery_photos_pin_limit` (after insert or update of `home_sort_order`): raise when a school has more than 5 rows with `home_sort_order is not null and archived_at is null`. The number comes from a SQL constant function `gallery_home_pin_limit()` returning 5. The domain constant `GALLERY_HOME_PIN_LIMIT` mirrors it and a check asserts they match (tests paused, so list it in QA).
- Index `(school_id, school_year_id)`.

## `20260101008500_gallery_photos_policies.sql`
`select apply_content_policies('gallery_photos','gallery');`

## `20260101008600_gallery_photos_editable.sql`
`insert into editable_tables values ('gallery_photos','section','gallery','id',false,true);`

## Alt guard (built in `20260101008400`, no `publish_changes` copy)
A deferred constraint trigger `gallery_photos_alt_complete` on `gallery_photos` raises "Add a description to every gallery photo before publishing" when a live, unarchived photo's media is `alt_pending`. Deferred, so alt text set in the same publish counts. `publish_changes` is not replaced (the ticket's earlier "file_media_id check" does not exist in the current function).

## `20260101008700_public_api_gallery.sql`
- `public_api.gallery_categories`: `id, name, sort_order` for live, unarchived categories.
- `public_api.gallery_photos`: join `media m` and `school_years y`. Rows: live (`published_at is not null`), `archived_at is null`, `m.alt_pending = false`, and (`school_year_id is null` or `y.is_current`). Columns: `id, school_id, title, caption, taken_on, category_id, school_year_id, sort_order, home_sort_order, (home_sort_order is not null) as is_pinned, m.path as image_path, case when m.is_decorative then '' else m.alt_text end as image_alt, m.focal_point as image_position, m.width, m.height`.
- Grant select to `anon` and `authenticated`, as the other views do.

## `20260101008800_rollover_gallery_option.sql`
Replace `start_school_year_to_draft` (from `20260101007000_year_rollover.sql`). New optional `p_options.gallery = { "keep": [uuid], "evergreen": [uuid] }`. Inside the same atomic draft group:
- each id in `keep`: `school_year_id` becomes the new year;
- each id in `evergreen`: `school_year_id` becomes null;
- all other photos of the closing year: unchanged (they leave the public site when the year stops being current).
Reject ids that do not belong to the school. Update `preview_school_year_rollover` to report counts (`gallery_keep`, `gallery_evergreen`, `gallery_left_behind`).

## Docs and types
- `docs/schema.md`: add §2.x Gallery (tables, alt-pending, pin limit, public views, rollover option).
- `pnpm db:types`.

## Local database
`supabase migration up`. Never `db:reset` without asking.
