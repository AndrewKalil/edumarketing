# 76 — Three-month events and a full-year calendar page

## Summary
On the school site, the Events section of `/calendar` shows three months only (previous, current, next) with a "View the full year" button. The button opens `/calendar/view`: every month of the school year as a calendar, scrolled on one page, like the printable calendar.

## Why
The events list grows to the whole school year, so families scroll past months that are long over to find this one.

## Owner decisions
- The current month sits in the middle.
- In the first and last month of the school year, three real months are still shown (the current one is then first or last).
- In the summer break the last three months of the school year are shown.
- Holidays stay out of the three columns; they keep their own section.

## Scope
In: the Sunland site. Out: admin, backend, `packages/domain`, the printable PDF's appearance, the subscribe feed, tests (paused).

## Children
| Status | Area | Ticket | Folder |
|---|---|---|---|
| partial: built, runtime QA pending (needs local Supabase) | Sunland site | three-month events and `/calendar/view` | `apps/sites/sunland/tickets/40-calendar-year-view` |
