# Ticket 19 — QA checklist

- [ ] The title is the breadcrumb "Documents" with a count badge; there is no in-page title or reference banner
- [ ] The topbar has one icon-only plus with the tooltip "Upload documents"; there is no "Upload several" button
- [ ] Documents show as flat bordered cards grouped by type, in sentence case with a count; clicking a group header collapses it and the state survives a reload
- [ ] Cards have no shadow; the only motion is a quick background tint on hover
- [ ] Book lists are ordered by grade (Pre-K, Grade 1 … Grade 12)
- [ ] Filters: search on the first row; type, school year, Name | Size and Show archived on the second; both rows stay visible while scrolling on desktop
- [ ] Row 2 is one line on desktop, two columns by two rows on tablet, and stacked vertically at 390px; there is no Filters drawer
- [ ] Search, type and school year filters narrow the list; the Name | Size sort works
- [ ] The storage meter is compact, sits below the filters, scrolls away, shows to school admins only and is split by document type
- [ ] The storage meter turns warning at 80% and danger at 95% (use a seeded usage) and shows the matching message
- [ ] Clicking a meter segment filters to that type and sorts by size; the meter works by keyboard with spoken segment names
- [ ] A document with no type, no name, no file, or a book list with no grade shows a warning icon; hovering or focusing it lists what is missing
- [ ] Clicking a card opens the setup/edit modal on that document
- [ ] The dashboard "Needs attention" list shows "N documents need details" when any are incomplete
- [ ] The coach sees only athletics forms as a creatable type; the documents editor sees all
- [ ] A document attached to an announcement shows "Used by 1 announcement" on its card
- [ ] With no documents at all the page shows the drop zone instead of an empty list
- [ ] The page works at 390px with no horizontal scroll
