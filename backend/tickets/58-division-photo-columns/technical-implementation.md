# Technical implementation

New migration `20260101009600_division_photo_columns.sql`: `create or replace view public_api.divisions` with `image_path/image_alt/image_position` from the leader's media (`pm`) only, and `division_image_path`, `division_image_alt`, `division_image_position` appended from the division's media (`om`). Same filters as before.

Seed (`backend/seed-assets`, gitignored): `people.sql` adds divisions Early elementary, Upper elementary (under Elementary) and Junior high, Senior high (under High school), sets their leaders, leader titles and the leaders' `division_id`; `academics.sql` puts each grade under its subdivision.
Run `pnpm db:reset`, then `pnpm db:types`.
