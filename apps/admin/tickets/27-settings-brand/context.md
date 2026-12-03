# Ticket 27 — School settings and brand

## Parent
`tickets/08-admin-content-screens/context.md`

## Note
Brand colours (pickers, preview, adjustment note, generated colours) moved to `apps/admin/tickets/70-brand-colours` (`tickets/50-school-colours`). Skip those parts here; crest and wordmark stay.

Phone, email, office hours and address moved to `apps/admin/tickets/72-settings-contact-details` (`tickets/52-linked-school-details`). The map link, Facebook link and contact topics stay.

## Why this ticket exists
School admins maintain contact details, the theme of the year, brand colours with crest and wordmark, the current school year and the default share image. Colour changes must be safe: contrast is checked and adjusted automatically.

## What you will have at the end
Settings cards: School details (name/short name read-only except platform admin), Contact, Theme of the year, Brand (colour pickers, crest, wordmark, live preview, adjustment note, "See all generated colours"), School year (current year select + "Start a new school year"), Sharing (default share image).

## What this builds on
Tickets 05, 08–10, 14; `packages/domain/03-derive-theme`; backend 05, 18.

## Key concepts
**Settings go through drafts too.** The handoff said settings "go live immediately". By the owner's decision, everything is a draft reviewed and published by an admin, so the card help text reads "Changes here appear on the website after you publish them." Settings are admin-only (`permission = 'admin'` in the registry) so they never need approval flows.

**Brand save is one atomic group.** Changing the primary or accent computes `deriveTheme`, then records `brand_primary`, `brand_accent` and `theme_tokens` together (`record_changes`). The adjusted value is what is saved; the field keeps the original input so the school recognises it. If `validateTheme` reports problems the change is not recorded (platform admins see the failing pairs).

**Live preview** applies the unsaved theme only inside the preview container (`ThemePreviewScope`); the admin around it keeps the saved theme. After publish the admin switches to the new colours.

**Platform-only fields.** School name, short name and pinned `theme_overrides` are editable by the platform admin only (name changes write the `schools` row directly; overrides go through the draft with the platform-only check).

**Map link validation:** `https://www.google.com/maps/embed?...` with help text on how to get it.

## Affected files
`src/pages/SettingsPage/*` with cards `SchoolDetailsCard`, `ContactCard`, `ThemeOfYearCard`, `BrandCard` (+ `BrandPreview`, `AdjustmentNote`, `TokenDisclosure`), `SchoolYearCard`, `SharingCard`; services `settings`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.18, §16.8, §16.2–16.4
- `sunland-design-pdfs/03_admin/20_settings-brand-colours.pdf`, `04_theming/*.pdf`
- Backend `05-school-identity`
