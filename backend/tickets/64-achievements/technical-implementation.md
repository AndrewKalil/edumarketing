# Technical implementation

## `backend/supabase/migrations/<next>_achievements_table.sql`
```sql
create table achievements (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  year_label      text not null check (trim(year_label) <> ''),
  title           text not null check (trim(title) <> ''),
  description     text,
  image_media_id  uuid references media(id) on delete set null,
  is_featured     boolean not null default false,
  sort_order      int not null default 0,
  archived_at     timestamptz,
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  created_by      uuid references auth.users(id),
  updated_at      timestamptz not null default now(),
  updated_by      uuid references auth.users(id)
);
create index on achievements (school_id, sort_order);
```

## `<next+1>_achievements_policies.sql`
- `select apply_content_policies('achievements', 'academics');`
- `create trigger achievements_media_school before insert or update on achievements for each row execute function assert_same_school_media('image_media_id');`
- `assert_achievements_featured_max()` plus `create constraint trigger featured_max after insert or update on achievements deferrable initially deferred for each row execute function ...`: raise `23514` (constraint `featured_max`) when `count(*) filter (where is_featured and archived_at is null)` for the school exceeds 3.

## `<next+2>_achievements_editable_tables.sql`
```sql
insert into editable_tables (table_name, permission, section, key_column, is_child, has_archive)
values ('achievements', 'section', 'academics', 'id', false, true);
```

## `<next+3>_public_api_achievements.sql`
```sql
create view public_api.achievements as
select a.id, a.school_id, s.slug as school_slug, a.year_label, a.title, a.description, a.is_featured, a.sort_order,
       m.path as image_path, case when m.is_decorative then '' else m.alt_text end as image_alt,
       m.focal_point as image_position
from achievements a
join schools s on s.id = a.school_id and s.is_active
left join media m on m.id = a.image_media_id
where a.archived_at is null;
grant select on public_api.achievements to anon, authenticated;
```

## Commands
```
supabase migration up
pnpm db:types
pnpm -r typecheck
```
Do not run `pnpm db:reset` without asking. Use the next free migration numbers after `20260101010600`.
