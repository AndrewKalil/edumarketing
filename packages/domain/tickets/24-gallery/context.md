# Domain 24 — Gallery section key, types, pin limit

## Parent
`tickets/61-gallery/context.md`

## Why
Backend 54 adds `section_key = 'gallery'`. Until the TypeScript enum gains `Gallery`, `pnpm typecheck` fails (see `packages/domain/tickets/01-domain-types/technical-implementation.md`). Both apps also need shared gallery types and the pin limit.

## End state
- `SectionKey.Gallery` exists and is in `SECTION_KEYS` and in the sidebar content group of `NAVIGATION_ITEMS`.
- `GALLERY_HOME_PIN_LIMIT` (5) mirrors the SQL function `gallery_home_pin_limit()`.
- Shared types for photos and categories, and pure helpers for the mosaic pick.

## Builds on
- `backend/tickets/54-gallery`
- `packages/domain/src/enums/enums.ts`, `packages/domain/src/permissions/permissions.constants.ts`

## References
- `packages/domain/tickets/23-academics-structure` (module layout)
