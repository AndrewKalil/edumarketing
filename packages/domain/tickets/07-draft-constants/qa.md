# Ticket 07 — QA checklist

- [ ] `EDIT_LOCK_TTL_MINUTES` is 15 and equals `select edit_lock_ttl_minutes()` locally
- [ ] `ANNOUNCEMENT_DEFAULT_EXPIRY_DAYS` is 30 and equals `select announcement_default_expiry_days()`
- [ ] `scripts/ci/check-draft-constants.ts` fails when one side is changed
- [ ] Overlay of a live event + a pending title update returns the new title and leaves the live row untouched
- [ ] Undone, dropped, published and conflicted changes do not affect the overlay
- [ ] Overlay output is independent of the order of the `changes` array (sorted by `seq`)
- [ ] `canUndoChange` is false when a later pending edit of the same field exists, true otherwise
- [ ] Undoing a `create` is blocked while a pending child references it
- [ ] `getPublishClosure` adds the parent create when only the child is selected
- [ ] `getRestorePreview` lists exactly the pending changes after the chosen point
- [ ] `describeChange` produces a readable sentence for each op
- [ ] Coverage 100% on `src/draft`; lint and typecheck pass
