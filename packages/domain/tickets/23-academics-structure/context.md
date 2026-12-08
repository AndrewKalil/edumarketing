# Domain 23 — Academics structure types and helpers

## Parent
`tickets/60-academics-structure/context.md`

## Why
The admin and the Sunland site both need to build the division tree, describe a grade range ("Grades 7 to 12"), split a book list into lines and decide whether a course's grades all share the same books and curriculum. Writing these twice would let the two apps disagree.

## End state
`packages/domain/src/academics/` exports:
- Types for `Division`, `Grade`, `CourseCategory`, `Course`, `CourseGrade`, and the tree node `DivisionNode`.
- `buildDivisionTree`, `getDivisionDescendantIds`, `getDivisionPath`.
- `getGradeRangeLabel` ("Grade 7", "Grades 7 to 9", "Grades 7, 9 and 11").
- `splitBookList`.
- `hasSharedMaterials` (every grade has the same book list and curriculum).
- `DIVISION_MAX_DEPTH = 20`, matching the SQL limit in backend 52.

The course grid types stay until backend 53 removes them.

## Builds on
- `packages/domain/src/academics/` (existing grid helpers), `packages/domain/src/people/`.
- `backend/tickets/52-academics-structure` (column names).

## References
- Canvas: https://claude.ai/artifact/TBPFvuhVrw3zpGNRvyD71q
