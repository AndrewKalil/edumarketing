# QA

- [ ] Clicking a course in Courses opens `/academics/courses/<id>` with the breadcrumb "Academics / <name>" and a "Courses" back link.
- [ ] The top bar shows Duplicate, Archive and Delete as icon buttons with tooltips.
- [ ] Name, category, description, photo and Show on website autosave into the draft.
- [ ] Renaming a never-published course updates its slug; renaming a published course does not.
- [ ] "Taught in" lists grades grouped by division; ticking one adds it to the grade list.
- [ ] Unticking a grade with no books or curriculum removes it at once; with either, a confirm appears first.
- [ ] Selecting a grade in the list shows its book list and curriculum.
- [ ] Typing a book list and leaving the field saves it for that grade only.
- [ ] The Curriculum picker lists documents; choosing one links it to that grade; Remove clears it.
- [ ] The grade list icons turn green when that grade has books or a curriculum.
- [ ] "Copy to other grades" copies books and curriculum to the ticked grades only.
- [ ] Duplicate creates "<name> (copy)", hidden from the website, with the same grades and materials, and opens it.
- [ ] Archive, and Delete of a course made in this draft (after confirm), return to Courses and the course is gone from the list. Delete is disabled for a live course.
- [ ] An unknown course id shows the not-found state with a link to Courses.
- [ ] At 390px the grade list becomes a chip row above the panel; nothing scrolls sideways.
- [ ] Read-only users see every field disabled.
- [x] Typecheck and lint pass with zero warnings.
- [ ] The course page shows the Academics section menu with Courses active; the "Courses" back link stays in place under the top bar while the page scrolls.
