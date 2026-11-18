# Ticket 04 — QA checklist

- [ ] As the canteen manager, nav shows only Lunch and Activity; `/s/sunland/events` shows Forbidden
- [ ] As the coach: Athletics, Events, Activity; others Forbidden
- [ ] As an editor: all content sections, Messages, Activity; no Users, no Settings; no Delete actions
- [ ] As a school admin: everything incl. Users, Settings, year rollover
- [ ] As a platform admin: plus Platform → Schools
- [ ] The permission fixtures produce the same nav as `contracts/permissions-matrix.json`
- [ ] Direct URL to a forbidden section never flashes content first
- [ ] A disabled action shows its reason next to it, not only as a tooltip
- [ ] A user with no membership sees "No access yet"
