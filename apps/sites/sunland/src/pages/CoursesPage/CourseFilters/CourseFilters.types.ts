import type { ChangeEvent, MouseEvent } from "react";

import type { PublicCourseCategory, PublicGrade } from "~services";

export interface CourseFiltersProps {
  grades: PublicGrade[];
  subjects: PublicCourseCategory[];
  selectedGradeId: string | null;
  activeSubjectId: string | null;
  onGradeChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  onSubjectChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  // The button's value is the category id, or "" for every subject area.
  onSubjectClick: (event: MouseEvent<HTMLButtonElement>) => void;
}
