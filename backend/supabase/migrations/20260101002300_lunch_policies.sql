-- Ticket 09-lunch. Read policies, audit/activity on the week, same-school guards on the children.

select apply_content_policies('lunch_weeks', 'lunch');
select apply_child_policies('lunch_days', 'lunch');
select apply_child_policies('lunch_items', 'lunch');

-- Children must share the parent's school.
create function assert_lunch_child_school() returns trigger language plpgsql as $$
begin
  -- One branch per table: plpgsql resolves NEW's fields when it compiles each expression, so a day-only field
  -- cannot appear in a condition that also runs for items.
  if tg_table_name = 'lunch_days' then
    if not exists (select 1 from lunch_weeks where id = new.week_id and school_id = new.school_id) then
      raise exception 'Day belongs to a week of another school' using errcode = '23514';
    end if;
  else
    if not exists (select 1 from lunch_days where id = new.day_id and school_id = new.school_id) then
      raise exception 'Item belongs to a day of another school' using errcode = '23514';
    end if;
  end if;
  return new;
end $$;

create trigger lunch_days_school before insert or update on lunch_days
  for each row execute function assert_lunch_child_school();
create trigger lunch_items_school before insert or update on lunch_items
  for each row execute function assert_lunch_child_school();
create trigger lunch_items_media_school before insert or update on lunch_items
  for each row execute function assert_same_school_media('image_media_id');
