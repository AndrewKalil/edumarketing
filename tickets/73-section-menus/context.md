# 73 — Section menus and Honours

## Summary
Athletics, Admissions, About and Settings adopt the Academics layout: one section open on the left, a **section menu** on the right (a bottom sheet on phones), each section on its own route. Athletics › Honours is rebuilt like Academics › Achievements so honours can have a photo, a description and a featured flag.

## Why
Academics was restructured into sections with a right menu. The other multi-part pages still use tabs or a two-column grid of cards, so the admin feels like two products. Honours are bare rows with no photo.

## Owner decisions (2026-12-10)
- Same menu pattern as Academics (`SectionMenu`, `SectionSheet`, `SectionLink`, `AcademicsLayout`), generalised and shared. Tabs and card grids go away.
- Sections: **Athletics** Teams, Honours. **Admissions** How to apply (steps, what to bring, application form), Key dates, Fees & payment (fees, how to pay). **About** Why us?, History, Principles. **Settings** Contact details, School year (school year and theme of year), Branding (logo, colours), Bank details, Athletics.
- Honours get **description, photo, Featured**, edited in a dialog like achievements. **No team link** in the dialog. The existing `honours.team_id` column stays untouched.
- The topbar plus button adds an item to the open section (add team, add honour, add step…). Sections with several lists add to the first list; each list also keeps its own "Add" button.
- Mock copy is placeholder only. Nothing is invented.

## Scope
In: the children below. Out: moving honours into the achievements table, editing `team_id`, tests (paused), Settings sections beyond regrouping existing cards.

## Children
| Status | Area | Ticket | Folder |
|---|---|---|---|
| done | Backend | honours description, photo, featured | `backend/tickets/67-honours-photo-featured` |
| done | Domain | honour fields and featured cap | `packages/domain/tickets/31-honour-fields` |
| done | Admin | shared section menu layout, Academics moved onto it | `apps/admin/tickets/105-shared-section-menu` |
| partial (browser QA pending) | Admin | Athletics routes: Teams, Honours | `apps/admin/tickets/106-athletics-sections` |
| partial (row opens dialog after 108; browser QA pending) | Admin | Honours list like achievements | `apps/admin/tickets/107-honours-list` |
| partial (browser QA pending) | Admin | Honour dialog | `apps/admin/tickets/108-honour-dialog` |
| partial (browser QA pending) | Admin | Admissions sections | `apps/admin/tickets/109-admissions-sections` |
| partial (browser QA pending) | Admin | About sections | `apps/admin/tickets/110-about-sections` |
| partial (browser QA pending) | Admin | Settings sections | `apps/admin/tickets/111-settings-sections` |
| partial (browser QA pending) | Site | honour photos on the Achievements page | `apps/sites/sunland/tickets/38-honour-photos` |

## Order
backend 67 → domain 31 → admin 105 → 106, 109, 110, 111 (parallel) → 107 → 108. Site 38 after backend 67 and domain 31.
