# Backend 64 — Achievements table

## Parent
`tickets/71-achievements/context.md`

## Why
Academics needs a place for achievements that staff edit as drafts and the public site reads once published, the way Athletics honours work.

## End state
- `achievements` table: `id`, `school_id`, `year_label`, `title`, `description` (nullable), `image_media_id` (nullable), `is_featured`, `sort_order`, `archived_at`, `published_at`, audit columns. Same shape as `honours` plus the three new columns.
- Section **academics**: `apply_content_policies('achievements', 'academics')`, registered in `editable_tables` (`has_archive = true`).
- A photo must belong to the same school (`assert_same_school_media`).
- At most **3 live featured** achievements per school, checked at commit by a deferred constraint trigger (swapping which one is featured is two draft changes, as with the team coach rule).
- `public_api.achievements` returns live rows (not archived) of active schools, with image path, alt text and focal point resolved like `public_api.teams`.
- Featured achievements with no photo are allowed; the site shows them in the ledger only.

## Rules
- `year_label` and `title` must not be blank (check constraints).
- Named constant `ACHIEVEMENTS_FEATURED_MAX = 3`; the domain package mirrors it (domain 30).
- One concern per migration file; never edit after merge.

## Builds on
`20260101003700_athletics_tables.sql` (honours), `20260101003800_athletics_policies.sql`, `20260101003900_athletics_editable_tables.sql`, the `public_api.teams` view in `20260101005500_public_api_pages.sql`, `docs/schema.md` §2.11.
