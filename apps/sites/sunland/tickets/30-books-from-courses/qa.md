# QA

- [x] Resources #books lists each grade that has at least one course with book text, courses under it, books one per line exactly as typed
- [x] A course with no book text for a grade does not appear under that grade
- [x] With no book text anywhere the empty state shows
- [ ] Grade chip filters the visible grades; "All grades" restores them
- [x] Built HTML (`view-source`, JS off) contains every grade's books
- [ ] Browser Print shows books without the chips, nav or footer; a course block is not split across pages
- [ ] A course edited in the admin and published appears here after the next build/refresh
- [x] No download links in the section; footer and nav "Book lists" links still land on #books
- [ ] Checked at 390px, no sideways scroll
- [x] `pnpm --filter sunland typecheck`, eslint and build pass
