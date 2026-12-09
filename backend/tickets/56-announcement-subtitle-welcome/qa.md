# QA

- [ ] `pnpm db:reset` applies all migrations without error.
- [ ] `subtitle` of `'   '` is refused; `null` and real text are accepted.
- [ ] Setting `is_welcome` on a second announcement in the same school (first not cleared) is refused at publish.
- [ ] One publish that clears A and sets B succeeds.
- [ ] A welcome announcement in another school is not affected.
- [ ] An archived welcome announcement does not block another.
- [ ] `is_pinned` behaviour is unchanged (several pinned rows still allowed).
- [ ] `public_api.announcements` returns `subtitle` and `is_welcome`.
- [ ] `pnpm db:types` includes both new columns.
