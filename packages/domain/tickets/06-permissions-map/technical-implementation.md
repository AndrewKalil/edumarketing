# Ticket 06 — Technical implementation

## Types
```ts
export interface Membership { role: MemberRole; sections: SectionKey[]; isActive: boolean; isPlatformAdmin: boolean }
export interface NavigationItem { section: SectionKey | NavigationScreen; label: string; route: string; group: NavigationGroup }
```
`NavigationScreen` is an enum for non-section screens (Dashboard, Messages, Activity, Profile, Settings, Users, Platform schools).

## Core functions
```ts
export const canEditSection = (membership: Membership, section: SectionKey): boolean => {
  if (!membership.isActive) return false;
  if (membership.isPlatformAdmin) return true;
  switch (membership.role) {
    case MemberRole.SchoolAdmin:
    case MemberRole.Editor: return true;
    case MemberRole.SectionEditor: return membership.sections.includes(section);
    default: { const unreachable: never = membership.role; throw new Error(`Unhandled role: ${String(unreachable)}`); }
  }
};
export const canPublish = (membership: Membership): boolean =>
  membership.isActive && (membership.isPlatformAdmin || membership.role === MemberRole.SchoolAdmin);
```
Documents: `canEditDocumentType(membership, type)` = `canEditSection(documents)` or `canEditSection(DOCUMENT_TYPE_SECTIONS[type])`, mirroring the SQL rule from backend ticket 18.

## Navigation
`NAVIGATION_ITEMS` constant (label, route, group per design system §7.1). `getNavigation(membership)` filters by `canEditSection`/capability, then:
- if the user has fewer than 4 items, returns a single ungrouped list
- Dashboard and Activity are always present; Messages only where `canSeeMessages`
`getLandingRoute(membership)`: exactly one assigned section → that section's main screen, else the dashboard.

## Shared matrix (`contracts/permissions-matrix.json`)
```json
{ "users": { "pa": {"platform": true}, "admin_a": {"role":"school_admin"}, "editor_a": {"role":"editor"},
             "lunch_a": {"role":"section_editor","sections":["lunch"]},
             "coach_a": {"role":"section_editor","sections":["athletics","events"]},
             "inactive_a": {"role":"editor","active":false} },
  "checks": [ { "fn": "can_edit", "section": "lunch", "expected": { "pa": true, "admin_a": true, "editor_a": true, "lunch_a": true, "coach_a": false, "inactive_a": false } },
              { "fn": "can_publish", "expected": { "pa": true, "admin_a": true, "editor_a": false, "lunch_a": false, "coach_a": false, "inactive_a": false } } ] }
```
`scripts/gen-permissions-pgtap.ts` emits `backend/supabase/tests/database/0101_permissions_contract.test.sql` that asserts the SQL helpers (`can_edit`, `can_publish`) for the fixture users from backend ticket 22. Vitest asserts the TS functions on the same data. CI checks the generated file is up to date.

## Tests
- Matrix (all section keys × all users) against the TS functions
- Section editor with zero sections cannot exist as a `Membership` fixture (documented invariant); inactive memberships get nothing
- `getNavigation`: school admin sees all groups incl. Manage; editor no Users/Settings; coach sees Athletics + Events + Activity, flat list (3 items < 4); canteen manager lands directly on Lunch
- Exhaustiveness: adding a `MemberRole` or `SectionKey` fails compilation until handled
