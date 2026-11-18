# Ticket 06 — Permissions map

## Parent
`tickets/04-domain-package/context.md`

## Why this ticket exists
The database decides who may do what (`can_edit`, `can_publish`, RLS). The admin must mirror those decisions so it never shows a button that will fail: navigation hides sections, actions are not rendered, route guards redirect. This module is that mirror, tested against the same permission matrix the database is tested with.

## What you will have at the end
- `SECTION_KEYS` and the section → screen/navigation metadata
- `canEditSection(membership, section)`, `canPublish(membership)`, `canManageUsers`, `canManageSettings`, `canDelete`, `canSeeMessages`, `canTakeOverLock`
- `getAllowedSections(membership)` and `getNavigation(membership)` (grouped, with the "flat list when fewer than 4 items" rule)
- `getLandingRoute(membership)` (one section → straight to it)
- `DOCUMENT_TYPE_SECTIONS` (mirror of `document_type_sections`)
- `contracts/permissions-matrix.json` shared with pgTAP

## What this builds on
Tickets 00, 01.

## Key concepts
**UI mirrors, DB enforces.** If these functions and the database disagree, the database wins and a toast explains ("You no longer have access to Lunch menus…"). The shared matrix test makes disagreement a failing test instead of a surprise.

**Membership shape.** `{ role, sections, isPlatformAdmin, isActive }`. Platform admin is a flag outside the school (it applies to every school).

**Rules (design system §9).**
| Capability | Platform admin | School admin | Editor | Section editor |
|---|---|---|---|---|
| Edit a section | yes | yes | yes (all) | only assigned |
| Publish | yes | yes | no (submit) | no (submit) |
| Delete / archive-before-delete | yes | yes | archive only | archive only |
| Users, Settings, Year rollover | yes | yes | no | no |
| Messages | yes | yes | yes | no |
| Take over edit lock | yes | yes | no | no |
| Platform → Schools | yes | no | no | no |

**Nav groups** come from §7.1 of the design system; a section editor with fewer than four items gets a flat list with no group labels.

## Affected files
`packages/domain/src/permissions/{permissions.ts,permissions.types.ts,permissions.constants.ts,permissions.utils.ts,permissions.test.ts,index.ts}`, `packages/domain/contracts/permissions-matrix.json`, `scripts/gen-permissions-pgtap.ts`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §7.1, §7.3, §9.1–9.5
- `docs/schema.md` §2.3 (role table and permission flow)
- Backend `03-access-helpers`, `18-draft-engine-rpcs`
