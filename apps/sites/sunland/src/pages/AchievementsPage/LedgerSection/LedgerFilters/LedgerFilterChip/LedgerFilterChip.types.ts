import type { AchievementFilter } from "../../../AchievementsPage.constants";

export interface LedgerFilterChipProps {
  filter: AchievementFilter;
  label: string;
  isActive: boolean;
  onSelect: (filter: AchievementFilter) => void;
}
