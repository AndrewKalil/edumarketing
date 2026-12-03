# Technical implementation

## Files
`src/services/schoolBranding/*` (table, field enum, query keys, read; jsonb keys kept as stored), `src/pages/SettingsPage/BrandColoursCard/*` with sibling folders `BrandPreview`, `AdjustmentNote`, `TokenDisclosure`.

## Behaviour
- Read the live row plus my draft with `useOverlayRows`, as `useSchoolYearSettings` does.
- Inputs: shared `ColorPicker`, committed when the picker closes; accent can be cleared. Wrapped in `CardSection` and `FormControlLabel`.
- On commit: `resolveBrandTheme`. With `problems`, show them and record nothing. Otherwise `enqueue` one batch: `brand_primary` (adjusted), `brand_accent` (adjusted or null), `theme_tokens`.
- Reset: the same batch, using the pinned primary and accent. Shown when `hasApprovedPalette` and the current colours differ.
- `BrandPreview` applies the draft tokens to its own wrapper only (`applyCssVariables` from admin 05). Tokens for the preview are derived from the draft colours, not read from the overlay, which camelizes keys.
- After publish, invalidate the current school query so the admin recolours.
- Read-only without the edit lock, like other cards.

## Review screen
The batch reads as a colour change: label primary and accent, and show no raw token JSON. Undoing a colour there must undo its whole batch, so colours and tokens cannot drift apart.

## As built
- Review shows one "Brand colours" row (`ReviewPage/BrandColourRow`) with its own undo and no "Restore to here". The change count in the top bar still counts each column.
