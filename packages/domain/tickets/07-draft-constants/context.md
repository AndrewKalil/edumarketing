# Ticket 07 — Draft constants and overlay logic

## Parent
`tickets/03-draft-engine/context.md`

## Why this ticket exists
The draft engine lives in the database (backend ticket 18), but the admin needs three things from it in TypeScript: the same numeric constants (so the lock banner counts down the same 15 minutes), a way to **show live data with pending draft changes applied** (the overlay), and a mirror of the "can this change be undone" rule to enable or disable the Undo button. All three are pure functions. (Tests are paused project-wide, so no test file for now.)

## What you will have at the end
- Constants: `EDIT_LOCK_TTL_MINUTES = 15`, `ANNOUNCEMENT_DEFAULT_EXPIRY_DAYS = 30`, `REBUILD_QUIET_PERIOD_MINUTES = 5`, `MESSAGE_RETENTION_MONTHS = 12`, `CONTACT_RATE_LIMIT_PER_HOUR = 5`, `INVITE_VALID_HOURS = 24`
- `applyDraftChanges(rows, changes)`: live rows + pending changes → effective rows
- `getEffectiveRow(live, changes)` for one row
- `getDependents`/`canUndoChange(changeId, allChanges)` mirroring the server
- `DraftErrorCode` (`LOCKED`, `FORBIDDEN`, `HAS_DEPENDENTS`, `DEPENDENCY_MISSING`) + `getDraftErrorCode`
- `ChangeOp`, `ChangeState`, `DraftStatus` enums mirroring the DB enums
- `groupChangesByItem(changes)` and `describeChange(change, labels)` for the review screen ("Changed title from 'A' to 'B'")
- `getRestorePreview(changes, targetSeq)`: which changes would be lost
- `getPublishClosure(selectedIds, changes)`: selection plus required dependencies (the UI auto-checks them)
- `contracts/draft-constants.json` (generated from SQL in CI)

## What this builds on
Tickets 00, 01; backend ticket 18 defines the server side these mirror.

## Key concepts
**Overlay semantics.** For each `(table, rowId)`: start from the live row (or nothing); apply `pending` changes in `seq` order: `create` builds the row, `update` sets one field, `archive`/`restore` set `archivedAt`, `delete` removes the row. `undone`, `dropped`, `published` and `conflicted` changes are ignored. The result is what the admin lists show and what **Preview** renders.

**Engine facts.** See `technical-implementation.md` "Engine facts": latest pending wins, JSON null = SQL NULL, create carries a whole row, singleton tables (`school_id` key, no `id`, update-only), 4-table registry today, error codes.

**Mirroring dependencies.** The server derives dependencies (previous change on the same field, creation of the same row, creation of any row whose id appears in the value). The client recomputes the same relation from the change list to decide Undo availability. The server remains authoritative (it returns `HAS_DEPENDENTS` if the client is stale).

**Constants have one home per side.** SQL has the functions (`edit_lock_ttl_minutes()`, …); this module has the TS constants. CI runs `scripts/ci/check-draft-constants.ts`, which asks the local database for each value and fails if it differs from `draft-constants.json`/the TS constants.

## Affected files
`packages/domain/src/draft/{draft.ts,draft.types.ts,draft.constants.ts,draft.utils.ts,index.ts}`, `packages/domain/src/enums/enums.ts`, `packages/domain/src/index.ts`, `packages/domain/contracts/draft-constants.json`, `scripts/ci/check-draft-constants.ts`

## References
- `docs/schema.md` §2.11
- Backend `17-drafts-tables`, `18-draft-engine-rpcs`, `08-announcements-documents` (expiry default)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §10, §12.3
