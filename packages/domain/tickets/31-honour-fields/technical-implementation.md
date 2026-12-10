## Files
- `packages/domain/src/athletics/athletics.types.ts` (`Honour` gains `description`, `imageMediaId`, `isFeatured`; `team_id` untouched). Honours live in the athletics module, not a `honours/` folder.
- `packages/domain/src/athletics/athletics.constants.ts` (`HONOURS_FEATURED_MAX = 3`, mirrors backend 67 trigger)
- `packages/domain/src/athletics/athletics.utils.ts` (`honourNeedsPhoto`, `isHonoursFeaturedLimitReached`)
- Exported through the existing athletics barrel. Run `pnpm -r typecheck`.

`needsPhoto` is derived by `honourNeedsPhoto(honour)`, not stored on the type.
