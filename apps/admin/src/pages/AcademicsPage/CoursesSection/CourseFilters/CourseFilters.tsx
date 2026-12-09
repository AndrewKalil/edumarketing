import { FilterChip, SearchBar } from "~components";

import { COURSES_COPY } from "../CoursesSection.constants";
import type { CourseFiltersProps } from "./CourseFilters.types";

// A search bar and the Category and Grade chips. They wrap on a phone, the search taking the full width.
export const CourseFilters = (props: CourseFiltersProps) => {
  const { search, categoryId, gradeId, categoryOptions, gradeOptions, onSearchChange, onCategoryChange, onGradeChange } =
    props;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <SearchBar
        className="w-full sm:w-auto sm:min-w-64 sm:flex-1"
        placeholder={COURSES_COPY.searchPlaceholder}
        value={search}
        onChange={onSearchChange}
      />
      <FilterChip
        label={COURSES_COPY.categoryChip}
        allLabel={COURSES_COPY.allCategories}
        options={categoryOptions}
        value={categoryId}
        onChange={onCategoryChange}
      />
      <FilterChip
        label={COURSES_COPY.gradeChip}
        allLabel={COURSES_COPY.allGrades}
        options={gradeOptions}
        value={gradeId}
        onChange={onGradeChange}
      />
    </div>
  );
};
