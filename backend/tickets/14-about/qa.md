# Ticket 14 — QA checklist

- [ ] `pnpm db:reset` applies both migrations without error
- [ ] After loading `backend/seed-assets/about/about.sql`: 5 reasons, 5 history items, 3 principles for Sunland, in the seed's order
- [ ] A blank `title`, `year_label` or `body_md` is rejected where the column is `not null` with the check
- [ ] `year_label = '[Year]'` is accepted
- [ ] `about_reasons` accepts a null `body_md`
- [ ] Rows carry a `school_id`; another school's member cannot read them
- [ ] The seed runs twice without error (it deletes and re-inserts)
