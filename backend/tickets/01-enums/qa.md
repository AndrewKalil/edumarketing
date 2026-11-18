# Ticket 01 — QA checklist

- [ ] `pnpm db:reset` applies `0001_enums.sql` without error
- [ ] `\dT+` in psql lists all enums from the SQL above
- [ ] `section_key` has exactly 12 labels matching `docs/schema.md` §2.3
- [ ] No draft-engine enum exists yet (`draft_status` absent)
- [ ] `pnpm db:test` passes the enum test
- [ ] `pnpm db:types` regenerates types and `Database["public"]["Enums"]["section_key"]` is a 12-member union
