import type { AchievementFeedItem, PublicAchievement, YearLabelGroup } from "@edumarketing/domain";

import type { PublicHonour } from "~services";

export interface AchievementsData {
  achievements: PublicAchievement[];
  honours: PublicHonour[];
}

export interface AchievementsView {
  // Featured achievements, then featured honours, each source capped on its own.
  highlights: AchievementFeedItem[];
  // Both lists are empty: nothing to filter.
  isEmpty: boolean;
  groups: YearLabelGroup<AchievementFeedItem>[];
}
