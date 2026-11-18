# Ticket 10 — Review and publish

## Parent
`tickets/07-admin-draft-workflow/context.md`

## Why this ticket exists
This is where the owner sees **everything that changed** before anything goes live, and decides what to keep. The list supports two actions per change: **Restore to here** (discard everything after that point, with a warning) and **Undo this change** (put the field back, only when nothing depends on it). School admins publish the selection; everyone else submits it for approval.

## What you will have at the end
Route `/s/:school/review`: grouped change list with old → new, who and when; checkboxes (all selected by default); Undo; Restore to here with the warning modal; "Show undone"; validation summary before publishing; **Publish** (admins) or **Submit for approval** (others); success states.

## What this builds on
Tickets 03, 08, 09; backend 18 and 33 (`acquire_lock`, needed because Undo/Restore require the lock); `packages/domain/07-draft-constants` helpers.

## Key concepts
**Grouped by item.** Changes are shown per item ("Announcement: Sports day moved to Friday") with its field changes nested, in the order made. Creates show as "New announcement". Deleted/archived items are marked.

**Undo vs Restore** (the owner's rules):
- **Undo this change** — put that field back to its original value. Enabled only if no later pending change depends on it (`canUndoChange`). Otherwise disabled with: "2 later changes depend on this. Undo them first, or restore to an earlier point."
- **Restore to here** — go back to the state right after this change and discard everything after it. Always enabled for the draft owner while the draft is `open` (it re-acquires the lock first); opens a modal listing exactly what will be lost (`getRestorePreview`), with a warning tone, **Restore** (danger) and **Cancel**. Discarded changes are kept as "undone" history (optional "Show undone").

**Selection.** Checkboxes choose what to publish; dependencies are auto-selected and shown ("Also including 2 changes this depends on"); unselecting a change that others depend on unselects those too, after a confirmation line. Unselected changes stay in the draft.

**Validate before publishing.** "Check before publishing" runs `validate_publish` (dry run) and shows an error summary card ("Please fix 2 things before publishing") with links to the offending item/field; Publish stays enabled but is re-validated by the server and a failure shows the same summary (nothing goes live).

**Roles.** Publish is rendered only for `can.publish`; others see **Submit for approval** (ticket 11).

## Affected files
`src/pages/ReviewPage/*` and subcomponents `ChangeGroup/`, `ChangeRow/`, `RestoreModal/`, `PublishBar/`, `ValidationSummary/`, `ReviewEmptyState/`; services `drafts` (`getDraftForReview`, `undoChange`, `restoreToChange`, `validatePublish`, `publishChanges`); `~constants/drafts.ts` (`CHANGE_TABLE_LABELS`); `AppRoutes` (replaces the placeholder route)

## References
- `docs/schema.md` §2.11
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §8.5 (error summary), §8.15 (dialogs), §10.2–10.3, §12.5 (confirmations), §12.6 (success feedback)
- `sunland-design-pdfs/03_admin/11_event-edit-validation-errors.pdf`, `09_announcement-edit.pdf`
- Backend `18-draft-engine-rpcs`
- `tickets/07-admin-draft-workflow/context.md` "Shared decisions" (wins over anything in this ticket that disagrees)
