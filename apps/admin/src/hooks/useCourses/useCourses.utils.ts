import type { Course } from "@edumarketing/domain";

import type { NormalizeCourseInput } from "./useCourses.types";

// A course made in my draft only carries the fields I set; the rest default as the database would.
export const normalizeCourse = (row: NormalizeCourseInput): Course => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  categoryId: row.categoryId ?? "",
  name: row.name ?? "",
  slug: row.slug ?? "",
  description: row.description ?? null,
  imageMediaId: row.imageMediaId ?? null,
  showOnSite: row.showOnSite ?? true,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});
