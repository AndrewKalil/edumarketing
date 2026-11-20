-- Ticket 09-lunch. Repeat a menu into every following week up to a date. Weeks that already have a menu are
-- skipped, never overwritten. Everything lands in the caller's draft in one all-or-nothing batch.

-- Mirrored in packages/domain (LUNCH_REPEAT_MAX_WEEKS)
create function lunch_repeat_max_weeks() returns int language sql immutable as $$ select 26 $$;

-- Returns { "created": ["2026-11-23", ...], "skipped": ["2026-11-30", ...] } (Mondays, ISO dates).
create function repeat_lunch_week_to_draft(p_source uuid, p_until date) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_week          jsonb := lunch_source_week(p_source);
  v_school        uuid := (v_week ->> 'school_id')::uuid;
  v_draft         uuid := lunch_caller_draft(v_school);
  v_source_monday date := (v_week ->> 'week_start')::date;
  v_last_monday   date := p_until - (extract(isodow from p_until)::int - 1);
  v_monday        date;
  v_changes       jsonb := '[]'::jsonb;
  v_created       date[] := '{}';
  v_skipped       date[] := '{}';
begin
  if v_last_monday <= v_source_monday then
    raise exception 'Pick a date after this week' using errcode = '23514';
  end if;
  if (v_last_monday - v_source_monday) / 7 > lunch_repeat_max_weeks() then
    raise exception 'You can repeat a menu for at most % weeks at a time', lunch_repeat_max_weeks()
      using errcode = '23514';
  end if;

  v_monday := v_source_monday + 7;
  while v_monday <= v_last_monday loop
    if lunch_week_exists(v_school, v_draft, v_monday) then
      v_skipped := array_append(v_skipped, v_monday);
    else
      v_changes := v_changes || lunch_week_copy_changes(v_week, v_monday);
      v_created := array_append(v_created, v_monday);
    end if;
    v_monday := v_monday + 7;
  end loop;

  if jsonb_array_length(v_changes) > 0 then
    perform record_changes(v_school, v_changes);
  end if;

  return jsonb_build_object('created', to_jsonb(v_created), 'skipped', to_jsonb(v_skipped));
end $$;

revoke all on function lunch_repeat_max_weeks(), repeat_lunch_week_to_draft(uuid, date) from public;
grant execute on function lunch_repeat_max_weeks() to authenticated;
grant execute on function repeat_lunch_week_to_draft(uuid, date) to authenticated;
