# Ticket 07 — Technical implementation

## `20260101002000_calendar.sql`

Tables `terms` and `events` as in `docs/schema.md` §2.6, with these decisions:

- **`terms.starts_on` / `ends_on` are nullable** (blank = dates to be confirmed, `docs/schema.md` §2.6). Ticket 29 no longer needs to relax them.
- **Date order is a deferred constraint trigger, not a CHECK.** `term_dates` (both dates or neither, `ends_on >= starts_on`) and `ends_after_start` (`ends_at >= starts_at`) fire at commit. Publish applies a row's field updates one at a time, and moving an event to a later week sets `starts_at` before `ends_at`; an immediate CHECK would fail in between. The raised messages contain `violates check constraint "<name>"` so the admin's `CONSTRAINT_MESSAGES` still maps them.
- **Term names are unique per year among live (non-archived) terms**: partial unique index `terms_year_name`. A removed (archived) term frees its name.
- `terms.name` and `events.title` have `check (trim(...) <> '')`; a draft `create` may carry an empty value that a later field update fills (publish folds it, backend 34).
- Same-school triggers: `events_media_school` (`assert_same_school_media('image_media_id')`) and `terms_year_school` (`assert_term_year_school`).
- `apply_content_policies('terms', 'terms')` and `apply_content_policies('events', 'events')`.
- `event_is_past(p_ends_at, p_starts_at, p_all_day, p_tz)`: stable SQL; all-day events last through the end of their last day in the school's timezone.
- Draft engine hooks: `editable_tables` rows `('terms', 'section', 'terms', 'id', false, true)` and `('events', 'section', 'events', 'id', false, true)`. No change to `resolve_target_section` or `record_change`.

## Tests (paused, project override)
When tests resume: end before start rejected / equal accepted; `event_is_past` cases (all-day yesterday/today, timed ended a minute ago / ends in a minute); other school's media rejected; duplicate live term name rejected, same name in another year or an archived term accepted; one-date term rejected, blank dates accepted; moving an event later (start then end) publishes; authenticated users cannot write directly; DST golden cases against `packages/domain` dates tests.
