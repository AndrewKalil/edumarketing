# Ticket 09 — QA checklist

Manual checks (tests are paused project-wide).

- [ ] `pnpm db:reset` applies all six lunch migrations without error
- [ ] `pnpm db:types` regenerates and `lunch_weeks`, `lunch_days`, `lunch_items` appear in `backend/types/database.types.ts`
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
- [ ] `editable_tables` has rows for `lunch_weeks`, `lunch_days`, `lunch_items`
- [ ] A lunch-section editor can record lunch changes but not events changes
- [ ] `copy_lunch_week_to_draft` adds 1 week + 5 days + items to the caller's draft; a target week that exists is rejected; a non-Monday target is rejected
- [ ] `copy_lunch_week_to_draft` works when the source week is only a pending create in the caller's draft
- [ ] Publishing a copied week yields a valid, complete week
- [ ] A lunch week with four days fails at the deferred check during publish and rolls back
- [ ] `repeat_lunch_week_to_draft` over 3 empty weeks returns 3 `created` and 0 `skipped`, and the draft holds 3 weeks
- [ ] With the middle week already published, it returns 2 `created` and 1 `skipped`, and the existing week is untouched
- [ ] A week that is a pending create in the draft is also reported as `skipped`
- [ ] An `until` date beyond 26 weeks is rejected with the max-weeks message
- [ ] An `until` date on or before the source week is rejected
- [ ] A failure partway leaves the draft with none of the repeated weeks
