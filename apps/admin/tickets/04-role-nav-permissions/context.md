# Ticket 04 — Role-aware navigation and guards

## Parent
`tickets/06-admin-foundation/context.md`

## Why this ticket exists
People must only see what they can use (design system §9.3): sections they cannot edit are absent from navigation, direct URLs lead to a Forbidden page, actions the role cannot perform are not rendered, and actions blocked by content are disabled with the reason beside them.

## What you will have at the end
`useNavigation()`, `usePermissions()` (wrapping `packages/domain`), route guards (`RequireSection`, `RequireCapability`), Forbidden, Not found, "No access yet" pages, and a `<Can>` helper component for hiding actions.

## What this builds on
Tickets 02, 03; `packages/domain/06-permissions-map`.

## Key concepts
**UI mirrors, database enforces.** Hiding is a convenience; RLS and the RPC checks are the rule.

**Three kinds of absence** (design §9.3): not assigned → not in nav and URL gives Forbidden; role disallows (e.g. delete for editors) → not rendered; content blocks (missing consent) → rendered disabled with reason. This ticket builds the first two; the third is a reusable `DisabledReason` pattern (a button + help text line next to it) used by screens.

**Single-section landing.** A person with exactly one section lands on that section's screen after login (design §9.5); the dashboard stays reachable.

## Affected files
`src/hooks/{usePermissions.ts,useNavigation.ts}`, `src/routes/{RequireSection.tsx,RequireCapability.tsx,routes.tsx}`, `src/components/{Can,DisabledReason}/*`, `src/pages/{ForbiddenPage,NotFoundPage,NoAccessPage}/*`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.1–9.5, §11.2, §11.25
- `sunland-design-pdfs/03_admin/23_system-states.pdf`
