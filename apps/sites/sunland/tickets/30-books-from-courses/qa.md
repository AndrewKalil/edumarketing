# QA

- [x] Resources #books lists each grade that has at least one course with book text, courses under it, books one per line exactly as typed
- [x] A course with no book text for a grade does not appear under that grade
- [x] With no book text anywhere the empty state shows
- [ ] Grade chips toggle; several grades can be shown at once; "All grades" restores them
- [ ] Download PDF with one grade chosen holds only that grade; with two chosen, both, each starting on its own page; with none chosen, every grade
- [ ] PDF shows the crest, school name, grade title, course names and every book as typed, wrapped, nothing cut off; a long grade continues on a new page with the header
- [ ] Calendar PDF still downloads the same after the shared crest/colour code moved
- [ ] A failed PDF shows the message and the button works again
- [x] Built HTML (`view-source`, JS off) contains every grade's books
- [ ] Browser Print shows books without the chips, nav or footer; a course block is not split across pages
- [ ] A course edited in the admin and published appears here after the next build/refresh
- [x] No download links in the section; footer and nav "Book lists" links still land on #books
- [ ] Checked at 390px, no sideways scroll
- [x] `pnpm --filter sunland typecheck`, eslint and build pass
