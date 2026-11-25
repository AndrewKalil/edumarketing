# Admin ticket 59 — Technical implementation

Paths relative to `apps/admin/src/pages/AthleticsPage/`.

## Files

| File / folder | Purpose |
|---|---|
| `TeamDialog/TeamDialog.tsx` | antd `Modal`, `open={entry !== null}`, `destroyOnHidden`, `className="team-dialog"`, footer Done |
| `TeamDialog/TeamDialog.types.ts` | `TeamDialogProps { entry, people, focus, onClose, onArchive, onRestore, onDelete }` |
| `TeamDialog/TeamDialog.constants.ts` | `TEAM_DIALOG_MAX_WIDTH`, input id helper `getTeamInputId` |
| `TeamDialog/TeamDialog.hooks.ts` | Focus handling in `afterOpenChange` (`scrollIntoView({ block: "center" })`) |
| `TeamDialog/TeamDialogHeader/` | Name, `TeamStatusBadge`, Archive/Restore, Delete |
| `TeamDialog/TeamStatusBadge/` | Draft / Published / Archived tag |
| `TeamDialog/TeamFields/` | Name, Groups, `CoachPicker` |
| `TeamDialog/CoachPicker/` | Staff search + typed name |
| `TeamDialog/TeamPhotoField/` | `ImageTileInput` (hover/tap to add or change), shown inside the preview |
| `TeamDialog/TeamWebsitePreview/` | Live public-style box |

Mirror `PeoplePage/PersonDialog` for modal rules. Add `.team-dialog` rules to `styles/globals.scss` next to `.person-dialog` (body scroll, full-screen below 640px); if the rules are identical, factor both into one shared `.item-dialog` class and update `PersonDialog`.

## Fields

```tsx
<TextField tableName={TEAMS_TABLE} rowId={team.id} field={TeamField.Name}
  inputId={getTeamInputId(team.id, TeamField.Name)} effectiveValue={team.name} isRequired />
<TextField ... field={TeamField.GroupsText} effectiveValue={team.groupsText} />
<ImageTileInput id={getTeamInputId(team.id, "photo-tile")} value={mediaId} aspectRatio={ImageAspectRatio.Wide}
  allowDecorative fallback={null} onChange={onChange} />  // via useImageField, as PersonPhotoField
```

Groups helper text via `emptyToNull` normalisation (exported from `~hooks`).

## CoachPicker

- Props: `{ team: Team; people: Person[]; inputId: string }`.
- Options: `people` filtered to `category === staff` and not archived, label via `getPersonDisplayName`.
- Writes use `useAutosaveList().commitAll(fields)`:
  - choose staff: `[{ tableName, rowId, field: CoachPersonId, value: id }, { ..., field: CoachName, value: null }]`
  - typed name (on blur, trimmed, empty means clear): the reverse
  - clear: both `null`
- Two modes in local UI state: "Staff" select and "Typed name" input, initial mode from the data (`coachName` set means typed).
- If `coachPersonId` points at an archived or missing staff member, show the warning line and keep the value until changed.

## Website preview

`TeamWebsitePreview` takes `{ team: Team; coachName: string | null }`, renders a `<figure aria-label="On the website">` with `rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] p-3`, caption `text-sm font-semibold text-[color:var(--color-primary)]`, 16:9 photo (or neutral tile), name, groups, and "Coach {name}" when present. Photo URL comes from the same media resolver the other previews use. No hex literals.

## Rules

- No Save button; autosave only.
- Handlers `on[Action]Handler` with `useCallback`; no logic in JSX.
- No tests for now (project override).

## Commands

```bash
pnpm --filter admin typecheck
npx eslint --fix <each edited file>
```
