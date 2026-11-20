# 37 — Lunch page UX polish

## Summary

A review of the admin Lunch page (`/s/<school>/lunch`) in a real browser at 1440, 1280 and 390 px found a wrong breadcrumb, a misaligned "Today" column, repeated and unlabeled controls, a long item drawer, a hidden "Week details" form and a very long mobile page. This ticket fixes them without changing what the page stores or how it publishes.

## Goals

1. The breadcrumb names the page and week correctly; the topbar carries navigation only.
2. All five day headers align; "Today" is a badge, not an extra row.
3. Fewer, clearer controls per day and in the topbar.
4. The item drawer shows the fields first and says which day it is for.
5. The week's menu status and week details are visible without scrolling to the bottom.
6. Mobile shows one day at a time.

## Scope

Admin only (`apps/admin/src/pages/LunchPage/` and the shared `ImageField` input). No backend, no migrations, no `packages/domain` changes. Item photos stay large on desktop: they are what families see on the website.

## Children

- `apps/admin/tickets/40-lunch-board-chrome/` — breadcrumb title, topbar navigation, Today badge, per-day No lunch button, item-name clamp
- `apps/admin/tickets/41-lunch-item-drawer-layout/` — compact photo, two-column fields, day in the drawer title
- `apps/admin/tickets/42-lunch-week-summary/` — week summary bar, collapsible week details, Repeat modal intro
- `apps/admin/tickets/43-lunch-mobile-day-tabs/` — day tabs and compact cards below 640 px

## Order

40 first (it removes the topbar label that 42 sits beside), then 41, 42, 43. 41 and 43 are independent.

## References

- `apps/admin/src/pages/LunchPage/`
- `apps/admin/tickets/39-lunch-item-drawer/` — the drawer this refines
- `apps/admin/tickets/35-remove-edit-lock/` — why the topbar shows no lock pencil on this page
- `CLAUDE.md` → "Topbar interaction model", "Page title ownership", "Typography rules (admin)"
