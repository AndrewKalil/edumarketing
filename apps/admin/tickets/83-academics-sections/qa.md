# QA

- [ ] Opening Academics lands on Divisions; the URL is `/academics/divisions`.
- [ ] The menu on the right lists Divisions, Grades, Courses, People, School day; the current one is highlighted.
- [ ] Clicking a menu item changes the section and the breadcrumb ("Academics › Grades") without a full reload.
- [ ] At 390px the menu is hidden; tapping the section name in the top bar opens a bottom sheet with the five sections; choosing one closes the sheet.
- [ ] At 390px no screen in Academics scrolls sideways.
- [ ] School day shows the existing timetable editor and it still autosaves.
- [x] The course grid, its info strip and its badges are gone.
- [ ] Visiting `/people` redirects to `/academics/people`; the sidebar People item opens it and is highlighted there.
- [ ] A user with People but not Academics permission sees only People in the menu and can use it; Divisions URLs show the no-access screen.
- [ ] A user with Academics but not People permission does not see People in the menu.
- [ ] The person dialog has a Division select listing the tree with indentation; changing it autosaves into the draft.
- [ ] A person who leads divisions shows "Leads …" in the dialog and on their row, linking to Divisions.
- [ ] People rows show "<title>, <division>".
- [ ] The Division filter narrows the People list; "All divisions" shows everyone.
- [x] Typecheck and lint pass with zero warnings.
