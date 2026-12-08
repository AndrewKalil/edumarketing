import type { Grade } from "@edumarketing/domain";

import type { NormalizeGradeInput } from "./useGrades.types";

// A grade made in my draft only carries the fields I set; the rest default as the database would.
export const normalizeGrade = (row: NormalizeGradeInput): Grade => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  divisionId: row.divisionId ?? "",
  title: row.title ?? "",
  description: row.description ?? null,
  imageMediaId: row.imageMediaId ?? null,
  showOnSite: row.showOnSite ?? true,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});
