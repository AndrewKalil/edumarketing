# QA — apps/web/18-event-team-link

- [ ] `pnpm -r typecheck` passes with zero errors
- [ ] `pnpm -r lint` passes with zero warnings
- [ ] A linked athletics event card shows "Team info"; an unlinked one shows nothing extra
- [ ] The link appears on both the Calendar and the home "Coming up" band
- [ ] The link's accessible name names the team
- [ ] Clicking it opens `/athletics` scrolled to that team's box, heading not hidden by the header
- [ ] The targeted box shows its revealed state and has keyboard focus
- [ ] Pasting `/athletics#team-<id>` into the address bar lands on the same box
- [ ] An archived team's event shows no link
- [ ] An unknown hash loads the page normally with no error
- [ ] With reduced motion on, the jump does not animate
- [ ] At 390 px the link fits on the event card and the touch layout reveals the targeted team
- [ ] Axe reports no new violations
