import { Input } from "@kalortech/shared-components";
import { Search } from "lucide-react";

import { COURSE_ICON_SIZE, COURSES_COPY } from "../CoursesSection.constants";
import { FilterChip } from "./FilterChip";
import type { CourseFiltersProps } from "./CourseFilters.types";

// A rounded search bar and the Category and Grade chips. They wrap on a phone, the search taking the full width.
export const CourseFilters = (props: CourseFiltersProps) => {
  const { search, categoryId, gradeId, categoryOptions, gradeOptions, onSearchChange, onCategoryChange, onGradeChange } =
    props;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Input
        name="courseSearch"
        value={search}
        allowClear
        aria-label={COURSES_COPY.searchLabel}
        placeholder={COURSES_COPY.searchPlaceholder}
        prefix={<Search size={COURSE_ICON_SIZE} aria-hidden="true" />}
        className="!h-11 w-full !rounded-full !border-transparent !bg-[color:var(--color-tint-1)] sm:w-auto sm:min-w-64 sm:flex-1"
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
