-- Ticket 09-lunch. A week is complete when it has exactly weekdays 1-5 and at least one meal or a
-- No-lunch day. Checked once at commit (after publish_changes applied everything), not per statement.
-- Items have no week_id: their week is found through their day.

create function assert_lunch_week_complete() returns trigger
language plpgsql as $$
declare
  v_week uuid;
  v_days int;
  v_has_content boolean;
begin
  if tg_table_name = 'lunch_weeks' then
    v_week := coalesce(new.id, old.id);
  elsif tg_table_name = 'lunch_days' then
    v_week := coalesce(new.week_id, old.week_id);
  else
    select d.week_id into v_week from lunch_days d where d.id = coalesce(new.day_id, old.day_id);
  end if;

  -- The week (or the item's day) is gone: nothing left to validate.
  if v_week is null or not exists (select 1 from lunch_weeks where id = v_week) then
    return null;
  end if;

  select count(distinct weekday) into v_days from lunch_days where week_id = v_week;
  if v_days <> 5 then
    raise exception 'A lunch week needs exactly five days (Monday to Friday)' using errcode = '23514';
  end if;

  select exists (select 1 from lunch_days d where d.week_id = v_week and d.is_no_lunch)
      or exists (select 1 from lunch_items i join lunch_days d on d.id = i.day_id where d.week_id = v_week)
    into v_has_content;
  if not v_has_content then
    raise exception 'Add at least one meal, or mark days as No lunch' using errcode = '23514';
  end if;
  return null;
end $$;

create constraint trigger lunch_week_complete after insert or update on lunch_weeks
  deferrable initially deferred for each row execute function assert_lunch_week_complete();
create constraint trigger lunch_day_complete after insert or update or delete on lunch_days
  deferrable initially deferred for each row execute function assert_lunch_week_complete();
create constraint trigger lunch_item_complete after insert or update or delete on lunch_items
  deferrable initially deferred for each row execute function assert_lunch_week_complete();
