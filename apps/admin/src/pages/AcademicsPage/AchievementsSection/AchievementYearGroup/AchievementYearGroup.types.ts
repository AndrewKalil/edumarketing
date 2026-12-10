import type { AchievementEntry } from "../AchievementsSection.types";

export interface AchievementYearGroupProps {
  yearLabel: string;
  entries: AchievementEntry[];
  isReadOnly: boolean;
  isDragDisabled: boolean;
  isArchivedView: boolean;
  onOpen: (achievementId: string) => void;
  onArchive: (achievementId: string) => void;
  onRestore: (achievementId: string) => void;
  onReorder: (yearLabel: string, entries: AchievementEntry[]) => void;
}
