# Technical implementation

## Services (read only)
Draft writes do not go through services: every section writes with `useDraftStatus().enqueue` (via `useAutosaveField`, `useAutosaveRow`, or a direct batch), as People and School day do. Services only read live rows.
- `services/divisions/` (from 83): add `DivisionField` (snake_case column names) to `divisions.constants.ts`. Leader name and photo are resolved on screen from the people overlay, not stored on a `DivisionRow`.
- `services/grades/` (new, read only; ticket 85 extends it): `getGrades(schoolId)`, `GRADES_TABLE`, `GRADES_QUERY_KEYS`, `Grade` from domain.
- `hooks/useGrades/` (new, mirrors `useDivisions`): the school's grades as I see them (live + my draft, archived hidden). Needed here for the grade range and the Archive/Delete gate; Grades (85) reuses it.
- `components/fields/SelectField`: optional `normalize` prop passed to `useAutosaveField`, so a "No leader" option (`""`) is stored as `null`.

## Inserting around a node (`DivisionsSection.utils.ts`, pure)
```ts
export const getInsertAbove = (divisions, target): DivisionPlan;   // new row: parentId = target.parentId, sortOrder = target.sortOrder; then target.parentId = new.id
export const getInsertBeside = (divisions, target, side: InsertSide): DivisionPlan; // new row: parentId = target.parentId; shift sortOrder of later siblings
export const getInsertBelow = (divisions, target): DivisionPlan;   // new row: parentId = target.id, sortOrder = last child + 1
```
Each takes a params object (`divisions`, `target`, `newId`, and `side` for beside); `getInsertTopLevel` adds a root at the end. `DivisionPlan` = `{ create: { id; values }; updates: { id; field; value }[] }`. Record the create first, then the updates, in one `enqueue` batch so the draft keeps parent-before-child order. `InsertSide` is an enum (`Before`, `After`) in `.constants.ts`. "Sits under" writes `parent_id` and a `sort_order` at the end of the new parent's children in one batch (`DivisionParentField`).

## Components: `apps/admin/src/pages/AcademicsPage/DivisionsSection/`
```
DivisionsSection/
  DivisionsSection.tsx          # sheet, title, chart or mobile list, footer hint
  DivisionsSection.hooks.ts     # data, selection state, insert handlers, top-bar plus, title badge
  DivisionsSection.utils.ts     # insert plans (above)
  DivisionsSection.constants.ts # copy, InsertSide
  DivisionAvatar/               # round photo (override, else leader), initials, or dashed empty circle
  DivisionChart/                # recursive tree, CSS connectors (module.scss)
  DivisionNode/                 # card + 4 add buttons when selected
  DivisionList/                 # phone: indented rows, ⋯ Dropdown, floating add button
  DivisionDialog/               # antd Modal, destroyOnHidden
    DivisionDialogHeader/       # Archive, Delete (disabled + tooltip), Close
    DivisionParentField/        # "Sits under" select; writes parent and sort order together
    DivisionLeaderFields/       # leader title + leader select + "Also leads" note
    DivisionPreview/            # "On the About page" panel + photo override
    DivisionGradesLink/
  index.ts
```
- Chart: `buildDivisionTree` from domain; render nested `<ul>/<li>` with connector lines in `DivisionChart.module.scss` (`@apply` with tokens; 1.5px `var(--color-line)` lines, 10px corner radius). Scrolls horizontally inside its own box if wider than the sheet.
- Node card: 176 × 192px, every line `truncate`, `rounded-xl`, 1px `var(--color-line)`, white; selected: 2px `var(--color-primary)` border and `var(--color-tint-2)` fill. Avatar 48px round: leader photo, else initials on `var(--color-tint-1)`, else dashed empty circle.
- Add buttons: 28px round, white with a light elevation shadow token if one exists (else `shadow-sm`), lucide `Plus`; the "under" one is filled primary. Each has an `aria-label` naming the action and division ("Add a division under High school") and a Tooltip.
- Add buttons are hidden (`invisible opacity-0`) until the node is hovered or has focus within; always shown under `(hover: none)`.
- Keyboard: nodes are buttons; arrow keys are not required. Click, Enter or Space opens the dialog.
- "Led by" collapse: when `leaderPersonId` equals the parent's, show "Led by <name>" and the grade range (`getGradeRangeLabel` over grades in it and its descendants) instead of the avatar block.
- Dialog: two columns (`minmax(0,1fr) 248px`), stacks under `md`. Fields via `FormControlLabel` + shared-components inputs, autosave with `useAutosaveField`. "Sits under" options exclude `getDivisionDescendantIds(target)`. Photo override via `ImageField`; when empty, the preview uses the leader's photo and says so.
- Archive and Delete: enabled only when the division has no active subdivisions and no active grades (`canRemove`); disabled buttons sit in a `<span>` so the tooltip shows. Delete asks to confirm. Hiding a division (Show on website off) hides its whole subtree on the website; say so in the switch's help text: "Its subdivisions and grades are hidden too."
- Mobile list under the shell's mobile breakpoint: rows 64px, indent 18px per depth with a 2px line, ⋯ `Dropdown` items "Add above", "Add beside", "Add under", "Edit".

## Copy (`DivisionsSection.constants.ts`)
"Leadership chart"; "How the school is led. The About page lists it in this order."; "Select a division to edit it. The plus buttons add a division above, beside or under it."; "Needs a leader"; "New division"; "Led by {name}"; "No leader"; "Also leads {names}."; "Move or archive its subdivisions and grades first".

## Checks
Typecheck, lint with zero warnings, check at 390px and 1280px.
