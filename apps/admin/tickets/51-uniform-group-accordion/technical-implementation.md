# Admin ticket 51 — Technical implementation

## Files (all under `apps/admin/src/pages/UniformsPage/`)

| File | Change |
|---|---|
| `UniformGroupList/UniformGroupList.tsx` | holds `openGroupId`; passes `isOpen` and `onToggle` to each card |
| `UniformGroupList/UniformGroupList.hooks.ts` (new) | `useUniformGroupList`: `openGroupId` state, `onToggleHandler(id)`, collapse-while-dragging, opens a newly added group (receives `newGroupId` from the page hook) |
| `UniformGroupCard/UniformGroupCard.tsx` | render `UniformGroupHeader` and, when open, the body; remove the 4/8 grid |
| `UniformGroupCard/UniformGroupHeader/` (new) | header: grip slot, name, thumbnails, count, issue chip, archive, chevron; collapsed and open variants |
| `UniformGroupCard/UniformGroupThumbnails/` (new) | up to 6 `img` thumbnails (`alt=""`, decorative; the row's accessible name carries the count) |
| `UniformGroupCard/UniformGroupNameInput/` (new) | in-place name input wired to `useAutosaveField` on `UniformGroupField.Label`, blur autosave, `aria-label` "Group name", required message as today |
| `UniformsPage.constants.ts` | copy: `needsDescription(n)`, `needsPhoto(n)`, `expand`, `collapse`, `addGroup = "Add uniform group"`; remove `labelLabel` use |
| `UniformsPage.hooks.ts` | `onAddGroupHandler` returns the new group id (or stores `newGroupId`) |
| `UniformsAddGroupButton/UniformsAddGroupButton.tsx` | tooltip text from constants |

## Notes

- The name input reuses the autosave hook, not `TextField`, because `TextField` always renders a `FormControlLabel`. Do not change `TextField`; it is shared.
- Sticky header: `sticky top-[var(--topbar-height)] z-10 bg-[color:var(--color-white)]`. The card must not have `overflow-hidden` or sticky breaks.
- Body is not rendered when collapsed (`isOpen && ...`), so the rules editor and tiles of closed groups cost nothing. The collapsed row gets its thumbnails from `useUniformOptionIssues(options).imageUrls`.
- Drag: `SortableList` already provides the handle; the row passes it through. Collapse-while-dragging is `onDragStart` and `onDragEnd` on the list.
- No transitions. Chevron swaps icon (`ChevronRight` / `ChevronDown`), it does not rotate.
- Group title must stay unique per `aria-label` on the `article`.

## Commands

`pnpm -r typecheck` and `npx eslint --fix <each changed file>` (zero warnings).
