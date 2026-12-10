import type { Achievement } from "@edumarketing/domain";

import type { NormalizeAchievementInput } from "./useAchievements.types";

// An achievement made in my draft only carries the fields I set; the rest default as the database would.
export const normalizeAchievement = (row: NormalizeAchievementInput): Achievement => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  yearLabel: row.yearLabel ?? "",
  title: row.title ?? "",
  description: row.description ?? null,
  imageMediaId: row.imageMediaId ?? null,
  isFeatured: row.isFeatured ?? false,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});
