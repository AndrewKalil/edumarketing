# Sunland 24 — About leadership list from divisions

## Parent
`tickets/60-academics-structure/context.md`

## Why
The About page's Leadership section picks people by role (`getStaffLeaders`). Who leads what is now set in the admin's division chart, and one person can lead several divisions.

## End state
- Leadership section on the tint band, same heading and lede as today.
- One ruled row per visible division that has a leader, in tree order:
  - Left: the division name; under it, for a division whose subdivisions share its leader, "With Junior high school and Senior high school". Subdivisions (depth 1 and deeper) are indented with a 3px gold left rule.
  - Right: the existing `StaffCard` (120px square portrait, name, the division's leader title).
- A subdivision led by the same person as its parent is folded into the parent's row instead of repeating the person.
- A division without a leader, or whose leader is hidden, is left out. The photo is the division's override when set, else the leader's photo.
- When no division has a leader, the existing empty note shows.
- Phone: the two columns stack.

## Builds on
- `apps/sites/sunland/src/pages/AboutPage/LeadershipSection/`, `AboutPage.utils.ts`, `StaffCard/`
- `apps/sites/sunland/tickets/23-academics-catalog` (division service)
- `backend/tickets/52-academics-structure` (`public_api.divisions` leader columns), `packages/domain/tickets/23-academics-structure`

## References
- Canvas board "Website · About us, leadership": https://claude.ai/artifact/TBPFvuhVrw3zpGNRvyD71q
