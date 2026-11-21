-- Ticket 11-uniforms. Read policies, audit/activity on the group, same-school guards on the options.

select apply_content_policies('uniform_groups', 'uniforms');
select apply_child_policies('uniform_options', 'uniforms');

-- An option must share its group's school.
create function assert_uniform_option_school() returns trigger language plpgsql as $$
begin
  if not exists (select 1 from uniform_groups where id = new.group_id and school_id = new.school_id) then
    raise exception 'Option belongs to a group of another school' using errcode = '23514';
  end if;
  return new;
end $$;

create trigger uniform_options_school before insert or update on uniform_options
  for each row execute function assert_uniform_option_school();
create trigger uniform_options_media_school before insert or update on uniform_options
  for each row execute function assert_same_school_media('image_media_id');
