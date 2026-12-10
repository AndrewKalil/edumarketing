# QA

- [ ] `achievements` exists; deleting a school deletes its achievements
- [x] A blank `title` or `year_label` is rejected
- [ ] A photo from another school is rejected
- [x] Featuring a fourth live achievement fails at commit; swapping featured (unset one, set another) in one draft succeeds
- [ ] An archived featured achievement does not count toward the cap
- [ ] `public_api.achievements` omits archived rows and rows of inactive schools
- [ ] The view returns an empty `image_alt` for a decorative photo
- [ ] Draft create, then publish, adds the row to the public view; draft archive, then publish, removes it
- [ ] An editor without the academics section cannot create one
- [x] `pnpm db:types` regenerated; no hand edits
