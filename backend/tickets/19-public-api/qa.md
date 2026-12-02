# Ticket 19 — QA checklist

- [ ] `pnpm db:reset` applies the migration without error
- [ ] As anon, `select * from public.events` is denied
- [ ] As anon, `public_api.events` returns the school's events
- [ ] Archived and hidden events are absent
- [ ] A past event has `is_past = true`
- [ ] A future-dated or expired announcement is absent
- [ ] An announcement with an attached document exposes its name and path
- [ ] A student without recorded consent, or from a past year, is absent
- [ ] A staff member with "show on site" on is present
- [ ] An inactive school appears in no view and `get_school_by_hostname` returns nothing for it
- [ ] A decorative image has an empty `image_alt`
- [ ] No view exposes `created_by`, `updated_by` or consent columns
- [ ] The admin app still signs in and loads content
