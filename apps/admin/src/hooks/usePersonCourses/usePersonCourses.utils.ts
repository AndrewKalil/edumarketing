import type { PersonCourse } from "@edumarketing/domain";

import type { NormalizePersonCourseInput } from "./usePersonCourses.types";

// A link made in my draft only carries the fields I set; the rest default as the database would.
export const normalizePersonCourse = (row: NormalizePersonCourseInput): PersonCourse => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  personId: row.personId ?? "",
  courseId: row.courseId ?? "",
});
