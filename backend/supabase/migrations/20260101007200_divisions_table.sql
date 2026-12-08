-- Ticket 52-academics-structure. How a school is led, as a tree.

create table divisions (
  id                uuid primary key default gen_random_uuid(),
  school_id         uuid not null references schools(id) on delete cascade,
  -- Deferrable: a draft may create a new parent and re-point a child in one publish.
  parent_id         uuid references divisions(id) on delete restrict deferrable initially deferred,
  name              text not null check (trim(name) <> ''),
  leader_title      text check (leader_title is null or trim(leader_title) <> ''),
  leader_person_id  uuid references people(id) on delete set null,
  image_media_id    uuid references media(id) on delete set null,  -- overrides the leader's photo on About
  description       text,
  show_on_site      boolean not null default true,
  sort_order        int not null default 0,
  archived_at       timestamptz,
  published_at      timestamptz,
  created_at        timestamptz not null default now(),
  created_by        uuid references auth.users(id),
  updated_at        timestamptz not null default now(),
  updated_by        uuid references auth.users(id),
  check (parent_id is distinct from id)
);
create index on divisions (school_id, parent_id, sort_order);
create index on divisions (parent_id);
create index on divisions (leader_person_id);

create function division_max_depth() returns int language sql immutable as $$
  select 20  -- DIVISION_MAX_DEPTH, mirrored in packages/domain
$$;

-- Checked at commit, so a publish that re-parents several rows is judged on the final tree.
create function assert_division_tree() returns trigger language plpgsql as $$
declare
  v_row    divisions;
  v_cursor uuid;
  v_depth  int := 0;
begin
  select * into v_row from divisions where id = new.id;
  if not found then
    return null;
  end if;
  if v_row.parent_id is not null
     and not exists (select 1 from divisions where id = v_row.parent_id and school_id = v_row.school_id) then
    raise exception 'Division parent belongs to another school' using errcode = '23514';
  end if;
  if v_row.leader_person_id is not null
     and not exists (select 1 from people where id = v_row.leader_person_id and school_id = v_row.school_id) then
    raise exception 'Division leader belongs to another school' using errcode = '23514';
  end if;
  v_cursor := v_row.parent_id;
  while v_cursor is not null loop
    if v_cursor = v_row.id then
      raise exception 'A division cannot sit under itself' using errcode = '23514';
    end if;
    v_depth := v_depth + 1;
    if v_depth > division_max_depth() then
      raise exception 'Division tree is too deep' using errcode = '23514';
    end if;
    select parent_id into v_cursor from divisions where id = v_cursor;
  end loop;
  return null;
end $$;

create constraint trigger divisions_tree
  after insert or update of parent_id, leader_person_id, school_id on divisions
  deferrable initially deferred
  for each row execute function assert_division_tree();

create trigger divisions_media_school before insert or update on divisions
  for each row execute function assert_same_school_media('image_media_id');
