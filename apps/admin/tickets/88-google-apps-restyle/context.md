# Admin 88 — Cleaner admin look across the app

## Parent
`tickets/60-academics-structure/context.md`

## Why
The owner wants the admin to feel cleaner, closer to Google's apps. Tickets 83 to 87 build Academics in that look; without this ticket every other admin page keeps the older boxed look and the two styles sit side by side.

## End state
The same visual language on every admin page, keeping the school's brand (dark sidebar, green and gold, Open Sans):
- **Surfaces:** a page's lists sit on one white sheet with 16px corners and no border, on the tinted page background. No boxes inside boxes.
- **Lists:** rows separated by a thin line, light hover tint, row tools (drag, archive) shown on hover and focus. The normal state is not tagged; only exceptions ("Needs a photo", "Hidden") show.
- **Controls:** buttons with 8px corners (never pill or circle); inputs and selects 40px with 8px corners; filters as chips; search as a rounded filled bar.
- **Top bar:** same background as the page (no white strip), breadcrumb with chevrons, count as a small rounded badge, "Saved to your draft" with a cloud icon, square-rounded primary plus button (8px, not a circle).
- **Dialogs:** 24px corners, 22px title, two-column with a grey preview panel, footer "Changes save to your draft as you type." next to Done.
- **Shadows** only on floating things (dialogs, popovers, floating add buttons, bottom sheets).
- Sidebar unchanged (dark, gold indicator), per `CLAUDE.md`.

`CLAUDE.md`'s "Admin visual design standards" is updated to describe this look, replacing the parts it contradicts (CardSection headers, `admin-table` styling details stay for real tables).

## Builds on
- `apps/admin/src/App.tsx` (`THEME`, `PLATFORM_ANTD_TOKENS`), `apps/admin/src/styles/theme-defaults.scss`, `globals.scss`
- `apps/admin/src/components/AppShell/TopBar`, `components/CardSection`, `components/pagePatterns/*`, `components/SortableList`
- The `SheetList` and `ListRowStatus` components from `apps/admin/tickets/85-grades`

## References
- Canvas, all "Admin · …" boards: https://claude.ai/artifact/TBPFvuhVrw3zpGNRvyD71q
- Owner request, 2026-12-08: "make it a little more clean, like Google apps".
