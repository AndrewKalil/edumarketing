# Domain 33 — Help navigation item

## Parent
`tickets/81-admin-help/context.md`

## Why
The sidebar is built from `NAVIGATION_ITEMS` and `getNavigation`. Help has to be one of those items.

## End state
Every active member gets a **Help** item, last in the Manage group.

## Effect on short menus
`FLAT_NAVIGATION_THRESHOLD` is 4. A coach (athletics and events) goes from 3 items to 4, so their menu gains group labels. A one-section editor goes from 2 to 3 and stays flat.

## Builds on
`packages/domain/src/permissions/`

## References
`sunland-website-project/` design system §7 and §9.5 (menu groups and flat menus).
