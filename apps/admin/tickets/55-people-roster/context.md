# Admin ticket 55 — People roster

## Parent

`tickets/41-people-redesign`

## Why

Families see staff and student leaders on the website in a fixed order. Staff need to see that order, change it by dragging, and notice what blocks a person from going live, without opening each person. The old ticket 20 planned a table-less list plus separate edit pages; this ticket builds the list as the single People page, with editing in a modal (ticket 56).

## End state

- Route `/people` (section `people`) shows the roster. Breadcrumb "People" is the only title; the leaf stays "People" (no edit page).
- **Tabs** Staff (count) and Students (count) in the filter zone, pinned under the top bar with `StickyBar` like the Courses filters (owner decision 2026-12-08); the "Drag to change" note sits below it, tab in the URL (`?tab=staff|students`, default staff). Counts exclude archived people.
- **Students tab only:** school-year select (default the current year, `?year=<id>`) and a "Needs consent" chip (with count) that filters to students without recorded consent. Chip is a toggle (`?consent=missing`).
- **Rows** (one flat sortable list per tab, the website order): drag grip, 4:5 photo thumbnail or an initials tile (same fallback as the public site), name (honorific + full name), the **website label** (exactly what visitors see, from `getPersonTitle`), division (staff only; students show their school year), status badge, issue chips, and an edit affordance. The whole row opens the modal; the grip, chips and archive icon do not.
- **Issue chips** (warning style, sentence case): "No photo", "Hidden on website", "Needs consent" (students), "Also marked principal" (staff, second principal). Clicking a chip opens that person's modal focused on the matching field (`?edit=<id>&focus=photo|consent|visibility|role`).
- **Row hover actions:** Archive / Restore icon button with tooltip. Delete lives only in the modal.
- **Topbar:** icon-only primary plus (`useSetTopBarActions` via the page pattern) with tooltip "Add staff member" or "Add student leader" by tab. Clicking creates a draft row and opens its modal (ticket 56). The title badge shows "N students need consent" when N > 0 (`useSetTitleBadge`), counted for the selected year.
- **Previous-year students** (year select is not the current year): rows are read-only, grips disabled, plus hidden, with a quiet note "Not shown on the website." Opening a row still works (modal is read-only for them except archive).
- **Reorder** persists on drop to `sort_order` (staff: whole staff list; students: within the selected year only). Disabled for read-only edit state and for a filtered "Needs consent" view (ordering a subset is confusing).
- **Empty states:** Staff: "No staff on the website yet" + "Families see staff here once you add them." + "Add first staff member". Students (year): "No student leaders for {year}" + "Add student leader".
- **Read-only state:** when `useIsReadOnly()` is true, grips and plus are disabled with the existing lock reason.

## Builds on

- `tickets/41-people-redesign` children backend 10 and 37, domain 05 and 11
- `apps/admin/tickets/34-list-sticky-and-icon-actions` (sticky filters, icon plus, clickable rows)
- `apps/admin/tickets/40-uniforms-ux-polish` (`useSetTitleBadge`, issue chips)
- `apps/admin/src/components/SortableList`, `components/pagePatterns/ListPage`

## References

- `apps/admin/src/pages/{UniformsPage,DocumentsPage,EventsPage}` (page structure, filters, overlays)
- `apps/admin/src/services/uniforms` (service shape)
- `sunland-design-pdfs/03_admin/16_people-staff-list.pdf` (rows; chrome overridden, see parent)
- `CLAUDE.md` → "Topbar interaction model", "Sticky list headers"
