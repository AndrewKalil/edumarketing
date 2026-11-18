# Ticket 29 — Technical implementation

## `0025_year_rollover.sql`

```sql
-- Blank term dates are allowed (shown as "dates to be confirmed")
alter table terms alter column starts_on drop not null, alter column ends_on drop not null;
alter table terms drop constraint term_dates;
alter table terms add constraint term_dates check (
  (starts_on is null and ends_on is null)
  or (starts_on is not null and ends_on is not null and ends_on >= starts_on));
```
The public view for terms (ticket 19) already passes nulls through; ticket 19's tests include a blank-dates term (adjust if 19 is implemented first).

## Options type
```sql
create type rollover_options as (
  archive_students   boolean,
  archive_book_lists boolean,
  copy_terms         boolean,
  make_current       boolean,
  theme_text         text,
  theme_reference    text,
  hero_media_id      uuid
);
```

## Preview (step 2 of the wizard)
```sql
create function preview_school_year_rollover(p_school uuid, p_options rollover_options)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v_year uuid;
begin
  if not can_publish(p_school) then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  select id into v_year from school_years where school_id = p_school and is_current;
  return jsonb_build_object(
    'students', case when p_options.archive_students then
       (select count(*) from people where school_id = p_school and category = 'student'
          and school_year_id = v_year and archived_at is null) else 0 end,
    'book_lists', case when p_options.archive_book_lists then
       (select count(*) from documents where school_id = p_school and type = 'book_list'
          and school_year_id = v_year and archived_at is null) else 0 end,
    'terms', case when p_options.copy_terms then
       (select count(*) from terms where school_id = p_school and school_year_id = v_year
          and archived_at is null) else 0 end);
end $$;
```

## Start
```sql
create function start_school_year_to_draft(p_school uuid, p_label text, p_starts_on date, p_ends_on date,
                                           p_options rollover_options)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_new uuid := gen_random_uuid(); v_old uuid; v_changes jsonb := '[]';
begin
  if not can_publish(p_school) then raise exception 'FORBIDDEN' using errcode = '42501'; end if;
  select id into v_old from school_years where school_id = p_school and is_current;

  v_changes := v_changes || jsonb_build_object('op','create','table','school_years','row_id',v_new,
    'value', jsonb_build_object('label',p_label,'starts_on',p_starts_on,'ends_on',p_ends_on,
                                'is_current',false,'theme_text',p_options.theme_text,
                                'theme_reference',p_options.theme_reference,'hero_media_id',p_options.hero_media_id));
  -- archive students / book lists, copy terms: one jsonb element per affected row (loops over the rows)
  -- ... (write explicitly; each loop builds elements {op, table, row_id[, field, value]})
  if p_options.make_current and v_old is not null then
    v_changes := v_changes
      || jsonb_build_object('op','update','table','school_years','row_id',v_old,'field','is_current','value','false'::jsonb)
      || jsonb_build_object('op','update','table','school_years','row_id',v_new,'field','is_current','value','true'::jsonb);
  end if;
  perform record_changes(p_school, v_changes);       -- one atomic group in the caller's draft
  return v_new;
end $$;
grant execute on function preview_school_year_rollover(uuid, rollover_options),
  start_school_year_to_draft(uuid, text, date, date, rollover_options) to authenticated;
```
Notes for implementation: new ids are generated here, so copied terms can reference the new year id; the dependency linker (ticket 18) will connect each copied term to the year `create`. `make_current` last-two-changes ordering matters: the dependency chain applies them in `seq` order, so the old year is cleared before the new one is set.

## Tests (`0025_year_rollover.test.sql`)
- Only `admin_a` (and platform admin) may call either function; `editor_a` is forbidden
- Preview counts equal the number of matching rows; unticked options count 0
- Start records a `create school_years` plus the expected number of archive/create changes and nothing else touches live tables
- Publishing the resulting draft: the new year is current, the old is not, students and book lists of the old year are archived, copied terms exist with null dates, staff/teams/uniforms/admissions are untouched
- Undoing one archive change before publishing keeps that student live
- Unticking `copy_terms` creates no terms; a label that already exists fails at publish with the unique-violation message
- Blank-date terms: both dates null accepted; only one date set rejected
