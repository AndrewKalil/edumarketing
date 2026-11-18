# Ticket 11 — QA checklist

- [ ] `pnpm db:reset` applies `0011` without error
- [ ] Group with blank `label` rejected; option with blank `caption` rejected
- [ ] Option in a group from another school rejected
- [ ] Option image from another school rejected
- [ ] Deleting a group deletes its options
- [ ] An option without an image is allowed
- [ ] Authenticated users cannot write either table directly
- [ ] `pnpm db:test` passes
