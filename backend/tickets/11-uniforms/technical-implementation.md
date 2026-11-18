# Ticket 11 — Technical implementation

## `0011_uniforms.sql`

```sql
create table uniform_groups (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  label         text not null check (trim(label) <> ''),      -- 'Pre-K to Grade 3'
  rules_md      text,
  sort_order    int not null default 0,
  archived_at   timestamptz, published_at timestamptz,
  created_at    timestamptz not null default now(), created_by uuid references auth.users(id),
  updated_at    timestamptz not null default now(), updated_by uuid references auth.users(id)
);

create table uniform_options (
  id              uuid primary key default gen_random_uuid(),
  school_id       uuid not null references schools(id) on delete cascade,
  group_id        uuid not null references uniform_groups(id) on delete cascade,
  caption         text not null check (trim(caption) <> ''),
  image_media_id  uuid references media(id) on delete set null,
  sort_order      int not null default 0
);
create index on uniform_options (group_id, sort_order);

create trigger uniform_options_media_school before insert or update on uniform_options
  for each row execute function assert_same_school_media('image_media_id');

create function assert_uniform_option_school() returns trigger language plpgsql as $$
begin
  if not exists (select 1 from uniform_groups where id = new.group_id and school_id = new.school_id) then
    raise exception 'Option belongs to a group of another school' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger uniform_options_group_school before insert or update on uniform_options
  for each row execute function assert_uniform_option_school();

select apply_content_policies('uniform_groups', 'uniforms');
select apply_child_policies('uniform_options', 'uniforms');
```

## Tests
- Empty/blank `label` or `caption` rejected
- Option in another school's group rejected; option with another school's media rejected
- Deleting a group cascades to its options
- Member of A cannot read B's groups; authenticated writes denied
