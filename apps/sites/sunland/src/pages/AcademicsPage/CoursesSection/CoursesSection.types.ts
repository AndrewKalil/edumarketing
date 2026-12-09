import type { PublicCourseCategory, PublicGrade } from "~services";
import type { Band } from "~utils";

import type { CourseCatalog, CourseGroup } from "../AcademicsPage.types";

export interface CoursesSectionProps {
  catalog: CourseCatalog;
  band: Band;
}

export interface CourseListParams {
  catalog: CourseCatalog;
  gradeId: string | null;
  subjectId: string | null;
}

export interface CourseListView {
  selectedGrade: PublicGrade | null;
  // Categories with at least one course for the selected grade.
  subjects: PublicCourseCategory[];
  // Null when every subject area is shown.
  activeSubjectId: string | null;
  groups: CourseGroup[];
}
