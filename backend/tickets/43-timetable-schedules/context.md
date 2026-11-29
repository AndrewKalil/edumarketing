# Backend ticket 43 — Timetable schedules

## Parent

`tickets/45-academics-redesign`

## Why

Elementary and high school have different bells. Slots must belong to a named schedule.

## End state

- `timetable_schedules` (standard parent columns: `heading` not blank, `sort_order`, `archived_at`, `published_at`, audit columns), read policies via `apply_content_policies('timetable_schedules', 'academics')`.
- `timetable_slots.schedule_id uuid not null references timetable_schedules(id) on delete cascade`, indexed with `sort_order`. A trigger rejects a slot whose schedule belongs to another school.
- Registered in `editable_tables` (section `academics`, archive supported). `database.types.ts` regenerated.
- Seed: existing slots move under an "Elementary" schedule; a "High school" schedule is added with 8:45 First period, 9:45 Second period, 10:45 to 11:00 Break, 11:00 Third period, 1:00 pm Lunch, 2:05 pm to 3:00 pm Last period.

## Builds on

Backend 13 and 42.

## Technical implementation

Migrations (new, the earlier academics migrations stay untouched): `20260101004700_timetable_schedules.sql` (table, column, trigger, policies), `20260101004800_timetable_schedules_editable.sql` (registration). Because `timetable_slots` is empty of real data outside the seed, the column is added `not null` after the seed file is updated; the seed file inserts schedules first.

## QA

- [ ] `pnpm db:reset` applies and seeds both schedules
- [ ] A slot cannot point at another school's schedule
- [ ] `record_change` accepts creates for `timetable_schedules` and for slots with a `schedule_id`
