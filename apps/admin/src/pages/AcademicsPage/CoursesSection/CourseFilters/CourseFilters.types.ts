import type { ChangeEvent } from "react";

import type { FilterChipOption } from "~components";

export interface CourseFiltersProps {
  search: string;
  categoryId: string | null;
  gradeId: string | null;
  categoryOptions: FilterChipOption[];
  gradeOptions: FilterChipOption[];
  onSearchChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onCategoryChange: (categoryId: string | null) => void;
  onGradeChange: (gradeId: string | null) => void;
}
