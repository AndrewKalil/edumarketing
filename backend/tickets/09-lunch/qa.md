# Ticket 09 — QA checklist

- [ ] `pnpm db:reset` applies `0009` without error
- [ ] A week with `week_start` on a Tuesday is rejected
- [ ] Two weeks for the same Monday in one school are rejected
- [ ] In one transaction: insert week, 5 days, 1 item → commit succeeds
- [ ] Same with 4 days → commit fails with "exactly five days"
- [ ] Five days, no items, no no-lunch day → fails with "Add at least one meal, or mark days as No lunch"
- [ ] Five days all marked no lunch → succeeds
- [ ] Deleting the last item of a menu-only week fails at commit
- [ ] A day referencing another school's week is rejected
- [ ] An item with a negative price is rejected
- [ ] Authenticated users cannot write any of the three tables directly
- [ ] Member of A cannot read B's lunch rows
- [ ] `pnpm db:test` passes
- [ ] `editable_tables` has rows for `lunch_weeks`, `lunch_days`, `lunch_items`
- [ ] A lunch-section editor can record lunch changes but not events changes
- [ ] `copy_lunch_week_to_draft` adds 1 week + 5 days + items to the caller's draft; a target week that exists is rejected; publishing the copy yields a valid, complete week
- [ ] A lunch week with four days fails at the deferred check during publish and rolls back
