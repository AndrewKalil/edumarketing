import type { AchievementFilter } from "../../AchievementsPage.constants";

export interface LedgerFiltersProps {
  filter: AchievementFilter;
  onFilter: (filter: AchievementFilter) => void;
}
