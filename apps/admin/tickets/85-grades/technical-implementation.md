# Technical implementation

## Service: `apps/admin/src/services/grades/`
`grades.ts`, `grades.types.ts` (`GradeRow` = domain `Grade` + `imagePath`, `courseCount`), `grades.constants.ts` (`GRADES_TABLE`, `GRADES_QUERY_KEYS`), `index.ts`; re-export from `services/index.ts`. Reads and draft writes follow `services/people`. `courseCount` comes from `course_grades` (draft-merged) so Delete can be gated.

## Components: `apps/admin/src/pages/AcademicsPage/GradesSection/`
```
GradesSection/
  GradesSection.tsx            # sheet with groups
  GradesSection.hooks.ts       # data, grouping, add/reorder handlers, title badge, top-bar plus
  GradesSection.utils.ts       # group grades by division in tree order (pure)
  GradesSection.constants.ts   # copy
  GradeGroup/                  # header + SortableList of GradeRow
  GradeRow/                    # thumbnail, title, description, status, hover tools
  GradeDialog/                 # antd Modal, destroyOnHidden; fields + header actions
  index.ts
```
- Groups: `buildDivisionTree`, then walk depth-first; include divisions with no children, plus any division that has grades.
- Row status: a shared `ListRowStatus` component (create in `~components` because Courses and People use it too) renders either the amber dot + text or the eye-off "Hidden". Normal state renders nothing.
- Hover tools: drag handle and Archive have `opacity-0` and become visible on row `:hover` and `:focus-within` (SCSS module, `@apply`). Keep them in the tab order.
- Reorder with `SortableList` within one group; write `sort_order` through `useAutosaveList` like People.
- Grade dialog: same two-column modal pattern as the division dialog; right column shows a small "On the Academics page" preview (title, description, thumbnail) and Show on website. Photo via `ImageField`.

## Shared row look (used again in 86 and 88)
Create `~components/SheetList` (or extend `CardSection` with a `variant="sheet"`):
- Container: white, `rounded-2xl`, no border, no shadow.
- Group header: 16px/600 title, 13px muted subtitle, right-aligned text button (primary text, `rounded-full`, `Plus` icon).
- Rows: 1px `var(--color-line)` top border between rows, min-height 64px, hover background `var(--color-tint-2)`.

## Copy
"Add grade"; "Led by {name}"; "No leader yet"; "No grades yet. Add one to show it on the Academics page."; "No description yet"; "Needs a description"; "Hidden"; "Remove it from its courses first".

## Checks
Typecheck, lint with zero warnings, 390px check (rows wrap status under the title; no sideways scroll).
