# QA

- [x] `/academics` shows one section per top-level division, in admin order, with name, grade range, leader line and the description from the admin.
- [ ] High school shows Junior high and Senior high side by side, each with its leader line and grades.
- [x] A division with no leader shows no "Led by" line.
- [x] A hidden division and everything under it are missing from the page after publish.
- [ ] Grade rows show the photo when there is one and a "Courses for <grade>" link.
- [ ] Clicking "Courses for Grade 7" scrolls to Courses with Grade 7 selected and only its courses listed.
- [ ] Choosing a grade or subject area updates the list and the URL without scrolling the page.
- [x] A category with no visible courses does not appear.
- [x] A course row links to its page.
- [ ] `/academics/courses/<slug>` shows the course name, description, subject area, grades and photo (when set).
- [ ] With different books per grade, the tabs show one grade at a time; the curriculum link appears only for grades that have one.
- [ ] A grade with no books says "No books listed for <grade> yet."
- [x] With the same books and curriculum for every grade, no tabs appear.
- [ ] Opening a course from a grade filter starts on that grade's tab.
- [ ] Tabs work with the keyboard (Tab to the tab list, arrows between tabs).
- [x] An unknown course slug shows the not-found page.
- [x] The header's Academics menu lists the divisions from data, then Courses and The school day; each jumps to its section.
- [x] The school day section is unchanged.
- [x] Every course page is in the pre-rendered output.
- [ ] At 390px nothing scrolls sideways; filters are two selects.
- [x] Typecheck, lint and build pass.

## Notes (2026-12-08)
Checked against the pre-rendered build with local data inserted by hand (divisions with descriptions, Junior/Senior high, 13 grades, 3 categories, 3 courses; nothing committed). Hidden division checked by turning High school's "Show on site" off directly in the local database, not through a real publish.

Left unticked, need a browser on the running site (Chrome extension not connected): side-by-side layout, grade photos (no photo in the local data), the "Courses for" scroll and filter, filter changes and URL, course photo, tab switching and per-grade curriculum, the no-books message on a tab, opening on the filtered grade's tab, keyboard tabs, 390px.
