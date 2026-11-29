# Ticket 24 — QA checklist

- [ ] Academics opens from the sidebar and shows the Courses and School day cards, not the placeholder
- [ ] The info strip links to Page text
- [ ] Topbar shows "N subjects", "N times" and, when bracketed text exists, an amber "N need confirming"
- [ ] Edits autosave to the draft and appear in Review and publish
- [ ] After publishing, the public Academics table matches the grid and the times match the timetable
- [ ] A user without the Academics section gets the forbidden page
- [ ] At 390px the page has no horizontal scroll except inside the course grid
- [ ] `pnpm -r typecheck` and `pnpm -r lint` pass with zero warnings
