-- Ticket 62-teacher-bio. A short bio for a person, shown on the Teachers page.

do $$
begin
  if exists (select 1 from draft_changes
             where state = 'pending' and table_name = 'people' and field = 'bio_md') then
    raise exception 'Publish or discard pending changes to people.bio_md before this migration';
  end if;
end $$;

alter table people add column bio_md text;
