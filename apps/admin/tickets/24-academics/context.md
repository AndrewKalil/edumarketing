# Ticket 24 — Academics

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
The course grid (subjects × grade bands) and the school-day timetable. The grid editor is the one board with two dimensions.

## What you will have at the end
**Courses card:** editable column headers (remove ✕, add column), draggable rows with inline cell inputs, "Add row"; mobile: one card per subject with a labelled input per column; limits (max 5 columns, warning above 4); removing a column with filled cells asks for confirmation. **School day card:** timetable repeater + Notes.

## What this builds on
Tickets 08–10, 23 (`RepeaterCard`); backend 13.

## Key concepts
**Grid as rows.** Columns = `course_levels`, rows = `course_subjects`, cells = `course_cells` rows. Typing in a cell that doesn't exist yet records a `create` for that cell (deterministic: one per `(subject, level)`); clearing text records an update to an empty string (the cell row stays).

**Removing a column** archives the level; its cells stay but the page ignores archived levels. The dialog states the real count: "Remove the 'Grades 10 to 12' column? 8 subjects in this column will be deleted." (wording per design; it is an archive that can be undone before publishing).

**Limits** are UI rules (5 columns max, warning at > 4: "Wide tables scroll sideways on phones.").

## Affected files
`src/pages/AcademicsPage/*`, subcomponents `CourseGridEditor`, `CourseGridMobile`, `TimetableCard`; services `academics`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.15, §6.5
- Backend `13-academics`
