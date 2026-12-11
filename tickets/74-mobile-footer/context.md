# 74 — Mobile footer layout

## Summary
On phones and tablets the Sunland site footer is cramped: the brand block and the School column share one row, and the other two link columns wrap below. Give it two clear rows: the brand block centred on top, the three link columns side by side underneath.

## Why
At 390px the crest, address and School links sit in a half-width grid cell each and read as jammed (owner screenshot, 2026-12-11).

## Owner decisions (2026-12-11)
- Row one: crest wordmark, address, phone and email, centred.
- Row two: School, Parents and Contact as three columns.
- Mobile only. The desktop footer does not change.

## Scope
In: footer layout at the `narrow` breakpoint (960px and below). Out: footer content, links, desktop layout, tests (paused).

## Children
| Status | Area | Ticket | Folder |
|---|---|---|---|
| todo | Site | mobile footer layout | `apps/sites/sunland/tickets/39-mobile-footer` |
