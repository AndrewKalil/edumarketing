# QA

- [x] The wizard shows a Gallery step with this year's photos; evergreen photos are not listed.
- [x] Pinned photos default to Keep; other photos default to Leave behind.
- [x] "Keep all" and "Leave all" set every row.
- [x] The summary shows the three counts and matches the choices.
- [x] After finishing and publishing, a Keep photo has the new year and shows on the public site.
- [x] An Evergreen photo has no year and keeps showing on the public site.
- [x] A Leave behind photo is no longer on the public site and still appears in the admin under its old year.
- [x] A school with no gallery photos skips the step without an error.
- [x] At 390px the step has no sideways scroll and the choice control is usable.
- [x] `pnpm --filter admin typecheck` and `lint` pass with zero warnings.

Verified 2026-12-09 with Playwright (system Chrome) against local stack, dev admin account. Publish items (Keep/Evergreen/Leave behind outcomes and public view) checked by running `start_school_year_to_draft` + `publish_changes` in a rolled-back SQL transaction with the same `gallery` option the wizard sends. Local thumbnails show broken because the seed's 1200px images are not in local storage (ORB-blocked), not a wizard bug.
