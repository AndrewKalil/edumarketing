# Domain 18 — Resolve the brand theme

## Parent
`tickets/50-school-colours`

## Why this ticket exists
Admin and site must decide the same way whether the pinned palette applies. `deriveTheme` always applies overrides, so a pinned primary would hide any colour the school picks.

## What you will have at the end
`resolveBrandTheme`, a wrapper around `deriveTheme` that drops the overrides when the school's colours differ from the pinned ones.

## Builds on
Domain 03.
