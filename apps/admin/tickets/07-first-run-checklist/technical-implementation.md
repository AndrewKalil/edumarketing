# Ticket 07 — Technical implementation

`getChecklistState(snapshot)` pure function in `FirstRunChecklist.utils.ts` (item list in `CHECKLIST_ORDER`) receives one boolean per rule from `hooks/useChecklistInputs.ts` (existing overlay hooks and queries; `null` until all have loaded, so nothing flashes) and returns `{ items: [{ key, label, isDone }], doneCount, totalCount }`. Labels and paths (`CHECKLIST_PATHS`, turned into links by the component) from `FirstRunChecklist.constants.ts`.

`hooks/useHideChecklist.ts` wraps `localStorage` in try/catch and falls back to in-memory state. The checklist shows when `doneCount < 6` and not hidden; once all 6 are done it disappears and the normal dashboard shows.

## Tests
Each rule ticks independently; draft data ticks items; progress text pluralization; hide persists and can be restored; all done → normal dashboard; keyboard and screen-reader semantics (checklist is a list with state text, not colour only); axe.
