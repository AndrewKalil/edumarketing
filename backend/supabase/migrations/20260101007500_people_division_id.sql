-- Ticket 52-academics-structure. People point at a division row instead of the fixed enum.
-- The enum column stays until backend 53 retires it.

do $$
begin
  if exists (select 1 from draft_changes
             where table_name = 'people' and field = 'division' and state = 'pending') then
    raise exception 'Publish or discard pending changes to people.division before this migration';
  end if;
end $$;

alter table people add column division_id uuid references divisions(id) on delete set null;
create index on people (division_id);

-- Backfill is a data move, not an edit: no activity entries, people keep their audit stamps.
alter table divisions disable trigger activity;
alter table people disable trigger activity;
alter table people disable trigger stamp;

-- Whole school at the root, for every school that uses the enum or has a principal.
-- Names and titles are the existing PERSON_DIVISION_LABELS and role wording in packages/domain.
insert into divisions (school_id, name, leader_title, leader_person_id, sort_order)
select s.id, 'Whole school', 'Principal',
       (select p.id from people p
        where p.school_id = s.id and p.category = 'staff' and p.role = 'principal' and p.archived_at is null
        order by p.sort_order, p.created_at limit 1),
       0
from schools s
where exists (select 1 from people p where p.school_id = s.id and p.division is not null)
   or exists (select 1 from people p
              where p.school_id = s.id and p.category = 'staff' and p.role = 'principal' and p.archived_at is null);

-- High school and Elementary under it, only where a person uses them. The senior master's title follows
-- the gender wording of PERSON_TITLE_TABLE.
insert into divisions (school_id, parent_id, name, leader_title, leader_person_id, sort_order)
select w.school_id, w.id, n.name,
       case l.gender when 'female' then 'Senior mistress' when 'male' then 'Senior master' else 'Senior teacher' end,
       l.id, n.sort_order
from divisions w
cross join (values ('high_school'::person_division, 'High school', 1),
                   ('lower_school'::person_division, 'Elementary', 2)) as n(division, name, sort_order)
left join lateral (
  select p.id, p.gender from people p
  where p.school_id = w.school_id and p.category = 'staff' and p.role = 'senior_master'
    and p.division = n.division and p.archived_at is null
  order by p.sort_order, p.created_at limit 1
) l on true
where w.parent_id is null and w.name = 'Whole school'
  and exists (select 1 from people p where p.school_id = w.school_id and p.division = n.division);

update people p set division_id = d.id
from divisions d
where d.school_id = p.school_id
  and d.name = case p.division
                 when 'whole_school' then 'Whole school'
                 when 'high_school' then 'High school'
                 when 'lower_school' then 'Elementary'
               end;

-- Run the queued commit-time checks now: a table with pending trigger events cannot be altered.
set constraints all immediate;
set constraints all deferred;

alter table divisions enable trigger activity;
alter table people enable trigger activity;
alter table people enable trigger stamp;

-- A person's division belongs to the same school. Checked at commit: a draft may create the division too.
create function assert_people_division_school() returns trigger language plpgsql as $$
begin
  if exists (select 1 from people p where p.id = new.id and p.division_id is not null
             and not exists (select 1 from divisions d where d.id = p.division_id and d.school_id = p.school_id)) then
    raise exception 'Person division belongs to another school' using errcode = '23514';
  end if;
  return null;
end $$;

create constraint trigger people_division_school after insert or update of division_id on people
  deferrable initially deferred for each row execute function assert_people_division_school();
