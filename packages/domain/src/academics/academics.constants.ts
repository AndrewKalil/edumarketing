export const ACADEMICS_MAX_COLUMNS = 5;
export const ACADEMICS_WIDE_WARNING_ABOVE = 4;
export const ACADEMICS_LONG_LIST = 12;
export const ACADEMICS_MAX_SCHEDULES = 3;

// Mirrors division_max_depth() in backend migration 20260101007200_divisions_table.sql.
export const DIVISION_MAX_DEPTH = 20;
export const GRADE_RANGE_JOINER = " to ";
export const GRADE_LIST_SEPARATOR = ", ";
export const GRADE_LIST_LAST_JOINER = " and ";
// Below this many consecutive grades a list reads better than a range ("Grades 7 and 8").
export const GRADE_RANGE_MIN_RUN = 3;
// "<word> <number>", e.g. "Grade 7" or "Year 10".
export const GRADE_TITLE_PATTERN = /^(\D*\S)\s+(\d+)$/;
export const PLURAL_SUFFIX = "s";
export const BOOK_LIST_LINE_BREAK = /\r?\n/;
