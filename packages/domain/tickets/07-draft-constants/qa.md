# Ticket 07 — QA checklist

Tests are paused: items are verified by typecheck, lint, the CI script and manual inspection, not test files.

- [ ] `EDIT_LOCK_TTL_MINUTES` is 15 and the CI script confirms it equals `edit_lock_ttl_minutes()` in the migrations
- [ ] The other five constants match `contracts/draft-constants.json`; those without a SQL function yet are marked `pending`
- [ ] `pnpm check:draft-constants` fails when the TS value, the JSON or the SQL value is changed
- [ ] Overlay of a live row + a pending update returns the new value and leaves the live row untouched
- [ ] Undone, dropped, published and conflicted changes do not affect the overlay
- [ ] Overlay output is independent of the order of the `changes` array (sorted by `seq`)
- [ ] Two pending updates of the same field: the later `seq` wins
- [ ] An update to `null` sets the field to `null`
- [ ] A create + update shows one new row with `isNew` and the updated field; the row id is the change `rowId`
- [ ] Singleton overlay works with `keyField: "schoolId"` (live row has no `id`)
- [ ] Archive sets `archivedAt`, restore clears it, delete removes the row
- [ ] Changes of other tables are ignored
- [ ] Update `field` given in snake_case patches the camelCase property
- [ ] `canUndoChange` is false when a later pending edit of the same field exists, true for a different field of the same row
- [ ] Undoing a `create` is blocked while a pending child references it (by row or by id inside a value); undone dependents do not block
- [ ] `getPublishClosure` adds the parent create when only the child is selected, and is transitive; a parent alone adds nothing
- [ ] `getRestorePreview` lists exactly the pending changes after the chosen `seq`
- [ ] `describeChange` produces a readable sentence for each op
- [ ] `getDraftErrorCode` maps `LOCKED`, `FORBIDDEN`, `HAS_DEPENDENTS`, `DEPENDENCY_MISSING`
- [ ] `pnpm -r typecheck` and `pnpm -r lint` pass with zero warnings
