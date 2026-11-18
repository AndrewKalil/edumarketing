# Ticket 19 — QA checklist

- [ ] `pnpm db:reset` applies `0019` without error
- [ ] As `anon`: `select * from public.events` is denied; `select * from public_api.events` works
- [ ] Archived and hidden events do not appear; a past event has `is_past = true`
- [ ] `get_upcoming_events('sunland', 3)` returns at most 3 future events in start order
- [ ] A future-dated or expired announcement is absent; a pinned one is flagged
- [ ] Student visible only with consent, in the current school year, not archived and `show_on_site`
- [ ] Setting a school `is_active = false` removes it from every view and from `get_school_by_hostname`
- [ ] Decorative image yields an empty `image_alt`, not null
- [ ] `get_current_lunch_week`: `current` midweek, `next` on a weekend if published, otherwise `last`, otherwise null
- [ ] The lunch rule uses the school's timezone (test with `Pacific/Auckland`)
- [ ] `announcement_attachment` documents are not in the public document list
- [ ] No `public_api` view has a `created_by` or `updated_by` column
- [ ] `pnpm db:types` includes the `public_api` schema types
- [ ] `pnpm db:test` passes
