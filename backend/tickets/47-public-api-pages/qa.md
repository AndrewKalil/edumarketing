# Ticket 47 — QA checklist

- [ ] `pnpm db:reset` applies the migration without error
- [ ] Anon can read all fourteen new views
- [ ] An archived row is absent from each view
- [ ] Archiving a course level or subject removes its cells
- [ ] Archiving a timetable schedule removes its slots
- [ ] A team whose coach is hidden from the site exposes no linked coach name
- [ ] An honour whose team is archived is shown without a team
- [ ] No view exposes audit columns
