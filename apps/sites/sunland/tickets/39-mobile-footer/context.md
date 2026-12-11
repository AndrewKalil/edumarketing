# Site 39 — Mobile footer layout

## Parent
`tickets/74-mobile-footer/context.md`

## Why
The footer grid is two columns at `narrow` (960px and below), so the brand block, School links and the remaining columns crowd each other on a phone.

## End state
- Below 960px: the brand block spans the full width and is centred (crest and name, address lines, phone, email).
- Below it, School, Parents and Contact sit in three equal columns with a small gap.
- Link tap targets stay at least 44px tall. Long labels ("Visit the school") may wrap inside their column; nothing scrolls sideways at 360–390px.
- Desktop (above 960px) is unchanged.

## Builds on
`apps/sites/sunland/src/components/Footer`.

## References
Owner screenshot 2026-12-11 (red = brand block, blue = link columns).
