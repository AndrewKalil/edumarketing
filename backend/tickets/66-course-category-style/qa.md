# QA

- [ ] `course_categories` has nullable `icon` and `colour`; existing rows are untouched
- [ ] `icon` of `"flask conical"` or `""` is rejected; `FlaskConical` is accepted
- [ ] `colour` of `"#ff0000"` or `"magenta"` is rejected; each of the 12 keys is accepted
- [ ] `public_api.course_categories` returns `icon` and `colour` as the last columns; anon can still select
- [ ] A draft change setting both, then publish, shows them in the public view
- [ ] A draft change setting only `colour` leaves `icon` as it was
- [ ] An editor without the academics section cannot change them
- [ ] `pnpm db:types` regenerated; no hand edits; `docs/schema.md` updated
