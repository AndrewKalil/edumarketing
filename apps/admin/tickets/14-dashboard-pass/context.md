# 14 — Dashboard friendliness pass

## Parent

`tickets/34-admin-edit-ux/`

## Why

Dashboard (`SchoolAdminDashboard`) lacks a welcoming entry point and hierarchy. The existing cards (NeedsAttention, QuickActions, RecentActivity) are functionally correct but visually flat.

## End state

- Remove the redundant `PageHeader` title from `DashboardPage` (breadcrumb is source of truth per ticket 11).
- Add a brief greeting / school name subhead under the breadcrumb area.
- `NeedsAttention` empty state invites a next action ("All content is up to date").
- `QuickActions` icon links get slightly more breathing room and a hover treatment consistent with Phase-1 tokens.
- `RecentActivity` shows a "Nothing yet" message that is direction-giving.

## Builds on

- `11-topbar-actions` — PageHeader title de-duplication pattern

## References

- `apps/admin/src/pages/DashboardPage/DashboardPage.tsx`
- `apps/admin/src/pages/DashboardPage/SchoolAdminDashboard/SchoolAdminDashboard.tsx`
- `apps/admin/src/pages/DashboardPage/NeedsAttention/NeedsAttention.tsx`
- `apps/admin/src/pages/DashboardPage/QuickActions/QuickActions.tsx`
- `apps/admin/src/pages/DashboardPage/RecentActivity/RecentActivity.tsx`
