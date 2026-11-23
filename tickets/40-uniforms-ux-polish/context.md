# 40 — Uniforms page UX polish

## Summary

The admin Uniforms page (ticket `apps/admin/tickets/22-uniforms`) shows every group fully open: a name field, a 20-button Markdown editor and four tall photos per group. With three or more groups the page is very long, groups are hard to reorder, photo captions and descriptions are cut off, a missing description is only visible inside the edit dialog, and staff see raw Markdown (`- **Girls:** ...`). This ticket makes the page scannable and the rules editor friendly, without changing what is stored or how it publishes.

## Goals

1. See every group at a glance and open one at a time to edit.
2. Reorder groups easily (collapsed cards are short).
3. Photos lead; captions are readable; missing photos and missing descriptions are visible on the tile and on the collapsed group row.
4. Rules are edited with bold and bullet lists only, with no Markdown syntax shown, and the stored value stays Markdown.
5. The two website fields that live elsewhere (supplier note, uniform guide) take one slim row instead of two large cards.
6. The group name and the group actions stay visible while scrolling inside a long group.

## Scope

Admin only: `apps/admin/src/pages/UniformsPage/` plus one new field component in `apps/admin/src/components/fields/`. No backend, no migration, no `packages/domain` change. `uniform_groups.rules_md` remains Markdown text, so the public site's Markdown rendering is untouched. `MarkdownField` and `MdEditor` stay as they are for Events and Announcements.

## Children

- `apps/admin/tickets/51-uniform-group-accordion/` — collapsible group cards, name in the header, photos-first layout, sticky header
- `apps/admin/tickets/52-uniform-option-tiles/` — smaller tiles, full captions, missing-description state, add-option tile
- `apps/admin/tickets/53-uniform-rules-editor/` — bold + bullets editor that round-trips Markdown, with a legacy fallback
- `apps/admin/tickets/54-uniforms-info-strip/` — slim status row replacing the two info cards

## Order

52 first (51's collapsed row needs the missing-description data it adds), then 51, then 53 and 54 in either order. 53 and 54 are independent of each other.

## References

- `apps/admin/src/pages/UniformsPage/`
- `apps/admin/tickets/22-uniforms/` — the page this refines
- `CLAUDE.md` → "Topbar interaction model", "Typography rules (admin)", "What not to add" (no animations beyond the 100 ms tint)
