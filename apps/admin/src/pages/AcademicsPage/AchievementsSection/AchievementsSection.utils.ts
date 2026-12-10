import type { Achievement } from "@edumarketing/domain";

import type { AchievementEntry, GetAchievementEntriesOptions } from "./AchievementsSection.types";

export const bySortOrder = (first: { sortOrder: number }, second: { sortOrder: number }): number =>
  first.sortOrder - second.sortOrder;

export const toAchievementEntry = (achievement: Achievement): AchievementEntry => ({
  ...achievement,
  needsPhoto: achievement.isFeatured && achievement.imageMediaId === null,
});

// The rows the list shows: live ones, or only the archived ones, narrowed by the search text, in website order.
export const getAchievementEntries = (options: GetAchievementEntriesOptions): AchievementEntry[] => {
  const { achievements, search, isArchivedOnly } = options;
  const query = search.trim().toLowerCase();
  return achievements
    .filter((achievement) => (achievement.archivedAt !== null) === isArchivedOnly)
    .filter(
      (achievement) =>
        query === "" ||
        achievement.title.toLowerCase().includes(query) ||
        (achievement.description ?? "").toLowerCase().includes(query),
    )
    .sort(bySortOrder)
    .map(toAchievementEntry);
};

export const getNextSortOrder = (achievements: Pick<Achievement, "sortOrder">[]): number =>
  achievements.reduce((highest, achievement) => Math.max(highest, achievement.sortOrder + 1), 0);

export const getExcerpt = (text: string | null, maxLength: number): string => {
  const trimmed = (text ?? "").trim();
  return trimmed.length > maxLength ? `${trimmed.slice(0, maxLength).trimEnd()}…` : trimmed;
};
