# QA — apps/admin/60-event-team-link

- [ ] `pnpm -r typecheck` passes with zero errors
- [ ] `pnpm -r lint` passes with zero warnings
- [ ] With Category set to School, no Team field shows
- [ ] Setting Category to Athletics shows a Team field under it
- [ ] The Team options are active teams in website order, with "No team" first
- [ ] Choosing a team saves automatically and shows in my draft and in Review
- [ ] Clearing the team saves `null`
- [ ] Changing Category from Athletics to anything else clears the team in the same save
- [ ] Publishing that change succeeds (no `event_team_needs_athletics` error)
- [ ] A team created in my draft appears in the list
- [ ] An archived linked team shows the warning "This team is archived. The event won't link to it."
- [ ] With no teams yet, the field says "No teams yet" and "Add a team" opens Athletics
- [ ] A new event defaults to no team
- [ ] Reloading keeps the chosen team
- [ ] Keyboard: the select opens and chooses with arrows and Enter, focus ring visible
- [ ] At 390 px the field fits without horizontal scroll
- [ ] Axe reports no new violations
