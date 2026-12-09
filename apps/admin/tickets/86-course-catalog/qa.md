# QA

- [ ] With no categories, Courses shows the "No categories yet" empty state with an "Add category" button; it and the top-bar plus both open the category dialog.
- [ ] With categories, the sheet has no "Add category" button; the top-bar plus (tooltip "Add category") opens the category dialog.
- [ ] "Add category" creates a category; it appears as an empty group with the empty message.
- [ ] Rename changes the category name; Archive is offered only for an empty category.
- [ ] "Add course" creates "New course" in that category and opens its page.
- [ ] Rows show name and grade range; book and curriculum icons are green only when every grade has them, and their tooltips give the count.
- [ ] A course without a description shows "Needs a description"; a hidden course shows "Hidden".
- [ ] Searching narrows the list as you type; categories with no matches are hidden while searching.
- [ ] The Grade chip keeps only courses taught in that grade; the chip shows the chosen grade with a tick.
- [ ] The Category chip shows only that category.
- [ ] Dragging reorders courses within a category and categories in the sheet; the order autosaves.
- [ ] Two courses named the same get different slugs.
- [ ] The title badge counts courses.
- [ ] At 390px filters wrap and nothing scrolls sideways.
- [x] Typecheck and lint pass with zero warnings.
- [ ] The search bar has no coloured band under it, and the search and filter chips stay under the top bar while the list scrolls.
