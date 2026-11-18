# Ticket 22 — Uniforms

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
Uniform guidance by grade group with captioned photo options. Photos are often posters; each needs a description.

## What you will have at the end
Board: one card per group (sortable), each with Label, Rules (Markdown), option grid (3:5 thumbnails, 4 per row) with an "Add option" tile; image + caption + description per option; "Add group"; links to Page text fields (supplier note) and the uniform guide document.

## What this builds on
Tickets 08–10, 14, 15; backend 11.

## Key concepts
**Alt text per option** is required by `media` (ticket 14 flow). **Caption** is required by the table. Reorder groups and options on drop.

**Surfaced fields from Page text.** The supplier note and "uniform guide" document live elsewhere (Page text / Documents); the board shows them with "Edit in Page text" links so staff find them.

## Affected files
`src/pages/UniformsPage/*`, subcomponents `UniformGroupCard`, `UniformOptionGrid`, `UniformOptionTile`; services `uniforms`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.13, §13.2, §10.3
- `sunland-design-pdfs/03_admin/18_uniforms.pdf`, `22_empty-states.pdf`
- Backend `11-uniforms`
