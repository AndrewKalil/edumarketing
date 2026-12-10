# Technical implementation

## `backend/supabase/migrations/<next>_course_category_style.sql`
Next number after `20260101011100`.
```sql
-- Mirrors CATEGORY_COLOURS in packages/domain/src/academics/categoryStyle.
alter table course_categories
  add column icon   text check (icon ~ '^[A-Za-z0-9]{1,40}$'),
  add column colour text check (colour in (
    'brand', 'accent', 'red', 'orange', 'amber', 'green', 'teal', 'blue', 'indigo', 'purple', 'pink', 'slate'
  ));
```

## `<next+1>_public_api_course_category_style.sql`
`create or replace view` may only append columns, so the two new ones go last.
```sql
create or replace view public_api.course_categories as
select c.id, c.school_id, s.slug as school_slug, c.name, c.sort_order, c.icon, c.colour
from course_categories c
join schools s on s.id = c.school_id and s.is_active
where c.archived_at is null;
```
Grants on the view carry over; confirm with `\dp public_api.course_categories`.

## Docs
`docs/schema.md`, "Academics structure": add `icon`, `colour` to the `course_categories` box and one sentence on null = default.

## Commands
```
supabase migration up
pnpm db:types
pnpm -r typecheck
```
Do not run `pnpm db:reset` without asking.
