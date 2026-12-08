# Admin 82 — Rollover carry-over choices

## Parent
`tickets/59-rollover-carry-over`

## Why
The new school year should start with the theme and background photo the admin chose, not blanks.

## End state
- Step 3 shows two groups: "Theme" and "Background photo". Each has a segmented choice: Keep / Replace / None.
  - Keep: shows this year's value read-only (text, or the photo thumbnail). Hidden when this year has no value.
  - Replace: theme → the existing Theme + Reference inputs; photo → an upload with alt text (the same uploader as `ImageField`, writing a `media` row with no draft change).
  - None: nothing.
- Defaults: theme Replace, photo Keep (or None if this year has no photo).
- The Confirm step shows each choice in plain words ("Background photo: keep current", "Theme: Equipped for every good work").
- The RPC call sends `hero_media_id` (kept or uploaded id, or null) along with the theme.

## Builds on
Admin rollover wizard, admin 81 (hero background photo), site 22.

## References
`apps/admin/src/pages/YearRolloverPage/ThemeOfYear/`, `apps/admin/src/pages/YearRolloverPage/Confirm/`, `apps/admin/src/services/rollover/rollover.utils.ts`, `apps/admin/src/components/ImageField/`
