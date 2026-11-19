# Ticket 07 — QA checklist

- [x] `pnpm db:reset` applies `20260101002000_calendar.sql` without error
- [ ] Term with one date set is rejected at publish; both blank accepted (ticket 29: blank dates)
- [ ] Event with `ends_at < starts_at` is rejected
- [ ] `event_is_past` is true for an all-day event dated yesterday and false for today (school timezone, not UTC)
- [ ] A timed event ending one minute ago is past; one ending in a minute is not
- [ ] Event referencing another school's media is rejected
- [ ] Duplicate term name within a year is rejected
- [ ] Member of A cannot see B's events or terms
- [ ] Insert/update/delete on `events` and `terms` by authenticated users is denied
- [ ] Activity rows are written with section `events` / `terms` when a superuser inserts
- [ ] DST golden cases match the values in `packages/domain/src/dates/dates.test.ts`
- [ ] `pnpm db:test` passes
