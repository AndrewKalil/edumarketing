# 34 — List sticky headers and topbar icon actions

## Parent

`tickets/34-admin-edit-ux/`

## Why

Three follow-up usability refinements identified after the Phase-2 UX pass:

1. The three-dot overflow menu on event/announcement edit pages adds unnecessary indirection — clicking the trigger to reveal a menu is one extra step for common actions.
2. The "Add an event" / "Post an announcement" text button in the topbar takes too much space and is inconsistent with the icon-only style of the rest of the topbar.
3. On list pages (Events, Announcements) the Segmented tabs, filter inputs, and table column headers scroll away — users must scroll back to the top to change filters or see column context on long lists.

## End state

- **Edit pages:** EventActions and AnnouncementActions render a row of discrete `Tooltip`-wrapped icon buttons (Archive/Restore, Duplicate, Delete) directly in the topbar. No dropdown, one click per action.
- **List pages:** The "Add" primary action is a themed-primary `<Button type="primary" icon={<Plus/>}/>` with the full label as a Tooltip. No visible text in the button.
- **List pages scrolling:** Segmented tabs + filters row sticks below the topbar (`top: var(--topbar-height)`). `.admin-table thead th` sticks below the filters row (`top: calc(var(--topbar-height) + var(--list-filters-height, 0px))`), scoped to `.list-page` so modals and other tables are unaffected. `--topbar-height: 4rem` defined in `theme-defaults.scss` (single source of truth replacing hardcoded `h-16`). Filter zone height is measured by `useStickyOffset` (ResizeObserver) and written as `--list-filters-height` on the `ListPage` root.

## Builds on

- `apps/admin/tickets/11-topbar-actions/` — TopBarActionsSlot and useSetTopBarActions pattern
- `apps/admin/tickets/12-lock-indicator/` — Tooltip + icon-button convention established here
- `apps/admin/tickets/13-field-row-layout/` — CardSection and stacked-label field layout (Phase 2)

## References

- Design plan: `~/.claude/plans/just-to-make-sure-soft-leaf.md`
- Visual standards: `apps/admin/CLAUDE.md` → "Admin visual design standards"
- Changed files:
  - `apps/admin/src/pages/EventEditPage/EventActions/` (all files, utils deleted)
  - `apps/admin/src/pages/AnnouncementEditPage/AnnouncementActions/` (all files, utils deleted)
  - `apps/admin/src/pages/EventsPage/EventsPage.tsx`
  - `apps/admin/src/pages/AnnouncementsPage/AnnouncementsPage.tsx`
  - `apps/admin/src/components/pagePatterns/ListPage/ListPage.tsx` (+ new ListPage.hooks.ts)
  - `apps/admin/src/styles/globals.scss`
  - `apps/admin/src/styles/theme-defaults.scss`
  - `apps/admin/src/components/AppShell/TopBar/TopBar.module.scss`
