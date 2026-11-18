# Ticket 02 — Tenant and school picker

## Parent
`tickets/06-admin-foundation/context.md`

## Why this ticket exists
A person may belong to several schools (shared staff) and the platform admin sees all. The app must know which school is current, remember the last choice, and re-check access when roles change.

## What you will have at the end
`TenantProvider` (shared-components) fed by a school + membership query; school picker page after login when there is more than one school; switcher in the sidebar header; `useMembership()`; re-fetch on navigation and after authorization failures with the catalogued message.

## What this builds on
Tickets 00, 01; backend 02, 03, 05.

## Key concepts
**Tenant = school.** `TenantConfig` gets `{ id, name, slug, brandTokens }`. The shared provider is value-injection; this app owns the fetch (data-fetching pattern in `13-data-fetching.md`).

**Membership shape** for `packages/domain` permissions: `{ role, sections, isActive, isPlatformAdmin }` assembled from `school_members`, `member_sections` and `platform_admins`.

**Role changes while signed in** (design system §9.3): the app re-fetches membership on each route change; a write that fails with `FORBIDDEN` shows "You no longer have access to Lunch menus. Ask your school admin if this is a mistake." Unsent autosaves stay queued locally.

**Remember last school** in `localStorage` (per-user convenience; wrap in try/catch).

## Affected files
`src/providers/{SchoolTenantProvider,MembershipProvider}/*`, `src/pages/SchoolPickerPage/*`, `src/services/{memberships,schools}/*`, `src/components/SchoolSwitcher/*`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.3, §9.4, §11.2
- `~/.claude/knowledge_center/frontend/12-providers.md` (TenantProvider), `13-data-fetching.md`
- `docs/schema.md` §2.3
