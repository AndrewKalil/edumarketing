# Ticket 20 — People (superseded)

## Parent

`tickets/08-admin-content-screens/context.md`

## Status

**Superseded by `tickets/41-people-redesign`.** This ticket described separate edit pages and was never built. The People area is now one page with Staff and Students tabs and modal editing:

- `apps/admin/tickets/55-people-roster`
- `apps/admin/tickets/56-person-dialog`
- `apps/admin/tickets/57-person-consent`

Backend and domain work: `backend/tickets/10-people-athletics`, `backend/tickets/37-people-editable-tables`, `packages/domain/tickets/05-people-labels`, `packages/domain/tickets/11-people-form-options`.

Behaviour rules kept from this ticket (now owned by 56 and 57): consent is data and a gate; removing consent on a live student records a two-change batch (clear consent and archive); the label preview comes from `getPersonDisplayName` and `getPersonTitle`; ordering is the website order (`sort_order`).
