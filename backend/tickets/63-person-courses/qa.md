# QA

- [ ] `person_courses` exists; deleting a person or a course removes its links
- [ ] A link to a person or course of another school is rejected at commit
- [ ] `public_api.person_courses` omits links of a hidden or archived person, and of a hidden or archived course
- [ ] Renaming a course changes nothing in the link; the public view still returns it
- [ ] A draft create then publish of a link adds it; a draft delete then publish removes it
- [ ] An editor without the people section cannot create a link
- [ ] Seeded teachers have links for every course name that matches; unmatched names are listed in `SEED-DECISIONS.md`
- [ ] Seeded teachers have `bio_md` null and `show_on_site = true`
- [ ] `pnpm db:types` regenerated; no hand edits
