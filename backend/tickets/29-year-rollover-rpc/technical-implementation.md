# Ticket 29 — Technical implementation

## `0025_year_rollover.sql`

```sql
-- Blank term dates: already allowed by backend 07 (nullable columns, deferred `term_dates` trigger). Nothing to alter.
```
The public view for terms (ticket 19) already passes nulls through; ticket 19's tests include a blank-dates term (adjust if 19 is implemented first).

## Implemented in `20260101007000_year_rollover.sql`
- `rollover_option(jsonb, text)` helper (internal): boolean option, missing = false.
- `preview_school_year_rollover(p_school uuid, p_options jsonb) returns jsonb` -> `{students, book_lists, terms}` counted from live, non-archived rows of the current year. `can_publish` only.
- `start_school_year_to_draft(p_school, p_label, p_starts_on, p_ends_on, p_options jsonb) returns uuid` (the new year id). One `record_changes` batch in this order: old year `is_current=false` (if `make_current`), `create school_years` (`is_current=false`, theme fields when given), `archive` people (students of the current year), `archive` documents (book lists of the current year), `create terms` (name and sort_order only, dates null), new year `is_current=true`.
- Publish folds the new year's `is_current=true` into its insert, which is why the old year is cleared first.
- Both granted to `authenticated`; the helper is not.

## Tests (paused; verified by hand against the local DB)
- Only `admin_a` (and platform admin) may call either function; `editor_a` is forbidden
- Preview counts equal the number of matching rows; unticked options count 0
- Start records a `create school_years` plus the expected number of archive/create changes and nothing else touches live tables
- Publishing the resulting draft: the new year is current, the old is not, students and book lists of the old year are archived, copied terms exist with null dates, staff/teams/uniforms/admissions are untouched
- Undoing one archive change before publishing keeps that student live
- Unticking `copy_terms` creates no terms; a label that already exists fails at publish with the unique-violation message
- Blank-date terms: both dates null accepted; only one date set rejected
