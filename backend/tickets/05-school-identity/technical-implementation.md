# Ticket 05 — Technical implementation

## `0006_school_identity.sql`

```sql
create extension if not exists btree_gist;

create function stamp_singleton() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  new.updated_by := current_actor();
  return new;
end $$;

create function apply_singleton_policies(p_table regclass, p_section section_key default null)
returns void language plpgsql as $$
declare v_name text := (select relname from pg_class where oid = p_table);
begin
  execute format('alter table %s enable row level security', p_table);
  execute format('create policy %I on %s for select to authenticated using (is_member(school_id))',
                 v_name || '_member_read', p_table);
  execute format('create trigger stamp before insert or update on %s
                  for each row execute function stamp_singleton()', p_table);
end $$;

create table school_profiles (
  school_id        uuid primary key references schools(id) on delete cascade,
  motto            text,
  tagline          text,                       -- Sunland calls this its "watchword"
  athletics_name   text,                       -- "Stingers"
  address          text,
  phone            text,
  email            text,
  office_hours     text,
  facebook_url     text check (facebook_url is null or facebook_url ~ '^https?://'),
  map_embed_url    text check (map_embed_url is null or map_embed_url ~ '^https://'),
  contact_topics   text[] not null default array['Admissions','Fees and payment','Athletics','Something else'],
  updated_at       timestamptz not null default now(),
  updated_by       uuid references auth.users(id)
);

create table school_branding (
  school_id            uuid primary key references schools(id) on delete cascade,
  brand_primary        text not null check (brand_primary ~* '^#[0-9a-f]{6}$'),
  brand_accent         text check (brand_accent is null or brand_accent ~* '^#[0-9a-f]{6}$'),
  theme_overrides      jsonb not null default '{}' check (jsonb_typeof(theme_overrides) = 'object'),
  theme_tokens         jsonb not null default '{}' check (jsonb_typeof(theme_tokens) = 'object'),
  crest_media_id       uuid references media(id) on delete set null,
  wordmark_line1       text not null,
  wordmark_line2       text,
  share_image_media_id uuid references media(id) on delete set null,
  updated_at           timestamptz not null default now(),
  updated_by           uuid references auth.users(id)
);

create table school_years (
  id               uuid primary key default gen_random_uuid(),
  school_id        uuid not null references schools(id) on delete cascade,
  label            text not null,                      -- '2026–27'
  starts_on        date not null,
  ends_on          date not null,
  is_current       boolean not null default false,
  theme_text       text,                               -- 'Equipped for every good work.'
  theme_reference  text,                               -- '2 Timothy 3:17'
  hero_media_id    uuid references media(id) on delete set null,
  sort_order       int not null default 0,
  archived_at      timestamptz,
  published_at     timestamptz,
  created_at       timestamptz not null default now(),
  created_by       uuid references auth.users(id),
  updated_at       timestamptz not null default now(),
  updated_by       uuid references auth.users(id),
  unique (school_id, label),
  constraint year_dates check (ends_on > starts_on),
  constraint years_no_overlap exclude using gist (
    school_id with =, daterange(starts_on, ends_on, '[]') with &&) where (archived_at is null)
);
create unique index school_years_one_current on school_years (school_id) where is_current;

select apply_singleton_policies('school_profiles');
select apply_singleton_policies('school_branding');
select apply_content_policies('school_years', 'pages');
```
Activity section for `school_years` uses `'pages'` as the closest existing section; `school_profiles` and `school_branding` log no activity (singleton) unless you extend `log_activity` to accept `row_id = school_id`. Decision for this ticket: add an activity trigger for singletons that writes `row_id = school_id` and `section = null`.

## Helpers
```sql
-- Derive the label for a date when a school has no current year (August to July)
create function school_year_label_for(p_date date) returns text
language sql immutable as $$
  select case when extract(month from p_date) >= 8
    then extract(year from p_date)::int || '–' || right((extract(year from p_date)::int + 1)::text, 2)
    else (extract(year from p_date)::int - 1) || '–' || right(extract(year from p_date)::int::text, 2)
  end $$;

create view current_school_year with (security_invoker = true) as
select y.* from school_years y where y.is_current;
```
The en-dash in labels matches the seed (`2026–27`). Keep the character consistent in SQL, domain and tests.

## Tests (`0006_school_identity.test.sql`)
- Two current years for one school → unique violation
- Overlapping year ranges → exclusion violation; archived year may overlap
- Bad hex colour rejected; `theme_tokens` as an array rejected
- `school_year_label_for('2026-08-01')` = `2026–27`; `('2027-07-31')` = `2026–27`; `('2027-08-01')` = `2027–28`
- Member of A cannot read school B's profile/branding; anon cannot read any of the three tables

## Implementation notes
- File: `20260101000600_school_identity.sql`. Needs the media table, so media (ticket 06) is migration `000500`, before this one.
- `apply_singleton_policies` also attaches the singleton activity trigger (see ticket 04 notes).
- `assert_same_school_media` triggers are attached to `school_branding` (crest, share image) and `school_years` (hero).
