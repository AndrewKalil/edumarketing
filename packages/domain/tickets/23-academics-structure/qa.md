# QA

- [x] `buildDivisionTree` returns Whole school at the root with High school and Elementary under it, each level in sort order.
- [x] A division whose parent is not in the list is left out, with everything under it.
- [x] `getDivisionDescendantIds` for High school returns High school, Junior high school and Senior high school.
- [x] `getDivisionPath` for Senior high school returns Whole school, High school, Senior high school.
- [x] `getGradeRangeLabel` gives "Grade 7" for one grade, "Grades 7 to 12" for six consecutive grades, and "Grades 7, 9 and 11" for a gap.
- [x] `getGradeRangeLabel` gives "Pre-K to Grade 6" for titles that do not share a word.
- [x] `splitBookList` turns three lines with a blank line between them into two books, trimmed.
- [x] `hasSharedMaterials` is true when every grade has the same books and curriculum, false when one grade differs.
- [x] `DIVISION_MAX_DEPTH` is 20, the same number as in backend 52's trigger.
- [x] Package typecheck and lint pass with zero warnings.
