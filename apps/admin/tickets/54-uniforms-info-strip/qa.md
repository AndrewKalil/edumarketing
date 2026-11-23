# QA — apps/admin/54-uniforms-info-strip

- [ ] `pnpm -r typecheck` passes with zero errors
- [ ] `pnpm -r lint` passes with zero warnings
- [ ] The two info cells are replaced by one row about 48 px tall at 1440 px
- [ ] With a guide uploaded the row shows its name, a success dot and the link "Change"
- [ ] With no guide it shows "No uniform guide uploaded yet", a warning dot and the link "Upload"
- [ ] "Edit" opens Page text; "Change" and "Upload" open Documents
- [ ] The two links have distinct accessible names
- [ ] A long document name truncates with the full name in `title`
- [ ] Below 768 px the items stack and nothing overflows horizontally
- [ ] The page description reads "Parents see these groups on the Resources page, in this order. Drag a group to reorder."
- [ ] The option dialog shows the hint "Describe the photo for people who cannot see it." above the description field
- [ ] Axe reports no new violations
