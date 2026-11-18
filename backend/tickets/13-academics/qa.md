# Ticket 13 — QA checklist

- [ ] `pnpm db:reset` applies `0013` without error
- [ ] Two cells for the same subject and level are rejected
- [ ] A cell linking school A's subject to school B's level is rejected
- [ ] Deleting a level deletes its cells
- [ ] `course_cells` has a surrogate `id` and a unique `(subject_id, level_id)`
- [ ] Blank subject name, level heading, time, or activity rejected
- [ ] Tenant isolation holds on all four tables
- [ ] Authenticated writes denied on all four tables
- [ ] `pnpm db:test` passes
