import type { CourseCategory } from "@edumarketing/domain";

import type { NormalizeCourseCategoryInput } from "./useCourseCategories.types";

// A category made in my draft only carries the fields I set; the rest default as the database would.
export const normalizeCourseCategory = (row: NormalizeCourseCategoryInput): CourseCategory => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  name: row.name ?? "",
  sortOrder: row.sortOrder ?? 0,
  icon: row.icon ?? null,
  colour: row.colour ?? null,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});
