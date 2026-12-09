import type { ChangeEvent } from "react";

import type { FilterOption } from "../CoursesSection.types";

export interface CourseFiltersProps {
  search: string;
  categoryId: string | null;
  gradeId: string | null;
  categoryOptions: FilterOption[];
  gradeOptions: FilterOption[];
  onSearchChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onCategoryChange: (categoryId: string | null) => void;
  onGradeChange: (gradeId: string | null) => void;
}
