# Ticket 22 — Uniforms

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
Uniform guidance by grade group with captioned photo options. Photos are often posters; each needs a description.

## What you will have at the end
Board: one card per group (sortable), each with Label, Rules (Markdown), option grid (3:5 thumbnails, 4 per row) with an "Add option" tile; image + caption + description per option; "Add group"; links to Page text fields (supplier note) and the uniform guide document.

## Layout (decided)
- **Mirrors the public Uniform group**: each group card is a 4/8 split. Left: Label field and Rules (Markdown) with hint "Shown beside the photos on the website." Right: 4-per-row grid of 3:5 option tiles ending with a dashed "Add option" tile. Phone: rules stack above the grid, grid is 2 per row.
- **Page-level strip above the groups**: two cells. Supplier note (read-only text, "Edit in Page text" link) and Uniform guide (document name, replaced date, "Change in Documents" link). Not editable here.
- **Group card header**: drag grip, label, option count, "Archive" button. Groups sort by drag on the grip.
- **Option tile**: poster thumbnail, caption (inline, autosaves on blur), description line under it. Grip and remove appear on hover or focus. Remove asks to confirm with `PopConfirmButton`, like Lunch items. Reorder is within one group only.
- **Editing an option**: clicking the poster opens a small dialog with Caption, Photo (compact `ImageField`, 3:5) and the photo description. A photo's description is required by the upload flow, so it is edited with the photo, not inline on the tile. The dialog autosaves; its only button is Done. A new option opens this dialog straight away.
- **Missing photo**: an option may exist without a photo. Its tile gets a warning border and "Add photo", and the topbar badge (`useSetTitleBadge`) shows "N options need a photo".
- **Supplier note**: Page text does not exist yet (no `page_content` table), so the strip shows only a hint and the "Edit in Page text" link; the note's text itself is not shown until that ticket lands.
- **Topbar**: icon-only primary "+" with tooltip "Add group". No in-content title.
- **Empty state**: "No uniform groups yet", a hint that the website hides the uniform section until a group exists, and an "Add first group" button.
- Visual mock: `https://claude.ai/artifact/FXP4SsqPNmkaYVzsp99rYe` (private; the source file is not in the repo).

## What this builds on
Tickets 08–10, 14, 15; backend 11.

**Blocker:** `backend/supabase/migrations/` has no uniforms migration yet, and `backend/types/database.types.ts` has no `uniform_groups` or `uniform_options`. Backend ticket 11 (plus registering both tables as draft-editable, as `20260101002500_lunch_editable_tables.sql` does for lunch) must land and `pnpm db:types` must be run before this ticket starts.

## Key concepts
**Alt text per option** is required by `media` (ticket 14 flow). **Caption** is required by the table. Reorder groups and options on drop.

**Surfaced fields from Page text.** The supplier note and "uniform guide" document live elsewhere (Page text / Documents); the board shows them with "Edit in Page text" links so staff find them.

## Affected files
`src/pages/UniformsPage/*`, subcomponents `UniformGroupCard`, `UniformOptionGrid`, `UniformOptionTile`; services `uniforms`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.13, §13.2, §10.3
- `sunland-design-pdfs/03_admin/18_uniforms.pdf`, `22_empty-states.pdf`
- Backend `11-uniforms`
