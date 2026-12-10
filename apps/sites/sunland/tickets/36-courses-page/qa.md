# QA

- [x] `/academics/courses` opens, titled "Courses", breadcrumb Home / Academics / Courses, and exists as a pre-rendered file
- [ ] Menu: Academics dropdown (desktop and mobile) lists "Courses" and it opens the new page; Academics stays highlighted there and on a course page
- [ ] "Courses for Grade 7" on a grade row opens `/academics/courses?grade=…` with the grade select on Grade 7 and only its courses listed
- [ ] The same link from a grade with no courses shows "No courses for Grade N yet."
- [ ] Subject filter list and the mobile select still filter and update the address; reload keeps the filter; the pre-rendered HTML (view source) is unfiltered
- [ ] A course row opens the course page; with `?grade=` active the course page opens on that grade's tab
- [ ] Course page breadcrumb "Courses" returns to `/academics/courses` and keeps the grade when there was one
- [ ] Course page "Subject area" shows the badge and links to the list filtered to that subject
- [ ] "All <category> courses" on a course page links to the filtered list
- [ ] Each category heading in the list and each entry in the wide subject filter shows its badge; a category with no icon or colour shows the default
- [ ] A division called "Courses" gets the anchor `courses` and scrolls correctly on Academics
- [x] No `AcademicsSectionId.Courses` left in the code; typecheck, lint and build clean
- [ ] Teacher card course links, Resources book lists and footer still work
- [ ] Mobile 390px: filters, badges and rows fit, no sideways scroll
