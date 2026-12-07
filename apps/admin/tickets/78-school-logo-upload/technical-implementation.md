# Admin 78 — Technical implementation

- `services/schoolBranding`: read `crest_media_id`; add `SCHOOL_BRANDING_CREST_FIELD`. It stays out of `SchoolBrandingField`, whose values are the colour columns that change together.
- `pages/SettingsPage/SchoolLogoCard/`: `CardSection` with `ImageField` bound to `school_branding.crest_media_id` (row id = school id).
- `ImageInputVariant.Logo`: compact layout; the whole image is shown (`object-contain`); no focus point; no small-photo warning; logo wording.
- `utils/processImage`: when the browser cannot write WebP, fill white behind the image before writing JPEG, so a transparent logo does not turn black.
- No migration: the column, its same-school check and the draft rules already exist.

## Gates
`pnpm -r typecheck && pnpm -r lint`
