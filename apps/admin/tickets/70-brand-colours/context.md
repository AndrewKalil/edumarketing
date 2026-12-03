# Admin 70 — Brand colours

## Parent
`tickets/50-school-colours`

## Why this ticket exists
School admins change their own colours, for the admin and the website.

## What you will have at the end
A **Brand colours** card in Settings (school admins): primary colour, optional accent, preview, adjustment note, list of generated colours, and **Reset to approved colours** when the school has an approved palette.

Changes autosave into the draft. After publish the admin and the website use them.

## Builds on
Admin 05, 08, 10, 69; domain 18. This is the colour part of admin 27; crest and wordmark stay there.

## Key concepts
**One atomic group.** `brand_primary`, `brand_accent` and `theme_tokens` are recorded together.

**Safe colours.** A colour that is too light is darkened and the card says so. If contrast checks still fail, nothing is recorded.

**Preview stays in the card.** The rest of the admin keeps the published colours.

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §16.2–16.4, §16.8
- `sunland-design-pdfs/03_admin/20_settings-brand-colours.pdf`
