# Admin ticket 56 — Technical implementation

## Files (under `apps/admin/src/pages/PeoplePage/`)

| File | Content |
|---|---|
| `PersonDialog/PersonDialog.tsx` | antd `Modal`, `destroyOnHidden`, `width` ~860, full-screen below 640 px, `footer` = save status + **Done**. Open when `usePersonDialogParams().editId` resolves to a person |
| `PersonDialog/PersonDialog.hooks.ts` | `usePersonDialog(person)`: derived title, role options (domain 11), duplicate-principal warning, focus handling, issue list, handlers (`onCloseHandler`, `onToggleArchiveHandler`, `onDeleteHandler`, `onUseAutomaticTitleHandler`) |
| `PersonDialog/PersonDialog.types.ts`, `.constants.ts` | Props; copy (`newStaffTitle`, `newStudentTitle`, `done`, `titleLabel = "Title shown on the website"`, `useAutomaticTitle = "Use automatic title"`, `roleHint`, `principalWarning(name)`, `archive`, `restore`, `delete`, `deleteConfirm`), `FOCUS_FIELD_IDS` |
| `PersonDialog/PersonDialogHeader/` | Name, status badge, issue chips, Archive/Restore and Delete icon buttons (tooltips; Delete wrapped in `PopConfirmButton`; disabled Delete wrapped in `<span>` so the tooltip fires) |
| `PersonDialog/PersonDetailsFields/` | Staff and student field groups. Split into `StaffFields/` and `StudentFields/` sibling folders (distinct sections). Uses `TextField`, `SelectField`, `SwitchField` bound to `PEOPLE_TABLE` + `PersonField.*` + `rowId` |
| `PersonDialog/WebsitePreview/` | The preview card. Pure display from `getPersonDisplayName` + `getPersonTitle` (domain 05). Photo from the effective media row, initials fallback via `getInitials`. Colours only from `var(--color-*)`; no hex |
| `PersonDialog/PersonPhotoField/` | `ImageField` (aspect ratio 4:5: add `ImageAspectRatio.Portrait` to the `ImageField` aspect-ratio enum if absent, same way `Poster` exists), compact variant, includes the description input the upload flow requires |
| `PersonDialog/PersonReasonLine/` | The "can't be published" reason text next to the status |
| `hooks/usePersonDialogParams/` | Mirrors `hooks/useDocumentModalParams`: reads/writes `edit` and `focus` search params; `onOpenHandler(id, focus?)`, `onCloseHandler()` |

If `ImageAspectRatio.Portrait` is added, it lives in the shared `ImageField` module; change only the enum and its ratio map, not the component API.

## Autosave wiring

Each field passes `tableName={PEOPLE_TABLE}`, `rowId={person.id}`, `field={PersonField.X}`, `effectiveValue` from the overlay person, like `UniformOptionDialog`. Event modes follow the project convention: select / switch on change, text on blur, photo on confirm.

- `display_title`: the text field shows the derived title when the stored value is empty; writing the derived text back unchanged must **not** store an override (compare with the derived title on blur; if equal, write `null`). "Use automatic title" writes `null`.
- Role options depend on gender (`getPersonRoleOptions(category, gender)`). If a gender change makes the stored role invalid, it never does: the stored role is neutral, only the label changes. No role reset needed.
- New person (empty name): the Name field is `isRequired`; the required message appears on blur if left empty. The roster row shows "[New staff member]" in muted text until named. Publishing is blocked by Review (existing required-field validation).
- Delete: allowed only when the person has no live row (pure draft create). Use the existing draft-actions hook (`useDraftActions`) discard-row action; do not issue a live delete.
- Archive/Restore: `record_change` archive/restore through `useDraftActions`.

## Preview card rules

- Title = `displayTitle` when non-empty, else `getPersonTitle`. Name = `getPersonDisplayName` (honorific optional).
- Card has no shadow and no gradient; a 1px `--color-line` border, `--color-tint-2` background for the initials tile.
- Never mention pronouns. Unspecified gender uses the table's neutral wording.
- `aria-label` "How this person appears on the website" on the card; it is not interactive.

## Focus handling

`focus` param values map to field ids (`getPersonInputId(personId, PersonField.X)` in `PeoplePage.utils.ts`). On open, `useEffect` focuses the element and calls `scrollIntoView({ block: "center" })` once per open; respects `prefers-reduced-motion` (no smooth scroll).

## No Save button

Per CLAUDE.md the only footer button is Done. Do not add Publish or Save. Publishing happens from Review.

## Commands

`pnpm -r typecheck`, `npx eslint --fix <each changed file>`, zero warnings. No tests (paused).
