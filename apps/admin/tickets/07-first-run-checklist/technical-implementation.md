# Ticket 07 — Technical implementation

`getChecklistState(snapshot)` pure function in `FirstRunChecklist.utils.ts` receives counts/flags from `useChecklistInputs()` (parallel small queries + the overlay from the current draft) and returns `[{ key, label, isDone, href }]` plus `doneCount`. Labels and hrefs from `FirstRunChecklist.constants.ts`.

`useHideChecklist()` wraps `localStorage` in try/catch and falls back to in-memory state. The checklist shows when `doneCount < 7` and not hidden; once all 7 are done it disappears and the normal dashboard shows.

## Tests
Each rule ticks independently; draft data ticks items; progress text pluralization; hide persists and can be restored; all done → normal dashboard; keyboard and screen-reader semantics (checklist is a list with state text, not colour only); axe.
