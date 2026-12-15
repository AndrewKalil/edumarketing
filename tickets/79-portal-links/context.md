# 79 — Parent Portal and Teacher Portal links in the top bar

## Summary
Staff set two web addresses in the admin (Settings > Portals): the family (parent) portal and the teacher portal. The Sunland site's top bar (the dark strip above the menu) shows **Parent Portal** and **Teacher Portal** links to them, so families and staff reach the school's student-information system in one click.

## Why
Parents and teachers log in to an external system (Sunland uses FACTS). Today they must search for the address. The address differs per school and can change, so it must be data, not code.

## Owner decisions (2026-12-15)
- Both addresses are **editable from the admin**, per school.
- Link texts are exactly **Parent Portal** and **Teacher Portal**.
- Sunland's parent portal address: `https://sis.factsmgt.com/family-portal/en-us?districtcode=sb-bhs`.
- Sunland's teacher portal address: `https://sis.factsmgt.com/admin?districtcode=sb-bhs`.
- These are Sunland's **real** addresses and must be in **local, staging and production**, not only in the dev seed.

## Decisions taken here (change them if wrong)
- A link appears only when its address is set. Neither set: the top bar is as today.
- Links open in a **new tab** (`target="_blank"`, `rel="noopener noreferrer"`), since they leave the site.
- Order in the top bar: Calendar, Parent resources, Parent Portal, Teacher Portal, phone.
- Settings gets a new section **Portals** (menu icon: external link) with one card and two fields. Settings sections are one concern each (ticket admin 111).
- Addresses must start with `http://` or `https://` (same rule as the Facebook address). The database enforces it; the admin shows the error.
- Settings are drafts like everything else: they go live on publish.
- Sunland's two addresses go in the content seed `backend/seed-assets/school/contact.sql` (the file that already holds Sunland's real phone and address), not `seed.dev.sql` (local only). Staging gets it by running that seed after the migration is pushed. Production gets it when it is promoted (same seed run, or the admin if production already has content). Staff can change them later in the admin.
- On narrow screens (390px) the top bar cannot hold five items. There it shows **Parent Portal** and **Teacher Portal** only (Calendar, Parent resources and the phone number remain in the menu and footer). If neither is set, the bar keeps today's items.

## Scope
In: two columns, public view, domain type and labels, admin Portals section, site top bar. Out: the mobile menu and footer (no portal links added), icons, any login handling, tests (paused).

## Children
| Area | Ticket | Folder |
|---|---|---|
| Backend | `school_profiles` columns, `public_api.schools` view, types, Sunland content seed, staging rollout | `backend/tickets/69-portal-link-columns` |
| Domain | `SchoolProfile` fields, review-screen labels | `packages/domain/tickets/32-portal-link-labels` |
| Admin | Settings > Portals card | `apps/admin/tickets/112-portals-settings` |
| Site | Top bar links | `apps/sites/sunland/tickets/42-top-bar-portal-links` |

## Order
backend 69 → domain 32 → admin 112 and site 42.

## Builds on
`tickets/68-athletics-requirements-setting` (same pattern: profile columns through every layer).
