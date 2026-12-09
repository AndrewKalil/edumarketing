# Technical implementation

## Service: `apps/admin/src/services/grades/` (exists from 84, extended)
Admin 84 created the read-only service (`getGrades`, `GRADES_TABLE`, `GRADES_QUERY_KEYS`, `Grade` = domain type) and `~hooks/useGrades` (live + my draft, archived hidden, school order). This ticket adds:
- `grades.constants.ts`: `GradeField` enum (snake_case columns: `division_id`, `title`, `description`, `image_media_id`, `show_on_site`, `sort_order`).
- No `imagePath` on the row: thumbnails read the media row by id, the same way `DivisionAvatar` does.

## Service: `apps/admin/src/services/courseGrades/` (new; 86 and 87 reuse it)
`courseGrades.ts` (`getCourseGrades(schoolId)`), `courseGrades.types.ts` (`CourseGrade` = domain type), `courseGrades.constants.ts` (`COURSE_GRADES_TABLE`, `COURSE_GRADES_QUERY_KEYS`), `index.ts`; re-export from `services/index.ts`.
`course_grades` has no `archived_at` or `sort_order`, so `useOverlayTable` does not fit: the section reads it with `useQuery` + `useOverlayRows` (my draft merged) and counts rows per grade. Delete is gated on that count (the FK is `on delete restrict`).

## Components: `apps/admin/src/pages/AcademicsPage/GradesSection/`
```
GradesSection/
  GradesSection.tsx            # BoardPage + sheet with groups + top-bar plus + dialog
  GradesSection.hooks.ts       # data, grouping, add/reorder/archive/delete handlers
  GradesSection.utils.ts       # group grades by division in tree order, course counts, next sort order (pure)
  GradesSection.types.ts
  GradesSection.constants.ts   # copy, sizes
  GradeGroup/                  # SheetGroup + SortableList of GradeRow; hover-tool SCSS module
  GradeRow/                    # thumbnail, title, description, status, Archive
  GradeThumbnail/              # small rounded photo, or an empty tile
  GradeDialog/                 # antd Modal, destroyOnHidden; fields + header actions
    GradeDialogHeader/         # title, Archive, Delete (Popconfirm)
    GradeDivisionField/        # division select; writes division_id + sort_order together
    GradePreview/              # "On the Academics page" card; the photo tile is the photo control
  index.ts
```
- Groups: `buildDivisionTree`, then walk depth-first; include divisions with no children, plus any division that has grades.
- Leader line: leaders come from People through `getLeaderCandidates` (DivisionsSection utils), same as the chart.
- Row status: a shared `ListRowStatus` component in `~components` (Courses and People use it too) renders either the amber dot + text or the eye-off "Hidden". Normal state renders nothing. Hidden wins when both apply.
- Hover tools: drag handle and Archive have `opacity-0` and become visible on row `:hover` and `:focus-within` (SCSS module, `@apply`). They stay in the tab order. On a touch screen (`hover: none`) they are always shown, since there is no hover.
- Reorder with `SortableList` within one group; write `sort_order` through `useAutosaveList().reorder`. `SortableList` gains a `variant="row"` (no gap, rows centred) and an `itemClassName` prop.
- Archive (row and dialog): a grade made in this draft is deleted, a live one archived (People pattern).
- Add grade: `createRow` with title "New grade" (the column refuses an empty title), the division, `showOnSite: true`, `sortOrder` after the group's last grade; then open its dialog.
- Changing the division in the dialog writes `division_id` and a `sort_order` at the end of the new group in one batch.
- Grade dialog: same two-column modal pattern as the division dialog; right column shows a small "On the Academics page" preview (title, description, photo tile via `ImageTileInput` + `ImageAltTextField`) and Show on website.

## Shared row look (used again in 86 and 88)
`~components/SheetGroup`: group header (16px/600 title, 13px muted subtitle, right-aligned text button: primary text, `rounded-full`, `Plus` icon) and the body below. The sheet itself is the white `rounded-2xl` section already used by Divisions (no border, no shadow).
Rows: 1px `var(--color-line)` top border between rows, min-height 64px, hover background `var(--color-tint-2)`.

## Copy
"Add grade"; "New grade"; "Led by {name}"; "No leader yet"; "No grades yet. Add one to show it on the Academics page."; "No description yet"; "Needs a description"; "Hidden"; "Remove it from its courses first".

## Checks
Typecheck, lint with zero warnings, 390px check (rows wrap status under the title; no sideways scroll).
