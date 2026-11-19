# 13 — Settings-row field layout

## Parent

`tickets/34-admin-edit-ux/`

## Why

Edit page cards use antd `<Card title>` with stacked label-on-top inputs — the generic SaaS-card look. User selected the settings-row layout: label left, control right, hairline dividers. When readonly, the right side shows plain text (no control box).

## End state

- New `CardSection` component replaces antd `<Card title>` on edit pages — quiet section header + bordered body consistent with Phase-1 card standards.
- New `FieldRow` component: label left (muted, fixed width), control right, hairline bottom divider. Accepts `variant="stacked"` for full-width fields (Markdown, images, files).
- All field wrappers (`TextField`, `SelectField`, `SwitchField`, `DateField`, `DateTimeField`, `TimeField`, `TextAreaField`, `NumberField`, `MarkdownField`) use `FieldRow` by default (or `variant="stacked"` where appropriate).
- `EventCard`, `DateTimeCard`, `VisibilityCard`, `PhotoCard`, and announcement-side equivalents converted to `CardSection` + `FieldRow`.

## Builds on

- `12-lock-indicator` — readonly gate in place before styling

## References

- `apps/admin/src/pages/EventEditPage/*Card/` — representative edit cards
- `apps/admin/src/pages/AnnouncementEditPage/*Card/` — announcement side
- `apps/admin/src/components/fields/` — all field wrappers
- `apps/admin/src/styles/theme-defaults.scss` — color tokens to use
