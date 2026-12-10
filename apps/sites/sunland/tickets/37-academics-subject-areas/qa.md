# QA

- [x] Academics shows a "Courses" section with one tile per category that has visible courses, in the admin's category order
- [ ] Each tile shows the icon and colour set in the admin; a category with none shows the default icon on Brand
- [x] Tile text reads "1 course" or "N courses" and matches the Courses page
- [ ] A tile opens `/academics/courses?subject=…` with that subject active
- [ ] "See all courses" opens `/academics/courses` unfiltered
- [ ] A category with only archived or hidden courses does not appear; with no categories the whole section is gone and the page has no gap
- [ ] After publishing a changed icon or colour in the admin, the tile updates on the next build or load
- [ ] `/academics#courses` redirects to `/academics/courses`; `/academics?grade=ID#courses` and `?subject=ID#courses` redirect keeping the query; back button does not return to the redirecting address
- [ ] `/academics#<division anchor>` and `#day` still scroll to their sections
- [ ] The Academics page loads without fetching course grades (check network or loader)
- [ ] Contrast of name and count text on tiles is readable; badge is decorative (hidden from screen readers)
- [ ] Mobile 390px: one column, no sideways scroll; tablet 768px: two columns
- [x] Typecheck, lint and build clean; pre-rendered `dist/academics/index.html` contains the tiles
