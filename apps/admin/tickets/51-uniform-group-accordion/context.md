# Admin ticket 51 — Uniform group accordion

## Parent

`tickets/40-uniforms-ux-polish`

## Why

Seen in the browser: each group card is about 700 px tall and always open. The second group is below the first screen, the group card you are editing scrolls its name out of view, and dragging a 700 px card to reorder is awkward. The "Group name" field repeats the title already shown in the header. The topbar plus and the dashed "Add option" tile are both unlabelled adds, so it is unclear which adds what.

## End state

- Group cards are an accordion: **one group open at a time**. All start collapsed except a group you just added, which opens with its name focused. Collapse and expand are instant (no animation).
- **Collapsed row** (about 72 px): drag grip, group name, a strip of up to 6 small photo thumbnails, "4 options", an amber chip "1 needs a description" or "2 need a photo" when something is missing (from ticket 52's `useUniformOptionIssues`), and a chevron. The whole row toggles; the grip and chips do not.
- **Open card**: the group name is the title, edited in place (borderless input in the header, autosaves on blur, required). The separate "Group name" field is gone. Below the header: photos first (ticket 52's grid), then Rules (ticket 53) under the photos, full width, max 70 ch.
- Header stays visible while scrolling inside a long open group (`sticky`, `top: var(--topbar-height)`, white background, bottom line).
- Header actions are icon buttons with tooltips: "Archive group" keeps its `PopConfirmButton` confirm. The chevron has `aria-expanded` and `aria-controls`.
- The topbar plus tooltip changes from "Add group" to "Add uniform group". The in-grid tile stays "Add option". Empty state copy is unchanged.
- Drag reorder works on collapsed and open cards (the grip is the shared `SortableList` handle, just left of the card). A group dragged while open collapses for the drag and restores after.

## Builds on

- `apps/admin/tickets/52-uniform-option-tiles`
- `apps/admin/tickets/22-uniforms`

## References

- `apps/admin/src/pages/UniformsPage/{UniformGroupCard,UniformGroupList,UniformsAddGroupButton}`
- `apps/admin/src/components/SortableList/`
- `CLAUDE.md` → "Sticky list headers" (`--topbar-height`), "What not to add"
