# Ticket 18 — Lunch menus

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
The canteen manager's daily tool: a Monday–Friday board per week with photos of the food, week navigation, copying a week forward, and "No lunch" days. It replaces the Lunch placeholder route. The earlier version of this ticket (accordion, inline row editing) is superseded by the owner's decisions below.

## What you will have at the end
- A **week board**: five day columns (Mon–Fri) of **photo-topped item cards**. The board is the preview; there is no separate preview column.
- A **right-hand edit panel** for the selected item. No modal, no Save button, everything autosaves.
- **Topbar controls**: previous / next / today / week picker, and icon-only actions: Copy last week, Copy to next week, Repeat until a date.
- Per-day **No lunch** switch with a note, inline "Add item", drag reorder within a day, "Move to day" in the panel.
- Week details card (title, notes for parents; shown once the week has a menu), empty-week state, next-week-missing banner, status badge next to the breadcrumb.

## What this builds on
Admin tickets 08–10, 14 (image field); backend 09 (tables, `copy_lunch_week_to_draft`, `repeat_lunch_week_to_draft`); domain 10 (lunch types, day status, repeat targets).

## Key concepts
**The board is the preview, the panel is the form.** Clicking an item card selects it and opens the panel on the right. The panel is a sticky `CardSection` column on desktop and a full-screen antd `Drawer` on mobile. Only one item is selected at a time; selecting another swaps the panel. Esc or a close icon deselects.

**Photos get prominence.** Each item card is a small card with a 16:9 photo on top, then the name, then `Kind · $price` in muted text, and a small "Special" text label when set. An item with no photo shows a plain placeholder with an "Add photo" prompt (click selects the item and focuses the photo field in the panel). Colours: none per kind or category; tokens only (Agenda feedback applies).

**Add item is inline.** Each day ends with an "Add item" input. Typing a name and pressing Enter creates the item (`useAutosaveRow().createRow` on `lunch_items`) and selects it so photo, price and tags can follow in the panel.

**No lunch.** The day header carries the switch (`is_no_lunch`). On: the item list is replaced by a note field (`note`). A day with no items and no No lunch shows "Menu to be confirmed" and a muted line that this is what the website will say.

**Empty weeks are not stored.** Navigating to a week with no menu is only the `?week=` URL param plus an empty state; nothing is written to the database or the draft. The week is created **lazily by the first real edit**: adding the first item, or turning on No lunch for a day, records one `create lunch_weeks`, five `create lunch_days` (weekday 1–5) and that item (or the No-lunch day) in a single batch. The database requires exactly five days and at least one meal or No-lunch day at publish, and the batch satisfies both. Later items only create `lunch_items`.

**Copy and repeat go through the server so the result is a reviewable draft.**
- *Copy last week* (shown when the week is empty): `copy_lunch_week_to_draft(previousWeekId, thisMonday)`. Disabled with "There's no menu for the previous week to copy." when it doesn't exist.
- *Copy to next week*: `copy_lunch_week_to_draft(thisWeekId, nextMonday)`. Works for a published week and for one that is only a draft.
- *Repeat until…*: a modal with a date picker; the preview lists each target week (from `getRepeatTargetMondays`) marking weeks that already have a menu as "Skipped (already has a menu)". Confirm calls `repeat_lunch_week_to_draft(thisWeekId, until)`; toast "Created N weeks, skipped M". Existing weeks are never overwritten.

**Chronological order.** Days run Monday to Friday and weeks move forward as the user pages; nothing on this screen is newest-first.

**States.** Week without a menu (empty state: "Copy last week", or just add the first item); copy target exists (server error mapped to "A menu for that week already exists. Open it."); a holiday event on a day shows a hint with one-tap "Mark No lunch"; past week read-only with "Duplicate to a future week" (school admin may "Edit anyway", a UI rule); Thursday-or-later banner when next week is missing, with Copy to next week.

**Differences from the PDFs.** No "Update website" bar and no Save button; edits to a live week are drafts reviewed on the review screen. The review screen shows each created week, day and item (and its dependencies) like any other change.

**Mobile.** Day columns stack (today first); the item panel becomes a full-screen drawer; topbar actions stay icon-only.

## Affected files
- `src/pages/LunchPage/` — `LunchPage.tsx`, `LunchPage.hooks.ts` (or `hooks/` if several), `.constants.ts`, `.types.ts`, `.utils.ts`, and sibling folders `LunchTopBarActions/`, `WeekDetails/`, `LunchBoard/`, `LunchDay/`, `LunchItemCard/`, `LunchItemPanel/`, `LunchEmptyWeek/`, `RepeatWeekModal/`
- `src/services/lunch/` (`lunch.ts`, `lunch.constants.ts`, `lunch.types.ts`, `index.ts`) and `src/services/index.ts`
- `src/hooks/useLunchWeekOverlay/` (live + draft rows for weeks, days, items)
- `src/routes/AppRoutes/` (real Lunch route instead of `PlaceholderPage`), `src/pages/index.ts`
- `src/pages/DashboardPage/NeedsAttention/*` (replace `isNextLunchWeekMissing: null`)

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.9, §6.9, §10.3
- `sunland-design-pdfs/03_admin/12_lunch-week.pdf`, `13_lunch-week-not-started.pdf`, `05_dashboard-section-editor-canteen.pdf`, `24_phone-gallery.pdf`
- Patterns to copy: `pages/EventsPage/CalendarTopBarActions` and `EventsPage.tsx` (`createElement` in `useMemo` → `useSetTopBarActions`); `hooks/useEventOverlay`; `pages/EventEditPage/PhotoCard` (`ImageField`); `pages/TermsPage/TermsList` (`SortableList` + `useAutosaveList().reorder`); `components/AppShell/MobileDrawer`
- Backend `09-lunch`; domain `10-lunch`

## As built
Built as described, with these decisions and gaps:
- **Layout.** The board is auto-fill columns (minimum 15rem), so five across on a wide screen and fewer on a laptop; the sortable row's own padding and drag handle need that width. Week details sit below the board, always expanded (not collapsed).
- **Photo cards.** `price` is shown as a plain two-decimal number with no currency symbol: the app has no school currency yet.
- **Removing the last meal.** Deleting the last item of a week that exists only in my draft (and has no No lunch day) undoes the week, its five days and its items (`undo_change`, newest first), so the week goes back to "No menu yet". If those changes are still in the save queue it says "Still saving" and does nothing. On a published week the item is deleted normally and the publish check reports a week with no meal.
- **Rows created in the draft** only carry their created columns, so `useLunchOverlay` fills the defaults (`kind` main, `price` null, and so on) before the screen sees them.
- **Dashboard.** `isNextLunchWeekMissing` is now computed from the published weeks (`getNextLunchMonday`).
- **Not built yet:** past-week read-only with "Edit anyway", and the holiday hint with one-tap "Mark No lunch".
- **Review screen.** Lunch rows get their table labels, but each week, day and item is its own group, so a copied week lists about sixteen groups. Grouping them under the week is a candidate follow-up.
