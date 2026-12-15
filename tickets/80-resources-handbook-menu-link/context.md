# 80 — Handbooks link in the Resources menu

## Summary
When the Resources page shows its Handbooks section (at least one handbook uploaded), the Resources dropdown in the site menu gets a **Handbooks** link to it.

## Why
The menu lists Uniforms, Lunch menu, Fees and payment and Forms, but not the Handbooks section added by site ticket 41, so families cannot jump to it.

## Decisions
- Shown only when a handbook document exists (same test as the page section). None: the menu is unchanged.
- Placed last, after Forms, matching the page order.
- Footer and mobile menu data come from the same list or are unchanged (footer "Parents" column is not touched).

## Children
| Area | Ticket | Folder |
|---|---|---|
| Site | Menu link, `hasHandbooks` on the school | `apps/sites/sunland/tickets/43-resources-handbook-menu-link` |

## Builds on
`apps/sites/sunland/tickets/41-resources-handbook-section`.
