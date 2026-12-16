# Admin 114 — Help page

## Parent
`tickets/81-admin-help/context.md`

## Why
Staff need step-by-step help that matches what they can actually do.

## End state
- `/s/<school>/help` lists guides grouped by topic, with search and a "Your access" card.
- `/s/<school>/help/<guideId>` shows one guide: summary, numbered steps, tips, related guides.
- Each person sees only the guides their role allows. A hidden or unknown guide address goes back to Help.
- The user menu has a Help link.

## Builds on
- `packages/domain/tickets/33-help-navigation`
- `apps/admin/tickets/88-google-apps-restyle`
- `apps/admin/tickets/35-remove-edit-lock`

## References
- `apps/admin/src/pages/ProfilePage/AccessCard/`
- `apps/admin/src/components/SearchBar/`, `~hooks/useSetPageTitle`, `~providers` `useMembership`
- `canEditSection`, `canPerform`, `canPublish` in `packages/domain/src/permissions/permissions.ts`
