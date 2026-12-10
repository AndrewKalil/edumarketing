import type { AchievementFeedItem, YearLabelGroup } from "@edumarketing/domain";

import type { AchievementFilter } from "../AchievementsPage.constants";

export interface LedgerSectionProps {
  filter: AchievementFilter;
  groups: YearLabelGroup<AchievementFeedItem>[];
  onFilter: (filter: AchievementFilter) => void;
}
