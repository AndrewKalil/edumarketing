import type { Achievement } from "~services";

// One row of the list. The id is the achievement's, so the sortable list can key on it.
export interface AchievementEntry extends Achievement {
  // Featured, but with no photo, so the website cannot show it as a highlight.
  needsPhoto: boolean;
}

export interface GetAchievementEntriesOptions {
  achievements: Achievement[];
  search: string;
  isArchivedOnly: boolean;
}
