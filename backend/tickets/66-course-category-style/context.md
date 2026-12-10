# Backend 66 — Course category icon and colour

## Parent
`tickets/72-courses-page/context.md`

## Why
The site shows each subject area as a tile with an icon and a colour that staff choose. Both belong to the category row so they are drafted, reviewed and published like its name.

## End state
- `course_categories.icon text null`: the icon's name from the domain list (for example `FlaskConical`). Check: matches `^[A-Za-z0-9]{1,40}$` when not null. The DB does **not** enumerate icons: the list grows without migrations and the site falls back to the default icon for an unknown name.
- `course_categories.colour text null`: one of the 12 swatch keys. Check constraint lists them, mirroring `CategoryColour` in `packages/domain` (domain 31).
- Both nullable; null means "default" (`BookOpen`, `brand`) and is resolved by the apps, not by the DB.
- `public_api.course_categories` returns `icon` and `colour` as the last two columns.
- Existing rows, policies and the draft/publish path keep working: `record_change()` and `publish_changes()` already carry any column of an editable table; verify with a draft change that sets both and a publish.

## Rules
- Named constant: the colour list exists once in SQL (check constraint) and once in domain; a comment in each names the other.
- One concern per migration; never edit after merge.

## Builds on
`backend/supabase/migrations/20260101007300_grades_courses_tables.sql`, `20260101007600_public_api_academics_structure.sql` (view definition), `docs/schema.md` "Academics structure".
