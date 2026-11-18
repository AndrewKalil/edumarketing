# Ticket 10 — Technical implementation

## Page state
`useReviewPage()` in `ReviewPage.hooks.ts` combines: `useDraft()` (changes), `useOverlayLabels()` (human labels for rows via live data + overlay), selection state (`Set<string>`), modal states (`useDisclosure` from shared-logic). Derived with domain helpers: `groupChangesByItem`, `canUndoChange`, `getRestorePreview`, `getPublishClosure`.

## Handlers (all `useCallback`)
- `onUndoHandler(changeId)` → `undoChange`; on `HAS_DEPENDENTS` (stale client) refetch and show the message
- `onRestoreOpenHandler(changeId)` → opens the modal with `getRestorePreview`; `onRestoreConfirmHandler` → `restoreToChange`, clears selection of undone changes
- `onToggleSelectionHandler(changeId)` → uses `getPublishClosure` to add/remove dependencies
- `onValidateHandler` → `validatePublish(draftId, selectedIds)`; maps errors (`change_id`, `message`) to rows and fills the summary
- `onPublishHandler` → `publishChanges(draftId, selectedIds)`; on success: toast "Published. The website will update within about 5 minutes.", invalidate draft/overlay/lock/dashboard queries; on `DEPENDENCY_MISSING` select the missing ones and retry once; on a constraint failure show the summary and keep everything

## Change row (`ChangeRow.tsx`)
Checkbox · field label · `old → new` (truncated with expand) · who · time (`formatRelative`) · actions (Undo, Restore to here in an overflow menu on mobile). A conflicting or published change is not selectable. Rows of undone changes (when "Show undone" is on) are muted and have no actions.

## Restore modal copy
Title "Restore to this point?"; body "These {n} changes will be discarded:" + the list (grouped, max 10 then "and {k} more"); note "Your earlier changes stay in the draft. You can't redo this."; buttons **Restore** (danger) / **Cancel**. Focus lands on Cancel.

## Publish bar
Sticky at the bottom: count selected, **Check before publishing**, **Publish N changes** (primary, admins) or **Submit for approval** (others). When the selection is empty: disabled with reason "Select at least one change."

## Tests
- Grouping and ordering; old → new rendering for text, boolean, date, media (shows thumbnail), reorder ("Moved to position 2")
- Undo enabled/disabled per dependency state, with the disabled reason text
- Restore modal lists exactly the later changes; confirm calls the RPC and refreshes the list
- Selection closure auto-selects dependencies and explains it; unselecting a parent asks to unselect children
- Validation summary links focus the row; failed publish keeps the draft intact
- Role gating: editor sees Submit not Publish
- Show-undone toggle; mobile layout; axe
