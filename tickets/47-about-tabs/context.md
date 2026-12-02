# 47 — About tabs

## Summary

Split the admin About board into three tabs, one list per tab, instead of three cards stacked on one long page.

| Tab | Card inside |
|---|---|
| Why us? | Why families choose Sunland |
| History | Our history |
| Principles | Principles |

This supersedes the "stacked cards" layout in `tickets/46-about-redesign`. Everything else from that ticket stands: full-width cards, autosave into the draft, placeholder flags.

## Goals

- The office works on one list at a time without scrolling past the others.
- Unconfirmed text in a hidden tab is still visible from the tab bar.
- A tab can be linked to and survives a reload.

## Scope

In: tab bar on the admin About page, active tab in the URL, "needs confirming" count on each tab.

Out: card contents, services, database, public About page, tests.

## Children

| Ticket | Folder | Description |
|---|---|---|
| 67-about-tabs | `apps/admin/tickets/67-about-tabs` | Tabs, URL state, per-tab count |

## References

- `tickets/46-about-redesign`
- `apps/admin/src/pages/PeoplePage/hooks/usePeopleParams.ts` (tab in URL)
