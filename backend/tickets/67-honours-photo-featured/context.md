# Backend 67 — Honours photo, description, featured

## Parent
`tickets/73-section-menus/context.md`

## Why
Honours need a photo, a description and a featured flag so the admin and site can treat them like achievements.

## End state
- New migration adds to `honours`: `description text` (nullable), `image_media_id uuid` (nullable, references media), `is_featured boolean not null default false`.
- A photo must belong to the same school (`assert_same_school_media`).
- At most `HONOURS_FEATURED_MAX = 3` live featured honours per school, deferred constraint trigger at commit, same as achievements.
- `public_api.honours` also returns description, image path, alt text, focal point and is_featured, resolved like `public_api.achievements`.
- Existing rows keep working: all new columns null or false.

## Builds on
`backend/tickets/64-achievements`, `20260101003700_athletics_tables.sql`, `20260101005500_public_api_pages.sql`, `docs/schema.md` §2.11.

Design reference: artifact "Admin section redesign: Athletics, Admissions, About, Settings" (guide only; use existing components and tokens).
