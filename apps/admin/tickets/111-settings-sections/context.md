# Admin 111 — Settings sections

## Parent
`tickets/73-section-menus/context.md`

## Why
Settings is one long page of seven cards. Group them.

## End state
- Routes under `/settings`: `contact` (contact details, social links if present), `school-year` (school year, theme of year), `branding` (logo, brand colours), `bank` (bank details), `athletics` (athletics card). Index redirects to contact.
- Menu icons: mail, calendar, droplet, wallet, trophy. No topbar plus and no count badge.
- Capability gate stays `Capability.ManageSettings`.
- Cards keep their behaviour; they render as sheets with title and description.

## Builds on
Admin 105, `pages/SettingsPage`, `SettingsLayout`.

Design reference: artifact "Admin section redesign: Athletics, Admissions, About, Settings" (guide only; use existing components and tokens).
