# 58 — Division photo columns

## Parent
`tickets/65-division-photos-subdivisions`

## Why
`public_api.divisions.image_*` is `coalesce(division photo, leader photo)`. The site needs them separate.

## End state
`image_*` = the leader's photo only (About chart). New `division_image_path/alt/position` = the division's own photo (Academics). Sunland seed has four subdivisions with leaders and grades under them.

## Builds on
`20260101007600_public_api_academics_structure.sql`

## References
`backend/seed-assets/people/people.sql`, `academics/academics.sql`
